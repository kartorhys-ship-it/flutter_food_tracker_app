import 'dart:async';

import 'package:flutter/material.dart';
import 'package:supabase_flutter/supabase_flutter.dart';

import 'src/food_repository.dart';
import 'src/tracker_screens.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  const url = String.fromEnvironment('SUPABASE_URL');
  const key = String.fromEnvironment('SUPABASE_ANON_KEY');
  runApp(
    MyApp(
      connect: url.isEmpty && key.isEmpty
          ? null
          : () async {
              if (url.isEmpty || key.isEmpty) {
                throw StateError('Provide both Supabase settings.');
              }
              if (!Supabase.instance.isInitialized) {
                await Supabase.initialize(url: url, publishableKey: key);
              }
              final client = Supabase.instance.client;
              if (client.auth.currentSession == null) {
                await client.auth.signInAnonymously();
              }
              return SupabaseFoodRepository(client);
            },
    ),
  );
}

class MyApp extends StatelessWidget {
  const MyApp({super.key, this.connect});
  final Future<FoodRepository> Function()? connect;

  @override
  Widget build(BuildContext context) => MaterialApp(
    title: 'Food Tracker',
    debugShowCheckedModeBanner: false,
    theme: ThemeData(
      colorScheme: ColorScheme.fromSeed(seedColor: tomato),
      scaffoldBackgroundColor: const Color(0xfffff8ff),
      appBarTheme: const AppBarTheme(
        backgroundColor: tomato,
        foregroundColor: Colors.white,
        centerTitle: true,
      ),
      inputDecorationTheme: const InputDecorationTheme(
        border: OutlineInputBorder(),
        isDense: true,
      ),
    ),
    home: _Splash(connect: connect),
  );
}

class _Splash extends StatefulWidget {
  const _Splash({this.connect});
  final Future<FoodRepository> Function()? connect;

  @override
  State<_Splash> createState() => _SplashState();
}

class _SplashState extends State<_Splash> {
  bool failed = false;
  Timer? timer;

  @override
  void initState() {
    super.initState();
    timer = Timer(const Duration(milliseconds: 900), start);
  }

  @override
  void dispose() {
    timer?.cancel();
    super.dispose();
  }

  Future<void> start() async {
    setState(() => failed = false);
    try {
      final repository =
          await (widget.connect?.call() ?? Future.value(DemoFoodRepository()));
      if (!mounted) return;
      unawaited(
        Navigator.of(context).pushReplacement(
          MaterialPageRoute<void>(
            builder: (_) => TrackerList(
              repository: repository,
              demo: widget.connect == null,
            ),
          ),
        ),
      );
    } catch (_) {
      if (mounted) setState(() => failed = true);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    backgroundColor: tomato,
    body: SafeArea(
      child: Center(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          children: [
            const FoodMark(),
            const Text(
              'Food Tracker',
              style: TextStyle(
                color: Color(0xffffdf69),
                fontSize: 30,
                fontWeight: FontWeight.bold,
              ),
            ),
            const SizedBox(height: 4),
            ExcludeSemantics(
              child: Row(
                key: const ValueKey('splash-food-emoji'),
                mainAxisSize: MainAxisSize.min,
                children: [
                  for (final code in const [
                    '1f354',
                    '1f35f',
                    '1f32d',
                    '1f37f',
                    '1f368',
                    '1f9c1',
                  ])
                    Padding(
                      padding: const EdgeInsets.symmetric(horizontal: 3),
                      child: Image.asset(
                        'assets/splash/$code.png',
                        width: 28,
                        height: 28,
                      ),
                    ),
                ],
              ),
            ),
            const SizedBox(height: 16),
            if (failed) ...[
              const Text(
                'เชื่อมต่อ Supabase ไม่สำเร็จ',
                style: TextStyle(color: Colors.white),
              ),
              TextButton(
                onPressed: start,
                child: const Text(
                  'ลองอีกครั้ง',
                  style: TextStyle(color: Colors.white),
                ),
              ),
            ] else
              const CircularProgressIndicator(color: Color(0xffffdf69)),
          ],
        ),
      ),
    ),
  );
}
