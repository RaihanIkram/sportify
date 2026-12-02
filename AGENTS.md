# SPORTIFY — Workspace Instructions for Antigravity

## 1. Project identity

- Product name: **Sportify**
- Tagline: **My Sportify**
- Product concept: **AI-Powered Personal Sports Assistant**
- Business/studio name: Anaralasak.id
- Initial target market: students, university students, and young workers in Pontianak, Indonesia.
- UI language: Bahasa Indonesia.
- Currency and locale: Indonesian Rupiah (IDR), Indonesian date formatting, Asia/Pontianak timezone for demo display.
- This workspace is a **local, front-end demonstration prototype**, not a production service.

## 2. Product positioning — do not change this

Sportify is primarily a personal sports assistant that helps a user plan, perform, and monitor sports activities based on their profile, goals, and preferences.

The main value is the connected experience across:
1. Personal profile and sports goals, including height, weight, and BMI as an informational indicator.
2. Personalized sports recommendations (simulated deterministic recommendation logic for this demo).
3. Daily/weekly activity targets and workout schedule.
4. Activity logging and progress tracking.
5. Exercise calorie estimates and nutrition/meal suggestions as general information.
6. Sports event information.

Sports facility discovery and booking are **supporting/add-on features**, not the core product. Do not design Sportify as a court-booking marketplace first.

Do not claim that the demo uses a trained machine-learning model or a live AI API. Clearly label the recommendation feature as a simulated AI/demo recommendation engine.

## 3. Scope and implementation constraints

Build a polished, responsive, interactive demo website using:
- Vite
- React
- JavaScript (not TypeScript)
- React Router for page navigation
- Plain CSS with CSS variables (avoid adding a complex styling framework)
- lucide-react for icons
- Browser localStorage for demo state and persistence

Do not add:
- A backend server
- A real database or cloud service
- A real payment gateway
- A real subscription processor
- Paid AI/API integrations
- OAuth or production-grade authentication
- Unnecessary libraries or infrastructure

Keep the implementation beginner-friendly, modular, and easy to run on Windows.

## 4. Actors and demo accounts

There are **three system roles**. Free and Premium are membership tiers of the Member role, not separate system roles.

Provide four convenient demo accounts so the full cross-role flow can be demonstrated:

| Demo account | Email | Password | Role / tier |
|---|---|---|---|
| Member Free | free@sportify.demo | sportify123 | Member / Free |
| Member Premium | premium@sportify.demo | sportify123 | Member / Premium |
| Field Manager | manager@sportify.demo | sportify123 | Field Manager |
| Administrator | admin@sportify.demo | sportify123 | Admin |

Show quick-login buttons/cards on the login screen for these accounts, while also allowing manual email/password login.

Implement only demo-level credential checking against a local demo account list. Save the current demo session in localStorage. Make it clear in project documentation that this is not secure authentication and must never be used for production.

Protect pages by role in the client-side router:
- Member routes require Member role.
- Manager routes require Field Manager role.
- Admin routes require Admin role.
- Unauthenticated users are redirected to Login.
- Users attempting to open another role's route are redirected to their own dashboard.

## 5. Feature requirements by actor

### A. Member dashboard

Implement the following:
- Dashboard overview with greeting, membership badge, BMI summary, weekly target, next activity, and recent activity.
- Profile editor: display name, age (optional), height, weight, sports interests, activity level, available workout days/time, and sports goal.
- BMI calculation from height and weight. Explain that BMI is an informational screening indicator, not a diagnosis.
- Recommendation page: generate tailored recommendations using local deterministic rules based on goal, activity level, interests, and available time. Include recommendation reason, suggested duration, intensity, and beginner-friendly tips.
- Workout planner: daily/weekly view, add/edit/delete schedule items, mark activities as completed.
- Activity tracking: log sport/activity type, date, duration, optional distance, and notes. Estimate calories with a simple clearly-labelled approximation; do not present it as exact.
- Progress page: weekly activity count, total minutes, target completion, and a simple visual chart.
- Nutrition assistant: sample meal/food suggestions and general calorie guidance. Add a disclaimer that this is general information, not medical or dietetic advice.
- Events page: list seeded sample events with category, date, location, description, and detail view. Label seeded content as demo data.
- Facility discovery and booking: list demo venues, filter by sport, inspect venue details, select a date and time slot, and create a booking.
- My bookings page: view the current member's bookings and their status.
- Membership page: compare Free and Premium and show a local simulated upgrade/downgrade interaction.

