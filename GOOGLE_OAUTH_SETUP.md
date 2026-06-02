# Safarva - Google OAuth Setup Guide

## ✅ Google OAuth is READY!

### How to Use Google Login:

**For Users:**
1. Go to Login page: `/login` or `/register`
2. Click "Continue with Google" button
3. Select your Google account
4. You'll be redirected back to Safarva
5. Automatically logged in and taken to Dashboard

**What Happens Behind the Scenes:**
1. User clicks "Continue with Google"
2. Redirected to Emergent Auth (https://auth.emergentagent.com)
3. User selects Google account
4. Redirected back to `/auth/callback` with session_id
5. Frontend sends session_id to backend
6. Backend exchanges it with Emergent Auth API
7. User data saved in database
8. Session cookie set
9. Redirected to Dashboard

### Technical Details:

**Frontend Flow:**
- Login/Register buttons → Emergent Auth URL
- Callback page extracts `session_id` from URL hash
- Calls `/api/auth/google/callback` endpoint
- Redirects to dashboard on success

**Backend Endpoint:**
- `POST /api/auth/google/callback`
- Accepts: `{ session_id: string }`
- Calls Emergent Auth API
- Creates/updates user in MongoDB
- Stores session token
- Returns user data + sets cookie

**Auth Callback Page:**
- URL: `/auth/callback`
- Processes session_id automatically
- Shows loading spinner during process
- Handles errors gracefully

### Important Notes:

1. **Production URL:** When deploying, make sure `NEXT_PUBLIC_API_URL` in `.env.local` points to production backend

2. **No Configuration Needed:** Emergent Auth handles all OAuth setup automatically

3. **Session Duration:** 7 days (same as email/password login)

4. **User Data Stored:**
   - user_id (custom UUID)
   - email
   - name
   - picture (Google profile picture)
   - googleId
   - isVerified: true (auto-verified for Google users)

### Testing:

**Localhost Testing:**
- Google OAuth works on localhost
- Use any Google account
- First login creates new account automatically

**Production Testing:**
- Works on any domain
- No additional setup required
- Emergent Auth handles redirect URLs dynamically

## ✅ Everything is Ready to Use!
