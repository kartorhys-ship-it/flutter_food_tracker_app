import 'package:flutter_food_tracker_app/src/food_entry.dart';
import 'package:flutter_food_tracker_app/src/food_form_rules.dart';
import 'package:flutter_test/flutter_test.dart';

void main() {
  group('FT-03 food form rules', () {
    test('trims the food name and rejects a blank name', () {
      expect(normalizeFoodName(' ข้าวผัด '), 'ข้าวผัด');
      expect(normalizeFoodName('  '), isNull);
    });

    test('accepts zero and finite decimal prices', () {
      expect(parseFoodPrice('0'), 0.0);
      expect(parseFoodPrice('120.50'), 120.5);
    });

    test('rejects negative, nonfinite and invalid prices', () {
      for (final input in ['', '-0.01', 'NaN', 'Infinity', '1e999', 'abc']) {
        expect(parseFoodPrice(input), isNull, reason: input);
      }
    });

    test('accepts the first and last valid Postgres integer counts', () {
      expect(parseFoodPeople('1'), 1);
      expect(parseFoodPeople('2147483647'), 2147483647);
    });

    test('rejects counts outside the range and fractional counts', () {
      for (final input in ['', '0', '-1', '1.5', '2147483648']) {
        expect(parseFoodPeople(input), isNull, reason: input);
      }
    });
  });

  test('FT-02 formats a date with a zero-padded month and day', () {
    expect(dateLabel(DateTime(2026, 1, 3)), '2026-01-03');
    expect(dateLabel(DateTime(2026, 12, 31)), '2026-12-31');
  });
}
