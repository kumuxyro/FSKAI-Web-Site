import { Response } from 'express';

export type AdmissionRealtimeEventType =
  | 'admission:created'
  | 'admission:updated'
  | 'admission:deleted';

export interface AdmissionRealtimePayload {
  event: AdmissionRealtimeEventType;
  id?: string;
  applicationId?: string;
  status?: string;
  application?: Record<string, any>;
  revision: number;
  timestamp: string;
}

class AdmissionsRealtimeBus {
  private clients = new Set<Response>();
  private revision = Date.now();

  public getRevision(): number {
    return this.revision;
  }

  public addClient(res: Response): () => void {
    this.clients.add(res);

    this.writeEvent(res, 'connected', {
      revision: this.revision,
      timestamp: new Date().toISOString(),
    });

    const heartbeat = setInterval(() => {
      try {
        res.write(': keepalive\n\n');
      } catch {
        this.clients.delete(res);
        clearInterval(heartbeat);
      }
    }, 25000);

    return () => {
      clearInterval(heartbeat);
      this.clients.delete(res);
    };
  }

  public broadcast(
    event: AdmissionRealtimeEventType,
    meta: {
      id?: string;
      applicationId?: string;
      status?: string;
      application?: Record<string, any>;
    } = {}
  ): number {
    this.revision = Date.now();
    const payload: AdmissionRealtimePayload = {
      event,
      id: meta.id,
      applicationId: meta.applicationId,
      status: meta.status,
      application: meta.application,
      revision: this.revision,
      timestamp: new Date().toISOString(),
    };

    for (const client of Array.from(this.clients)) {
      try {
        this.writeEvent(client, event, payload);
      } catch {
        this.clients.delete(client);
      }
    }

    return this.revision;
  }

  private writeEvent(res: Response, eventName: string, data: unknown) {
    res.write(`event: ${eventName}\n`);
    res.write(`data: ${JSON.stringify(data)}\n\n`);
  }
}

export const admissionsRealtimeBus = new AdmissionsRealtimeBus();
