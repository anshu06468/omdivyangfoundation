# Divyang Care Rainbow Foundation — Angular website

A responsive Angular 18 standalone application based on the supplied six-page website content PDF.

## Requirements
- Node.js 20.11+ (recommended)
- npm 10+

## Run locally
```bash
npm install
npm start
```
Open http://localhost:4200

## Production build
```bash
npm run build
```

## Routes
- `/` — Home
- `/about` — About Us
- `/team` — Directors & Team
- `/donors` — Donors, Sponsors & Supporters
- `/vision` — Aim, Mission & Vision
- `/activity` — Activities & Achievements
- `/donate` — Donate Us
- `/contact` — Contact Us and enquiry form
- `/volunteer` — Volunteer & Partner
- `/services/hearing-audiology`
- `/services/speech-language`
- `/services/occupational-therapy`
- `/services/aba-behavioural`
- `/services/special-education`
- `/services/cochlear-implant`
- `/services/hearing-aids`

## Navigation dropdown
The Services menu opens on hover and keyboard focus on desktop. Each submenu item uses Angular Router navigation. On narrower screens the navigation becomes a menu and the Services submenu is available within it.

## Before publishing
The PDF explicitly flags details that still need verification. Confirm the foundation's exact registered name/status, directors' titles, operational services, professional qualifications, registration details, donation/bank/UPI information, receipt process and any tax-exemption claims. Do not add an 80G claim unless approval is confirmed. Use authentic team/event photographs only with appropriate consent. The enquiry form currently opens the visitor's email application (`mailto:`); connect it to a backend or form provider for production use.

## Notes
- Angular standalone components and `provideRouter` are used.
- Service page content is driven by a shared `ContentPageComponent` and route data, so adding/editing pages is straightforward.
- Bootstrap Icons are included through `bootstrap-icons`.
