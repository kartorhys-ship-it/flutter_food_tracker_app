# Verification results

## Planned manual checks

- FT-05: On Android, take a photo, save, replace it, then delete the entry. Check the bucket after each operation.
- FT-06: Compare splash, list and both form states at phone size against Figma. Scroll and use the keyboard on a small viewport.

## Red

- flutter test --no-pub --reporter expanded: FT-01 expected the add control and found none. FT-02, FT-03 and FT-04 could not enter the missing add flow. Three tests failed on the scaffold.

## Green and build checks

- Flutter 3.47.0, Dart 3.13.0, Windows host.
- Scaffold `flutter pub get --offline` and `flutter analyze --no-pub` passed. The scaffold-phase test invocation picked up the new tests and provided the same missing-control failures as Red.
- `flutter pub get --offline` resolved the app dependencies.
- `flutter analyze --no-pub`: no issues found.
- `flutter test --no-pub --reporter expanded`: 3 passed at 360 × 640. FT-01 verifies entry into the empty list. FT-02 and FT-04 cover saving without a photo, reopening, updating and confirming deletion. FT-03 covers required-field feedback and clearing the form.
- `flutter build web --no-pub`: passed, output in `build/web`.
- FT-05: live Supabase and camera checks require a configured backend and an Android device.
- FT-06: reviewed the Figma frames and exercised the scrollable form in widget tests. Browser access to the local preview timed out, so the pixel-by-pixel comparison remains open.
