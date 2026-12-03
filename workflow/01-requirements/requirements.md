# Food Tracker requirements

Assignment 09 asks for a Flutter Food Tracker and submission of the GitHub repository link. The [Figma board](https://www.figma.com/design/ctA0yLFaSewWh9QACVrXZj/Project---flutter_food_tracker_app) shows four screens, two states of the list, and the Supabase database and storage setup. The requirements below capture those behaviors and the decisions needed for cases the board leaves open.

## Screens and navigation

| Screen | What the user sees | What the user can do |
|---|---|---|
| Splash | Red background, food illustration, yellow Food Tracker title, six food icons in order 🍔 🍟 🌭 🍿 🍨 🧁, and a yellow loading indicator | Wait for the list to open automatically |
| Food Tracker, empty | Red app bar, food illustration centered at the top, light gray empty area, and a red **+** button centered at the bottom | Tap **+** to open Add |
| Food Tracker, populated | Same header and **+** button. Entries sit below the illustration on alternating pale green and gray rows. Each row shows its thumbnail if one exists, food name, date, meal label, and a red chevron | Scroll, tap a row to open Edit/Delete, or tap **+** to open Add |
| Food Tracker (เพิ่ม) | Photo control, food name, four meal choices, price, number of people, date picker, green **บันทึก**, and red **ยกเลิก** | Enter details, optionally take a photo on Android, save, or clear the form |
| Food Tracker (แก้ไข/ลบ) | Same fields with the existing values and photo, green **บันทึกแก้ไข**, and red **ลบข้อมูล** | Change any field, optionally replace the photo, save changes, or delete the entry |

Both forms use a pale background and a red app bar with back navigation. The selected meal is green and the other choices are gray. On web, the photo control opens a file chooser. Rows without a photo use a placeholder icon. The list's information dialog shows asset attribution and identifies demo mode when active.

## Form rules

| Field | Requirement | Feedback on invalid input |
|---|---|---|
| กินอะไร | A name containing at least one non-whitespace character. Trim leading and trailing whitespace before saving | กรอกชื่ออาหาร |
| กินมื้อไหน | Select exactly one of เช้า, กลางวัน, เย็น, ว่าง. Store the selected Thai label verbatim | เลือกมื้ออาหาร |
| กินไปกี่บาท | Finite numeric amount in baht, zero or greater. Decimal values such as 120.50 are allowed | กรอกราคาเป็นตัวเลขตั้งแต่ 0 บาท |
| กินกับกี่คน | Positive whole number within the Postgres integer range (1 to 2,147,483,647) | กรอกจำนวนคนเป็นจำนวนเต็มบวก |
| กินไปวันไหน | Select a date from 1900-01-01 through 2100-12-31. Save it in Gregorian YYYY-MM-DD format | เลือกวันที่ |
| รูปอาหาร | Optional. A canceled photo picker keeps the current selection. Edit keeps the existing photo unless the user selects a replacement | Show feedback if opening the camera or picker fails |

The board calls for validation and specifies the meal labels. The required-field rules, numeric bounds, date-picker range, and feedback text are implementation decisions.

On an invalid save, keep the form and entered values visible and make no write. On the Add screen, **ยกเลิก** clears the text, meal, date, pending photo, and validation messages while staying on the form. On the Edit/Delete screen, deletion requires confirmation. Dismissing the confirmation leaves the record intact.

## Supabase data and storage

Use the `food_tracker_tb` table for entries. Use the `food_tracker_bk` bucket for optional images. Display entries newest-created first.

| Column | Type | Value |
|---|---|---|
| `id` | UUID | Entry identifier |
| `created_at` | timestamptz | Creation timestamp |
| `owner_id` | UUID | Anonymous Supabase user that owns the entry |
| `foodName` | text | Trimmed food name |
| `foodMeal` | text | One of the four Thai meal labels |
| `foodPrice` | double precision | Price in baht |
| `foodPerson` | integer | Number of people |
| `foodDate` | text | Gregorian date as YYYY-MM-DD |
| `foodImageUrl` | nullable text | Uploaded photo URL, or null when no photo was supplied |

- **Add.** Insert a new row. If the user supplied a photo, upload it to the bucket and save its URL with the row. Return to the list and show the new entry after saving.
- **Edit.** Update the selected row. When replacing a photo, upload the new one, update the row to point to it, and remove the previous object. An edit without a new photo retains the current URL.
- **Delete.** After confirmation, delete the row and remove its photo object if present. Refresh the list after the operation.
- **Failures.** A failed load offers retry. A failed save or delete reports an error. If a row change succeeds but old-photo cleanup fails, refresh the list and notify the user about the cleanup failure.
- **Access.** The app uses anonymous Supabase sign-in. Row-level security restricts entries and photo writes to their owners. A photo can be read by anyone with its public URL, following the public bucket shown in the mockup. Demo mode keeps entries in memory for the current session.

The table and bucket names and food columns come from the board. The owner field, access policies, refresh ordering, and failure handling are implementation decisions. See the [SQL schema and policies](../../supabase/migrations/20261202000000_food_tracker.sql).

## Acceptance criteria

| Case | What to try | Pass condition | Verification |
|---|---|---|---|
| FT-01 | Launch with an empty database, then with an existing entry | Splash shows the six icons in order and proceeds to the list. The **+** button is available in both states | Widget test and browser check |
| FT-02 | Add ข้าวผัด, กลางวัน, ฿120.50, 2 people, dated 2026-12-02, without a photo | List shows ข้าวผัด, 2026-12-02, and กลางวัน. Reopening the entry shows price and number of people. Photo is empty | Widget test and browser check |
| FT-03 | Try saving a blank name, missing meal/date, negative or nonnumeric price, or zero/fractional people. Then fill fields and tap **ยกเลิก** | Invalid fields show their messages and nothing is saved. Cancel clears all fields and selections. Zero price and one person are valid boundaries | Widget tests for blank form, reset, and numeric boundaries. [Pure Dart unit tests](../../test/food_form_rules_test.dart) for the name, price, and people rules |
| FT-04 | Open a saved row, change the name, and save. Open again, dismiss deletion once, then confirm it | The new name appears. Dismiss leaves the entry visible. Confirm removes it from the list | Widget test for update, dismissal, and confirmed deletion. Hosted repository check for update and delete |
| FT-05 | With Supabase configured, save with a photo, reload, replace the photo, then delete the entry | Row and thumbnail survive reload. Replacement updates the URL and removes the old object. Confirmed deletion removes the row and remaining photo | Hosted web check for save and reload. Hosted repository check for replacement and deletion. Android check for camera |
| FT-06 | Compare Splash, both list states, and both forms against the board at phone size | Splash colors and icons, centered logo and **+**, alternating rows, form field order, green selected meal and save, and red cancel/delete match the reference. Controls stay reachable by scrolling on a small display | Visual comparison and small-viewport check |

[Verification results](../03-verification/results.md) record which checks were run and which are still open.
