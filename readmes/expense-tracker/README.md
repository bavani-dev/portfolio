# Expense Tracker App

A personal finance mobile application built with **Flutter** and **Material 3** for recording daily expenses, tracking income, attaching receipt images, setting monthly budgets, and viewing spending analytics — with Indian Rupee (`₹`) support and local persistence.

Repository: [github.com/bavani-dev/expensetrackerapp](https://github.com/bavani-dev/expensetrackerapp)

## Features

- **Home Dashboard** (`home_screen.dart`) — Combined overview powered by `MultiProvider` (`ExpenseProvider` & `IncomeProvider`)
- **Expense Tracking & Analytics** (`expenses_screen.dart`, `add_expense_screen.dart`, `analytics_screen.dart`) — Record amount, category, description, and date
- **Receipt / Bill Attachments** — Optional `receiptData` field on the `Expense` model storing base64-encoded images via `image_picker`
- **Income Management** (`income_screen.dart`, `add_income_screen.dart`) — Track income entries alongside expenses
- **Monthly Budget Management** (`budget_screen.dart`) — Plan and monitor monthly budgets
- **Profile & Notifications** (`profile_screen.dart`, `notification_service.dart`) — Local reminders using `flutter_local_notifications`
- **Local Data Storage** — Persists records on device using `shared_preferences`
- **Material 3 Light UI** — Clean light theme (`#F6F8FB` scaffold, `#20A4F3` accent) with `AnekLatin` / Google Fonts typography

## Tech Stack

- **Framework:** Flutter & Dart (`^3.13.2`)
- **State Management:** `provider` (`^6.1.5+1`)
- **Charts:** `fl_chart` (`^1.1.1`)
- **Persistence:** `shared_preferences` (`^2.5.3`)
- **Notifications:** `flutter_local_notifications` (`^22.3.0`)
- **Media:** `image_picker` (`^1.2.3`), `cached_network_image` (`^3.4.1`)
- **UI & Animations:** Material 3, `google_fonts` (`^6.3.0`), `lottie` (`^3.3.1`), `AnekLatin` font

## Project Structure

```text
lib/
├── main.dart
├── models/
│   └── expense.dart
├── providers/
│   ├── expense_provider.dart
│   └── income_provider.dart
├── screens/
│   ├── home/home_screen.dart
│   ├── expenses/expenses_screen.dart
│   ├── add_expense/add_expense_screen.dart
│   ├── analytics/analytics_screen.dart
│   ├── income/
│   │   ├── income_screen.dart
│   │   └── add_income_screen.dart
│   ├── budget/budget_screen.dart
│   └── profile/profile_screen.dart
└── services/
    └── notification_service.dart

assets/
├── fonts/
├── icons/
└── images/
```

## Installation & Running

### Prerequisites
- Flutter SDK & Dart SDK (`>=3.13.2`)
- Android Studio or VS Code
- Android emulator or physical device

### Steps

```bash
git clone https://github.com/bavani-dev/expensetrackerapp.git
cd expensetrackerapp
flutter pub get
flutter run
```

> **Setup Note:** As of inspection, the root `pubspec.yaml` in the repository contains minor syntax typos (`cx` under `dependencies` and `dev_dependencies:git add .`). Remove those stray characters before running `flutter pub get` if needed. The repository also contains a duplicate `new/` subfolder.

## Build Release APK

```bash
flutter build apk --release
```

## Screenshots

No screenshots are currently committed to the repository. App icon and splash assets exist under `assets/icons/` and `assets/images/`.

## Author

**Bavani Muthu** — [github.com/bavani-dev](https://github.com/bavani-dev)
