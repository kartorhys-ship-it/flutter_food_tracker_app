# Food Tracker

Log meals with their date, price in baht, number of people, and an optional photo. Open any saved entry to edit or delete it.

Assignment 09 · [Figma mockup](https://www.figma.com/design/ctA0yLFaSewWh9QACVrXZj/Project---flutter_food_tracker_app)

[Run Flutter locally](#try-the-web-demo) · [Try the live Dart rules](https://kartorhys-ship-it.github.io/flutter_food_tracker_app/dashboard/#live-rules) · [Inspect test evidence](#verification)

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

## Run on Android

Start an emulator or connect a phone. Run `flutter devices` to find its ID, then use `flutter run -d <device-id>`. Include `--dart-define-from-file=supabase.local.json` to persist entries in Supabase. The photo control opens the camera on Android.

## Flutter LEGO Architecture

The same Flutter form handles Add and Edit. It collects input and shows feedback from pure Dart rules. A `FoodRepository` handles saving entries and photos, so the demo and Supabase builds use the same screens.

```mermaid
flowchart LR
    Splash["Splash selects repository"] --> List["TrackerList"]
    List --> Form["FoodForm"]
    Form --> Rules["Pure Dart form rules"]
    Form --> Entry["FoodEntry and Meal"]
    Form --> Repository["FoodRepository"]
    List --> Repository
    Repository --> Demo["DemoFoodRepository"]
    Repository --> Hosted["SupabaseFoodRepository"]
    Hosted --> Backend["Supabase Postgres and Storage"]
```

| Showcase | How it works in this app |
| --- | --- |
| Shared Dart rules | The form uses the same functions to validate and save names, prices, and people counts. The browser playground executes those functions with custom inputs or 11 boundary cases. [Dart source](lib/src/food_form_rules.dart) · [Live playground](https://kartorhys-ship-it.github.io/flutter_food_tracker_app/dashboard/#live-rules) |
| One form for Add and Edit | The list supplies `original` when an existing row is opened. The form pre-fills that entry and exposes Save Changes and Delete. Opening it from **+** gives the same form blank defaults and an action to clear it. [TrackerList and FoodForm](lib/src/tracker_screens.dart) |
| Two data sources for the same screens | When configured, the app signs in to Supabase anonymously and supplies the hosted repository. The demo supplies an in-memory repository. Both implement list, save, and delete through `FoodRepository`. Widget tests exercise the demo screens, while the hosted test exercises the real database and bucket. [App setup](lib/main.dart) · [Repository implementations](lib/src/food_repository.dart) |
| Shared presentation and typed values | `FoodMark` appears on the Splash and list. `FoodEntry` groups the name, meal, price, people count, date, and photo URL. `Meal` carries the four labels written to Supabase. [Shared UI](lib/src/tracker_screens.dart) · [Entry model](lib/src/food_entry.dart) |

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
│       ├── food_form_rules.dart
│       ├── food_repository.dart
│       └── tracker_screens.dart
├── supabase/
│   └── migrations/
├── test/
│   ├── food_form_rules_test.dart
│   ├── widget_test.dart
│   └── supabase_hosted_test.dart
├── tool/
│   └── food_rules_browser.dart
├── docs/
│   └── dashboard/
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

### ICM in practice · FT-05 photo replacement

ICM couples a requirement ID with the context needed to implement it and the evidence needed to review it. For this project, an ID such as `FT-05` follows the same behavior across the requirements, code, and verification.

| Step | What to inspect |
| --- | --- |
| Define the behavior | FT-05 requires the updated entry to point to its new photo and the old object to be removed. The requirements also specify what deleting the entry does to its photo. [Acceptance criteria](workflow/01-requirements/requirements.md#acceptance-criteria) |
| Record the implementation decision | Upload the replacement, update the row, then remove the previous object. If cleanup fails after a successful row update, the app reports it. [Implementation context](workflow/02-implementation/CONTEXT.md) · [Repository code](lib/src/food_repository.dart) |
| Check the evidence | The hosted test compared the saved URL and bucket contents after replacement, then checked that the final row and object were gone after deletion. Camera capture remains a device check. [Verification results](workflow/03-verification/results.md#follow-up-verification) |

## Test-driven development (TDD)

The initial feature tests were written against acceptance criteria FT-01–FT-04 before the tracker flows were implemented. The same suite was run on the scaffold and after implementation. [Red and Green run history](workflow/03-verification/results.md#tdd-results)

| Phase | Example from this project | Observed result |
| --- | --- | --- |
| Red | FT-01 expected a list with an **+** control after Splash. FT-02–FT-04 needed the same control to enter the Add flow. | Three widget tests failed on the scaffold because the control and flow were missing. |
| Green | The same tests exercised navigation, saving a meal, editing and deleting it, and rejecting or clearing incomplete input. | All three passed once the tracker flows were implemented. |
| Regression check | After the UI updates, the suite was rerun. A later check added coverage for invalid values, the zero-price/one-person boundary, and dismissing a delete prompt. | The current widget suite has four passing tests. The separate opt-in hosted test also passed. |

One example is **FT-03**. The test submits an empty form and expects the required-name message. It then enters a name, selects a meal, and taps **ยกเลิก** to check that the name and error disappear. Run it without a Supabase account. [Widget test source](test/widget_test.dart)

```sh
flutter test test/widget_test.dart --plain-name FT-03 --reporter expanded
```

The [hosted test](test/supabase_hosted_test.dart) verifies database and Storage behavior with configured Supabase credentials. See [Verification](#verification) for how to enable it.

### Form rules Red → Green

The [Red commit](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/3e5b876e7c04cb23b43c3196a90c87db3421a2dd) contains the new tests and placeholder functions. Three failed because valid names, prices, and people counts returned null. The existing date formatter and the two rejection tests passed at that stage. After implementing the rules and connecting them to the form, all six targeted unit tests passed.

```sh
flutter test test/food_form_rules_test.dart --reporter expanded
```

[Recorded Red and Green results](workflow/03-verification/results.md#form-rules-red-and-green)

<a name="verify-and-build"></a>

## Verification

| Check | Recorded result |
| --- | --- |
| Flutter analysis | No issues reported |
| Unit tests | Six passed, covering form rules and date formatting |
| Widget tests | Four passed, covering Splash, add/edit/delete, cancel, and form validation |
| Hosted Supabase | The web app saved a meal and photo that were still visible after reload. The opt-in hosted test passed photo replacement and deletion |
| Web | Build passed and the main flow was exercised in a browser |
| Android | Debug APK build passed. Launch and camera on a device are pending |

### Live Dart playground and CI dashboard

[Run the Dart form rules in your browser](https://kartorhys-ship-it.github.io/flutter_food_tracker_app/dashboard/#live-rules). Choose a rule and enter your own value, or select **Run boundary cases** to compare expected and actual values for 11 cases. The playground compiles the same [Dart rules](lib/src/food_form_rules.dart) used by Flutter through a small [browser entry point](tool/food_rules_browser.dart).

Below the playground, the dashboard shows recent GitHub Actions runs. Select a run to inspect check status, the tested commit, and the job log.

[![Flutter verification on main](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/workflows/flutter-verification.yml/badge.svg?branch=main)](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/workflows/flutter-verification.yml)

| Component | What the check proves | Source | Tests and evidence |
| --- | --- | --- | --- |
| Form rules · FT-03 | Trim a name, accept a finite nonnegative price, and enforce the valid people-count range. | [Pure Dart form rules](lib/src/food_form_rules.dart) | [Boundary unit tests](test/food_form_rules_test.dart) |
| Meal model · FT-02 | Format dates with zero-padded months and days before saving. | [FoodEntry and date formatting](lib/src/food_entry.dart) | [Date unit test](test/food_form_rules_test.dart) |
| Food form and list · FT-01–FT-04 | Open the list, save and edit a meal, show validation feedback, clear the form, and confirm or dismiss deletion. | [Flutter screens](lib/src/tracker_screens.dart) | [Widget tests](test/widget_test.dart) |
| Hosted data and photos · FT-04, FT-05 | Replace a photo and remove the old object. Delete both the row and remaining photo. | [Supabase repository](lib/src/food_repository.dart) | [Opt-in hosted test](test/supabase_hosted_test.dart) · [Recorded result](workflow/03-verification/results.md#follow-up-verification) |

The badge reflects static analysis, unit tests, widget tests, and the check that the published browser bundle matches the Dart source. Hosted Supabase runs separately.

### Evidence

- **GitHub Actions** passed static analysis, six unit tests, four widget tests, and the browser-bundle check on `6158a2a`. The previous run stopped at an import lint, before the test steps. The next commit corrected it. [Passing run #4](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/runs/47150559657) · [Earlier run #3](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/runs/47150112216)
- **Hosted Supabase** passed a separate integration test. Replacing a photo removed the old object, and deleting the meal removed the row and its remaining photo. [Recorded hosted test output](workflow/03-verification/results.md#follow-up-verification)
- **TDD history** links the [scaffold commit](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/25dcd11) and [implementation commit](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/4cdfeac). The initial Red failure is documented as a local run. [Recorded Red and Green results](workflow/03-verification/results.md#tdd-results)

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

### Rebuild the browser playground

After changing the Dart rules or the browser entry point, regenerate the bundle from the project root and commit the updated `food-rules.dart.js` alongside the source change.

```sh
dart compile js -O2 --no-source-maps tool/food_rules_browser.dart -o docs/dashboard/food-rules.dart.js
```

[Verification evidence, linked tests, and remaining checks](workflow/03-verification/results.md)

## Credits

- Food illustration by [Smashicons on Flaticon](https://www.flaticon.com/free-icon/burger_1037762). The original PNG is kept out of the public repository because the license restricts standalone redistribution. The app loads the credited illustration from Flaticon. For offline use, see the [local asset setup](assets/images/README.md). [Flaticon license](https://www.flaticon.com/license/license.pdf)
- Splash emoji graphics by [Twitter Twemoji contributors](https://github.com/twitter/twemoji), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
