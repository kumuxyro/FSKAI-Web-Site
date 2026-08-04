import { Request, Response } from 'express';
import { dataStore } from '../store/jsonStore.js';

export const getDashboardStats = async (req: Request, res: Response) => {
  try {
    const totalMembers = await dataStore.count('members.json');
    const pendingMembers = await dataStore.count('members.json', 'pending');
    const approvedMembers = await dataStore.count('members.json', 'approved');

    const totalEvents = await dataStore.count('events.json');
    const upcomingEvents = await dataStore.count('events.json', 'upcoming');

    const totalGallery = await dataStore.count('gallery.json');
    const totalAnnouncements = await dataStore.count('announcements.json');
    const publishedAnnouncements = await dataStore.count('announcements.json', 'published');

    const totalContacts = await dataStore.count('contacts.json');
    const newContacts = await dataStore.count('contacts.json', 'new');

    const recentApplications = await dataStore.find('members.json', { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' });
    const recentContacts = await dataStore.find('contacts.json', { limit: 5, sortBy: 'createdAt', sortOrder: 'desc' });

    return res.status(200).json({
      success: true,
      stats: {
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
