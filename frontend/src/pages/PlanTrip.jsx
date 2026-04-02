import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Calendar, Users, MapPin, IndianRupee, Send } from 'lucide-react';
import { toast } from 'sonner';

const PlanTrip = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    destination: '',
    travelDates: '',
    travellers: '',
    budget: '',
    tripType: '',
    hotelPreference: '',
    transportation: '',
    specialRequirements: ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.phone || !formData.destination) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Store in localStorage for demo
    const existingLeads = JSON.parse(localStorage.getItem('tripLeads') || '[]');
    existingLeads.push({
      ...formData,
      id: Date.now(),
      submittedOn: new Date().toISOString(),
      status: 'Pending'
    });
    localStorage.setItem('tripLeads', JSON.stringify(existingLeads));

    toast.success('Thank you! We will contact you soon.');
    
    // Reset form
    setFormData({
      fullName: '',
      phone: '',
      destination: '',
      travelDates: '',
      travellers: '',
      budget: '',
      tripType: '',
      hotelPreference: '',
      transportation: '',
      specialRequirements: ''
    });

    // Navigate to home after 2 seconds
    setTimeout(() => navigate('/'), 2000);
  };

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <WhatsAppButton />

      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Plan Your Dream Trip
            </h1>
            <p className="text-lg text-gray-600">
              Fill in your details and we'll create a customized package just for you
            </p>
          </div>

          {/* Form Card */}
          <Card className="shadow-xl border-none">
            <CardHeader className="bg-gradient-to-r from-teal-50 to-blue-50">
              <CardTitle className="text-2xl">Trip Planning Form</CardTitle>
              <CardDescription>
                All fields marked with * are required
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Personal Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Users className="h-5 w-5 mr-2 text-teal-600" />
                    Personal Information
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="fullName">Full Name *</Label>
                      <Input
                        id="fullName"
                        placeholder="Enter your full name"
                        value={formData.fullName}
                        onChange={(e) => handleChange('fullName', e.target.value)}
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.phone}
                        onChange={(e) => handleChange('phone', e.target.value)}
                        required
                      />
                    </div>
                  </div>
                </div>

                {/* Trip Details */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <MapPin className="h-5 w-5 mr-2 text-teal-600" />
                    Trip Details
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="destination">Destination *</Label>
                      <Select onValueChange={(value) => handleChange('destination', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select destination" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Kedarnath">Kedarnath</SelectItem>
                          <SelectItem value="Varanasi">Varanasi</SelectItem>
                          <SelectItem value="Tirupati">Tirupati</SelectItem>
                          <SelectItem value="Ayodhya">Ayodhya</SelectItem>
                          <SelectItem value="Rishikesh">Rishikesh</SelectItem>
                          <SelectItem value="Haridwar">Haridwar</SelectItem>
                          <SelectItem value="Amritsar">Amritsar</SelectItem>
                          <SelectItem value="Other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="travelDates">Travel Dates</Label>
                      <Input
                        id="travelDates"
                        type="text"
                        placeholder="e.g., 15 May - 18 May 2025"
                        value={formData.travelDates}
                        onChange={(e) => handleChange('travelDates', e.target.value)}
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="travellers">Number of Travellers</Label>
                      <Input
                        id="travellers"
                        type="number"
                        min="1"
                        placeholder="e.g., 4"
                        value={formData.travellers}
                        onChange={(e) => handleChange('travellers', e.target.value)}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget (₹)</Label>
                      <Input
                        id="budget"
                        type="text"
                        placeholder="e.g., 25000"
                        value={formData.budget}
                        onChange={(e) => handleChange('budget', e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Preferences */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <Calendar className="h-5 w-5 mr-2 text-teal-600" />
                    Preferences
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tripType">Trip Type</Label>
                      <Select onValueChange={(value) => handleChange('tripType', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Family">Family</SelectItem>
                          <SelectItem value="Friends">Friends</SelectItem>
                          <SelectItem value="Spiritual">Spiritual</SelectItem>
                          <SelectItem value="Adventure">Adventure</SelectItem>
                          <SelectItem value="Honeymoon">Honeymoon</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hotelPreference">Hotel Preference</Label>
                      <Select onValueChange={(value) => handleChange('hotelPreference', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select hotel" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Budget">Budget</SelectItem>
                          <SelectItem value="Standard">Standard</SelectItem>
                          <SelectItem value="Luxury">Luxury</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="transportation">Transportation</Label>
                      <Select onValueChange={(value) => handleChange('transportation', value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bus">Bus</SelectItem>
                          <SelectItem value="Train">Train</SelectItem>
                          <SelectItem value="Flight">Flight</SelectItem>
                          <SelectItem value="Cab">Cab</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>

                {/* Special Requirements */}
                <div className="space-y-2">
                  <Label htmlFor="specialRequirements">Special Requirements</Label>
                  <Textarea
                    id="specialRequirements"
                    placeholder="Any special requests, dietary requirements, or accessibility needs..."
                    rows={4}
                    value={formData.specialRequirements}
                    onChange={(e) => handleChange('specialRequirements', e.target.value)}
                  />
                </div>

                {/* Submit Button */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <Button
                    type="submit"
                    size="lg"
                    className="flex-1 bg-gradient-to-r from-teal-600 to-teal-700 hover:from-teal-700 hover:to-teal-800 text-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Submit Trip Plan
                    <Send className="ml-2 h-5 w-5" />
                  </Button>
                  <Button
                    type="button"
                    size="lg"
                    variant="outline"
                    onClick={() => navigate('/')}
                    className="border-2 border-gray-300 hover:bg-gray-50"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PlanTrip;