### B. Free vs Premium experience

Free and Premium are two tiers of the same Member role. Use the distinction to make the demo understandable:

**Free tier**
- Profile and BMI summary.
- Basic sports recommendations with a limited/simple result.
- Basic manual activity logging.
- Basic weekly target and schedule.
- Browse events and sports facilities.
- Court booking remains available without an extra Sportify booking commission.
- Show clear Premium previews/locked cards for advanced capabilities.

**Premium tier**
- More detailed personalized recommendation results.
- Full suggested weekly workout plan.
- More detailed progress insights and visual analytics.
- Expanded nutrition/meal suggestions.
- More detailed planning and activity insights.

The planned subscription reference price is **Rp15.000/month**, based on the business plan. Subscription payment is simulated only; no real payment is collected.

Important: The business plan does not precisely define every Free/Premium feature boundary. Treat the above split as a **demo packaging proposal**, keep it configurable in one place, and do not imply that all boundaries have been market-validated.

### C. Field Manager dashboard

Implement:
- Manager overview: venue count, pending/confirmed bookings, and upcoming reservations.
- Venue profile management: create/edit venue name, sport type, description, address/area, photos, facilities, prices, and opening hours.
- Venue verification status visible to the manager.
- Availability management: add/edit/close available time slots and mark slots unavailable for off-platform reservations.
- Booking management: view requests created by members and update status (e.g. Pending, Confirmed, Rejected/Cancelled).
- Changes must persist in localStorage and be visible to the relevant Member/Admin views.

### D. Admin dashboard

Implement:
- Admin overview with counts of users, venues, pending venue verification, and bookings.
- Venue/manager application review queue.
- View submitted venue details and photos.
- Approve or reject a venue application, with an optional rejection note.
- Only approved venues may appear in the Member facility discovery/booking list.
- Keep admin scope focused on moderation and system overview; do not add unrelated enterprise features.

## 6. Demo workflow must work end-to-end

The following workflow is a required acceptance scenario:

1. Login as Field Manager and submit a sample venue or edit a seeded pending venue.
2. Login as Admin and approve that venue.
3. Login as Member Free or Member Premium and find the approved venue.
4. Create a booking for an available slot.
5. Login as Field Manager and see the new booking in the manager dashboard.
6. Confirm or reject the booking.
7. Return to the Member account and see the updated booking status.

Also demonstrate the difference between Free and Premium by logging into both Member accounts and showing the premium-only cards/insights on the Premium account.

## 7. Demo data and localStorage

- Seed realistic but clearly fictional demo users, venues, availability slots, bookings, events, and activities.
- Use Pontianak as the demo city/market context, but label invented venue names, prices, and events as sample/demo data.
- Store data through a small reusable storage utility; do not scatter direct localStorage calls throughout components.
- Seed initial data only when the relevant localStorage key is missing.
- Add a clearly visible **Reset Demo Data** control in a suitable demo/admin area, with a confirmation step.
- Use consistent localStorage key names prefixed with `sportify_`.
- Ensure logout clears only the active session, not the entire demo dataset.
- Ensure data persists after refresh in the same browser.

## 8. Visual design and image requirements

Create a polished SportsTech product experience, not a generic admin template.

Brand direction from the business plan:
- Energetic green and blue palette.
- Modern, clean, friendly, youthful, and trustworthy.
- Clear hierarchy, generous spacing, rounded cards, subtle shadows, strong but restrained typography.
- Use a responsive layout that works on desktop and mobile.
- Use a consistent member sidebar/topbar; give Manager and Admin their own role-aware dashboard navigation.

**Photos are required.** Do not build the site with only gradients, icons, and empty placeholder boxes.
- Include relevant sports photography for the landing hero and feature sections.
- Include relevant photos for sport/activity cards, nutrition/food cards, events, and venue cards.
- Prefer downloading usable royalty-free images from Unsplash or Pexels into `public/images/` and referencing them locally.
- Use descriptive file names and meaningful alt text.
- Provide graceful fallbacks if an image cannot load.
- Do not use broken image URLs, random unrelated imagery, or base64-encoded images in source files.
- Avoid placing large images in every dashboard card; use photography where it adds context and maintain a clean data-focused dashboard.

