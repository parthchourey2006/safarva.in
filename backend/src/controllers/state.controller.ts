import { Request, Response } from 'express';
import State from '../models/State';

// Get all states (Public)
export const getAllStates = async (req: Request, res: Response): Promise<void> => {
  try {
    const states = await State.find({ isActive: true }, { _id: 0 }).sort({ name: 1 });
    res.json({ states });
  } catch (error: any) {
    console.error('Get states error:', error);
    res.status(500).json({ error: 'Failed to fetch states' });
  }
};

// Get single state by slug (Public)
export const getStateBySlug = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const state = await State.findOne({ slug, isActive: true }, { _id: 0 });
    
    if (!state) {
      res.status(404).json({ error: 'State not found' });
      return;
    }
    
    res.json({ state });
  } catch (error: any) {
    console.error('Get state error:', error);
    res.status(500).json({ error: 'Failed to fetch state' });
  }
};

// Create state (Admin only - will add auth later)
export const createState = async (req: Request, res: Response): Promise<void> => {
  try {
    const { name, slug, description, bannerImage } = req.body;

    // Check if state exists
    const existingState = await State.findOne({ $or: [{ slug }, { name }] });
    if (existingState) {
      res.status(400).json({ error: 'State with this name or slug already exists' });
      return;
    }

    const state = await State.create({
      name,
      slug,
      description,
      bannerImage,
      isActive: true
    });

    const stateData = await State.findOne({ slug: state.slug }, { _id: 0 });
    res.status(201).json({ message: 'State created successfully', state: stateData });
  } catch (error: any) {
    console.error('Create state error:', error);
    res.status(500).json({ error: 'Failed to create state' });
  }
};

// Update state (Admin only)
export const updateState = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;
    const updates = req.body;

    const state = await State.findOneAndUpdate(
      { slug },
      { $set: updates },
      { new: true, projection: { _id: 0 } }
    );

    if (!state) {
      res.status(404).json({ error: 'State not found' });
      return;
    }

    res.json({ message: 'State updated successfully', state });
  } catch (error: any) {
    console.error('Update state error:', error);
    res.status(500).json({ error: 'Failed to update state' });
  }
};

// Delete state (Admin only)
export const deleteState = async (req: Request, res: Response): Promise<void> => {
  try {
    const { slug } = req.params;

    const state = await State.findOneAndUpdate(
      { slug },
      { $set: { isActive: false } },
      { new: true, projection: { _id: 0 } }
    );

    if (!state) {
      res.status(404).json({ error: 'State not found' });
      return;
    }

    res.json({ message: 'State deleted successfully' });
  } catch (error: any) {
    console.error('Delete state error:', error);
    res.status(500).json({ error: 'Failed to delete state' });
  }
};
