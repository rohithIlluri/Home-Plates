## PlateShare — Mobile‑First UI Plan & TODO

Version 1.1 • Date: September 11, 2025

### Vision
- Build a trusted, hyper‑local food marketplace with a fast, delightful mobile experience.

---

## Information Architecture & Routes (current and planned)

- `/` → Landing/redirect. If authed → `/dashboard`; else → `/login`.
- `/login` → Sign in; Google + Email/PW.
- `/signup` → Create account; Google + Email/PW.
- `/onboarding/location` → Zip/city + optional geolocation. Required before app use.
- `/dashboard` → Consumer feed: listings near user with filters.
- `/listings/new` → Producer create listing.
- `/listings/[id]` → Listing details; contact producer CTA (auth required to chat).
- `/chat` (planned) → Conversations list.
- `/chat/[id]` (planned) → Conversation thread for a listing.

Access policy
- Public: `/`, `/login`, `/signup`, `/listings/[id]` (view only)
- Protected (auth): `/dashboard`, `/listings/new`, `/chat`, `/chat/[id]`
- Onboarding gate: After auth, if no location → force `/onboarding/location`

---

## Navigation

- Mobile (primary): Bottom nav with 4 tabs: Home (feed), New, Messages, Profile.
- Desktop (progressive): Sticky left nav; content max‑width container.
- Header: Compact with logo and auth/user avatar. Hide bottom nav on auth/onboarding screens.

---

## Design System (Tailwind‑first)

- Colors (CSS vars in `globals.css`)
  - Primary: emerald 600/700; Accent: amber 500; Surface: neutral 50/900
  - Semantic: success (green), warning (amber), danger (rose)
- Type
  - Inter or system‑ui; sizes: xs, sm, base, lg, xl, 2xl (mobile), +1 step on md+
- Spacing & Radius
  - 4‑pt grid; radii: md (8px), lg (12px), full for chips/avatars
- Elevation
  - Soft shadows for cards; focus rings with `focus-visible` only
- Components (use existing primitives in `src/components/ui`)
  - Buttons, Inputs, Select, Tabs, Modal, Card, Skeleton, Spinner, Tooltip

---

## Auth Flow (client‑side, Firebase)

States
- Logged out → `/login` or `/signup`
- Logged in without location → `/onboarding/location`
- Logged in with location → app routes; default `/dashboard`

Guards & redirects
- Use `AuthGate` to protect: `/dashboard`, `/listings/new`, `/chat/*`
- After login/signup success:
  - If user lacks location → push `/onboarding/location`
  - Else → push previous intent or `/dashboard`
- Listing detail: show full details publicly; CTA to message requires auth

---

## Screen Specs (mobile‑first)

### Login `/login`
- Fields: email, password. Buttons: Sign in, Continue with Google. Link: Sign up.
- Error states: invalid creds, network. Loading state: `Spinner` in button.
- Success → redirect guard (see Auth Flow).

### Signup `/signup`
- Fields: name, email, password (min length), terms checkbox.
- Google path should still collect name if missing. Success → onboarding guard.

### Onboarding: Location `/onboarding/location`
- Inputs: zip or city; optional "Use current location" (geolocation prompt).
- Store zip/city + geohash. CTA: Continue → `/dashboard`.

### Dashboard `/dashboard`
- Sections: search input, filter chips (category, max price), listing feed.
- Card: photo, title, price, distance, time posted, producer avatar.
- Empty state if no nearby results; suggest relaxing filters or sharing location.
- Loading: `Skeleton` cards; pagination or infinite scroll.

### New Listing `/listings/new`
- Steps: photos (ImageUploader), basic info (title, description, price, qty), category, pickup window.
- Validation: required fields; price > 0. Draft autosave (optional later).
- Success → listing detail with toast.

### Listing Detail `/listings/[id]`
- Gallery, title, price, description, producer card, pickup details, map chip (optional later).
- Actions: Message producer (auth), Share, Report.
- Related listings section (same producer or nearby).

### Messages (planned) `/chat`, `/chat/[id]`
- List: recent conversations with last message, unread badge.
- Thread: bubble UI, input box, send, image attach (later).
- Typing/seen later; MVP is realtime text.

---

## Loading, Error, and Offline

- Use `Skeleton` for feed cards and detail sections.
- Top‑level error boundary: friendly retry UI.
- Optimistic UI on create listing and sending message.
- Graceful offline (cache basic shell; retry queued actions later — future).

---

## Performance & Analytics

- Image optimization via Next Image; lazy load below fold; define sizes.
- Code split chat and new listing routes; avoid blocking dashboard.
- Prefetch `/listings/[id]` on card hover/in‑view (desktop) or tap (mobile).
- GA4: fire basic events if `NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID` present.

---

## A11y & Internationalization

- Labels for inputs, larger hit areas for mobile, focus outlines.
- Color contrast AA; respect `prefers-reduced-motion`.
- Copy in English for MVP; structure strings for future i18n.

---

## NOW / NEXT / LATER (UI tasks)

### NOW
- [ ] Add mobile BottomNav and adapt `layout.tsx` to include it on protected routes
- [ ] Wire `AuthGate` to protect `/dashboard`, `/listings/new` (and future `/chat/*`)
- [ ] Implement redirect guard after login/signup and post‑onboarding
- [ ] Build dashboard feed: search, filter chips, listing cards with skeletons
- [ ] Implement listing detail layout and CTA; gate chat behind auth
- [ ] Implement new listing form with validation and image upload

### NEXT
- [ ] Introduce `/chat` and `/chat/[id]` pages using Firestore realtime
- [ ] Add profile sheet/page (avatar, name, location, sign out)
- [ ] Desktop enhancements: left sidebar nav, wider grid
- [ ] GA4 basic events (view_item_list, view_item, login, sign_up)

### LATER
- [ ] Favorites and saved searches
- [ ] Reviews/ratings and producer profile
- [ ] Notifications (push/email)
- [ ] Payments (Stripe Connect)

---

## Decision Log
- 2025-09-11: Mobile‑first with BottomNav; public listing detail; chat gated by auth.

---

## Changelog
- 2025-09-11: Rewrote `todo.md` with UI plan, auth flow, and prioritized tasks.

