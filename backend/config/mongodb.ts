import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

let mongoConnected = false;

const encodeCredentialComponent = (value: string): string => {
  let decoded = value;
  try {
    decoded = decodeURIComponent(value);
  } catch {
    decoded = value;
  }
  return encodeURIComponent(decoded);
};

const isPlaceholderUri = (uri: string): boolean => {
  const lower = uri.toLowerCase();
  return (
    !uri ||
    lower.includes('username:password') ||
    lower.includes('<username>') ||
    lower.includes('<password>') ||
    lower.includes('<db_password>') ||
    lower.includes('<cluster') ||
    lower.includes('your_mongodb_uri')
  );
};

export const sanitizeMongoUri = (rawUri: string): string => {
  let uri = rawUri.trim();

  // Strip accidental "MONGODB_URI=" prefix if pasted directly from a .env file
  uri = uri.replace(/^MONGODB_URI\s*=\s*/i, '').trim();

  // Strip surrounding single or double quotes
  if (
    (uri.startsWith('"') && uri.endsWith('"')) ||
    (uri.startsWith("'") && uri.endsWith("'"))
  ) {
    uri = uri.slice(1, -1).trim();
  }

  // Normalize accidental protocol typos or uppercase scheme
  uri = uri.replace(/^mongodb\+server:\/\//i, 'mongodb+srv://');
  uri = uri.replace(/^mongodb\+srv:\/\//i, 'mongodb+srv://');
  uri = uri.replace(/^mongodb:\/\//i, 'mongodb://');

  const schemeMatch = uri.match(/^(mongodb(?:\+srv)?):\/\/([\s\S]+)$/i);
  if (!schemeMatch) {
    return uri;
  }

  let scheme = schemeMatch[1].toLowerCase();
  const remainder = schemeMatch[2];

  // Locate query string '?' that occurs after the authority (never followed by '@')
  let queryIdx = -1;
  for (let i = remainder.indexOf('?'); i !== -1; i = remainder.indexOf('?', i + 1)) {
    if (!remainder.slice(i + 1).includes('@')) {
      queryIdx = i;
      break;
    }
  }

  const beforeQuery = queryIdx === -1 ? remainder : remainder.slice(0, queryIdx);
  const queryPart = queryIdx === -1 ? '' : remainder.slice(queryIdx);

  // Split userinfo from host+path using the last '@' so unencoded '@' or '/' in passwords work
  const lastAtIdx = beforeQuery.lastIndexOf('@');
  let userInfoRaw = '';
  let hostAndPath = beforeQuery;

  if (lastAtIdx !== -1) {
    userInfoRaw = beforeQuery.slice(0, lastAtIdx);
    hostAndPath = beforeQuery.slice(lastAtIdx + 1);
  }

  const slashIdx = hostAndPath.indexOf('/');
  let hostsPart = (slashIdx === -1 ? hostAndPath : hostAndPath.slice(0, slashIdx)).trim();
  const pathPart = slashIdx === -1 ? '' : hostAndPath.slice(slashIdx);

  // Percent-encode credentials safely so special characters (: / ? # [ ] @) never corrupt host parsing
  let encodedUserInfo = '';
  if (userInfoRaw) {
    const firstColon = userInfoRaw.indexOf(':');
    if (firstColon === -1) {
      encodedUserInfo = `${encodeCredentialComponent(userInfoRaw)}@`;
    } else {
      const user = userInfoRaw.slice(0, firstColon);
      const pass = userInfoRaw.slice(firstColon + 1);
      encodedUserInfo = `${encodeCredentialComponent(user)}:${encodeCredentialComponent(pass)}@`;
    }
  }

  // Enforce mongodb+srv:// specification: single SRV hostname, never a port number or ':'
  if (scheme === 'mongodb+srv') {
    const isMultiHost = hostsPart.includes(',');
    const isLocalOrIpHost =
      /^(localhost|127\.0\.0\.1|\[::1\]|(?:\d{1,3}\.){3}\d{1,3})(?::\s*\d*)?$/i.test(hostsPart);

    if (isMultiHost || isLocalOrIpHost) {
      scheme = 'mongodb';
      hostsPart = hostsPart.replace(/\s+/g, '');
    } else if (hostsPart.includes(':')) {
      const colonIdx = hostsPart.indexOf(':');
      const hostOnly = hostsPart.slice(0, colonIdx).trim();
      const portLike = hostsPart.slice(colonIdx + 1).trim();

      // Incomplete URI missing '@cluster' (e.g. "mongodb+srv://myuser:mypass")
      if (!userInfoRaw && !hostOnly.includes('.') && portLike !== '' && !/^\d+$/.test(portLike)) {
        return '';
      }

      // Strip port number, placeholder port, or stray trailing colon from SRV hostname
      hostsPart = hostOnly;
    }
  }

  if (!hostsPart) {
    return '';
  }

  return `${scheme}://${encodedUserInfo}${hostsPart}${pathPart}${queryPart}`;
};

export type MongoDiagnosticReason =
  | 'connected'
  | 'not_configured'
  | 'malformed_uri'
  | 'connection_failed';

let connectInFlight: Promise<boolean> | null = null;
let lastFailedAttemptAt = 0;
let lastDiagnostic: MongoDiagnosticReason = 'not_configured';
let listenersAttached = false;
const RETRY_COOLDOWN_MS = 5000;

function attachConnectionListeners() {
  if (listenersAttached) return;
  listenersAttached = true;

  mongoose.connection.on('connected', () => {
    mongoConnected = true;
    lastDiagnostic = 'connected';
  });

  mongoose.connection.on('disconnected', () => {
    mongoConnected = false;
    if (lastDiagnostic === 'connected') {
      lastDiagnostic = 'connection_failed';
    }
  });

  mongoose.connection.on('error', () => {
    if (mongoose.connection.readyState !== 1) {
      mongoConnected = false;
      lastDiagnostic = 'connection_failed';
    }
  });
}

export const hasConfiguredMongoUri = (): boolean => {
  const rawMongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;
  if (!rawMongoUri || isPlaceholderUri(rawMongoUri.trim())) return false;
  const sanitized = sanitizeMongoUri(rawMongoUri);
  return Boolean(
    sanitized && (sanitized.startsWith('mongodb://') || sanitized.startsWith('mongodb+srv://'))
  );
};

export const connectMongoDB = async (options?: { forceRetry?: boolean }): Promise<boolean> => {
  attachConnectionListeners();

  if (mongoose.connection.readyState === 1) {
    mongoConnected = true;
    lastDiagnostic = 'connected';
    return true;
  }
  if (connectInFlight) {
    return connectInFlight;
  }

  const rawMongoUri = process.env.MONGODB_URI || process.env.MONGO_URI;

  if (!rawMongoUri || isPlaceholderUri(rawMongoUri.trim())) {
    lastDiagnostic = 'not_configured';
    console.log('ℹ️ MONGODB_URI not configured or using default template. Operating in hybrid/local mode.');
    return false;
  }

  const mongoUri = sanitizeMongoUri(rawMongoUri);

  if (!mongoUri || (!mongoUri.startsWith('mongodb://') && !mongoUri.startsWith('mongodb+srv://'))) {
    lastDiagnostic = 'malformed_uri';
    console.warn('ℹ️ MONGODB_URI appears incomplete or malformed. Operating in hybrid/local mode.');
    return false;
  }

  // Respect brief cooldown after a failed connection attempt to avoid stalling every request
  if (!options?.forceRetry && lastFailedAttemptAt > 0 && Date.now() - lastFailedAttemptAt < RETRY_COOLDOWN_MS) {
    return false;
  }

  connectInFlight = (async () => {
    try {
      mongoose.set('strictQuery', false);
      await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: 10000,
        connectTimeoutMS: 10000,
        socketTimeoutMS: 30000,
        maxPoolSize: 10,
      });

      mongoConnected = true;
      lastDiagnostic = 'connected';
      lastFailedAttemptAt = 0;
      console.log('✅ MongoDB Connected Successfully');
      return true;
    } catch (error: any) {
      console.warn('⚠️ MongoDB connection unavailable, continuing in local fallback mode:', error?.message || error);
      mongoConnected = false;
      lastDiagnostic = 'connection_failed';
      lastFailedAttemptAt = Date.now();
      return false;
    } finally {
      connectInFlight = null;
    }
  })();

  return connectInFlight;
};

export const isMongoConnected = (): boolean => {
  return mongoConnected && mongoose.connection.readyState === 1;
};

export const getMongoStatus = (): {
  connected: boolean;
  mode: 'mongodb' | 'fallback';
  reason: MongoDiagnosticReason;
} => {
  const connected = isMongoConnected();
  return {
    connected,
    mode: connected ? 'mongodb' : 'fallback',
    reason: connected ? 'connected' : lastDiagnostic,
  };
};

export default connectMongoDB;
