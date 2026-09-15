<<<<<<< HEAD
=======
# Community-Connect-Hub
Community Connect Hub is an inclusive digital platform that unites key players across education, commerce, employment, and professional services. By integrating learning, business solutions, career opportunities, and knowledge-sharing, the hub fosters collaboration and empowers communities to thrive in today’s connected world.

>>>>>>> 39edc0810da4269eacbfec30434459b2e1ece35e
# Frontend Developer Guide

This document describes the installation, structure, feature flow, and maintenance model of the Angular frontend for the Isilo web application.

## 1. Overview

The frontend is the public-facing web layer of the project. It is organized around routed pages and reusable UI sections. The site drives business-facing experiences such as:

- landing page marketing and brand positioning
- service discovery pages
- a marketplace and link-hub view
- appointment booking
- contact and about information

The application is primarily built with Angular 21, TypeScript, Bootstrap styling, and route-driven component composition.

## 2. Stack and conventions

- Angular 21
- TypeScript
- Bootstrap 5
- Angular Router
- RxJS and HttpClient
- Standalone component conventions in newer Angular files
- CSS is largely component-scoped, with page-specific layouts and reusable Bootstrap utility classes

## 3. Project structure

```text
frontend/
├── src/
│   ├── app/
│   │   ├── about-us-component/
│   │   ├── appointment-component/
│   │   ├── footer-component/
│   │   ├── home-component/
│   │   ├── home/
│   │   │   ├── consultancy-component/
│   │   │   ├── hardware-component/
│   │   │   ├── home-nav-bar-component/
│   │   │   ├── link-hub-component/
│   │   │   ├── market-place-component/
│   │   │   └── welcome-component/
│   │   ├── nav-bar-component/
│   │   ├── services/
│   │   │   └── appointments.service.ts
│   │   ├── app.routes.ts
│   │   ├── app.ts
│   │   ├── app.html
│   │   ├── app.css
│   │   └── app.config.ts
│   ├── index.html
│   ├── main.ts
│   └── styles.css
├── angular.json
├── package.json
├── tsconfig.json
└── README.md
```

## 4. Component-by-component guide

### 4.1 App shell

#### app.ts
Purpose:
- root Angular application component
- provides the app bootstrap and overall component composition

Responsibilities:
- defines the primary app component
- typically hosts root-level layout integration

#### app.html
Purpose:
- wrapper for top-level app content

Responsibilities:
- contains common markup shared across screens
- usually sits above page-level components and routes

#### app.css
Purpose:
- global visual rules and shared theme declarations

Responsibilities:
- sets the base design language for the app
- stores shared colors, spacing, and generic browser resets

### 4.2 Routing and navigation

#### app.routes.ts
This file is the central navigation definition for the site.

Current routes:
- ``/`` redirects to ``/home``
- ``/home`` contains nested routes for the landing experience
- ``/home/welcome`` loads the welcome section
- ``/home/marketplace`` loads the marketplace area
- ``/home/link-hub`` loads the link-hub directory and jobs area
- ``/contact-us`` loads the appointment page
- ``/about-us`` loads the about page
- wildcard route redirects to ``/home/welcome``

Why this matters:
- pages are route-driven rather than hardcoded in one layout
- child routes keep launch screens and category pages modular

### 4.3 Home container

#### home-component.ts
This is a container component for the primary home experience. It imports `RouterModule` and acts as the shell that renders the home views.

Responsibilities:
- route container for home pages
- renders nested content using child routes
- centralizes the home section layout without duplicating markup

### 4.4 Navigation components

#### nav-bar-component.html
This is the main header navigation component. It uses a sticky header, brand area, and card-style navigation links.

Key features:
- brand logo and title
- collapsible mobile menu
- navigation cards for Home, Services, and Contact Us
- emphasis styling for the contact action

Why it matters:
- this defines the primary cross-site navigation pattern
- it is one of the most visible brand and conversion elements on the site

#### home-nav-bar-component.ts
This component contains route navigation methods for the home sub-pages.

Methods:
- `HubInBox()`
- `Marketplace()`
- `LinkHub()`

These are simple router-driven interactions that move between the home sections.

### 4.5 Content landing pages

#### welcome-component.ts
This is the default landing page and most business-oriented marketing view.

Features:
- rotating carousel of campaign slides
- business area cards
- auto-scroll interval logic
- navigation to the contact page through `contactUs()`

State managed locally:
- `slides`
- `currentSlide`
- `businessAreas`
- `carouselInterval`

Lifecycle hooks:
- `ngOnInit()` starts the carousel
- `ngOnDestroy()` stops it

This pattern is a good example of a simple local, component-level state model without a global store.

#### market-place-component.ts
This page is modeled as a listing board with search and category filters.

Features:
- search across item names and descriptions
- category selection for `talent`, `assets`, and `exchange`
- filtered listing results
- WhatsApp inquiry links

State:
- `searchQuery`
- `selectedCategory`
- `listings`
- `filteredListings`

The filtering logic is fairly conventional: user interaction updates local component state and the filtered list is re-rendered.

#### link-hub-component.ts
This is a directory-like page that mixes social/professional networking with job listings.

Features:
- `members` and `jobs` tabs
- list/grid layout switching
- search and filtering for both members and jobs
- WhatsApp contact links for networking and applications

State:
- `searchQuery`
- `activeTab`
- `layoutMode`
- `members`
- `jobs`
- `filteredMembers`
- `filteredJobs`

This is a strong example of component-local state used for interactive filtering and layout mode selection.

### 4.6 About and contact

