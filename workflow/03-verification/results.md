# Verification results

The recorded runs used Flutter 3.47.0 and Dart 3.13.0 on Windows. Case IDs link to the [acceptance criteria](../01-requirements/requirements.md#acceptance-criteria). For scope and reproduction steps, see the [verification overview](CONTEXT.md).

## TDD results

| Case | Check | Expected result | Observed result | Status |
| --- | --- | --- | --- | --- |
| FT-01–FT-04 | Red on the scaffold. Run `flutter test --no-pub --reporter expanded` after adding the three feature tests. | The tests fail because the tracker screens and actions are still missing. | Three tests failed. FT-01 could not find the **+** control. The other two tests could not enter the Add flow. | Expected failure |
| FT-01 | Green. Launch the app in a 360 × 640 widget test. | Splash proceeds to the empty list and the **+** control is available. | The list opened and the test found the add control. After the UI update, the test also found all six Splash images. | Passed |
| FT-02, FT-04 | Green. Save a meal without a photo, reopen it, change its name, save, then confirm deletion. | The new and renamed rows appear after their respective saves. The row disappears after deletion. | The widget test found the saved and renamed rows and confirmed that the deleted row was gone. | Passed |
| FT-03 | Green. Save a blank form, then enter a name and choose a meal before tapping **ยกเลิก**. | Show required-name feedback. Cancel clears the entered name and the error state. | The name error appeared. The entered name and error text cleared after cancel. | Passed |

All three [widget tests](../../test/widget_test.dart) passed after implementation and again after the UI changes. The widget tests use the demo service.

## Build and manual verification

| Check | Command or action | Expected result | Observed result | Status |
| --- | --- | --- | --- | --- |
| Dependencies | `flutter pub get --offline` | Flutter resolves the package dependencies. | Dependencies resolved on the scaffold and on the implemented app. | Passed |
| Static analysis | `flutter analyze --no-pub` | No analyzer issues. | Analysis reported no issues on the scaffold and after the UI changes. | Passed |
| Web build | `flutter build web --no-pub` | Flutter produces a runnable web build. | Flutter built `build/web`. The build was served over loopback for browser checks. | Passed |
| FT-01, FT-02, FT-06 · Browser | At 1280 × 720, open the empty list, open Add, save ข้าวผัด for กลางวัน at ฿120.50 with two people, and reopen it. Recheck Splash and list after the UI updates. | The list and forms render, the saved entry reopens with its values, and the updated Splash and list display as designed. | The browser displayed both list states and the add/edit forms. The saved name, date, meal, price, and count were visible across the list and edit form. The updated Splash showed all six images. | Passed |
| FT-05 · Hosted Supabase | Run a web build configured for Supabase. Save เบอร์เกอร์ (ทดสอบ Supabase) with a PNG, reload, then inspect the row and object in the Dashboard. | The record and image survive a reload, with a matching object in Storage. | The row and thumbnail appeared after reload. The Dashboard found the record in `food_tracker_tb`, its object in `food_tracker_bk`, and `photo_uploaded = true`. | Passed |
| Android debug APK | `flutter build apk --debug --no-pub` | Flutter produces an installable debug APK. | Flutter created `build/app/outputs/flutter-apk/app-debug.apk`. The connected Android device reported offline. | Build passed |

## Checks still open

| Case | How to verify | Expected result | Status |
| --- | --- | --- | --- |
| FT-01, FT-06 · Android runtime | Install the APK on an Android device, open it, and navigate through the forms with the keyboard open. | Splash opens the list. Scrolling keeps all form controls reachable. | Pending device check |
| FT-03 · Validation boundaries | Try negative and nonnumeric prices, a fractional people count, and missing meal/date. Also try a zero price with one person. | Invalid data stays on the form with feedback. The zero-price entry with one person saves. | Pending manual check |
| FT-04, FT-05 · Hosted edit and delete | Save a test meal, replace its photo, dismiss the delete prompt once, then confirm deletion. Observe the row and bucket at each step. | Replacement uploads the new image and removes the old one. Dismiss retains the row and photo. Confirm removes both. | Pending hosted check |
| FT-05 · Android camera | Use the camera control on Android and save a test meal with the captured image. | The captured photo appears in the app and uploads to Storage. | Pending device check |
