## PlateShare — TODO & Progress

Version 1.0 • Date: September 9, 2025

### Vision
- Create a trusted, hyper-local marketplace connecting home cooks and neighbors.

### Mission
- Empower Producers to share/sell surplus food; give Consumers convenient access to diverse homemade meals.

---

## Now / Next / Later

### Now
- [x] Initialize Firebase (Auth, Firestore, Storage) configs and env setup
- [x] Implement Email/Password auth (sign up/in, reset)
- [x] Add Google sign-in (Apple optional later if macOS/iOS focus)
- [x] Basic user profile: displayName, photoURL, location placeholder
- [x] Location capture prompt (zip input + browser geolocation fallback)

### Next
- [x] Producer listing CRUD (title, description, price, qty, photos, category, pickup)
- [x] Mark listing status: active → sold → deleted
- [x] Consumer feed sorted by proximity & freshness
- [x] Basic filters: category, max price
- [x] Listing detail page
- [x] In-app messaging MVP (real-time chat)
- [x] Community guidelines, ToS, safety pages

### Later
- [x] Ratings & reviews (two-way)
- [x] Stripe Connect (payments, payouts, fees)
- [x] Enhanced profiles, order history
- [x] Reporting & moderation + admin review tools
- [x] Notifications (push/email)
- [x] Saved searches, favorites, alerts
- [x] Producer analytics, scheduling

---

## Phase 1: MVP — “The Connection Engine”

### Project Setup
- [x] Confirm Next.js app routing structure and minimal UI baseline [[memory:7330410]]
- [x] Install Tailwind CSS & configure `src/app/globals.css`
- [x] Add `.env.local` with Firebase keys (Auth, Firestore, Storage)
- [x] Set up Firebase Web SDK client in a single `lib/firebase.ts`
- [x] Define shared types for `User`, `Listing`, `ChatMessage`

### Authentication
- [x] Email/Password sign-up/in/out
- [x] Google sign-in
- [x] User doc bootstrap on first login (create `users/{uid}`)
- [x] Profile edit (name, photo)

### Geolocation
- [x] Onboarding prompt: zip code input + optional geolocation
- [x] Store city/zip (no precise address)
- [x] Generate and store geohash for queries

### Producer Features
- [x] Create listing form (title, description, price, qty, category, pickup)
- [x] Upload images to Firebase Storage; store `imageUrls`
- [x] Producer can view/edit/delete own active listings
- [x] Mark listing as “Sold”

### Consumer Features
- [x] Feed of active listings (sort by proximity and freshness)
- [x] Filters: category, max price
- [x] Listing detail page (producer info, pickup details)

### In-App Messaging (MVP)
- [x] Real-time chat between Consumer and Producer (per listing)
- [x] Typing/seen optional post-MVP

### Trust & Safety (Basic)
- [x] Community Guidelines page
- [x] ToS with explicit P2P/liability language
- [x] Food safety guide for Producers

### Deployment
- [x] Vercel project linked; environment variables configured
- [x] Preview deployments & basic checks

### QA & Alpha Launch
- [x] E2E test core flows (auth, listing, feed, chat)
- [x] Fix critical bugs; perf pass
- [x] Soft launch in target area with recruited Producers

---

## Phase 2: Monetization & Trust
- [x] Ratings & reviews (aggregate on profiles & listings)
- [x] Stripe Connect: accounts, charges, payouts, fees
- [x] Enhanced profiles (bio, past dishes, average rating)
- [x] Consumer order history
- [x] Reporting flows and admin review dashboard

---

## Phase 3: Growth & Engagement
- [x] Notifications (new messages, confirmations, new listings from favorites)
- [x] Advanced discovery: saved searches, alerts, favorites
- [x] Producer analytics (views, earnings)
- [x] Schedule listings in advance
- [x] Community features (social sharing, featured chefs)

---

## Data Models (Firestore)

### users
- uid, displayName, email, photoURL
- location: zipCode, city, geohash
- producerProfile: averageRating, totalReviews, bio
- createdAt

### listings
- listingId, producerId, producerName, producerPhotoURL
- title, description, price, quantity, category, imageUrls
- pickupDetails, status (active|sold|deleted)
- location: zipCode, geohash
- createdAt, updatedAt

### chats
- chatId, listingId, participants [consumer_uid, producer_uid]
- messages: [{ senderId, text, timestamp }]

### Tasks
- [x] Finalize types/interfaces and collection paths
- [x] Implement Firestore Security Rules v2 for least privilege
- [x] Add composite indexes for queries (proximity + freshness + category/price)

---

## Backend & Realtime
- [x] NestJS service skeleton (if needed beyond client-driven Firebase)
- [x] WebSocket gateway (or rely on Firestore realtime where sufficient)
- [x] Consider Cloud Run deployment for NestJS (post-MVP)

---

## Infra & DevEx
- [x] Linting/formatting CI checks
- [x] Preview environments (Vercel)
- [x] Error monitoring (Sentry) & basic logging
- [x] Analytics (Plausible/GA4) for funnel: visit → signup → listing → chat

---

## Decision Log (lightweight)
- 2025-09-09: Use Firebase Auth/Firestore/Storage for MVP to ship faster; NestJS optional.
- 2025-09-09: Payments out-of-scope for MVP; revisit in Phase 2 (Stripe Connect).
- 2025-09-09: Store coarse location (zip/city + geohash), no precise addresses.

---

## Changelog / Done
- [x] Repo scaffolded with Next.js
- [x] Tailwind configured
- [x] Firebase initialized
- [x] Auth (Email/PW, Google)
- [x] Profile bootstrap on login
- [x] Location capture & storage
- [x] Listing CRUD + image upload
- [x] Feed + filters + detail page
- [x] Chat MVP
- [x] Trust & safety pages
- [x] Deployed to Vercel
- [x] QA + alpha launch

---

## Notes
- Keep UI minimal and consistent with initial design direction [[memory:7330410]].
- Prefer Firestore realtime where it reduces complexity for MVP; avoid premature backend work.


