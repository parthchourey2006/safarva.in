import { Request, Response } from 'express';
import TripRequest from '../models/TripRequest';

// Public: Create a trip request (lead from "Plan My Trip" form)
export const createTripRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const {
      name,
      mobile,
      email,
      destinations,
      travelDates,
      numberOfTravelers,
      budget,
      tripType,
      hotelPreference,
      transportation,
      meal,
      specialRequirements,
    } = req.body;

    // Validation
    const requiredFields = {
      name,
      mobile,
      email,
      travelDates,
      numberOfTravelers,
      budget,
      tripType,
      hotelPreference,
      transportation,
      meal,
    };
    for (const [key, val] of Object.entries(requiredFields)) {
      if (!val || (typeof val === 'string' && !val.trim())) {
        res.status(400).json({ error: `Field "${key}" is required` });
        return;
      }
    }

    const cleanDestinations: string[] = Array.isArray(destinations)
      ? destinations.map((d: string) => (d || '').trim()).filter((d: string) => d.length > 0)
      : [];

    if (cleanDestinations.length === 0) {
      res.status(400).json({ error: 'At least one destination is required' });
      return;
    }

    const tripRequest = await TripRequest.create({
      name: name.trim(),
      mobile: mobile.trim(),
      email: email.trim().toLowerCase(),
      destinations: cleanDestinations,
      travelDates: travelDates.trim(),
      numberOfTravelers: String(numberOfTravelers).trim(),
      budget: budget.trim(),
      tripType,
      hotelPreference,
      transportation,
      meal,
      specialRequirements: (specialRequirements || '').trim(),
    });

    res.status(201).json({
      message: 'Trip request submitted successfully',
      id: tripRequest._id,
    });
  } catch (error: unknown) {
    console.error('Create trip request error:', error);
    res.status(500).json({ error: 'Failed to submit trip request' });
  }
};

// Admin: List all trip requests
export const listTripRequests = async (req: Request, res: Response): Promise<void> => {
  try {
    const { status } = req.query;
    const filter: Record<string, unknown> = {};
    if (status && typeof status === 'string') filter.status = status;

    const tripRequests = await TripRequest.find(filter).sort({ createdAt: -1 });
    res.json({ tripRequests });
  } catch (error: unknown) {
    console.error('List trip requests error:', error);
    res.status(500).json({ error: 'Failed to fetch trip requests' });
  }
};

// Admin: Get a single trip request
export const getTripRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const tripRequest = await TripRequest.findById(id);
    if (!tripRequest) {
      res.status(404).json({ error: 'Trip request not found' });
      return;
    }
    res.json({ tripRequest });
  } catch (error: unknown) {
    console.error('Get trip request error:', error);
    res.status(500).json({ error: 'Failed to fetch trip request' });
  }
};

// Admin: Update status / notes
export const updateTripRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const { status, adminNotes } = req.body;
    const updates: Record<string, unknown> = {};
    if (status) updates.status = status;
    if (adminNotes !== undefined) updates.adminNotes = adminNotes;

    const tripRequest = await TripRequest.findByIdAndUpdate(id, { $set: updates }, { new: true });
    if (!tripRequest) {
      res.status(404).json({ error: 'Trip request not found' });
      return;
    }
    res.json({ message: 'Trip request updated', tripRequest });
  } catch (error: unknown) {
    console.error('Update trip request error:', error);
    res.status(500).json({ error: 'Failed to update trip request' });
  }
};

// Admin: Delete a trip request
export const deleteTripRequest = async (req: Request, res: Response): Promise<void> => {
  try {
    const { id } = req.params;
    const tripRequest = await TripRequest.findByIdAndDelete(id);
    if (!tripRequest) {
      res.status(404).json({ error: 'Trip request not found' });
      return;
    }
    res.json({ message: 'Trip request deleted' });
  } catch (error: unknown) {
    console.error('Delete trip request error:', error);
    res.status(500).json({ error: 'Failed to delete trip request' });
  }
};

// Admin: Stats summary
export const tripRequestStats = async (_req: Request, res: Response): Promise<void> => {
  try {
    const [total, newCount, contacted, inProgress, closed] = await Promise.all([
      TripRequest.countDocuments({}),
      TripRequest.countDocuments({ status: 'new' }),
      TripRequest.countDocuments({ status: 'contacted' }),
      TripRequest.countDocuments({ status: 'in_progress' }),
      TripRequest.countDocuments({ status: 'closed' }),
    ]);
    res.json({ total, new: newCount, contacted, inProgress, closed });
  } catch (error: unknown) {
    console.error('Trip request stats error:', error);
    res.status(500).json({ error: 'Failed to fetch stats' });
  }
};
