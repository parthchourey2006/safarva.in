import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Popover, PopoverContent, PopoverTrigger } from '../components/ui/popover';
import { Calendar } from '../components/ui/calendar';
import { Badge } from '../components/ui/badge';
import { Calendar as CalendarIcon, Users, MapPin, Send, X } from 'lucide-react';
import { toast } from 'sonner';
import { cn } from '../lib/utils';

const PlanTrip = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [currentDestination, setCurrentDestination] = useState('');
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    travelDates: null,
    travellers: '',
    budget: '',
    tripType: '',
    hotelPreference: '',
    transportation: '',
    specialRequirements: ''
  });

  const suggestedDestinations = [
    'Kedarnath', 'Varanasi', 'Tirupati', 'Ayodhya', 'Rishikesh', 
    'Haridwar', 'Amritsar', 'Goa', 'Manali', 'Shimla', 'Jaipur', 
    'Udaipur', 'Kerala', 'Ladakh', 'Darjeeling'
  ];

  const handleAddDestination = () => {
    if (currentDestination.trim() && !destinations.includes(currentDestination.trim())) {
      setDestinations([...destinations, currentDestination.trim()]);
      setCurrentDestination('');
    }
  };

  const handleRemoveDestination = (dest) => {
    setDestinations(destinations.filter(d => d !== dest));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.fullName || !formData.phone || destinations.length === 0) {
      toast.error('Please fill in all required fields and add at least one destination');
      return;
    }

    // Format dates for storage
    const formattedDates = formData.travelDates?.from
      ? `${format(formData.travelDates.from, 'dd MMM yyyy')}${formData.travelDates.to ? ` to ${format(formData.travelDates.to, 'dd MMM yyyy')}` : ''}`
      : '';

    // Store in localStorage for demo
    const existingLeads = JSON.parse(localStorage.getItem('tripLeads') || '[]');
    existingLeads.push({
      ...formData,
      destinations: destinations.join(', '),
      travelDates: formattedDates,
      id: Date.now(),
      submittedOn: new Date().toISOString().split('T')[0],
      status: 'Pending'
    });
    localStorage.setItem('tripLeads', JSON.stringify(existingLeads));

    toast.success('Thank you! Our team will contact you soon.');
    
    // Reset form
    setFormData({
      fullName: '',
      phone: '',
      travelDates: null,
      travellers: '',
      budget: '',
      tripType: '',
      hotelPreference: '',
      transportation: '',
      specialRequirements: ''
    });
    setDestinations([]);
    setCurrentDestination('');

    // Navigate to home after 2 seconds
    setTimeout(() => navigate('/'), 2000);
  };

  const handleChange = (field, value) => {
    setFormData(prev => {
      const newData = { ...prev, [field]: value };
      
      // Reset trip type if travellers changes and it's not 2
      if (field === 'travellers' && value !== '2' && prev.tripType === 'Honeymoon') {
        newData.tripType = '';
      }
      
      return newData;
    });
  };

  // Check if honeymoon option should be available
  const showHoneymoonOption = formData.travellers === '2';

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <WhatsAppButton />

      <div className="pt-24 pb-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Start Your Journey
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
                  
                  {/* Destinations */}
                  <div className="space-y-2">
                    <Label htmlFor="destination">Destinations * (Add one or more)</Label>
                    <div className="flex gap-2">
                      <Input
                        id="destination"
                        placeholder="Type destination or select from suggestions"
                        value={currentDestination}
                        onChange={(e) => setCurrentDestination(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddDestination();
                          }
                        }}
                        list="destination-suggestions"
                      />
                      <datalist id="destination-suggestions">
                        {suggestedDestinations.map((dest, idx) => (
                          <option key={idx} value={dest} />
                        ))}
                      </datalist>
                      <Button type="button" onClick={handleAddDestination} className="bg-teal-600 hover:bg-teal-700">
                        Add
                      </Button>
                    </div>
                    
                    {/* Display added destinations */}
                    {destinations.length > 0 && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        {destinations.map((dest, idx) => (
                          <Badge key={idx} className="bg-teal-100 text-teal-700 hover:bg-teal-200 px-3 py-1">
                            {dest}
                            <button
                              type="button"
                              onClick={() => handleRemoveDestination(dest)}
                              className="ml-2 hover:text-teal-900"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label>Travel Dates</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className={cn(
                              "w-full justify-start text-left font-normal",
                              !formData.travelDates && "text-muted-foreground"
                            )}
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.travelDates?.from ? (
                              formData.travelDates.to ? (
                                <>
                                  {format(formData.travelDates.from, "LLL dd, y")} -{" "}
                                  {format(formData.travelDates.to, "LLL dd, y")}
                                </>
                              ) : (
                                format(formData.travelDates.from, "LLL dd, y")
                              )
                            ) : (
                              <span>Pick your travel dates</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                          <Calendar
                            initialFocus
                            mode="range"
                            defaultMonth={formData.travelDates?.from}
                            selected={formData.travelDates}
                            onSelect={(dates) => handleChange('travelDates', dates)}
                            numberOfMonths={2}
                          />
                        </PopoverContent>
                      </Popover>
                    </div>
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

                {/* Preferences */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                    <CalendarIcon className="h-5 w-5 mr-2 text-teal-600" />
                    Preferences
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="tripType">Trip Type</Label>
                      <Select onValueChange={(value) => handleChange('tripType', value)} value={formData.tripType}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select type" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Family">Family</SelectItem>
                          <SelectItem value="Friends">Friends</SelectItem>
                          <SelectItem value="Spiritual">Spiritual</SelectItem>
                          <SelectItem value="Adventure">Adventure</SelectItem>
                          {showHoneymoonOption && (
                            <SelectItem value="Honeymoon">Honeymoon</SelectItem>
                          )}
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="hotelPreference">Hotel Preference</Label>
                      <Select onValueChange={(value) => handleChange('hotelPreference', value)} value={formData.hotelPreference}>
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
                      <Select onValueChange={(value) => handleChange('transportation', value)} value={formData.transportation}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select mode" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Bus">Bus</SelectItem>
                          <SelectItem value="Train">Train</SelectItem>
                          <SelectItem value="Flight">Flight</SelectItem>
                          <SelectItem value="Cab">Cab</SelectItem>
                          <SelectItem value="Mixed">Mixed</SelectItem>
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
