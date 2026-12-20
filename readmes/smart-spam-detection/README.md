# Smart Spam Detection System (SpamScanner)

A mobile-based message classification system designed to identify legitimate (`HAM`), promotional/unwanted (`SPAM`), and phishing (`SMISHING`) SMS messages using **on-device TensorFlow Lite** inference — keeping user messages local for privacy.

Repository: [github.com/bavani-dev/Smart-Spam-Detection-System](https://github.com/bavani-dev/Smart-Spam-Detection-System)

> **Note:** Submitted as a final-year **Bachelor of Computer Applications (BCA)** project (2025–2026) at Sri Bharathi Arts and Science College for Women, Bharathidasan University. The repository on GitHub currently holds the project description; this README documents the verified Android/Kotlin implementation (`SpamScanner`) from the project workspace.

## Features

- **On-Device ML Classification (`SmsClassifier.kt`)**
  - Loads `sms_spam_model.tflite` and `vocab.txt` locally from app assets
  - Tokenizes incoming SMS text (lowercase + regex split, padded to `maxLen = 200`)
  - Predicts three classes: `HAM`, `SPAM`, and `SMISHING` with confidence score
- **Android SMS Inbox & UI (Jetpack Compose + Material 3)**
  - `InboxScreen.kt` — categorized SMS inbox
  - `ConversationScreen.kt` — threaded conversation viewer
  - `SearchScreen.kt` — message search interface
  - `SpamDetectionScreen.kt` — dedicated spam inspection screen
- **Local Persistence (Room SQLite)**
  - `SmsDatabase.kt` (schema version 3 with migrations `1→2` and `2→3` for `isRead`, `isFromContact`, and `senderName`)
  - `SmsDao.kt` & `SmsMessage.kt` entities
- **Background Processing & Helpers**
  - `SmsReceiver.kt` — listens for incoming SMS broadcasts
  - `SmsReader.kt` — reads device SMS content provider
  - `SpamWorker.kt` — WorkManager background classification worker
  - `ContactHelper.kt`, `NotificationHelper.kt`, `SimHelper.kt`

## Tech Stack

- **Language & UI:** Kotlin, Jetpack Compose, Material 3, Navigation Compose
- **Machine Learning:** TensorFlow Lite (`2.15.0`), TFLite Support & Select TF Ops
- **Local Database:** Room (SQLite) with Kotlin Coroutines / Flow
- **Background Work:** Android WorkManager (`2.9.0`)
- **Build Configuration:** Android Gradle Plugin (Kotlin DSL), `minSdk = 26`, `targetSdk = 36`, Java 11

## Architecture

```text
Incoming SMS (BroadcastReceiver / ContentObserver)
        │
        ▼
  SmsClassifier.kt  ──► loads sms_spam_model.tflite + vocab.txt
        │                (tokenizes locally, maxLen = 200)
        ▼
  Label: HAM | SPAM | SMISHING + confidence score
        │
        ▼
  Room Database (sms_database, v3)
        │
        ▼
  Jetpack Compose UI (Inbox, Conversation, Search, SpamDetection)
```

## Project Structure (`app/src/main/`)

```text
assets/
├── sms_spam_model.tflite
└── vocab.txt

java/com/example/finaldemo/
├── MainActivity.kt
├── SpamApp.kt
├── SmsClassifier.kt
├── SmsDatabase.kt
├── SmsDao.kt
├── SmsMessage.kt
├── SmsReader.kt
├── SmsReceiver.kt
├── Conversation.kt
├── InboxScreen.kt
├── ConversationScreen.kt
├── SearchScreen.kt
├── SpamDetectionScreen.kt
├── ui/theme/
├── utils/
│   ├── ContactHelper.kt
│   ├── NotificationHelper.kt
│   └── SimHelper.kt
└── worker/
    └── SpamWorker.kt
```

## Setup & Running Locally

### Prerequisites
- Android Studio (latest stable with Kotlin support)
- Android SDK 36 (`minSdk 26`)
- Physical Android device or emulator (Android 8.0+)

### Steps
1. Open the Android project directory (`SpamScanner/`) in Android Studio.
2. Let Gradle sync dependencies.
3. Run the app on an emulator or physical device.
4. Grant SMS, notification, contacts, and phone state permissions when prompted.

## Notes

- Python model training scripts are **not** included in the inspected Android folder; only the exported `sms_spam_model.tflite` and `vocab.txt` assets are present.
- Remember to push the source files to the GitHub repository if it is still empty.

## Author

**Bavani Muthu** — [github.com/bavani-dev](https://github.com/bavani-dev)
