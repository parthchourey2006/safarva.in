import { Request, Response } from 'express';
import Package from '../models/Package';
import Destination from '../models/Destination';

// Public: List packages (optionally filtered by destinationSlug or featured)
export const listPackages = async (req: Request, res: Response): Promise<void> => {
  try {
    const { destination, featured } = req.query;
    const filter: Record<string, unknown> = { isActive: true };

    if (destination && typeof destination === 'string') {
      const dest = await Destination.findOne({ slug: destination });
      if (dest) filter.destination = dest._id;
      else {
        res.json({ packages: [] });
        return;
      }
    }
    if (featured === 'true') filter.isFeatured = true;

    const packages = await Package.find(filter)
      .populate('destination', 'name slug')
      .sort({ createdAt: -1 });

    res.json({ packages });
  } catch (error: unknown) {
    console.error('List packages error:', error);
    res.status(500).json({ error: 'Failed to fetch packages' });
  }
};

// Public: Single package by slug
export const getPackageBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const pkg = await Package.findOne({ slug, isActive: true }).populate(
      'destination',
      'name slug state'
    );
    if (!pkg) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    res.json({ package: pkg });
  } catch (error: unknown) {
    console.error('Get package error:', error);
    res.status(500).json({ error: 'Failed to fetch package' });
  }
};

// Admin: Create
export const createPackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { destinationSlug, slug } = req.body;
    if (!destinationSlug) {
      res.status(400).json({ error: 'destinationSlug is required' });
      return;
    }
    const destination = await Destination.findOne({ slug: destinationSlug });
    if (!destination) {
      res.status(404).json({ error: 'Destination not found' });
      return;
    }
    const exists = await Package.findOne({ slug });
    if (exists) {
      res.status(400).json({ error: 'Package with this slug already exists' });
      return;
    }

    const pkg = await Package.create({
      ...req.body,
      destination: destination._id,
      isActive: true,
    });

    res.status(201).json({ message: 'Package created', package: pkg });
  } catch (error: unknown) {
    console.error('Create package error:', error);
    res.status(500).json({ error: 'Failed to create package' });
  }
};

// Admin: Update
export const updatePackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const updates = { ...req.body };
    if (updates.destinationSlug) {
      const destination = await Destination.findOne({ slug: updates.destinationSlug });
      if (!destination) {
        res.status(404).json({ error: 'Destination not found' });
        return;
      }
      updates.destination = destination._id;
      delete updates.destinationSlug;
    }
    const pkg = await Package.findOneAndUpdate({ slug }, { $set: updates }, { new: true });
    if (!pkg) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    res.json({ message: 'Package updated', package: pkg });
  } catch (error: unknown) {
    console.error('Update package error:', error);
    res.status(500).json({ error: 'Failed to update package' });
  }
};

// Admin: Delete (soft) - also clear the slug so it can be reused
export const deletePackage = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const pkg = await Package.findOneAndUpdate(
      { slug },
      { $set: { isActive: false, slug: `${slug}-deleted-${Date.now()}` } },
      { new: true }
    );
    if (!pkg) {
      res.status(404).json({ error: 'Package not found' });
      return;
    }
    res.json({ message: 'Package deleted' });
  } catch (error: unknown) {
    console.error('Delete package error:', error);
    res.status(500).json({ error: 'Failed to delete package' });
  }
};

// Admin: list all incl inactive
export const adminListPackages = async (_req: Request, res: Response): Promise<void> => {
  try {
    const packages = await Package.find({})
      .populate('destination', 'name slug')
      .sort({ createdAt: -1 });
    res.json({ packages });
  } catch (error: unknown) {
    console.error('Admin list packages error:', error);
    res.status(500).json({ error: 'Failed to fetch packages' });
  }
};
