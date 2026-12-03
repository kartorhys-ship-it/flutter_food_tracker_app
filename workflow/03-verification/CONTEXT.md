# Verification

This page maps the [Assignment 09 acceptance criteria](../01-requirements/requirements.md#acceptance-criteria) to the checks performed on Food Tracker. The detailed run history, including the original failing tests, is in [results.md](results.md).

## Coverage and status

| Case | How it was checked | Observed result | Still open |
| --- | --- | --- | --- |
| FT-01 · Splash and navigation | At 360 × 640, assert that the Splash contains six image widgets and advances to an empty food list with the **+** button. Open the populated list in a browser. | Widget test passed. Browser preview showed the six illustrations and the add button in both list states. | Android launch on a device. |
| FT-02 · Add a meal | In the widget test, enter ข้าวผัด, กลางวัน, ฿120.50, two people, and a date. Save without a photo and reopen the row. In the browser, check that the saved date, meal, price, and count appear in the list or edit form. | Add and reopen passed in the widget test. The browser showed the saved list row and its form values. | — |
| FT-03 · Validation and reset | Attempt to save a blank form, check the food-name error, type a name and select a meal, then tap **ยกเลิก**. | The required-name error appeared and cancel cleared the name and error. A follow-up widget test passed negative/nonnumeric price, fractional people, missing meal/date, and the zero-price/one-person save case. | — |
| FT-04 · Edit and delete | Open the saved row, change its name, save, reopen the updated row, then confirm deletion. | Widget tests confirmed rename, dismissal of the delete prompt, and confirmed deletion. The hosted repository test also updated and deleted an isolated record. | — |
| FT-05 · Supabase photo storage | In a web build configured for hosted Supabase, save เบอร์เกอร์ (ทดสอบ Supabase) with a PNG and reload. Compare the database row's photo URL with the corresponding Storage object in the Dashboard. | After reload, both the entry and thumbnail were visible. The Dashboard confirmed the row in `food_tracker_tb`, the object in `food_tracker_bk`, and `photo_uploaded = true`. A follow-up hosted repository test confirmed the previous object disappeared on replacement and the row and final object disappeared on delete. | Android camera capture. |
| FT-06 · Match the mockup | Review the Splash, empty and populated list, and add/edit forms in the browser. Exercise the forms in widget tests at 360 × 640. | Browser checks covered the Splash illustrations, red app bars, centered logo and **+**, empty area, and a populated row. The add/edit flow passed in the small widget-test viewport. | Full visual and keyboard/scroll check on an Android phone. |

## Reproduce the local checks

The recorded runs used Flutter 3.47.0 and Dart 3.13.0 on Windows. From the project root, run:

```sh
flutter pub get
flutter analyze --no-pub
flutter test --no-pub --reporter expanded
flutter build web --no-pub
flutter build apk --debug --no-pub
```

The six [unit tests](../../test/food_form_rules_test.dart) exercise the extracted form rules and date formatting. The four [widget tests](../../test/widget_test.dart) use the demo service. They exercise the UI without a Supabase connection. The initial TDD run failed on all three tests because the scaffold lacked the add control and the food-entry flow. The implemented app passed all three, and static analysis reported no issues.

The Web and Android debug APK builds were verified separately. The recorded APK build passed on the host while the attached Android device was offline. There is no Android runtime or camera result yet. The hosted verification used a separate Web build with `--dart-define-from-file=supabase.local.json`. See the [README setup steps](../../README.md#connect-supabase).

## Complete the remaining Android checks

1. On Android, launch the configured app and try the Add form with the keyboard open. Scroll through the fields and check that the date picker, **บันทึก** and **ยกเลิก** remain reachable.
2. Save a test entry with a camera photo. Check the row and thumbnail in the app and confirm one matching object in `food_tracker_bk`.
3. Replace the photo. Confirm that the row points to the new object, the thumbnail updates, and the old object is removed.
4. Open the delete prompt and dismiss it. Confirm the entry and photo remain. Open it again and confirm deletion. Check that the row and its remaining photo are removed.
The form boundary and hosted Storage results are recorded in [follow-up verification](results.md#follow-up-verification).

Record the device, command or actions, and observed result in [results.md](results.md) after each check.
