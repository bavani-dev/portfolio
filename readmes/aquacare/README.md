# AquaCare — Water Purification & Service Management Platform

A full-stack water purification e-commerce and service management platform consisting of a **Flutter** customer/dealer mobile application, a **React + Vite** admin dashboard, **Firebase** (Authentication, Cloud Firestore, Messaging, Security Rules), and an optional Dockerized **n8n** automation stack.

Repository: [github.com/bavani-dev/aquacare](https://github.com/bavani-dev/aquacare)

## Architecture Overview

```text
AquaCare/
├── mobile_app/     # Flutter mobile application (Customer & B2B Dealer roles)
├── admin_panel/    # React 19 + Vite admin console (Vercel-ready)
├── firebase/       # Firestore security rules (firestore.rules) & composite indexes
└── automation/     # Optional Docker Compose stack (n8n + WAHA + sample workflow & CSV)
```

## Features

### Mobile Application (`mobile_app/`)
- Role-based **Firebase Authentication** (Customer and B2B Dealer accounts, including pending approval flow)
- **Product catalog** (52+ water purifiers, dispensers, pumps, filters, spare parts, and accessories) with tap-to-zoom image lightbox
- Cart & checkout flow with **Razorpay Test Mode** (`razorpay_flutter` + built-in demo test sheet)
- Delivery location picker built with **OpenStreetMap + Nominatim** (`flutter_map`, `latlong2`, `geolocator`)
- Order history & real-time status updates
- Service request booking
- Push & local notifications (**Firebase Cloud Messaging** + `flutter_local_notifications`)
- Light / Dark theme toggle persisted via `shared_preferences`
- Referral credits and configurable EmailJS / TextBee SMS hooks

### Admin Dashboard (`admin_panel/`)
- Role-gated admin authentication (`AdminGate.jsx`, `AdminLogin.jsx`)
- Real-time **Cloud Firestore** subscriptions across:
  - **Overview** — live summary of orders, products, dealers, and service tickets
  - **Orders** — search and filter orders by status and customer type, update order status
  - **Products** — full product CRUD + 1-click 52-product catalog seeder (`catalogSeed.js`)
  - **Dealers** — approve or reject B2B dealer applications (syncs to `users/{uid}` and `dealers/{uid}`)
  - **Service Desk** — assign technicians and update service request status

### Firebase & Security (`firebase/`)
- `firestore.rules` — role- and ownership-based access control for `users`, `products`, `orders`, `dealers`, `service_requests`, `notifications`, and `automation_logs`
- `firestore.indexes.json` — composite indexes for Firestore queries

### Automation Stack (`automation/`)
- Optional `docker-compose.yml` running **n8n** and **WAHA** (`devlikeapro/waha`)
- Sample scheduled workflow JSON (`n8n/aquacare-daily-social-workflow.json`) and catalog CSV (`products_sheet_template.csv`)

## Tech Stack

- **Mobile:** Flutter, Dart (`^3.13.2`), Material 3, Firebase Core/Auth/Firestore/Messaging, `flutter_map`, `latlong2`, `geolocator`, `razorpay_flutter`, `flutter_local_notifications`, `shared_preferences`, `http`
- **Admin Web:** React `^19.3.1`, React DOM `^19.3.1`, Vite `^8.4.0`, Firebase JS SDK `^13.4.0`, Oxlint
- **Backend / Database:** Firebase Authentication, Cloud Firestore, Firebase Cloud Messaging

## Installation & Configuration

### Prerequisites
- Flutter SDK & Dart SDK (`>=3.13.2`)
- Node.js & npm (for `admin_panel/`)
- Firebase project with Authentication and Cloud Firestore enabled

### 1. Clone the repository

```bash
git clone https://github.com/bavani-dev/aquacare.git
cd aquacare
```

### 2. Run the Flutter Mobile App

```bash
cd mobile_app
flutter pub get
flutter run
```

Configuration notes (`mobile_app/lib/config/app_config.dart`):
- Add your `rzp_test_...` key to `AppConfig.razorpayTestKey` to launch the native Razorpay Android SDK, or keep the default demo mode to use the built-in test checkout sheet.
- Optional EmailJS and TextBee SMS keys can be configured in the same file.
- Update `firebase_options.dart` if connecting to your own Firebase project.

### 3. Run the React Admin Panel

```bash
cd admin_panel
npm install
npm run dev
```

For production builds (`admin_panel/`):

```bash
npm run build
npm run preview
```

Set the `VITE_ADMIN_UID` environment variable (in `.env.local` or Vercel project settings) to match your authorized Firebase admin UID.

### 4. Deploy Firestore Rules

```bash
firebase deploy --only firestore:rules,firestore:indexes
```

## Screenshots

Product images exist under `mobile_app/assets/products/`. Live application screenshots can be added to a `screenshots/` folder once captured from a running device/emulator.

## Author

**Bavani Muthu** — [github.com/bavani-dev](https://github.com/bavani-dev)
