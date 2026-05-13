import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Lock, BarChart3, Users, TrendingUp, Filter, Plus, Trash2, Edit, Package, Settings as SettingsIcon, MessageSquare, Star } from 'lucide-react';
import { toast } from 'sonner';

const Admin = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [leads, setLeads] = useState([]);
  const [packages, setPackages] = useState([]);
  const [feedbacks, setFeedbacks] = useState([]);
  const [filterStatus, setFilterStatus] = useState('All');
  const [isAddPackageOpen, setIsAddPackageOpen] = useState(false);
  const [settings, setSettings] = useState({
    phone: '+91 98765 43210',
    email: 'info@travelind.in',
    location: 'New Delhi, India',
    popularDestinations: ['Kedarnath', 'Varanasi', 'Tirupati', 'Ayodhya']
  });
  const [newPopularDest, setNewPopularDest] = useState('');
  const [newPackage, setNewPackage] = useState({
    name: '',
    destination: '',
    price: '',
    duration: '',
    image: '',
    description: '',
    includes: ''
  });

  useEffect(() => {
    if (isLoggedIn) {
      loadData();
    }
  }, [isLoggedIn]);

  const loadData = async () => {
    // Load leads from localStorage
    const storedLeads = JSON.parse(localStorage.getItem('tripLeads') || '[]');
    setLeads(storedLeads);
    
    // Load packages from localStorage
    const storedPackages = JSON.parse(localStorage.getItem('travelPackages') || '[]');
    setPackages(storedPackages);

    // Load feedback from localStorage
    const storedFeedback = JSON.parse(localStorage.getItem('customerFeedback') || '[]');
    setFeedbacks(storedFeedback);

    // Load settings from backend
    try {
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${BACKEND_URL}/api/settings/`);
      if (response.ok) {
        const data = await response.json();
        setSettings(data);
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      // Fallback to localStorage
      const storedSettings = localStorage.getItem('siteSettings');
      if (storedSettings) {
        setSettings(JSON.parse(storedSettings));
      }
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if (credentials.username === 'admin' && credentials.password === 'admin123') {
      setIsLoggedIn(true);
      toast.success('Login successful!');
    } else {
      toast.error('Invalid credentials. Use admin/admin123');
    }
  };

  const handleAddPackage = () => {
    if (!newPackage.name || !newPackage.destination || !newPackage.price) {
      toast.error('Please fill in all required fields');
      return;
    }

    const packageToAdd = {
      id: Date.now(),
      name: newPackage.name,
      destination: newPackage.destination,
      price: parseInt(newPackage.price),
      duration: newPackage.duration,
      image: newPackage.image || 'https://images.pexels.com/photos/36464464/pexels-photo-36464464.jpeg',
      description: newPackage.description,
      includes: newPackage.includes.split(',').map(item => item.trim()).filter(item => item)
    };

    const updatedPackages = [...packages, packageToAdd];
    setPackages(updatedPackages);
    localStorage.setItem('travelPackages', JSON.stringify(updatedPackages));

    // Reset form
    setNewPackage({
      name: '',
      destination: '',
      price: '',
      duration: '',
      image: '',
      description: '',
      includes: ''
    });
    setIsAddPackageOpen(false);
    toast.success('Package added successfully!');
  };

  const handleDeletePackage = (id) => {
    const updatedPackages = packages.filter(pkg => pkg.id !== id);
    setPackages(updatedPackages);
    localStorage.setItem('travelPackages', JSON.stringify(updatedPackages));
    toast.success('Package deleted successfully!');
  };

  const handleSaveSettings = async () => {
    try {
      // Save to backend
      const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
      const response = await fetch(`${BACKEND_URL}/api/settings/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(settings)
      });

      if (!response.ok) {
        throw new Error('Failed to save settings');
      }

      // Also save to localStorage for backward compatibility
      localStorage.setItem('siteSettings', JSON.stringify(settings));
      toast.success('Settings saved successfully!');
    } catch (error) {
      console.error('Save settings error:', error);
      toast.error('Failed to save settings');
    }
  };

  const handleAddPopularDestination = () => {
    if (newPopularDest.trim() && !settings.popularDestinations.includes(newPopularDest.trim())) {
      const updated = {
        ...settings,
        popularDestinations: [...settings.popularDestinations, newPopularDest.trim()]
      };
      setSettings(updated);
      setNewPopularDest('');
    }
  };

  const handleRemovePopularDestination = (dest) => {
    const updated = {
      ...settings,
      popularDestinations: settings.popularDestinations.filter(d => d !== dest)
    };
    setSettings(updated);
  };

  const filteredLeads = filterStatus === 'All' 
    ? leads 
    : leads.filter(lead => lead.status === filterStatus);

  const getStatusColor = (status) => {
    switch (status) {
      case 'Booked': return 'bg-green-100 text-green-700 hover:bg-green-100';
      case 'Contacted': return 'bg-blue-100 text-blue-700 hover:bg-blue-100';
      case 'Pending': return 'bg-yellow-100 text-yellow-700 hover:bg-yellow-100';
      case 'Cancelled': return 'bg-red-100 text-red-700 hover:bg-red-100';
      default: return 'bg-gray-100 text-gray-700 hover:bg-gray-100';
    }
  };

  const stats = {
    total: leads.length,
    pending: leads.filter(l => l.status === 'Pending').length,
    contacted: leads.filter(l => l.status === 'Contacted').length,
    booked: leads.filter(l => l.status === 'Booked').length
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-teal-50 via-blue-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-2xl border-none">
          <CardHeader className="text-center space-y-2">
            <div className="mx-auto bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center">
              <Lock className="h-8 w-8 text-teal-600" />
            </div>
            <CardTitle className="text-2xl">Admin Portal</CardTitle>
            <CardDescription>Login to access the dashboard</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  placeholder="Enter username"
                  value={credentials.username}
                  onChange={(e) => setCredentials(prev => ({ ...prev, username: e.target.value }))}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter password"
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-teal-600 hover:bg-teal-700">
                Login
              </Button>
              <p className="text-xs text-center text-gray-500">
                Demo credentials: admin / admin123
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="flex justify-between items-center mb-8">
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Admin Dashboard</h1>
              <p className="text-gray-600 mt-1">Manage your trip inquiries and packages</p>
            </div>
            <Button
              variant="outline"
              onClick={() => {
                setIsLoggedIn(false);
                toast.info('Logged out successfully');
              }}
            >
              Logout
            </Button>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <Card className="border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Leads</p>
                    <p className="text-3xl font-bold text-gray-900">{stats.total}</p>
                  </div>
                  <div className="bg-teal-100 p-3 rounded-lg">
                    <Users className="h-6 w-6 text-teal-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Pending</p>
                    <p className="text-3xl font-bold text-yellow-600">{stats.pending}</p>
                  </div>
                  <div className="bg-yellow-100 p-3 rounded-lg">
                    <BarChart3 className="h-6 w-6 text-yellow-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Contacted</p>
                    <p className="text-3xl font-bold text-blue-600">{stats.contacted}</p>
                  </div>
                  <div className="bg-blue-100 p-3 rounded-lg">
                    <TrendingUp className="h-6 w-6 text-blue-600" />
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Total Packages</p>
                    <p className="text-3xl font-bold text-green-600">{packages.length}</p>
                  </div>
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Package className="h-6 w-6 text-green-600" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Tabs for Leads, Packages, Feedback and Settings */}
          <Tabs defaultValue="leads" className="space-y-6">
            <TabsList>
              <TabsTrigger value="leads">Customer Inquiries</TabsTrigger>
              <TabsTrigger value="packages">Manage Packages</TabsTrigger>
              <TabsTrigger value="feedback">Customer Feedback</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>

            {/* Leads Tab */}
            <TabsContent value="leads" className="space-y-6">
              {/* Filters */}
              <Card className="border-none shadow-md">
                <CardContent className="pt-6">
                  <div className="flex items-center space-x-4">
                    <Filter className="h-5 w-5 text-gray-500" />
                    <Label>Filter by Status:</Label>
                    <Select value={filterStatus} onValueChange={setFilterStatus}>
                      <SelectTrigger className="w-48">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="All">All</SelectItem>
                        <SelectItem value="Pending">Pending</SelectItem>
                        <SelectItem value="Contacted">Contacted</SelectItem>
                        <SelectItem value="Booked">Booked</SelectItem>
                        <SelectItem value="Cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <span className="text-sm text-gray-600">
                      Showing {filteredLeads.length} of {leads.length} leads
                    </span>
                  </div>
                </CardContent>
              </Card>

              {/* Leads Table */}
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>Customer Inquiries</CardTitle>
                  <CardDescription>All trip planning requests from customers</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Name</TableHead>
                          <TableHead>Phone</TableHead>
                          <TableHead>Destination</TableHead>
                          <TableHead>Travellers</TableHead>
                          <TableHead>Budget</TableHead>
                          <TableHead>Trip Type</TableHead>
                          <TableHead>Status</TableHead>
                          <TableHead>Submitted On</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredLeads.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={8} className="text-center text-gray-500 py-8">
                              No inquiries found
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredLeads.map((lead) => (
                            <TableRow key={lead.id}>
                              <TableCell className="font-medium">{lead.fullName}</TableCell>
                              <TableCell>{lead.phone}</TableCell>
                              <TableCell>{lead.destination}</TableCell>
                              <TableCell>{lead.travellers}</TableCell>
                              <TableCell>{lead.budget}</TableCell>
                              <TableCell>{lead.tripType}</TableCell>
                              <TableCell>
                                <Badge className={getStatusColor(lead.status)}>
                                  {lead.status}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-sm text-gray-600">{lead.submittedOn}</TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Packages Tab */}
            <TabsContent value="packages" className="space-y-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-xl font-semibold text-gray-900">Travel Packages</h3>
                  <p className="text-gray-600 text-sm">Add or remove travel packages</p>
                </div>
                <Dialog open={isAddPackageOpen} onOpenChange={setIsAddPackageOpen}>
                  <DialogTrigger asChild>
                    <Button className="bg-teal-600 hover:bg-teal-700">
                      <Plus className="h-4 w-4 mr-2" />
                      Add Package
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                    <DialogHeader>
                      <DialogTitle>Add New Package</DialogTitle>
                      <DialogDescription>
                        Fill in the details to create a new travel package
                      </DialogDescription>
                    </DialogHeader>
                    <div className="grid gap-4 py-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="packageName">Package Name *</Label>
                          <Input
                            id="packageName"
                            placeholder="e.g., Kedarnath Spiritual Journey"
                            value={newPackage.name}
                            onChange={(e) => setNewPackage(prev => ({ ...prev, name: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="destination">Destination *</Label>
                          <Input
                            id="destination"
                            placeholder="e.g., Kedarnath"
                            value={newPackage.destination}
                            onChange={(e) => setNewPackage(prev => ({ ...prev, destination: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="price">Price (₹) *</Label>
                          <Input
                            id="price"
                            type="number"
                            placeholder="e.g., 7999"
                            value={newPackage.price}
                            onChange={(e) => setNewPackage(prev => ({ ...prev, price: e.target.value }))}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor="duration">Duration</Label>
                          <Input
                            id="duration"
                            placeholder="e.g., 3 Days / 2 Nights"
                            value={newPackage.duration}
                            onChange={(e) => setNewPackage(prev => ({ ...prev, duration: e.target.value }))}
                          />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="image">Image URL</Label>
                        <Input
                          id="image"
                          placeholder="https://example.com/image.jpg"
                          value={newPackage.image}
                          onChange={(e) => setNewPackage(prev => ({ ...prev, image: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="description">Description</Label>
                        <Textarea
                          id="description"
                          placeholder="Describe the package..."
                          rows={3}
                          value={newPackage.description}
                          onChange={(e) => setNewPackage(prev => ({ ...prev, description: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="includes">Includes (comma-separated)</Label>
                        <Input
                          id="includes"
                          placeholder="e.g., Accommodation, Transportation, Guide"
                          value={newPackage.includes}
                          onChange={(e) => setNewPackage(prev => ({ ...prev, includes: e.target.value }))}
                        />
                      </div>
                    </div>
                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsAddPackageOpen(false)}>
                        Cancel
                      </Button>
                      <Button onClick={handleAddPackage} className="bg-teal-600 hover:bg-teal-700">
                        Add Package
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </div>

              {/* Packages Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {packages.length === 0 ? (
                  <Card className="col-span-full border-none shadow-md">
                    <CardContent className="py-12 text-center text-gray-500">
                      <Package className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No packages added yet. Click "Add Package" to create one.</p>
                    </CardContent>
                  </Card>
                ) : (
                  packages.map((pkg) => (
                    <Card key={pkg.id} className="border-none shadow-md hover:shadow-lg transition-shadow">
                      <div className="relative h-48">
                        <img
                          src={pkg.image}
                          alt={pkg.name}
                          className="w-full h-full object-cover rounded-t-lg"
                        />
                        <Badge className="absolute top-4 right-4 bg-white text-teal-600 hover:bg-white">
                          {pkg.duration}
                        </Badge>
                      </div>
                      <CardHeader>
                        <CardTitle className="text-lg">{pkg.name}</CardTitle>
                        <CardDescription>{pkg.description}</CardDescription>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Destination:</span>
                          <span className="font-medium">{pkg.destination}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">Price:</span>
                          <span className="text-xl font-bold text-teal-600">₹{pkg.price.toLocaleString()}</span>
                        </div>
                        <Button
                          variant="destructive"
                          className="w-full"
                          onClick={() => handleDeletePackage(pkg.id)}
                        >
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete Package
                        </Button>
                      </CardContent>
                    </Card>
                  ))
                )}
              </div>
            </TabsContent>

            {/* Feedback Tab */}
            <TabsContent value="feedback" className="space-y-6">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>Customer Feedback</CardTitle>
                  <CardDescription>Reviews and feedback from your customers</CardDescription>
                </CardHeader>
                <CardContent>
                  {feedbacks.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <MessageSquare className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No feedback received yet</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {feedbacks.map((feedback) => (
                        <Card key={feedback.id} className="border shadow-sm">
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start mb-4">
                              <div>
                                <h4 className="font-semibold text-lg">{feedback.name}</h4>
                                <p className="text-sm text-gray-600">{feedback.email}</p>
                                {feedback.destination && (
                                  <p className="text-sm text-gray-500 mt-1">
                                    Visited: {feedback.destination}
                                  </p>
                                )}
                              </div>
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, idx) => (
                                  <Star
                                    key={idx}
                                    className={`h-5 w-5 ${
                                      idx < feedback.rating
                                        ? 'fill-yellow-400 text-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                            <p className="text-gray-700">{feedback.feedback}</p>
                            <p className="text-xs text-gray-500 mt-3">
                              Submitted on: {feedback.submittedOn}
                            </p>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Settings Tab */}
            <TabsContent value="settings" className="space-y-6">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>Website Settings</CardTitle>
                  <CardDescription>Manage contact information and popular destinations</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Contact Information */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold flex items-center">
                      <SettingsIcon className="h-5 w-5 mr-2 text-teal-600" />
                      Contact Information
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <Input
                          id="phone"
                          value={settings.phone}
                          onChange={(e) => setSettings(prev => ({ ...prev, phone: e.target.value }))}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          value={settings.email}
                          onChange={(e) => setSettings(prev => ({ ...prev, email: e.target.value }))}
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="location">Location</Label>
                      <Input
                        id="location"
                        value={settings.location}
                        onChange={(e) => setSettings(prev => ({ ...prev, location: e.target.value }))}
                      />
                    </div>
                  </div>

                  {/* Popular Destinations */}
                  <div className="space-y-4">
                    <h3 className="text-lg font-semibold">Popular Destinations</h3>
                    <div className="flex gap-2">
                      <Input
                        placeholder="Add destination"
                        value={newPopularDest}
                        onChange={(e) => setNewPopularDest(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleAddPopularDestination();
                          }
                        }}
                      />
                      <Button onClick={handleAddPopularDestination} className="bg-teal-600 hover:bg-teal-700">
                        <Plus className="h-4 w-4 mr-2" />
                        Add
                      </Button>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {settings.popularDestinations.map((dest, idx) => (
                        <Badge key={idx} className="bg-teal-100 text-teal-700 hover:bg-teal-200 px-3 py-1">
                          {dest}
                          <button
                            type="button"
                            onClick={() => handleRemovePopularDestination(dest)}
                            className="ml-2 hover:text-teal-900"
                          >
                            <Trash2 className="h-3 w-3" />
                          </button>
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <Button 
                    onClick={handleSaveSettings}
                    className="bg-teal-600 hover:bg-teal-700"
                  >
                    Save Settings
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Admin;
