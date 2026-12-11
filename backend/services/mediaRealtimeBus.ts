import { Response } from 'express';

export interface MediaRealtimePayload {
  event:
    | 'media:uploaded'
    | 'media:replaced'
    | 'media:updated'
    | 'media:assigned'
    | 'media:reordered'
    | 'media:deleted';
  mediaId?: string;
  affectedSlots?: string[];
  revision: number;
  timestamp: string;
}

class MediaRealtimeBus {
  private clients = new Set<Response>();
  private revision = Date.now();

  public getRevision(): number {
    return this.revision;
  }

  public addClient(res: Response): () => void {
    this.clients.add(res);

    // Send initial handshake event with current media revision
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
    event: MediaRealtimePayload['event'],
    meta: { mediaId?: string; affectedSlots?: string[] } = {}
  ): number {
    this.revision = Date.now();
    const payload: MediaRealtimePayload = {
      event,
      mediaId: meta.mediaId,
      affectedSlots: meta.affectedSlots || [],
      revision: this.revision,
      timestamp: new Date().toISOString(),
    };

    for (const client of Array.from(this.clients)) {
      try {
        this.writeEvent(client, 'media:update', payload);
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

export const mediaRealtimeBus = new MediaRealtimeBus();
