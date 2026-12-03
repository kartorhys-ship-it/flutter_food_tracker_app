import 'dart:convert';
import 'dart:io';

import 'package:flutter_food_tracker_app/src/food_entry.dart';
import 'package:flutter_food_tracker_app/src/food_repository.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:image_picker/image_picker.dart';
import 'package:supabase_flutter/supabase_flutter.dart';
import 'package:uuid/uuid.dart';

void main() {
  test(
    'FT-04 and FT-05 hosted Supabase replaces and removes the photo',
    () async {
      final settings = jsonDecode(
        File('supabase.local.json').readAsStringSync(),
      ) as Map<String, dynamic>;
      final client = SupabaseClient(
        settings['SUPABASE_URL'] as String,
        settings['SUPABASE_ANON_KEY'] as String,
      );
      addTearDown(client.dispose);

      final session = await client.auth.signInAnonymously();
      final owner = session.user!.id;
      final repository = SupabaseFoodRepository(client);
      final id = const Uuid().v4();
      final path = '$owner/$id';
      final bucket = client.storage.from(SupabaseFoodRepository.bucket);
      Future<Set<String>> objects() async =>
          (await bucket.list(path: path)).map((object) => object.name).toSet();

      addTearDown(() async {
        final rows = await repository.list();
        for (final row in rows.where((row) => row.id == id)) {
          await repository.delete(row);
        }
        final remaining = await objects();
        if (remaining.isNotEmpty) {
          await bucket.remove(remaining.map((name) => '$path/$name').toList());
        }
      });

      final original = FoodEntry(
        id: id,
        name: 'Food Tracker hosted verification',
        meal: Meal.lunch,
        price: 120.50,
        people: 1,
        date: DateTime(2026, 12, 2),
      );
      expect(
        await repository.save(
          original,
          editing: false,
          photo: XFile('assets/splash/1f354.png', mimeType: 'image/png'),
        ),
        isTrue,
      );
      final saved = (await repository.list()).singleWhere(
        (row) => row.id == id,
      );
      final firstObject = (await objects()).single;
      expect(saved.photoUrl, endsWith('/$path/$firstObject'));

      final edit = FoodEntry(
        id: saved.id,
        name: 'Food Tracker hosted verification updated',
        meal: saved.meal,
        price: saved.price,
        people: saved.people,
        date: saved.date,
        photoUrl: saved.photoUrl,
      );
      expect(
        await repository.save(
          edit,
          editing: true,
          photo: XFile('assets/splash/1f35f.png', mimeType: 'image/png'),
        ),
        isTrue,
      );
      final updated = (await repository.list()).singleWhere(
        (row) => row.id == id,
      );
      final secondObject = (await objects()).single;
      expect(updated.name, edit.name);
      expect(secondObject, isNot(firstObject));
      expect(updated.photoUrl, endsWith('/$path/$secondObject'));

      expect(await repository.delete(updated), isTrue);
      expect((await repository.list()).where((row) => row.id == id), isEmpty);
      expect(await objects(), isEmpty);
    },
    skip: Platform.environment['FOOD_TRACKER_HOSTED_CHECK'] != '1',
    timeout: const Timeout(Duration(minutes: 2)),
  );
}
