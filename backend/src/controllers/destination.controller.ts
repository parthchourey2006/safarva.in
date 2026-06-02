import { Request, Response } from 'express';
import Destination from '../models/Destination';
import State from '../models/State';

// Get all destinations (Public)
export const getAllDestinations = async (req: Request, res: Response): Promise<void> => {
  try {
    const { state, category } = req.query;
    const filter: any = { isActive: true };

    if (state) {
      const stateDoc = await State.findOne({ slug: state as string });
      if (stateDoc) {
        filter.state = stateDoc._id;
      }
    }

    if (category) {
      filter.categories = category as string;
    }

    const destinations = await Destination.find(filter, { _id: 0 })
      .populate('state', 'name slug -_id')
      .sort({ name: 1 });

    res.json({ destinations });
  } catch (error: any) {
    console.error('Get destinations error:', error);
    res.status(500).json({ error: 'Failed to fetch destinations' });
  }
};

// Get single destination by slug (Public)
export const getDestinationBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const destination = await Destination.findOne({ slug, isActive: true }, { _id: 0 })
      .populate('state', 'name slug description -_id');

    if (!destination) {
      res.status(404).json({ error: 'Destination not found' });
      return;
    }

    res.json({ destination });
  } catch (error: any) {
    console.error('Get destination error:', error);
    res.status(500).json({ error: 'Failed to fetch destination' });
  }
};

// Get featured destinations (Public)
export const getFeaturedDestinations = async (req: Request, res: Response): Promise<void> => {
  try {
    const destinations = await Destination.find(
      { isActive: true, categories: 'Popular' },
      { _id: 0 }
    )
      .populate('state', 'name slug -_id')
      .limit(6);

    res.json({ destinations });
  } catch (error: any) {
    console.error('Get featured destinations error:', error);
    res.status(500).json({ error: 'Failed to fetch featured destinations' });
  }
};

// Create destination (Admin only)
export const createDestination = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      name,
      slug,
      stateSlug,
      description,
      images,
      bestTimeToVisit,
      activities,
      attractions,
      travelTips,
      categories
    } = req.body;

    // Find state by slug
    const state = await State.findOne({ slug: stateSlug });
    if (!state) {
      res.status(404).json({ error: 'State not found' });
      return;
    }

    // Check if destination exists
    const existingDestination = await Destination.findOne({ slug });
    if (existingDestination) {
      res.status(400).json({ error: 'Destination with this slug already exists' });
      return;
    }

    const destination = await Destination.create({
      name,
      slug,
      state: state._id,
      description,
      images: images || [],
      bestTimeToVisit,
      activities: activities || [],
      attractions: attractions || [],
      travelTips,
      categories: categories || [],
      isActive: true
    });

    const destinationData = await Destination.findOne(
      { slug: destination.slug },
      { _id: 0 }
    ).populate('state', 'name slug -_id');

    res.status(201).json({
      message: 'Destination created successfully',
      destination: destinationData
    });
  } catch (error: any) {
    console.error('Create destination error:', error);
    res.status(500).json({ error: 'Failed to create destination' });
  }
};

// Update destination (Admin only)
export const updateDestination = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const updates = req.body;

    // If stateSlug is provided, convert to state ObjectId
    if (updates.stateSlug) {
      const state = await State.findOne({ slug: updates.stateSlug });
      if (!state) {
        res.status(404).json({ error: 'State not found' });
        return;
      }
      updates.state = state._id;
      delete updates.stateSlug;
    }

    const destination = await Destination.findOneAndUpdate(
      { slug },
      { $set: updates },
      { new: true, projection: { _id: 0 } }
    ).populate('state', 'name slug -_id');

    if (!destination) {
      res.status(404).json({ error: 'Destination not found' });
      return;
    }

    res.json({ message: 'Destination updated successfully', destination });
  } catch (error: any) {
    console.error('Update destination error:', error);
    res.status(500).json({ error: 'Failed to update destination' });
  }
};

// Delete destination (Admin only)
export const deleteDestination = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const destination = await Destination.findOneAndUpdate(
      { slug },
      { $set: { isActive: false } },
      { new: true, projection: { _id: 0 } }
    );

    if (!destination) {
      res.status(404).json({ error: 'Destination not found' });
      return;
    }

    res.json({ message: 'Destination deleted successfully' });
  } catch (error: any) {
    console.error('Delete destination error:', error);
    res.status(500).json({ error: 'Failed to delete destination' });
  }
};
