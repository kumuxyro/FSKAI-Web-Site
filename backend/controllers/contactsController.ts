import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';

export const getContacts = async (req: Request, res: Response) => {
  try {
    const { search, status, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('contacts.json', {
      search: search as string,
      status: status as string,
      page: page ? parseInt(page as string, 10) : 1,
      limit: limit ? parseInt(limit as string, 10) : 10,
      sortBy: (sortBy as string) || 'createdAt',
      sortOrder: (sortOrder as 'asc' | 'desc') || 'desc',
    });

    return res.status(200).json({
      success: true,
      ...result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to fetch contact inquiries.',
    });
  }
};

export const createContact = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, subject, message, type } = req.body;

    if (!fullName || !message) {
      return res.status(400).json({
        success: false,
        error: 'Full name and message are required.',
      });
    }

    const newContact = await dataStore.create('contacts.json', {
      fullName,
      email: email || '',
      phone: phone || '',
      subject: subject || 'General Inquiry',
      message,
      type: type || 'General Inquiry',
      status: 'new',
    });

    return res.status(201).json({
      success: true,
      message: 'Contact inquiry received successfully.',
      data: newContact,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to submit contact request.',
    });
  }
};

export const updateContact = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await dataStore.update('contacts.json', id, req.body);
    if (!updated) {
      return res.status(404).json({ success: false, error: 'Contact request not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Contact status updated.',
      data: updated,
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};

export const deleteContact = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await dataStore.delete('contacts.json', id);
    if (!deleted) {
      return res.status(404).json({ success: false, error: 'Contact request not found.' });
    }
    return res.status(200).json({
      success: true,
      message: 'Contact request deleted.',
    });
  } catch (error: any) {
    return res.status(500).json({ success: false, error: error.message });
  }
};
