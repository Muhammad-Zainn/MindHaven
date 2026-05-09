# Project: MindHaven Pitch Prototype

## Overview
MindHaven is an AI-driven biometric wearable and open telehealth marketplace for mental wellness. This codebase is a functional "smoke and mirrors" prototype built for a startup pitch. It does not need a real backend or database connection right now. We are relying entirely on hardcoded, realistic JSON mock data to simulate the AI and user history.

## Tech Stack
* Framework: Next.js (Strictly using the **Pages Router**, NOT the App Router).
* Language: TypeScript.
* Styling: Tailwind CSS.
* Components: React Functional Components.

## Design System ("Calm-Tech" Aesthetic)
The UI must feel like taking a deep breath—pleasant, calming, and trustworthy.
* Backgrounds: Never pure white. Use soft pearl/off-white (`bg-slate-50`).
* Primary Accent: Soft Teal (`bg-teal-500`, `text-teal-500`).
* Text/Headings: Deep Navy Blue (`text-slate-800` or `text-slate-900`), never pure black.
* Shapes: Extremely soft, rounded corners (`rounded-2xl` or `rounded-full`).
* Shadows: Very gentle, diffused shadows (`shadow-sm`).
* Spacing: Lots of whitespace and padding to reduce visual anxiety.

## Prototype Architecture (Pages Router)
**Public & Auth Routes:**
* `/pages/index.tsx` - Landing/Hook page.
* `/pages/auth/login.tsx` - Standard user login.
* `/pages/auth/signup.tsx` - Standard user signup.
* `/pages/auth/onboarding.tsx` - The "Smart Intake" AI form with fake loading state.
* `/pages/contact.tsx` - Help and Contact Us page for support.

**User App Routes (`/dashboard`):**
* `/pages/dashboard/index.tsx` - Main biometric chart and stress level overview.
* `/pages/dashboard/profile.tsx` - User profile, settings, and privacy toggles.
* `/pages/dashboard/history.tsx` - Timeline of medical history and past alerts.
* `/pages/dashboard/device.tsx` - Wearable hardware status and management.
* `/pages/dashboard/panic.tsx` - The active intervention screen with digital grounding exercises.

**Marketplace & Enterprise Routes:**
* `/pages/directory/index.tsx` - Open psychiatrist marketplace (mock data and filters).
* `/pages/hr-dashboard/index.tsx` - Corporate B2B view (Aggregated, anonymized dark theme).

## Global AI Coding Rules
1. ALWAYS use the Pages router structure. Do not import `next/navigation`, use `next/router`.
2. Do not write complex backend API routes. If data is needed, generate a realistic static JSON array directly inside the component.
3. Keep components modular. If a page gets too long, break it into smaller components.
4. When writing Tailwind, explicitly follow the "Calm-Tech" design system outlined above.
5. Add smooth transitions to buttons and interactive elements (`transition-all duration-300`).