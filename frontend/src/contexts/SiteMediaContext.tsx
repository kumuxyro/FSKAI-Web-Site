import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import {
  API_BASE_URL,
  resolveApiAssetUrl,
  getPublicMediaApi,
  ManagedMediaAsset,
} from '../services/api';

interface ResolvedSlotImage {
  url: string;
  alt: string;
  caption: string;
  title: string;
  mediaId?: string;
  version?: number;
}

interface SiteMediaContextValue {
  revision: number;
  loading: boolean;
  isLiveConnected: boolean;
  publishedMedia: ManagedMediaAsset[];
  slots: Record<string, ManagedMediaAsset>;
  collections: Record<string, ManagedMediaAsset[]>;
  getSlotImage: (slotKey: string, fallbackUrl: string, fallbackAlt?: string) => ResolvedSlotImage;
  getSlotCollection: (slotKey: string) => ManagedMediaAsset[];
  refreshMedia: () => Promise<void>;
}

const SiteMediaContext = createContext<SiteMediaContextValue | undefined>(undefined);

export const SiteMediaProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [revision, setRevision] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [isLiveConnected, setIsLiveConnected] = useState<boolean>(false);
  const [publishedMedia, setPublishedMedia] = useState<ManagedMediaAsset[]>([]);
  const [slots, setSlots] = useState<Record<string, ManagedMediaAsset>>({});
  const [collections, setCollections] = useState<Record<string, ManagedMediaAsset[]>>({});
  const isMountedRef = useRef(true);

  const refreshMedia = useCallback(async () => {
    try {
      const res = await getPublicMediaApi();
      if (!isMountedRef.current) return;
      if (res?.success) {
        setPublishedMedia(Array.isArray(res.data) ? res.data : []);
        setSlots(res.slots || {});
        setCollections(res.collections || {});
        if (typeof res.revision === 'number') {
          setRevision(res.revision);
        }
      }
    } catch {
      // Keep current images intact if transient network error occurs
    } finally {
      if (isMountedRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    isMountedRef.current = true;
    refreshMedia();

    // Real-time Server-Sent Events stream for instant live media synchronization
    let eventSource: EventSource | null = null;
    let reconnectTimer: number | null = null;

    const connectStream = () => {
      if (typeof window === 'undefined' || typeof EventSource === 'undefined') return;
      try {
        eventSource = new EventSource(`${API_BASE_URL}/public/media/stream`);
        eventSource.addEventListener('connected', () => {
          if (isMountedRef.current) setIsLiveConnected(true);
        });
        eventSource.addEventListener('media:update', () => {
          refreshMedia();
        });
        eventSource.onerror = () => {
          if (isMountedRef.current) setIsLiveConnected(false);
          if (eventSource) {
            eventSource.close();
            eventSource = null;
          }
          if (isMountedRef.current && reconnectTimer === null) {
            reconnectTimer = window.setTimeout(() => {
              reconnectTimer = null;
              connectStream();
            }, 5000);
          }
        };
      } catch {
        setIsLiveConnected(false);
      }
    };

    connectStream();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshMedia();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      isMountedRef.current = false;
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (reconnectTimer !== null) {
        window.clearTimeout(reconnectTimer);
      }
      if (eventSource) {
        eventSource.close();
      }
    };
  }, [refreshMedia]);

  const getSlotImage = useCallback(
    (slotKey: string, fallbackUrl: string, fallbackAlt = 'FSKAI Photograph'): ResolvedSlotImage => {
      const assigned = slots[slotKey];
      if (assigned && (assigned.optimizedUrl || assigned.url)) {
        return {
          url: resolveApiAssetUrl(assigned.optimizedUrl || assigned.url),
          alt: assigned.altText || assigned.title || fallbackAlt,
          caption: assigned.caption || '',
          title: assigned.title || '',
          mediaId: assigned.mediaId,
          version: assigned.version,
        };
      }
      return {
        url: fallbackUrl,
        alt: fallbackAlt,
        caption: '',
        title: fallbackAlt,
      };
    },
    [slots]
  );

  const getSlotCollection = useCallback(
    (slotKey: string): ManagedMediaAsset[] => {
      return collections[slotKey] || [];
    },
    [collections]
  );

  return (
    <SiteMediaContext.Provider
      value={{
        revision,
        loading,
        isLiveConnected,
        publishedMedia,
        slots,
        collections,
        getSlotImage,
        getSlotCollection,
        refreshMedia,
      }}
    >
      {children}
    </SiteMediaContext.Provider>
  );
};

export const useSiteMedia = (): SiteMediaContextValue => {
  const ctx = useContext(SiteMediaContext);
  if (!ctx) {
    throw new Error('useSiteMedia must be used within a SiteMediaProvider');
  }
  return ctx;
};