#### about-us-component.ts
This is a simple static page component. It contains minimal logic and mostly renders content from the template and CSS.

Responsibilities:
- company presentation
- value proposition summary
- brand and mission information

#### appointment-component.ts
This is the most action-oriented form component in the frontend.

Responsibilities:
- collect user booking information
- validate form state
- send booking payload to the service
- show success or error messages
- reset the form after a successful submit

Important state and behavior:
- `appointment` object stores all user input fields
- `confirmationMessage` is shown after successful booking
- `errorMessage` is shown when the call fails
- `bookAppointment(form)` calls the API service and handles both success and failure callbacks
- `setTimeout()` clears status messages after a few seconds

This is the primary business conversion flow for the app.

### 4.7 Footer

#### footer-component.ts
The footer component handles secondary navigation actions and service-related links. It routes users to category pages such as hardware or consultancy.

Responsibilities:
- shared site footer content
- quick route access to service categories
- general website closure and navigation

## 5. Feature map for each page

### 5.1 Home page
Feature map:
- hero/marketing area
- category navigation
- sub-page routing via nested child routes
- default child route: welcome

Primary route:
- `/home`

Key components:
- `HomeComponent`
- `WelcomeComponent`
- `MarketPlaceComponent`
- `LinkHubComponent`

### 5.2 Welcome page
Feature map:
- hero carousel + slides
- campaign messaging
- trust and value propositions
- CTA to contact page
- business area cards

Primary route:
- `/home/welcome`

User goals:
- understand the business offering
- see service categories
- move to contact or engagement flow

### 5.3 Marketplace page
Feature map:
- searchable listing board
- category filters
- listings with price, location, and metadata
- WhatsApp inquiry actions

Primary route:
- `/home/marketplace`

User goals:
- browse services and offers
- filter by category or text
- contact the provider quickly

### 5.4 Link Hub page
Feature map:
- tabbed member/job list
- search and filtering
- grid/list switch
- direct contact actions

Primary route:
- `/home/link-hub`

User goals:
- connect with talent or professionals
- discover jobs or opportunities
- browse network offerings

### 5.5 Contact / Booking page
Feature map:
- appointment form
- validation and input capture
- API submission to backend
- success/error feedback
- form reset after successful submit

Primary route:
- `/contact-us`

User goals:
- request a consultation or booking
- provide service preferences and contact details

### 5.6 About page
Feature map:
- company storytelling
- brand explanation
- mission and business framing

Primary route:
- `/about-us`

User goals:
- understand the business and purpose
- establish trust before engaging

## 6. Developer notes for styling and state management

### 6.1 Styling approach
The project uses a hybrid approach:

- Bootstrap utilities for layout and spacing
- component-specific CSS files for targeted styling
- custom classes for brand identity, cards, and glass-style UI effects

Common styling patterns observed:
- `sticky-top` used for top navigation
- card-based layout for navigational links and data elements
- custom hover interactions and transformations
- visual hierarchy enforced through color, spacing, and typography classes

Important pattern:
- styling is mostly local to each component, which keeps concerns close to their usage
- this is a maintainable pattern for a smaller Angular app but can become harder to manage as the project grows

### 6.2 State management approach
The app does not appear to use a centralized state management library such as NgRx or Redux. Instead, it relies on:

- local component state
- class properties and interface objects
- Angular template bindings
- routed page composition

Examples:
- `WelcomeComponent` stores carousel state in class-level fields
- `MarketPlaceComponent` filters a local listings array
- `LinkHubComponent` manages search, tab, and layout state locally
- `AppointmentComponent` manages form state and user feedback messages locally

This is a very lightweight and practical architecture for a marketing and booking site, but it should be expanded thoughtfully if the project adds more complex workflows.

### 6.3 Best practices for future developers
- keep route logic centralized in `app.routes.ts`
- prefer component-local state for page-scoped UI logic
- keep data-fetching in services, not components
- use interfaces for structured payloads like `Appointment` and listing objects
- avoid inline DOM manipulation when a simpler Angular binding or method can handle the same behavior
- keep CSS close to the component that owns the behavior

## 7. Local development workflow

Install dependencies:

```bash
cd frontend
npm install
```

Run the app:

```bash
npm start
```

Build:

```bash
npm run build
```

Test:

```bash
npm test
```

Expected dev URL:

```text
http://localhost:4200
```

## 8. Main files to know

- `src/app/app.routes.ts` — route configuration
- `src/app/appointment-component/appointment-component.ts` — booking logic
- `src/app/services/appointments.service.ts` — API gateway
- `src/app/home/welcome-component/welcome-component.ts` — landing page behavior
- `src/app/home/market-place-component/market-place-component.ts` — catalog/filtering logic
- `src/app/home/link-hub-component/link-hub-component.ts` — directory and jobs behavior
- `src/app/nav-bar-component/nav-bar-component.html` — top navigation layout

## 9. Notes for maintainers

- The app is route-driven and feature-based rather than form-driven in one giant component.
- Booking-related API calls are centralized in the service layer.
- Several sections rely on local state for simple UI logic, which is suitable for the current scale.
- If the site grows significantly, it may be helpful to introduce a more structured state solution or shared service layer for cross-page data.

This guide should give a developer enough context to navigate the frontend confidently, understand the route structure, and modify page-specific features without breaking the app’s architecture.
<<<<<<< HEAD
=======

Access here https://isilolinkhub.co.zw/home/trade-civic-link-hub
>>>>>>> 39edc0810da4269eacbfec30434459b2e1ece35e
