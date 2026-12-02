import 'dart:convert';

import 'package:image_picker/image_picker.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

import 'food_entry.dart';

abstract interface class FoodRepository {
  Future<List<FoodEntry>> list();
  Future<bool> save(FoodEntry entry, {required bool editing, XFile? photo});
  Future<bool> delete(FoodEntry entry);
}

class DemoFoodRepository implements FoodRepository {
  final _entries = <String, FoodEntry>{};

  @override
  Future<List<FoodEntry>> list() async =>
      _entries.values.toList().reversed.toList();

  @override
  Future<bool> save(
    FoodEntry entry, {
    required bool editing,
    XFile? photo,
  }) async {
    final image = photo == null
        ? entry.photoUrl
        : 'data:${photo.mimeType ?? 'image/jpeg'};base64,${base64Encode(await photo.readAsBytes())}';
    _entries[entry.id] = FoodEntry.fromJson(entry.toJson(image));
    return true;
  }

  @override
  Future<bool> delete(FoodEntry entry) async {
    _entries.remove(entry.id);
    return true;
  }
}

class SupabaseFoodRepository implements FoodRepository {
  SupabaseFoodRepository(this.client);

  final SupabaseClient client;
  static const table = 'food_tracker_tb';
  static const bucket = 'food_tracker_bk';
  StorageFileApi get _photos => client.storage.from(bucket);

  @override
  Future<List<FoodEntry>> list() async {
    final rows = await client.from(table).select().order('created_at');
    return rows.reversed.map(FoodEntry.fromJson).toList();
  }

  @override
  Future<bool> save(
    FoodEntry entry, {
    required bool editing,
    XFile? photo,
  }) async {
    String? newPath;
    String? imageUrl = entry.photoUrl;
    if (photo != null) {
      final path =
          '${client.auth.currentUser!.id}/${entry.id}/'
          '${DateTime.now().microsecondsSinceEpoch}';
      await _photos.uploadBinary(
        path,
        await photo.readAsBytes(),
        fileOptions: FileOptions(contentType: photo.mimeType ?? 'image/jpeg'),
      );
      newPath = path;
      imageUrl = _photos.getPublicUrl(path);
    }

    try {
      final values = entry.toJson(imageUrl);
      if (editing) {
        values.remove('id');
        var update = client.from(table).update(values).eq('id', entry.id);
        update = entry.photoUrl == null
            ? update.isFilter('foodImageUrl', null)
            : update.eq('foodImageUrl', entry.photoUrl!);
        await update.select('id').single();
      } else {
        await client.from(table).insert(values);
      }
    } on PostgrestException {
      if (newPath != null) await _remove(newPath);
      rethrow;
    }

    return newPath == null || await _removePrevious(entry.photoUrl);
  }

  @override
  Future<bool> delete(FoodEntry entry) async {
    // Read the deleted row in case another client replaced the image.
    final deleted = await client
        .from(table)
        .delete()
        .eq('id', entry.id)
        .select('foodImageUrl')
        .single();
    return _removePrevious(deleted['foodImageUrl'] as String?);
  }

  Future<bool> _removePrevious(String? url) async {
    if (url == null || url.isEmpty) return true;
    final prefix = _photos.getPublicUrl('');
    if (!url.startsWith(prefix)) return false;
    return _remove(Uri.decodeComponent(url.substring(prefix.length)));
  }

  Future<bool> _remove(String path) async {
    try {
      await _photos.remove([path]);
      return true;
    } catch (_) {
      return false;
    }
  }
}