Use Bahasa Indonesia for visible UI copy. Keep labels short, natural, and consistent. Use Indonesian Rupiah formatting.

## 9. Suggested project structure

Keep the structure simple and feature-oriented. A reasonable target is:

```text
sportify-demo/
├─ AGENTS.md
├─ package.json
├─ index.html
├─ public/
│  └─ images/
├─ src/
│  ├─ app/
│  │  ├─ App.jsx
│  │  └─ routes.jsx
│  ├─ components/
│  │  ├─ common/
│  │  ├─ layout/
│  │  └─ cards/
│  ├─ context/
│  │  └─ AuthContext.jsx
│  ├─ data/
│  │  ├─ demoAccounts.js
│  │  └─ seedData.js
│  ├─ pages/
│  │  ├─ public/
│  │  ├─ member/
│  │  ├─ manager/
│  │  └─ admin/
│  ├─ services/
│  │  ├─ storageService.js
│  │  └─ demoRecommendationService.js
│  ├─ utils/
│  │  ├─ bmi.js
│  │  ├─ calorieEstimate.js
│  │  └─ formatters.js
│  ├─ styles/
│  │  ├─ globals.css
│  │  └─ components.css
│  └─ main.jsx
└─ README.md
```

This structure is guidance, not a reason to over-engineer. Keep files small and group related components logically.

## 10. UX, correctness, and safety requirements

- All visible buttons, links, tabs, filters, forms, and menu items must work. Do not leave decorative controls that appear interactive but do nothing.
- Include loading, empty, success, and error states where appropriate.
- Validate required form inputs and show clear inline feedback.
- Use confirmation dialogs for destructive actions.
- Do not show booking slots as available after they have been booked/closed.
- Prevent duplicate bookings for the same venue/date/time slot in the demo data.
- Use role-based route guards and clearly show the active role/account.
- Provide logout and a way back to the correct dashboard.
- Make mobile navigation usable and avoid horizontal overflow.
- Use accessible labels, keyboard-friendly controls, and sufficient contrast.
- Never claim that demo data, AI recommendations, BMI categories, calorie estimates, reminders, or payments are clinically validated or production-connected.
- BMI, calorie, and nutrition sections must include concise informational disclaimers.

## 11. Development workflow for Antigravity

Work in small, verifiable phases. Do not attempt to implement the entire system in one uncontrolled code dump.

Recommended phases:
1. Inspect workspace and create the Vite React JavaScript scaffold.
2. Build the design system, global layout, landing page, and login page.
3. Implement demo accounts, role-aware authentication, and route protection.
4. Implement Member Free/Premium dashboards and member features.
5. Implement Manager dashboard, venue management, availability, and bookings.
6. Implement Admin dashboard and venue verification.
7. Connect all features through shared localStorage services and complete the end-to-end workflow.
8. Add/download local photography and polish responsive layouts.
9. Run lint/build checks, fix all runtime errors, and manually verify the demo workflow.

Before editing, inspect the existing files. Preserve working code and avoid unnecessary rewrites. After each phase, summarize changed files and checks performed.

Do not stop after generating a visual mockup. The required outcome is an interactive website with working local demo flows.

## 12. Definition of done

The project is complete only when:
- `npm install` succeeds.
- `npm run dev` starts the website locally.
- `npm run build` completes without errors.
- The landing page looks polished and includes relevant photography.
- All four demo accounts can log in and reach the correct role/tier dashboard.
- Free and Premium visibly differ in the intended feature access.
- BMI and demo recommendation logic produce stable results from user inputs.
- Member activity, targets, events, and bookings work with seeded local data.
- Manager can manage venues/availability and update booking statuses.
- Admin can approve/reject venues.
- The end-to-end manager → admin → member → manager booking workflow works.
- Updates persist after refresh through localStorage.
- Reset Demo Data restores a known clean demo state.
- The interface is responsive and has no obvious broken images, dead buttons, or console errors.
- README explains setup, demo credentials, localStorage behavior, limitations, and how to reset the demo.
