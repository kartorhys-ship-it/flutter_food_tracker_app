import 'dart:convert';
import 'dart:js_interop';

import 'package:flutter_food_tracker_app/src/food_form_rules.dart';

@JS('foodTrackerEvaluateRule')
external set evaluateRule(JSFunction callback);

void main() {
  evaluateRule = ((JSString rule, JSString input) {
    final value = input.toDart;
    final result = switch (rule.toDart) {
      'name' => normalizeFoodName(value),
      'price' => parseFoodPrice(value),
      'people' => parseFoodPeople(value),
      _ => throw ArgumentError.value(rule.toDart, 'rule'),
    };
    return jsonEncode(result).toJS;
  }).toJS;
}
