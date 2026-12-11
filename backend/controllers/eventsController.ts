import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { recordActivityLog } from '../utils/activityLogger.js';

export const getEvents = async (req: Request, res: Response) => {
  try {
    const { search, category, status, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('events.json', {
      search: typeof search === 'string' ? search : undefined,
      category: typeof category === 'string' ? category : undefined,
      status: typeof status === 'string' ? status : undefined,
      page: page ? parseInt(String(page), 10) : 1,
      limit: limit ? parseInt(String(limit), 10) : 10,
      sortBy: typeof sortBy === 'string' ? sortBy : 'date',
      sortOrder: sortOrder === 'desc' ? 'desc' : 'asc',
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch events.',
    });
  }
};

export const getPublicEvents = async (req: Request, res: Response) => {
  try {
    const { search, category, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('events.json', {
      search: typeof search === 'string' ? search : undefined,
      category: typeof category === 'string' ? category : undefined,
      excludeStatuses: ['draft', 'archived', 'unpublished'],
      page: page ? parseInt(String(page), 10) : 1,
      limit: Math.min(100, limit ? parseInt(String(limit), 10) : 50),
      sortBy: typeof sortBy === 'string' ? sortBy : 'date',
      sortOrder: sortOrder === 'desc' ? 'desc' : 'asc',
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: 'Failed to fetch public events.',
    });
  }
};

export const getEventById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const event = await dataStore.findById('events.json', id);
    if (!event) {
      return res.status(404).json({ success: false, error: 'Event not found.' });
    }
    return res.status(200).json({ success: true, data: event });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const createEvent = async (req: Request, res: Response) => {
  try {
    const { title, category, date, time, location, description, imageUrl, maxCapacity } = req.body;

    if (!title || !date || !location) {
      return res.status(400).json({
        success: false,
        error: 'Event title, date, and location are required.',
      });
    }

    const newEvent = await dataStore.create('events.json', {
      title,
      category: category || 'tournament',
      date,
      time: time || '09:00 AM - 05:00 PM',
      location,
      description: description || '',
      imageUrl: imageUrl || 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
      registeredCount: 0,
      maxCapacity: maxCapacity ? Number(maxCapacity) : 200,
      status: req.body.status || 'upcoming',
    });

    await recordActivityLog({
      actionType: 'CREATE',
      module: 'Events',
      description: `Created event "${title}" scheduled for ${date}`,
      affectedRecordId: newEvent.id,
      newValue: newEvent,
      req,
    });

    return res.status(201).json({
      success: true,
      message: 'Event created successfully.',
      data: newEvent,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to create event.',
    });
  }
};

export const updateEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldEvent = await dataStore.findById<any>('events.json', id);
    const updated = await dataStore.update('events.json', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Event not found.' });
    }

    await recordActivityLog({
      actionType: req.body.status && req.body.status !== oldEvent?.status ? 'Publish Event' : 'UPDATE',
      module: 'Events',
      description: `Updated event "${updated.title || oldEvent?.title || id}"`,
      affectedRecordId: id,
      oldValue: oldEvent,
      newValue: updated,
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Event updated successfully.',
      data: updated,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteEvent = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const oldEvent = await dataStore.findById<any>('events.json', id);
    const deleted = await dataStore.delete('events.json', id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Event not found.' });
    }

    await recordActivityLog({
      actionType: 'DELETE',
      module: 'Events',
      description: `Deleted event "${oldEvent?.title || id}"`,
      affectedRecordId: id,
      oldValue: oldEvent,
      req,
    });

    return res.status(200).json({
      success: true,
      message: 'Event deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
