import { Request, Response } from 'express';
import SiteSettings from '../models/SiteSettings';

const ALLOWED_FIELDS = [
  'brandName',
  'aboutText',
  'copyrightText',
  'contactPhone',
  'contactEmail',
  'contactAddress',
  'facebookUrl',
  'twitterUrl',
  'instagramUrl',
];

/** Find-or-create the singleton settings document. */
const getOrCreateSettings = async () => {
  let settings = await SiteSettings.findOne({});
  if (!settings) {
    settings = await SiteSettings.create({});
  }
  return settings;
};

// Public: read current settings (used by the public footer)
export const getSettings = async (_req: Request, res: Response): Promise<void> => {
  try {
    const settings = await getOrCreateSettings();
    res.json({ settings });
  } catch (error: unknown) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Failed to fetch settings' });
  }
};

// Admin: update settings (whitelisted fields only)
export const updateSettings = async (req: Request, res: Response): Promise<void> => {
  try {
    const updates: Record<string, unknown> = {};
    for (const key of ALLOWED_FIELDS) {
      if (key in req.body) updates[key] = req.body[key];
    }
    const settings = await getOrCreateSettings();
    Object.assign(settings, updates);
    await settings.save();
    res.json({ message: 'Settings updated', settings });
  } catch (error: unknown) {
    console.error('Update settings error:', error);
    res.status(500).json({ error: 'Failed to update settings' });
  }
};
