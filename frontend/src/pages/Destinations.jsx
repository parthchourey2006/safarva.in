import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { MapPin, Calendar, Star, ArrowRight } from 'lucide-react';
import { destinations } from '../mockData';

const Destinations = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <WhatsAppButton />

      <div className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
              Popular Destinations
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore India's most sacred and serene spiritual destinations. Each place offers a unique journey of faith and discovery.
            </p>
          </div>

          {/* Destinations Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {destinations.map((dest) => (
              <Card key={dest.id} className="overflow-hidden border-none shadow-lg hover:shadow-2xl transition-all duration-300">
                <div className="relative h-72">
                  <img
                    src={dest.image}
                    alt={dest.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-white text-teal-600 hover:bg-white shadow-lg">
                      <Star className="h-3 w-3 mr-1 fill-current" />
                      Popular
                    </Badge>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-white">
                    <h2 className="text-3xl font-bold mb-1">{dest.name}</h2>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span className="text-sm">{dest.state}</span>
                    </div>
                  </div>
                </div>

                <CardHeader>
                  <CardTitle className="text-xl">About {dest.name}</CardTitle>
                  <CardDescription className="text-base">{dest.description}</CardDescription>
                </CardHeader>

                <CardContent className="space-y-4">
                  <div className="flex items-start space-x-2">
                    <Calendar className="h-5 w-5 text-teal-600 flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="font-medium text-gray-900">Best Time to Visit</p>
                      <p className="text-sm text-gray-600">{dest.bestTime}</p>
                    </div>
                  </div>

                  <div>
                    <p className="font-medium text-gray-900 mb-2">Highlights</p>
                    <div className="flex flex-wrap gap-2">
                      {dest.highlights.map((highlight, idx) => (
                        <Badge key={idx} variant="secondary" className="bg-teal-50 text-teal-700">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="bg-gray-50">
                  <Button
                    className="w-full bg-teal-600 hover:bg-teal-700 text-white"
                    onClick={() => navigate('/plan-trip')}
                  >
                    View Packages
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>

          {/* CTA Section */}
          <div className="mt-20 bg-gradient-to-r from-teal-600 to-blue-600 rounded-2xl p-12 text-center shadow-xl">
            <h2 className="text-3xl font-bold text-white mb-4">
              Can't Find Your Destination?
            </h2>
            <p className="text-xl text-teal-50 mb-8 max-w-2xl mx-auto">
              We offer customized packages to any spiritual destination in India. Tell us where you want to go!
            </p>
            <Button
              size="lg"
              onClick={() => navigate('/plan-trip')}
              className="bg-white text-teal-600 hover:bg-gray-100 shadow-lg hover:shadow-xl transition-all duration-300"
            >
              Plan Custom Trip
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Destinations;
