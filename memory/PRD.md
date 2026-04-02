# Travel Website - Product Requirements Document

## Original Problem Statement
Create a modern, professional travel website for a startup trip planning agency focused on budget and spiritual tourism in India. The website should be clean, mobile-friendly, and trust-building with features for trip planning, destination exploration, and admin management.

## User Personas
1. **Travelers**: Indians looking for affordable spiritual/religious trips (Kedarnath, Varanasi, Tirupati, Ayodhya)
2. **Admin/Agency**: Business owners managing customer inquiries and trip bookings

## Core Requirements

### Pages
1. **Home Page**
   - Hero section with value proposition
   - Trust indicators (secure booking, verified vendors, 24/7 support)
   - Package showcase
   - Popular destinations preview
   - CTA sections

2. **Trip Planning Form**
   - Personal info (name, phone)
   - Trip details (destination, dates, travelers, budget)
   - Preferences (trip type, hotel, transportation)
   - Special requirements

3. **Destinations Page**
   - Detailed destination cards
   - Best time to visit
   - Highlights and descriptions

4. **Admin Portal**
   - Login system
   - Dashboard with stats
   - Customer inquiries table
   - Status filters

### Design
- Blue-green travel theme
- Clean, modern UI with Shadcn components
- Responsive for mobile and desktop
- Trust-building elements
- WhatsApp chat button

## What's Been Implemented (Jan 30, 2025)

### Frontend (React + Tailwind + Shadcn UI)
✅ Complete homepage with all sections
✅ Trip planning form with all fields
✅ Destinations page with 4 locations
✅ Admin portal with login and dashboard
✅ Mock data system (localStorage)
✅ Responsive navigation and footer
✅ WhatsApp button (placeholder)
✅ Toast notifications (Sonner)

### Components
- Navbar with routing
- Footer with social links
- Package cards
- Destination cards
- Admin dashboard table
- WhatsApp floating button

### Mock Data
- 4 packages (Kedarnath, Varanasi, Tirupati, Ayodhya)
- 4 destinations with details
- Sample admin leads
- Stored in `/app/frontend/src/mockData.js`

## API Contracts (To Be Implemented)

### Trip Inquiry APIs
```
POST /api/trips/inquiry
Body: { fullName, phone, destination, travelDates, travellers, budget, tripType, hotelPreference, transportation, specialRequirements }
Response: { success, message, inquiryId }

GET /api/trips/inquiries
Query: ?status=Pending&page=1&limit=20
Response: { inquiries: [], total, page }

PATCH /api/trips/inquiries/:id
Body: { status: 'Contacted' | 'Booked' | 'Cancelled' }
Response: { success, inquiry }
```

### Admin Auth APIs
```
POST /api/admin/login
Body: { username, password }
Response: { success, token, admin }

GET /api/admin/dashboard/stats
Response: { totalLeads, pending, contacted, booked }
```

## Prioritized Backlog

### P0 (Must Have for Launch)
- [ ] Backend API setup with FastAPI
- [ ] MongoDB models for inquiries
- [ ] Trip inquiry submission endpoint
- [ ] Admin authentication with JWT
- [ ] Admin dashboard data fetching
- [ ] Frontend-backend integration

### P1 (Important)
- [ ] Email notifications on new inquiries
- [ ] Admin status update functionality
- [ ] Search and filter in admin panel
- [ ] Form validation improvements
- [ ] Error handling and loading states

### P2 (Nice to Have)
- [ ] WhatsApp integration (real)
- [ ] Email automation for customers
- [ ] Analytics dashboard
- [ ] Package booking flow
- [ ] Payment gateway integration
- [ ] Customer testimonials section

## Next Tasks
1. Build MongoDB schemas for trip inquiries and admin users
2. Create FastAPI endpoints for trip submissions
3. Implement JWT-based admin authentication
4. Connect frontend forms to backend APIs
5. Test end-to-end flow with testing agent
