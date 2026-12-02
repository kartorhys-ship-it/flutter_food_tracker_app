import 'package:flutter/material.dart';
import 'package:flutter_food_tracker_app/main.dart';
import 'package:flutter_test/flutter_test.dart';

Future<void> openList(WidgetTester tester) async {
  tester.view.physicalSize = const Size(360, 640);
  tester.view.devicePixelRatio = 1;
  addTearDown(tester.view.resetPhysicalSize);
  addTearDown(tester.view.resetDevicePixelRatio);
  await tester.pumpWidget(const MyApp());
  expect(
    find.descendant(
      of: find.byKey(const ValueKey('splash-food-emoji')),
      matching: find.byType(Image),
    ),
    findsNWidgets(6),
  );
  await tester.pump(const Duration(seconds: 2));
  await tester.pumpAndSettle();
}

Future<void> tapText(WidgetTester tester, String text) async {
  final target = find.text(text);
  if (target.evaluate().isEmpty) {
    await tester.scrollUntilVisible(
      target,
      180,
      scrollable: find.byType(Scrollable).first,
    );
  }
  await tester.ensureVisible(target);
  await tester.tap(target);
  await tester.pumpAndSettle();
}

void main() {
  testWidgets('FT-01 splash shows the food emoji and opens an empty list', (
    tester,
  ) async {
    await openList(tester);
    expect(find.byTooltip('เพิ่มรายการ'), findsOneWidget);
    expect(find.text('Food Tracker'), findsOneWidget);
  });

  testWidgets('FT-02 and FT-04 create, edit and delete an entry', (
    tester,
  ) async {
    await openList(tester);
    await tester.tap(find.byTooltip('เพิ่มรายการ'));
    await tester.pumpAndSettle();
    final fields = find.byType(TextFormField);
    await tester.enterText(fields.at(0), 'ข้าวผัด');
    await tapText(tester, 'กลางวัน');
    await tester.enterText(fields.at(1), '120.50');
    await tester.enterText(fields.at(2), '2');
    await tester.testTextInput.receiveAction(TextInputAction.done);
    final calendar = find.byTooltip('เลือกวันที่');
    await tester.ensureVisible(calendar);
    await tester.tap(calendar);
    await tester.pumpAndSettle();
    await tapText(tester, 'OK');
    await tapText(tester, 'บันทึก');
    await tapText(tester, 'กิน ข้าวผัด');
    await tester.enterText(fields.at(0), 'ข้าวไก่');
    await tapText(tester, 'บันทึกแก้ไข');
    await tapText(tester, 'กิน ข้าวไก่');
    await tapText(tester, 'ลบข้อมูล');
    await tapText(tester, 'ลบ');
    expect(find.text('กิน ข้าวไก่'), findsNothing);
  });

  testWidgets('FT-03 invalid input gives feedback and cancel resets form', (
    tester,
  ) async {
    await openList(tester);
    await tester.tap(find.byTooltip('เพิ่มรายการ'));
    await tester.pumpAndSettle();
    await tapText(tester, 'บันทึก');
    expect(find.text('กรอกชื่ออาหาร'), findsOneWidget);
    final name = find.byType(TextFormField).first;
    await tester.enterText(name, 'Pizza');
    await tapText(tester, 'เย็น');
    await tapText(tester, 'ยกเลิก');
    expect(find.text('Pizza'), findsNothing);
    expect(find.text('กรอกชื่ออาหาร'), findsNothing);
  });
}
