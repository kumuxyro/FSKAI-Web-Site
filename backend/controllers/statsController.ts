import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';
import { isMongoConnected } from '../config/mongodb.js';

export const getDashboardStats = async (_req: Request, res: Response) => {
  try {
    const [
      totalAdmissions,
      newAdmissions,
      underReviewAdmissions,
      onHoldAdmissions,
      approvedAdmissions,
      rejectedAdmissions,
      contactedAdmissions,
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
      recentAdmissions,
      recentApplications,
      recentContacts,
    ] = await Promise.all([
      dataStore.count('admissions.json'),
      dataStore.count('admissions.json', 'NEW'),
      dataStore.count('admissions.json', 'UNDER REVIEW'),
      dataStore.count('admissions.json', 'ON HOLD'),
      dataStore.count('admissions.json', 'APPROVED'),
      dataStore.count('admissions.json', 'REJECTED'),
      dataStore.count('admissions.json', 'CONTACTED'),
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
      dataStore.find('admissions.json', { limit: 6, sortBy: 'submittedAt', sortOrder: 'desc' }),
      dataStore.find('members.json', { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' }),
      dataStore.find('contacts.json', { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' }),
    ]);

    return res.status(200).json({
      success: true,
      database: isMongoConnected() ? 'mongodb' : 'fallback',
      stats: {
        admissions: {
          total: totalAdmissions,
          new: newAdmissions,
          underReview: underReviewAdmissions,
          onHold: onHoldAdmissions,
          approved: approvedAdmissions,
          rejected: rejectedAdmissions,
          contacted: contactedAdmissions,
        },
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
      recentAdmissions: recentAdmissions.data,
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
