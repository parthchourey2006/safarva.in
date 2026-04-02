// Mock data for the travel website

export const packages = [
  {
    id: 1,
    name: "Kedarnath Spiritual Journey",
    destination: "Kedarnath",
    price: 7999,
    duration: "3 Days / 2 Nights",
    image: "https://images.pexels.com/photos/16152405/pexels-photo-16152405.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Experience the divine beauty of Kedarnath temple in the Himalayas",
    includes: ["Accommodation", "Transportation", "Guide"]
  },
  {
    id: 2,
    name: "Varanasi Divine Experience",
    destination: "Varanasi",
    price: 4999,
    duration: "2 Days / 1 Night",
    image: "https://images.pexels.com/photos/36565412/pexels-photo-36565412.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Witness the spiritual essence of Ganga Aarti and ancient ghats",
    includes: ["Accommodation", "Ganga Aarti", "Temple Tours"]
  },
  {
    id: 3,
    name: "Tirupati Temple Darshan",
    destination: "Tirupati",
    price: 5999,
    duration: "2 Days / 1 Night",
    image: "https://images.unsplash.com/photo-1733805569204-41768c7d8c0f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxUaXJ1cGF0aSUyMHRlbXBsZXxlbnwwfHx8fDE3NzUxMTIzNDZ8MA&ixlib=rb-4.1.0&q=85",
    description: "Seek blessings at the sacred Tirumala Venkateswara Temple",
    includes: ["Accommodation", "Darshan Tickets", "Transportation"]
  },
  {
    id: 4,
    name: "Ayodhya Pilgrimage Tour",
    destination: "Ayodhya",
    price: 6499,
    duration: "3 Days / 2 Nights",
    image: "https://images.pexels.com/photos/36771239/pexels-photo-36771239.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Visit the birthplace of Lord Ram and historic temples",
    includes: ["Accommodation", "Temple Tours", "Guide"]
  }
];

export const destinations = [
  {
    id: 1,
    name: "Kedarnath",
    state: "Uttarakhand",
    image: "https://images.pexels.com/photos/12151764/pexels-photo-12151764.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "One of the twelve Jyotirlingas, nestled in the majestic Himalayas",
    bestTime: "May to June, September to October",
    highlights: ["Kedarnath Temple", "Mountain Trek", "Scenic Beauty"]
  },
  {
    id: 2,
    name: "Varanasi",
    state: "Uttar Pradesh",
    image: "https://images.pexels.com/photos/36565405/pexels-photo-36565405.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "The spiritual capital of India, oldest living city in the world",
    bestTime: "October to March",
    highlights: ["Ganga Aarti", "Ancient Ghats", "Kashi Vishwanath Temple"]
  },
  {
    id: 3,
    name: "Tirupati",
    state: "Andhra Pradesh",
    image: "https://images.unsplash.com/photo-1741003412854-bd4b264c4af3?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwyfHxUaXJ1cGF0aSUyMHRlbXBsZXxlbnwwfHx8fDE3NzUxMTIzNDZ8MA&ixlib=rb-4.1.0&q=85",
    description: "Home to the richest temple in the world, Lord Venkateswara",
    bestTime: "September to February",
    highlights: ["Tirumala Temple", "Seven Hills", "Divine Darshan"]
  },
  {
    id: 4,
    name: "Ayodhya",
    state: "Uttar Pradesh",
    image: "https://images.pexels.com/photos/36464464/pexels-photo-36464464.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940",
    description: "Sacred birthplace of Lord Ram, rich in mythology and history",
    bestTime: "October to March",
    highlights: ["Ram Mandir", "Hanuman Garhi", "Saryu River"]
  }
];

export const adminLeads = [
  {
    id: 1,
    name: "Rajesh Kumar",
    phone: "+91 9876543210",
    destination: "Kedarnath",
    travelDates: "2025-05-15 to 2025-05-18",
    travellers: 4,
    budget: "₹32,000",
    tripType: "Spiritual",
    hotelPreference: "Standard",
    transportation: "Train + Cab",
    status: "Contacted",
    submittedOn: "2025-01-28"
  },
  {
    id: 2,
    name: "Priya Sharma",
    phone: "+91 9988776655",
    destination: "Varanasi",
    travelDates: "2025-02-10 to 2025-02-12",
    travellers: 2,
    budget: "₹10,000",
    tripType: "Spiritual",
    hotelPreference: "Budget",
    transportation: "Flight",
    status: "Pending",
    submittedOn: "2025-01-29"
  },
  {
    id: 3,
    name: "Amit Patel",
    phone: "+91 9123456789",
    destination: "Tirupati",
    travelDates: "2025-03-05 to 2025-03-07",
    travellers: 6,
    budget: "₹36,000",
    tripType: "Family",
    hotelPreference: "Luxury",
    transportation: "Bus",
    status: "Booked",
    submittedOn: "2025-01-27"
  },
  {
    id: 4,
    name: "Sneha Reddy",
    phone: "+91 9876012345",
    destination: "Ayodhya",
    travelDates: "2025-04-20 to 2025-04-23",
    travellers: 3,
    budget: "₹20,000",
    tripType: "Spiritual",
    hotelPreference: "Standard",
    transportation: "Train",
    status: "Pending",
    submittedOn: "2025-01-30"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Ramesh Verma",
    location: "Delhi",
    rating: 5,
    text: "Excellent service! They planned our Kedarnath trip perfectly within our budget.",
    image: "https://images.pexels.com/photos/36163064/pexels-photo-36163064.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  },
  {
    id: 2,
    name: "Anjali Singh",
    location: "Mumbai",
    rating: 5,
    text: "Professional and caring team. Our Varanasi trip was spiritually fulfilling.",
    image: "https://images.pexels.com/photos/36565412/pexels-photo-36565412.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940"
  }
];
