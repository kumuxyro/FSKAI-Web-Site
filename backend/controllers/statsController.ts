import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { getMongoStatus } from '../config/mongodb.js';
import { getAdmissionStatsSummary } from './admissionsController.js';

export const getDashboardStats = async (_req: Request, res: Response) => {
  try {
    const [
      admissionSummary,
      totalMembers,
      pendingMembers,
      approvedMembers,
      totalEvents,
      upcomingEvents,
      totalGallery,
      totalAnnouncements,
      publishedAnnouncements,
      totalContacts,
      newContacts,
      recentApplications,
      recentContacts,
    ] = await Promise.all([
      getAdmissionStatsSummary(6),
      dataStore.count('members.json'),
      dataStore.count('members.json', 'pending'),
      dataStore.count('members.json', 'approved'),
      dataStore.count('events.json'),
      dataStore.count('events.json', 'upcoming'),
      dataStore.count('gallery.json'),
      dataStore.count('announcements.json'),
      dataStore.count('announcements.json', 'published'),
      dataStore.count('contacts.json'),
      dataStore.count('contacts.json', 'new'),
      dataStore.find('members.json', { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' }),
      dataStore.find('contacts.json', { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' }),
    ]);

    const mongo = getMongoStatus();

    return res.status(200).json({
      success: true,
      database: mongo.mode,
      databaseReason: mongo.reason,
      stats: {
        admissions: admissionSummary.stats,
        members: {
          total: totalMembers,
          pending: pendingMembers,
          approved: approvedMembers,
        },
        events: {
          total: totalEvents,
          upcoming: upcomingEvents,
        },
        gallery: {
          total: totalGallery,
        },
        announcements: {
          total: totalAnnouncements,
          published: publishedAnnouncements,
        },
        contacts: {
          total: totalContacts,
          new: newContacts,
        },
      },
      recentAdmissions: admissionSummary.recentAdmissions,
      recentApplications: recentApplications.data,
      recentContacts: recentContacts.data,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      error: error.message || 'Failed to generate dashboard statistics.',
    });
  }
};
