# Food Tracker

Assignment 09 for `flutter_food_tracker_app`. Record what you ate, the meal, price in baht, number of people and date. Each entry can include a photo.

## Review the app

Web demo screenshots with a sample meal.

| Splash | Food list | Edit meal |
| --- | --- | --- |
| <img src="docs/screenshots/splash.jpg" width="220" alt="Red Food Tracker Splash with the food logo and six food icons"> | <img src="docs/screenshots/food-list.jpg" width="220" alt="Food Tracker list showing the saved fried rice lunch and add button"> | <img src="docs/screenshots/edit-food.jpg" width="220" alt="Edit form showing the saved meal, price, people count, date, and save and delete actions"> |

1. [Run the web demo](#run-the-app). The Splash opens the food list.
2. Tap **+** and enter **ข้าวผัด**, select **กลางวัน**, enter **120.50** baht and **2** people, and pick a date. Tap **บันทึก**.
3. Tap the saved row. Confirm the values are displayed, then try updating the meal or deleting it.

To check that records and photos survive a reload, [connect Supabase](#connect-supabase) before adding the sample meal. Demo mode clears its data on refresh.

## Run the app

Install Flutter and run these commands from the project root.

```sh
flutter pub get
flutter run -d chrome
```

The demo opens without a backend. It keeps entries in memory for the current app session. For Android, start an emulator or connect a phone, then pass its ID from `flutter devices` to `flutter run -d <device-id>`.

### Connect Supabase

1. Create an empty Supabase project and enable anonymous sign-ins in Authentication settings.
2. Run [the migration](supabase/migrations/20261202000000_food_tracker.sql) in the SQL Editor. It creates the entries table, photo bucket and ownership policies.
3. Copy `supabase.example.json` to `supabase.local.json`. Fill in the project URL and publishable or legacy anon key. Use the `SUPABASE_ANON_KEY` field for either client key. The app does not need the database password.
4. Run `flutter run -d chrome --dart-define-from-file=supabase.local.json`, or use your Android device ID in place of `chrome`. Include the same flag in builds that need Supabase.

Entries belong to the current anonymous session. Clearing site data or uninstalling the app can make old entries inaccessible. The bucket follows the public-read example in the board. Anyone with a photo URL can view that photo.

## Use Food Tracker

Tap **+** to add an entry. For example, enter ข้าวผัด, กลางวัน, ฿120.50, 2 people and a date, then tap **บันทึก**. The list shows the name, date and meal. Tap the photo area to use the Android camera or choose an image on web. Tap an entry to edit or delete it. On the add screen **ยกเลิก** clears the form.

## Verify and build

```sh
flutter analyze
flutter test --reporter expanded
flutter build web
flutter build apk --debug
```

| Check | Recorded result |
| --- | --- |
| Flutter analysis | No issues reported |
| Widget tests | Four passed, covering Splash, add/edit/delete, cancel, and form validation |
| Hosted Supabase | Verified saving and reloading a meal with a photo in the browser. An opt-in test also passed photo replacement and deletion against Supabase Storage |
| Web | Build passed and the main flow was exercised in a browser |
| Android | Debug APK build passed. Launch and camera on a device are pending |

### Run the hosted Supabase test

Configure `supabase.local.json` as above. Use a test project where the anonymous client is allowed to create test records. The test creates one isolated meal and two test images and verifies their cleanup. The default test run skips this check.

```powershell
$env:FOOD_TRACKER_HOSTED_CHECK = '1'
flutter test test/supabase_hosted_test.dart --reporter expanded
Remove-Item Env:FOOD_TRACKER_HOSTED_CHECK
```

[Detailed verification results and remaining checks](workflow/03-verification/results.md)

`lib/main.dart` configures the app and splash. `lib/src/` contains the entry model, repository and tracker screens. `supabase/` holds the backend schema and policies.

## Interpretable Context Methodology (ICM)

Start at the [workflow index](workflow/CONTEXT.md). Read stages 01–03 in order to follow a requirement through implementation and verification. The tree highlights the project files and directories used along that path.

```text
flutter_food_tracker_app/
├── README.md
├── workflow/
│   ├── CONTEXT.md
│   ├── 01-requirements/
│   │   ├── CONTEXT.md
│   │   └── requirements.md
│   ├── 02-implementation/
│   │   └── CONTEXT.md
│   └── 03-verification/
│       ├── CONTEXT.md
│       └── results.md
├── lib/
│   ├── main.dart
│   └── src/
│       ├── food_entry.dart
│       ├── food_repository.dart
│       └── tracker_screens.dart
├── supabase/
│   └── migrations/
├── test/
│   ├── widget_test.dart
│   └── supabase_hosted_test.dart
├── assets/
├── android/
├── web/
├── pubspec.yaml
└── supabase.example.json
```

| Stage | What it records |
| --- | --- |
| [01 Requirements](workflow/01-requirements/CONTEXT.md) | Screens, form rules, data schema, and acceptance criteria FT-01 through FT-06. |
| [02 Implementation](workflow/02-implementation/CONTEXT.md) | How the Flutter screens, entry model, and Supabase repository work together. |
| [03 Verification](workflow/03-verification/CONTEXT.md) | How each criterion was checked, with commands, observed results, and pending checks in [results.md](workflow/03-verification/results.md). |

For example, follow FT-05 from the [photo-storage requirement](workflow/01-requirements/requirements.md#supabase-data-and-storage), through the [photo replacement logic](lib/src/food_repository.dart), to the [hosted Storage verification](workflow/03-verification/results.md#follow-up-verification).

[Assignment mockup](https://www.figma.com/design/ctA0yLFaSewWh9QACVrXZj/Project---flutter_food_tracker_app)

Food illustration designed by [Smashicons on Flaticon](https://www.flaticon.com/free-icon/burger_1037762).

Splash emoji graphics by [Twitter Twemoji contributors](https://github.com/twitter/twemoji), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The app loads the credited illustration from Flaticon. For offline use, see [local illustration setup](assets/images/README.md).
