import mongoose from 'mongoose';
import dotenv from 'dotenv';
import State from '../models/State';
import Destination from '../models/Destination';

dotenv.config();

const MONGO_URL = process.env.MONGO_URL || 'mongodb://localhost:27017';
const DB_NAME = process.env.DB_NAME || 'safarva_db';

const states = [
  {
    name: 'Himachal Pradesh',
    slug: 'himachal-pradesh',
    description: 'Land of Gods, snow-capped mountains, and scenic valleys',
    bannerImage: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=1200',
    isActive: true
  },
  {
    name: 'Rajasthan',
    slug: 'rajasthan',
    description: 'Royal heritage, majestic forts, and desert landscapes',
    bannerImage: 'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=1200',
    isActive: true
  },
  {
    name: 'Kerala',
    slug: 'kerala',
    description: 'God\'s Own Country with backwaters, beaches, and lush greenery',
    bannerImage: 'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=1200',
    isActive: true
  },
  {
    name: 'Goa',
    slug: 'goa',
    description: 'Beach paradise with Portuguese heritage and vibrant nightlife',
    bannerImage: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=1200',
    isActive: true
  }
];

const seedData = async () => {
  try {
    await mongoose.connect(`${MONGO_URL}/${DB_NAME}`);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await State.deleteMany({});
    await Destination.deleteMany({});
    console.log('✅ Cleared existing data');

    // Insert states
    const createdStates = await State.insertMany(states);
    console.log(`✅ Created ${createdStates.length} states`);

    // Create destinations
    const himachalId = createdStates[0]._id;
    const rajasthanId = createdStates[1]._id;
    const keralaId = createdStates[2]._id;
    const goaId = createdStates[3]._id;

    const destinations = [
      {
        name: 'Manali',
        slug: 'manali',
        state: himachalId,
        description: 'A picturesque hill station nestled in the mountains of Himachal Pradesh, famous for snow-capped peaks, adventure sports, and honeymoon destinations.',
        images: [
          'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800',
          'https://images.unsplash.com/photo-1605649487212-47bdab064df7?w=800'
        ],
        bestTimeToVisit: 'October to June',
        activities: ['Paragliding', 'River Rafting', 'Trekking', 'Skiing', 'Temple Visits'],
        attractions: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple', 'Old Manali', 'Vashisht Hot Springs'],
        travelTips: 'Carry warm clothes even in summer. Book hotels in advance during peak season.',
        categories: ['Popular', 'Adventure', 'Honeymoon'],
        isActive: true
      },
      {
        name: 'Shimla',
        slug: 'shimla',
        state: himachalId,
        description: 'The capital of Himachal Pradesh, Shimla is a charming hill station known for colonial architecture, Mall Road shopping, and scenic toy train rides.',
        images: [
          'https://images.unsplash.com/photo-1587916930808-28e9b297d0e5?w=800'
        ],
        bestTimeToVisit: 'March to June, December to January',
        activities: ['Shopping at Mall Road', 'Toy Train Ride', 'Ice Skating', 'Nature Walks'],
        attractions: ['The Ridge', 'Mall Road', 'Jakhu Temple', 'Christ Church', 'Kufri'],
        travelTips: 'Use the toy train for a memorable experience. Explore on foot for the best views.',
        categories: ['Popular', 'Family'],
        isActive: true
      },
      {
        name: 'Jaipur',
        slug: 'jaipur',
        state: rajasthanId,
        description: 'The Pink City of India, famous for magnificent forts, palaces, vibrant bazaars, and rich Rajasthani culture.',
        images: [
          'https://images.unsplash.com/photo-1477587458883-47145ed94245?w=800',
          'https://images.unsplash.com/photo-1599661046289-e31897846e41?w=800'
        ],
        bestTimeToVisit: 'November to February',
        activities: ['Fort Visits', 'Shopping', 'Cultural Shows', 'Elephant Ride', 'Food Tours'],
        attractions: ['Amber Fort', 'City Palace', 'Hawa Mahal', 'Jantar Mantar', 'Nahargarh Fort'],
        travelTips: 'Bargain while shopping in local markets. Try authentic Rajasthani thali.',
        categories: ['Popular', 'Family', 'Trending'],
        isActive: true
      },
      {
        name: 'Udaipur',
        slug: 'udaipur',
        state: rajasthanId,
        description: 'The City of Lakes, known for romantic palaces, boat rides, and stunning sunset views over Lake Pichola.',
        images: [
          'https://images.unsplash.com/photo-1567157577867-05ccb1388e66?w=800'
        ],
        bestTimeToVisit: 'September to March',
        activities: ['Boat Rides', 'Palace Tours', 'Rooftop Dining', 'Shopping', 'Cultural Shows'],
        attractions: ['City Palace', 'Lake Pichola', 'Jag Mandir', 'Saheliyon Ki Bari', 'Fateh Sagar Lake'],
        travelTips: 'Book a lake-facing hotel for best views. Evening boat rides are magical.',
        categories: ['Popular', 'Honeymoon', 'Trending'],
        isActive: true
      },
      {
        name: 'Alleppey',
        slug: 'alleppey',
        state: keralaId,
        description: 'Venice of the East, famous for tranquil backwaters, houseboat cruises, and lush paddy fields.',
        images: [
          'https://images.unsplash.com/photo-1602216056096-3b40cc0c9944?w=800'
        ],
        bestTimeToVisit: 'November to February',
        activities: ['Houseboat Cruise', 'Village Tours', 'Ayurvedic Spa', 'Canoeing', 'Bird Watching'],
        attractions: ['Backwaters', 'Alappuzha Beach', 'Vembanad Lake', 'Kumarakom Bird Sanctuary'],
        travelTips: 'Book houseboats in advance. Opt for overnight stays for full experience.',
        categories: ['Popular', 'Honeymoon'],
        isActive: true
      },
      {
        name: 'North Goa',
        slug: 'north-goa',
        state: goaId,
        description: 'Party capital of India with vibrant beaches, nightlife, water sports, and Portuguese heritage.',
        images: [
          'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=800',
          'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800'
        ],
        bestTimeToVisit: 'November to February',
        activities: ['Beach Parties', 'Water Sports', 'Casino Visits', 'Flea Markets', 'Nightlife'],
        attractions: ['Baga Beach', 'Calangute Beach', 'Fort Aguada', 'Anjuna Flea Market', 'Chapora Fort'],
        travelTips: 'Rent a scooter for easy travel. Try beach shacks for authentic Goan food.',
        categories: ['Popular', 'Adventure', 'Trending'],
        isActive: true
      }
    ];

    const createdDestinations = await Destination.insertMany(destinations);
    console.log(`✅ Created ${createdDestinations.length} destinations`);

    console.log('\\n🎉 Seed data created successfully!');
    console.log(`📍 States: ${createdStates.length}`);
    console.log(`📍 Destinations: ${createdDestinations.length}`);

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed error:', error);
    process.exit(1);
  }
};

seedData();
