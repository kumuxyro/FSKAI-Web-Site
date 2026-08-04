import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { isMongoConnected } from '../config/mongodb.js';
import { Member } from '../models/Member.js';

export const getMembers = async (req: Request, res: Response) => {
  try {
    const { search, status, page, limit, sortBy, sortOrder } = req.query;
    const result = await dataStore.find('members.json', {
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
      error: error.message || 'Failed to fetch members.',
    });
  }
};

export const getMemberById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const member = await dataStore.findById('members.json', id);
    if (!member) {
      return res.status(404).json({
        success: false,
        error: 'Member or Application not found.',
      });
    }
    return res.status(200).json({
      success: true,
      data: member,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Error fetching member.',
    });
  }
};

export const createMember = async (req: Request, res: Response) => {
  try {
    const { fullName, email, phone, preferredBranch, program } = req.body;

    if (!fullName || !fullName.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Full name is required.',
      });
    }

    if (!phone || !phone.trim()) {
      return res.status(400).json({
        success: false,
        error: 'Phone number is required.',
      });
    }

    const cleanEmail = email ? email.trim().toLowerCase() : '';

    // Check for duplicate active email if provided
    if (cleanEmail && isMongoConnected()) {
      const existing = await (Member as any).findOne({ email: cleanEmail, status: { $ne: 'rejected' } });
      if (existing) {
        return res.status(400).json({
          success: false,
          error: 'An application or member record already exists with this email address.',
        });
      }
    }

    const newMember = await dataStore.create('members.json', {
      fullName: fullName.trim(),
      email: cleanEmail,
      phone: phone.trim(),
      division: req.body.division || 'Junior Karate',
      goals: req.body.goals || '',
      age: req.body.age ? Number(req.body.age) : 18,
      beltRank: req.body.beltRank || 'White Belt',
      preferredBranch: preferredBranch || 'Central Honbu Dojo, Chennai',
      program: program || 'Shotokan Karate Beginners',
      status: req.body.status || 'pending',
      experienceYears: req.body.experienceYears ? Number(req.body.experienceYears) : 0,
      notes: req.body.notes || '',
    });

    return res.status(201).json({
      success: true,
      message: 'Membership application submitted successfully.',
      data: newMember,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to create member.',
    });
  }
};

export const updateMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const updated = await dataStore.update('members.json', id, req.body);
    if (!updated) {
      return res.status(404).json({
        success: false,
        error: 'Member or Application not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Member updated successfully.',
      data: updated,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to update member.',
    });
  }
};

export const deleteMember = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const deleted = await dataStore.delete('members.json', id);
    if (!deleted) {
      return res.status(404).json({
        success: false,
        error: 'Member record not found.',
      });
    }
    return res.status(200).json({
      success: true,
      message: 'Member deleted successfully.',
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to delete member.',
    });
  }
};
