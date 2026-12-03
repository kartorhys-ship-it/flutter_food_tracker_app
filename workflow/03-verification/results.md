# Verification results

## Planned manual checks

- FT-05: On Android, take a photo, save, replace it, then delete the entry. Check the bucket after each operation.
- FT-06: Compare splash, list and both form states at phone size against Figma. Scroll and use the keyboard on a small viewport.

## Red

- flutter test --no-pub --reporter expanded: FT-01 expected the add control and found none. FT-02, FT-03 and FT-04 could not enter the missing add flow. Three tests failed on the scaffold.

## Initial Green and build checks

- Flutter 3.47.0, Dart 3.13.0, Windows host.
- Scaffold `flutter pub get --offline` and `flutter analyze --no-pub` passed. The scaffold-phase test invocation picked up the new tests and provided the same missing-control failures as Red.
- `flutter pub get --offline` resolved the app dependencies.
- `flutter analyze --no-pub`: no issues found.
- `flutter test --no-pub --reporter expanded`: 3 passed at 360 × 640. FT-01 verifies entry into the empty list. FT-02 and FT-04 cover saving without a photo, reopening, updating and confirming deletion. FT-03 covers required-field feedback and clearing the form.
- `flutter build web --no-pub`: passed, output in `build/web`.
- FT-05: hosted Supabase and camera checks were pending at this stage. See the later hosted backend results below.
- FT-06: served the web build on loopback and checked the empty list, add form, populated list and edit form in a browser at 1280 × 720. Saved ข้าวผัด for กลางวัน with price 120.50 and 2 people and confirmed the list and edit form showed the saved details. The food mark uses emoji artwork and the demo includes a session notice. The 360 × 640 layout was exercised in widget tests.
- flutter build apk --debug --no-pub: passed. The attached Android device was offline, so on-device launch and camera checks remain open.

## Updated UI and hosted backend verification

- Widget tests at 360 × 640 cover the six Splash images, the empty list, add/edit/delete, validation, and reset. Flutter analysis and all three widget tests passed after the UI changes.
- Browser preview: visually verified the Splash illustrations and the empty and populated list layouts.
- Supabase-connected web build: saved a test burger entry with a PNG, reloaded the app, and observed both the row and its photo again. A Dashboard query confirmed the row in food_tracker_tb and the corresponding object in food_tracker_bk. The Android camera and hosted photo replacement/deletion checks remain open.
