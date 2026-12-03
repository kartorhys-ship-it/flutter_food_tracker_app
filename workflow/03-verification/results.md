# Verification results

The recorded runs used Flutter 3.47.0 and Dart 3.13.0 on Windows. Case IDs link to the [acceptance criteria](../01-requirements/requirements.md#acceptance-criteria). For scope and reproduction steps, see the [verification overview](CONTEXT.md).

## Trace a requirement to evidence

| Case | Requirement | Reproducible check |
| --- | --- | --- |
| FT-01 | Splash opens the list with the add control. | [Splash widget test](../../test/widget_test.dart#L37) |
| FT-02, FT-04 | Create, reopen, edit, dismiss the delete prompt, then confirm deletion. | [Entry lifecycle widget test](../../test/widget_test.dart#L45) |
| FT-03 | Reject invalid input and clear the Add form. | [Cancel and reset test](../../test/widget_test.dart#L75) · [Boundary test](../../test/widget_test.dart#L90) |
| FT-04, FT-05 | Replace a photo and delete the row and its remaining photo. | [Hosted Supabase test](../../test/supabase_hosted_test.dart#L13) · [Observed result](#follow-up-verification) |

For the full set of cases, see the [acceptance criteria](../01-requirements/requirements.md#acceptance-criteria).

[GitHub Actions history](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/workflows/flutter-verification.yml) shows the tested commit, Flutter version, analyzer result, and widget test output. It runs without Supabase credentials. The hosted check is a separate local integration test.

**First CI baseline:** [Flutter verification run #1](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/runs/47138968243) passed on [commit `525b922`](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/525b922127df13a7c12e7b98c99719f2a43d15b2). Open **Analyze and run widget tests** to see the Flutter version, analyzer output, and test log for that commit.

## TDD results

| Case | Check | Expected result | Observed result | Status |
| --- | --- | --- | --- | --- |
| FT-01–FT-04 | Red on the scaffold. Run `flutter test --no-pub --reporter expanded` after adding the three feature tests. | The tests fail because the tracker screens and actions are still missing. | Three tests failed. FT-01 could not find the **+** control. The other two tests could not enter the Add flow. | Expected failure |
| FT-01 | Green. Launch the app in a 360 × 640 widget test. | Splash proceeds to the empty list and the **+** control is available. | The list opened and the test found the add control. After the UI update, the test also found all six Splash images. | Passed |
| FT-02, FT-04 | Green. Save a meal without a photo, reopen it, change its name, save, then confirm deletion. | The new and renamed rows appear after their respective saves. The row disappears after deletion. | The widget test found the saved and renamed rows and confirmed that the deleted row was gone. | Passed |
| FT-03 | Green. Save a blank form, then enter a name and choose a meal before tapping **ยกเลิก**. | Show required-name feedback. Cancel clears the entered name and the error state. | The name error appeared. The entered name and error text cleared after cancel. | Passed |

The original three [widget tests](../../test/widget_test.dart) passed after implementation and again after the UI changes. The follow-up run passed four widget tests and one hosted Supabase test.

The [scaffold commit](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/25dcd11) is the starting point. The [implementation commit](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/4cdfeac) contains the tracker flows and their passing tests. The Red result above is the recorded local run. The original tracker suite has no separate Red commit on the scaffold. The later form-rule extraction has its own reproducible Red commit.

## Form rules Red and Green

The focused command was `flutter test --no-pub --reporter expanded test/food_form_rules_test.dart`.

| Phase | Tested change | Observed result |
| --- | --- | --- |
| Red | Add six unit tests and placeholder rule functions. [Reproducible Red commit](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/3e5b876e7c04cb23b43c3196a90c87db3421a2dd) | Three acceptance tests failed because the placeholders returned null for valid input. Two rejection tests and the existing date-format check passed. |
| Green | Implement name, price, and people rules. Use the same rules for form validation and saved values. | All six unit tests and four widget tests passed. The hosted Supabase lifecycle test passed separately in the same local test run. |

The refactor passed static analysis, six unit tests, and four widget tests in [GitHub Actions run #2](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/actions/runs/47141997717) on [commit `1291cd3`](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/1291cd31d0add2bc42fb68eeff9fe0e7798a20ec). A local `flutter build web --no-pub --no-wasm-dry-run` also completed successfully.

## Build and manual verification

| Check | Command or action | Expected result | Observed result | Status |
| --- | --- | --- | --- | --- |
| Dependencies | `flutter pub get --offline` | Flutter resolves the package dependencies. | Dependencies resolved on the scaffold and on the implemented app. | Passed |
| Static analysis | `flutter analyze --no-pub` | No analyzer issues. | Analysis reported no issues on the scaffold and after the UI changes. | Passed |
| Web build | `flutter build web --no-pub` | Flutter produces a runnable web build. | Flutter built `build/web`. The build was served over loopback for browser checks. | Passed |
| FT-01, FT-02, FT-06 · Browser | At 1280 × 720, open the empty list, open Add, save ข้าวผัด for กลางวัน at ฿120.50 with two people, and reopen it. Recheck Splash and list after the UI updates. | The list and forms render, the saved entry reopens with its values, and the updated Splash and list display as designed. | The browser displayed both list states and the add/edit forms. The saved name, date, meal, price, and count were visible across the list and edit form. The updated Splash showed all six images. | Passed |
| FT-05 · Hosted Supabase | Run a web build configured for Supabase. Save เบอร์เกอร์ (ทดสอบ Supabase) with a PNG, reload, then inspect the row and object in the Dashboard. | The record and image survive a reload, with a matching object in Storage. | The row and thumbnail appeared after reload. The Dashboard found the record in `food_tracker_tb`, its object in `food_tracker_bk`, and `photo_uploaded = true`. | Passed |
| Android debug APK | `flutter build apk --debug --no-pub` | Flutter produces an installable debug APK. | Flutter created `build/app/outputs/flutter-apk/app-debug.apk`. The connected Android device reported offline. | Build passed |

## Follow-up verification

| Case | Method | Expected result | Observed result | Status |
| --- | --- | --- | --- | --- |
| FT-03 · Validation boundaries | Widget test at 360 × 640. Submit prices of −1 and abc, a people count of 1.5, and missing meal/date. Then submit a valid meal with price 0 and one person. | Invalid fields display feedback and keep the form open. The valid boundary values save. | All invalid fields showed their feedback. The valid entry saved and reopened with price 0 and one person. | Passed |
| FT-04 · Dismiss deletion | In the edit form, open the delete prompt and tap **ยกเลิก**, then reopen the prompt and confirm. | Dismiss keeps the entry available for editing. Confirm removes it. | The edit screen remained after dismissing. The row disappeared after confirmed deletion. | Passed |
| FT-04, FT-05 · Hosted photo replacement and deletion | Run the [opt-in hosted test](../../test/supabase_hosted_test.dart) with local Supabase settings. Sign in anonymously, save an isolated entry with a PNG, update it with a different PNG, and delete it. | The updated row points to the only remaining photo after replacement. Confirmed repository deletion removes both the row and photo. | The row reopened with the revised name and a URL for the new object. Bucket listing showed only the new object after replace and no objects after delete. The deleted row was absent. | Passed |

The hosted test uses the app's Supabase repository directly. It is skipped by default and runs only when explicitly enabled. In PowerShell:

```powershell
$env:FOOD_TRACKER_HOSTED_CHECK = '1'
flutter test --no-pub --reporter expanded
Remove-Item Env:FOOD_TRACKER_HOSTED_CHECK
```

A focused local rerun on [commit `9e15b1f`](https://github.com/kartorhys-ship-it/flutter_food_tracker_app/commit/9e15b1f5e505c883bc5ad2c9b40b47ae9f7bfcf5) with `FOOD_TRACKER_HOSTED_CHECK=1` produced:

```text
00:00 +0: FT-04 and FT-05 hosted Supabase replaces and removes the photo
00:08 +1: All tests passed!
```

## Checks still open

| Case | How to verify | Expected result | Status |
| --- | --- | --- | --- |
| FT-01, FT-06 · Android runtime | Install the APK on an Android device, open it, and navigate through the forms with the keyboard open. | Splash opens the list. Scrolling keeps all form controls reachable. | Pending device check |
| FT-05 · Android camera | Use the camera control on Android and save a test meal with the captured image. | The captured photo appears in the app and uploads to Storage. | Pending device check |
