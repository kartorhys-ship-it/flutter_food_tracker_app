# Acceptance criteria

| Case | Action | Expected result | Source | Check |
|---|---|---|---|---|
| FT-01 | Launch app | Splash opens the list, with an add button in both empty and populated states | Figma | Widget |
| FT-02 | Enter name, meal, price, people and date, then save | List displays the saved entry with its date and meal. Photo is optional | Figma | Widget |
| FT-03 | Save invalid input or cancel add form | Invalid input produces inline feedback. Cancel clears input and selections | Figma and validation decisions below | Widget |
| FT-04 | Open a row, edit and save, then delete | Updated data appears on return. Confirmed deletion removes the row | Figma | Widget |
| FT-05 | Take, replace or delete an entry photo | Storage uploads the new photo and removes superseded or deleted photos | Figma | Repository and Android camera check |
| FT-06 | Compare app with board | Red splash and app bars, pale forms, green selected meal and save, red cancel/delete, alternating list rows | Figma | Visual and small-viewport check |

Use `food_tracker_tb` and `food_tracker_bk`. Store meal exactly as เช้า, กลางวัน, เย็น or ว่าง. Require a trimmed name, a selected meal and date, a finite nonnegative price and a positive whole number of people. The brief leaves those validation details open.
