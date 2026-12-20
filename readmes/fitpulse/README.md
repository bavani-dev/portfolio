# FitPulse

**FitPulse** is a dark-themed **Flutter** fitness tracking application built with **Material 3**. It helps users organize workouts, set daily and weekly fitness targets, review progress charts, calculate BMI, and persist workout history locally on their device.

Repository: [github.com/bavani-dev/fitpulse](https://github.com/bavani-dev/fitpulse)

## Features

- **Home Dashboard** (`home_screen.dart`) — Daily overview inside a four-tab `IndexedStack` navigation shell (`Home`, `Workout`, `Progress`, `Profile`)
- **Workout Tracking**
  - `workout_screen.dart` — Workout overview and listings
  - `exercise_detail_screen.dart` — Individual exercise details
  - `workout_session_screen.dart` — Active workout session flow
  - `workout_history_screen.dart` — Persisted log of completed workouts (newest first)
- **Fitness Goals** (`goals_screen.dart`) — Editable personal targets persisted locally:
  - Daily steps (default: `10000`)
  - Calories burned (default: `1000`)
  - Water intake (default: `3 L`)
  - Weekly workouts (default: `5`)
- **Progress Tracking** (`progress_screen.dart`) — Visualizes fitness activity data using `fl_chart`
- **Profile & BMI** (`profile_screen.dart`, `bmi_screen.dart`) — Manage user name, fitness level (default: `Beginner`), primary goal (default: `Build Strength`), notification toggle, and BMI calculation
- **Local Persistence** (`storage_service.dart`) — Saves profile settings, targets, and JSON-encoded workout history via `shared_preferences` (no backend required)

## Design

- **Theme:** Dark Material 3 (`#0B0F14` scaffold background, `#10141A` navigation bar, `#7CFF6B` accent)
- **Typography:** Custom `AnekLatin` font (`Regular` and `Light`)

## Tech Stack

- **Framework:** Flutter & Dart (`^3.13.2`)
- **UI:** Material 3, `cupertino_icons` (`^1.0.8`)
- **State Management:** `provider` (`^6.1.5+1`)
- **Charts:** `fl_chart` (`^1.0.0`)
- **Persistence:** `shared_preferences` (`^2.5.3`)
- **Formatting & Animation:** `intl` (`^0.20.2`), `lottie` (`^3.3.1`)

## Project Structure

```text
lib/
├── main.dart
├── screens/
│   ├── home/
│   │   └── home_screen.dart
│   ├── workout/
│   │   ├── workout_screen.dart
│   │   ├── exercise_detail_screen.dart
│   │   ├── workout_session_screen.dart
│   │   └── workout_history_screen.dart
│   ├── goals/
│   │   └── goals_screen.dart
│   ├── progress/
│   │   └── progress_screen.dart
│   └── profile/
│       ├── profile_screen.dart
│       └── bmi_screen.dart
└── services/
    └── storage_service.dart

assets/
├── fonts/
├── icons/
└── images/
```

## Installation & Running

### Prerequisites
- Flutter SDK & Dart SDK (`>=3.13.2`)
- Android Studio or VS Code
- Physical Android device or emulator

### Steps

```bash
git clone https://github.com/bavani-dev/fitpulse.git
cd fitpulse
flutter pub get
flutter run
```

## Build Release APK

```bash
flutter build apk --release
```

Output path: `build/app/outputs/flutter-apk/app-release.apk`

## Screenshots

No app screenshots are currently committed in the repository. Launcher icon (`assets/icons/icon.png`) and splash asset (`assets/images/splash.png`) are included.

## Author

**Bavani Muthu** — [github.com/bavani-dev](https://github.com/bavani-dev)
