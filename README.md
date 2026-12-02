# Food Tracker

Assignment 09 for `flutter_food_tracker_app`. Record what you ate, the meal, price in baht, number of people and date. Each entry can include a photo.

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
3. Copy `supabase.example.json` to `supabase.local.json`. Fill in the project URL and publishable or legacy anon key.
4. Run `flutter run -d chrome --dart-define-from-file=supabase.local.json`, or use your Android device ID in place of `chrome`. Include the same flag in builds that need Supabase.

Entries belong to the current anonymous session. Clearing site data or uninstalling the app can make old entries inaccessible. The bucket follows the public-read example in the board. Anyone with a photo URL can view that photo.

## Use Food Tracker

Tap **+** to add an entry. For example, enter ข้าวผัด, กลางวัน, ฿120.50, 2 people and a date, then tap **บันทึก**. The list shows the name, date and meal. Tap the photo area to use the Android camera or choose an image on web. Tap an entry to edit or delete it. On the add screen **ยกเลิก** clears the form.

## Verify and build

```sh
flutter analyze
flutter test
flutter build web
flutter build apk --debug
```

`lib/main.dart` configures the app and splash. `lib/src/` contains the entry model, repository and tracker screens. `supabase/` holds the backend schema and policies.

[Assignment mockup](https://www.figma.com/design/ctA0yLFaSewWh9QACVrXZj/Project---flutter_food_tracker_app) · [Project workflow](workflow/CONTEXT.md)

Food illustration designed by [Smashicons on Flaticon](https://www.flaticon.com/free-icon/burger_1037762).

Splash emoji graphics by [Twitter Twemoji contributors](https://github.com/twitter/twemoji), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).

The app loads the credited illustration from Flaticon. For offline use, see [local illustration setup](assets/images/README.md).
