import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Badge } from '../components/ui/badge';
import { User, MapPin, Heart, LogOut, Calendar, Phone, Mail } from 'lucide-react';
import { toast } from 'sonner';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const Dashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [user, setUser] = useState(location.state?.user || null);
  const [bookings, setBookings] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(!location.state?.user);

  useEffect(() => {
    const checkAuth = async () => {
      if (location.state?.user) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch(`${BACKEND_URL}/api/auth/me`, {
          credentials: 'include'
        });

        if (!response.ok) {
          throw new Error('Not authenticated');
        }

        const userData = await response.json();
        setUser(userData);
        setLoading(false);
      } catch (error) {
        console.error('Auth check failed:', error);
        navigate('/login');
      }
    };

    checkAuth();
  }, [location.state, navigate]);

  useEffect(() => {
    if (user) {
      loadBookings();
      loadWishlist();
    }
  }, [user]);

  const loadBookings = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/user/bookings`, {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setBookings(data);
      }
    } catch (error) {
      console.error('Failed to load bookings:', error);
    }
  };

  const loadWishlist = async () => {
    try {
      const response = await fetch(`${BACKEND_URL}/api/user/wishlist`, {
        credentials: 'include'
      });
      if (response.ok) {
        const data = await response.json();
        setWishlist(data);
      }
    } catch (error) {
      console.error('Failed to load wishlist:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch(`${BACKEND_URL}/api/auth/logout`, {
        method: 'POST',
        credentials: 'include'
      });
      toast.success('Logged out successfully');
      navigate('/');
    } catch (error) {
      console.error('Logout failed:', error);
      toast.error('Logout failed');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Confirmed': return 'bg-green-100 text-green-700';
      case 'Pending': return 'bg-yellow-100 text-yellow-700';
      case 'Cancelled': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar user={user} />
      
      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* User Profile Header */}
          <Card className="mb-8 border-none shadow-lg">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <img
                    src={user?.picture || 'https://via.placeholder.com/100'}
                    alt={user?.name}
                    className="w-20 h-20 rounded-full border-4 border-teal-100"
                  />
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                    <p className="text-gray-600">{user?.email}</p>
                  </div>
                </div>
                <Button
                  onClick={handleLogout}
                  variant="outline"
                  className="border-red-300 text-red-600 hover:bg-red-50"
                >
                  <LogOut className="h-4 w-4 mr-2" />
                  Logout
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Tabs for My Bookings and Wishlist */}
          <Tabs defaultValue="bookings" className="space-y-6">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="bookings">My Bookings</TabsTrigger>
              <TabsTrigger value="wishlist">Wishlist</TabsTrigger>
            </TabsList>

            {/* My Bookings Tab */}
            <TabsContent value="bookings">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>My Trip Bookings</CardTitle>
                </CardHeader>
                <CardContent>
                  {bookings.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <Calendar className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No bookings yet</p>
                      <Button
                        onClick={() => navigate('/plan-trip')}
                        className="mt-4 bg-teal-600 hover:bg-teal-700"
                      >
                        Plan Your First Trip
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {bookings.map((booking) => (
                        <Card key={booking.id} className="border shadow-sm">
                          <CardContent className="pt-6">
                            <div className="flex justify-between items-start">
                              <div className="space-y-2">
                                <div className="flex items-center space-x-2">
                                  <MapPin className="h-5 w-5 text-teal-600" />
                                  <h3 className="font-semibold text-lg">{booking.destinations}</h3>
                                </div>
                                <p className="text-gray-600">
                                  <Calendar className="inline h-4 w-4 mr-1" />
                                  {booking.travelDates}
                                </p>
                                <p className="text-gray-600">
                                  <User className="inline h-4 w-4 mr-1" />
                                  {booking.travellers} Travellers
                                </p>
                                <p className="text-gray-600">Budget: ₹{booking.budget}</p>
                              </div>
                              <Badge className={getStatusColor(booking.status)}>
                                {booking.status}
                              </Badge>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            {/* Wishlist Tab */}
            <TabsContent value="wishlist">
              <Card className="border-none shadow-lg">
                <CardHeader>
                  <CardTitle>My Wishlist</CardTitle>
                </CardHeader>
                <CardContent>
                  {wishlist.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <Heart className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                      <p>No destinations in wishlist</p>
                      <Button
                        onClick={() => navigate('/destinations')}
                        className="mt-4 bg-teal-600 hover:bg-teal-700"
                      >
                        Explore Destinations
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {wishlist.map((item) => (
                        <Card key={item.id} className="border shadow-sm overflow-hidden">
                          <img
                            src={item.image}
                            alt={item.destination}
                            className="w-full h-48 object-cover"
                          />
                          <CardContent className="pt-4">
                            <h3 className="font-semibold text-lg mb-2">{item.destination}</h3>
                            <Button
                              className="w-full bg-teal-600 hover:bg-teal-700"
                              onClick={() => navigate('/plan-trip')}
                            >
                              Plan Trip
                            </Button>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  )}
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

export default Dashboard;
