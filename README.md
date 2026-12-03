# Food Tracker

Log meals with their date, price in baht, number of people, and an optional photo. Open any saved entry to edit or delete it.

Assignment 09 · [Figma mockup](https://www.figma.com/design/ctA0yLFaSewWh9QACVrXZj/Project---flutter_food_tracker_app)

## App preview

Web demo · Splash → saved meal → edit form

| Splash | Food list | Edit meal |
| --- | --- | --- |
| <img src="docs/screenshots/splash.jpg" width="220" alt="Red Food Tracker Splash with the food logo and six food icons"> | <img src="docs/screenshots/food-list.jpg" width="220" alt="Food Tracker list showing the saved fried rice lunch and add button"> | <img src="docs/screenshots/edit-food.jpg" width="220" alt="Edit form showing the saved meal, price, people count, date, and save and delete actions"> |

## Try the web demo

The project was verified with **Flutter 3.47.0**. Install Flutter and Chrome, then run these commands from the project root.

```sh
flutter pub get
flutter run -d chrome
```

1. After the Splash opens the list, tap **+**.
2. Enter **ข้าวผัด**, select **กลางวัน**, set the price to **120.50** baht and the number of people to **2**, then pick a date. Tap **บันทึก**.
3. The list should show **ข้าวผัด** with its date and meal. Tap the row to check the price and people count in the edit form, then try updating or deleting the meal.

Tap the photo area to choose an optional image. On the Add screen, **ยกเลิก** clears the form. Demo entries are held in memory and clear when you refresh. To keep entries and photos across reloads, use the Supabase setup below.

## Connect Supabase

1. Create an empty Supabase project and enable anonymous sign-ins in Authentication settings.
2. Run the [SQL migration](supabase/migrations/20261202000000_food_tracker.sql) in the SQL Editor to create the entries table, photo bucket, and access policies.
3. Copy `supabase.example.json` to `supabase.local.json`. Enter your project URL and set `SUPABASE_ANON_KEY` to the publishable or legacy anon key.
4. Run `flutter run -d chrome --dart-define-from-file=supabase.local.json`. Pass the same configuration flag when building a version that needs Supabase.

Entries belong to the current anonymous session. Clearing browser site data or uninstalling the app can make previous entries inaccessible. Anyone with a photo URL can view that photo.

### Run on Android

Start an emulator or connect a phone. Run `flutter devices` to find its ID, then use `flutter run -d <device-id>`. Include `--dart-define-from-file=supabase.local.json` to persist entries in Supabase. The photo control opens the camera on Android.

<a name="verify-and-build"></a>

## Verification

| Check | Recorded result |
| --- | --- |
| Flutter analysis | No issues reported |
| Widget tests | Four passed, covering Splash, add/edit/delete, cancel, and form validation |
| Hosted Supabase | The web app saved a meal and photo that were still visible after reload. The opt-in hosted test passed photo replacement and deletion |
| Web | Build passed and the main flow was exercised in a browser |
| Android | Debug APK build passed. Launch and camera on a device are pending |

To reproduce the local checks from the project root:

```sh
flutter analyze
flutter test --reporter expanded
flutter build web
flutter build apk --debug
```

### Run the hosted Supabase test

Configure `supabase.local.json` as above. The hosted test creates an isolated meal and two test images and verifies their cleanup. The default test run skips it.

```powershell
$env:FOOD_TRACKER_HOSTED_CHECK = '1'
flutter test test/supabase_hosted_test.dart --reporter expanded
Remove-Item Env:FOOD_TRACKER_HOSTED_CHECK
```

[Detailed verification results and remaining checks](workflow/03-verification/results.md)

<a name="interpretable-context-methodology-icm"></a>

## Project structure and ICM

For Interpretable Context Methodology (ICM), start at the [workflow index](workflow/CONTEXT.md). Read stages 01–03 in order to follow a requirement through implementation and verification. The tree highlights the project files and directories used along that path.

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

## Credits

- Food illustration by [Smashicons on Flaticon](https://www.flaticon.com/free-icon/burger_1037762). See the [offline illustration setup](assets/images/README.md) to use a downloaded copy.
- Splash emoji graphics by [Twitter Twemoji contributors](https://github.com/twitter/twemoji), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
