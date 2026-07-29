import { Request, Response } from 'express';

export const getAcademyInfo = (req: Request, res: Response) => {
  res.json({
    name: 'Funakoshi Shotokan Karate Association International',
    shortName: 'FSKAI',
    masterName: 'Sensei Sunil Gavaskar',
    title: 'President & Chief Instructor',
    founded: 1998,
    motto: 'Character, Sincerity, Effort, Etiquette, Self-Control',
    contact: {
      phone: '+91 98200 12345',
      email: 'info@fskai-karate.com',
      address: 'Central Hombu Dojo, Mumbai, Maharashtra, India',
    },
    statistics: {
      dojosCount: 45,
      activeStudents: 12500,
      blackBeltsTrained: 850,
      nationalChampionships: 28,
    },
  });
};

export const registerTrial = (req: Request, res: Response) => {
  const { fullName, email, phone, location, program } = req.body;

  if (!fullName || !phone) {
    return res.status(400).json({
      success: false,
      error: 'Full name and contact phone number are required fields.',
    });
  }

  const registrationId = `FSKAI-${Date.now().toString().slice(-6)}`;

  return res.status(200).json({
    success: true,
    message: `Thank you ${fullName}! Your trial registration for ${program || 'Shotokan Karate'} at ${location || 'Central Hombu Dojo'} has been confirmed.`,
    registrationId,
    details: {
      fullName,
      email,
      phone,
      location: location || 'Central Hombu Dojo',
      program: program || 'Shotokan Karate Beginners',
      createdAt: new Date().toISOString(),
    },
  });
};

export const subscribeNewsletter = (req: Request, res: Response) => {
  const { email } = req.body;

  if (!email || !email.includes('@')) {
    return res.status(400).json({
      success: false,
      error: 'Please provide a valid email address.',
    });
  }

  return res.status(200).json({
    success: true,
    message: 'Successfully subscribed to FSKAI Official Gazette & Event Updates.',
  });
};
