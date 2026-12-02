import 'package:flutter/foundation.dart';
import 'package:flutter/material.dart';
import 'package:image_picker/image_picker.dart';
import 'package:url_launcher/link.dart';
import 'package:uuid/uuid.dart';

import 'food_entry.dart';
import 'food_repository.dart';

const tomato = Color(0xfff44336);
const green = Color(0xff4caf50);

class FoodMark extends StatelessWidget {
  const FoodMark({super.key, this.size = 124});

  final double size;

  @override
  Widget build(BuildContext context) => Padding(
    padding: const EdgeInsets.symmetric(vertical: 9),
    child: Image.asset(
      'assets/images/food_mark.png',
      width: size,
      height: size,
      semanticLabel: 'Food Tracker',
      errorBuilder: (context, error, stackTrace) => Image.network(
        'https://cdn-icons-png.flaticon.com/512/1037/1037762.png',
        width: size,
        height: size,
        semanticLabel: 'Food Tracker',
        webHtmlElementStrategy: WebHtmlElementStrategy.fallback,
        errorBuilder: (context, error, stackTrace) => Image.asset(
          'assets/splash/1f354.png',
          width: size,
          height: size,
          semanticLabel: 'Food Tracker',
        ),
      ),
    ),
  );
}

class TrackerList extends StatefulWidget {
  const TrackerList({super.key, required this.repository, required this.demo});
  final FoodRepository repository;
  final bool demo;

  @override
  State<TrackerList> createState() => _TrackerListState();
}

class _TrackerListState extends State<TrackerList> {
  late Future<List<FoodEntry>> entries = widget.repository.list();

  Future<void> refresh() async {
    final loading = widget.repository.list();
    setState(() {
      entries = loading;
    });
    try {
      await loading;
    } catch (_) {
      // The FutureBuilder displays the error and retry control.
    }
  }

  Future<void> openForm([FoodEntry? entry]) async {
    final saved = await Navigator.of(context).push<bool>(
      MaterialPageRoute(
        builder: (_) =>
            FoodForm(repository: widget.repository, original: entry),
      ),
    );
    if (!mounted || saved == null) return;
    if (!saved) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('บันทึกข้อมูลแล้ว แต่ลบรูปเดิมไม่สำเร็จ')),
      );
    }
    await refresh();
  }

  void showInfo() {
    showAboutDialog(
      context: context,
      applicationName: 'Food Tracker',
      children: [
        if (widget.demo)
          const Text('โหมดทดลอง · ข้อมูลจะหายเมื่อปิดหรือรีเฟรชแอป'),
        Link(
          uri: Uri.parse('https://www.flaticon.com/free-icon/burger_1037762'),
          target: LinkTarget.blank,
          builder: (context, followLink) => TextButton(
            onPressed: followLink,
            child: const Text('Icon by Smashicons on Flaticon'),
          ),
        ),
      ],
    );
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: const Text('Food Tracker'),
      actions: [
        IconButton(
          onPressed: showInfo,
          tooltip: 'เกี่ยวกับ Food Tracker',
          icon: const Icon(Icons.info_outline, size: 19),
        ),
      ],
    ),
    floatingActionButtonLocation: FloatingActionButtonLocation.centerFloat,
    floatingActionButton: SizedBox.square(
      dimension: 50,
      child: FloatingActionButton(
        onPressed: openForm,
        tooltip: 'เพิ่มรายการ',
        backgroundColor: tomato,
        foregroundColor: Colors.white,
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
        child: const Icon(Icons.add),
      ),
    ),
    body: SafeArea(
      child: Align(
        alignment: Alignment.topCenter,
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 480),
          child: Column(
            children: [
              const Padding(
                padding: EdgeInsets.only(top: 24, bottom: 7),
                child: FoodMark(size: 138),
              ),
              Expanded(
                child: FutureBuilder<List<FoodEntry>>(
                  future: entries,
                  builder: (context, snapshot) {
                    if (snapshot.hasError) {
                      return Center(
                        child: TextButton(
                          onPressed: refresh,
                          child: const Text('โหลดข้อมูลไม่สำเร็จ ลองอีกครั้ง'),
                        ),
                      );
                    }
                    if (!snapshot.hasData) {
                      return const Center(child: CircularProgressIndicator());
                    }

                    final foods = snapshot.data!;
                    return RefreshIndicator(
                      onRefresh: refresh,
                      child: CustomScrollView(
                        physics: const AlwaysScrollableScrollPhysics(),
                        slivers: [
                          if (foods.isEmpty)
                            const SliverFillRemaining(
                              hasScrollBody: false,
                              child: Padding(
                                padding: EdgeInsets.symmetric(horizontal: 12),
                                child: ColoredBox(color: Color(0xfff2f2f2)),
                              ),
                            )
                          else
                            SliverPadding(
                              padding: const EdgeInsets.fromLTRB(16, 5, 16, 76),
                              sliver: SliverList.separated(
                                itemCount: foods.length,
                                separatorBuilder: (_, _) =>
                                    const SizedBox(height: 8),
                                itemBuilder: (context, index) {
                                  final food = foods[index];
                                  return ListTile(
                                    contentPadding: const EdgeInsets.symmetric(
                                      horizontal: 12,
                                    ),
                                    visualDensity: VisualDensity.compact,
                                    shape: RoundedRectangleBorder(
                                      borderRadius: BorderRadius.circular(8),
                                    ),
                                    tileColor: index.isEven
                                        ? const Color(0xffe8f5e9)
                                        : const Color(0xfff4f2f3),
                                    leading: _Photo(
                                      url: food.photoUrl,
                                      size: 48,
                                    ),
                                    title: Text(
                                      'กิน ${food.name}',
                                      maxLines: 1,
                                      overflow: TextOverflow.ellipsis,
                                      style: const TextStyle(fontSize: 14),
                                    ),
                                    subtitle: Text(
                                      'วันที่ ${dateLabel(food.date)} มื้อ ${food.meal.label}',
                                      style: const TextStyle(fontSize: 12),
                                    ),
                                    trailing: const Icon(
                                      Icons.chevron_right,
                                      color: tomato,
                                    ),
                                    onTap: () => openForm(food),
                                  );
                                },
                              ),
                            ),
                        ],
                      ),
                    );
                  },
                ),
              ),
            ],
          ),
        ),
      ),
    ),
  );
}

class _Photo extends StatelessWidget {
  const _Photo({required this.size, this.url});
  final double size;
  final String? url;

  @override
  Widget build(BuildContext context) => SizedBox.square(
    dimension: size,
    child: url == null || url!.isEmpty
        ? const Icon(Icons.restaurant, color: Colors.grey)
        : ClipRRect(
            borderRadius: BorderRadius.circular(5),
            child: Image.network(
              url!,
              fit: BoxFit.cover,
              errorBuilder: (_, _, _) =>
                  const Icon(Icons.broken_image_outlined),
            ),
          ),
  );
}

class FoodForm extends StatefulWidget {
  const FoodForm({super.key, required this.repository, this.original});
  final FoodRepository repository;
  final FoodEntry? original;

  @override
  State<FoodForm> createState() => _FoodFormState();
}

class _FoodFormState extends State<FoodForm> {
  final form = GlobalKey<FormState>();
  late final name = TextEditingController(text: widget.original?.name);
  late final price = TextEditingController(
    text: widget.original?.price.toString(),
  );
  late final people = TextEditingController(
    text: widget.original?.people.toString(),
  );
  late Meal? meal = widget.original?.meal;
  late DateTime? date = widget.original?.date;
  Uint8List? preview;
  XFile? photo;
  bool busy = false;

  @override
  void dispose() {
    name.dispose();
    price.dispose();
    people.dispose();
    super.dispose();
  }

  Future<void> pickPhoto() async {
    setState(() => busy = true);
    try {
      final result = await ImagePicker().pickImage(
        source: kIsWeb ? ImageSource.gallery : ImageSource.camera,
        maxWidth: 1500,
        imageQuality: 82,
      );
      if (result == null) return;
      final bytes = await result.readAsBytes();
      if (mounted) {
        setState(() {
          photo = result;
          preview = bytes;
        });
      }
    } catch (_) {
      showError('เปิดกล้องหรือเลือกรูปไม่สำเร็จ');
    } finally {
      if (mounted) setState(() => busy = false);
    }
  }

  Future<void> pickDate(FormFieldState<DateTime> field) async {
    final today = DateTime.now();
    final result = await showDatePicker(
      context: context,
      initialDate: date ?? today,
      firstDate: DateTime(1900),
      lastDate: DateTime(2100, 12, 31),
    );
    if (result == null || !mounted) return;
    field.didChange(result);
    setState(() => date = result);
  }

  void showError(String message) {
    if (mounted) {
      ScaffoldMessenger.of(context)
          .showSnackBar(SnackBar(content: Text(message)));
    }
  }

  void reset() {
    FocusScope.of(context).unfocus();
    form.currentState!.reset();
    name.clear();
    price.clear();
    people.clear();
    setState(() {
      meal = null;
      date = null;
      photo = null;
      preview = null;
    });
  }

  Future<void> save() async {
    if (!form.currentState!.validate()) return;
    FocusScope.of(context).unfocus();
    final original = widget.original;
    final entry = FoodEntry(
      id: original?.id ?? const Uuid().v4(),
      name: name.text.trim(),
      meal: meal!,
      date: date!,
      price: double.parse(price.text),
      people: int.parse(people.text),
      photoUrl: original?.photoUrl,
    );
    await mutate(
      () => widget.repository.save(
        entry,
        editing: original != null,
        photo: photo,
      ),
    );
  }

  Future<void> delete() async {
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (context) => AlertDialog(
        title: const Text('ลบข้อมูลอาหาร?'),
        content: Text(widget.original!.name),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(context, false),
            child: const Text('ยกเลิก'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(context, true),
            child: const Text('ลบ'),
          ),
        ],
      ),
    );
    if (confirmed == true && mounted) {
      await mutate(() => widget.repository.delete(widget.original!));
    }
  }

  Future<void> mutate(Future<bool> Function() operation) async {
    setState(() => busy = true);
    try {
      final cleanupSucceeded = await operation();
      if (!mounted) return;
      setState(() => busy = false);
      Navigator.pop(context, cleanupSucceeded);
    } catch (_) {
      if (mounted) setState(() => busy = false);
      showError('ทำรายการไม่สำเร็จ กรุณาลองอีกครั้ง');
    }
  }

  @override
  Widget build(BuildContext context) {
    final editing = widget.original != null;
    return PopScope(
      canPop: !busy,
      child: Scaffold(
        appBar: AppBar(
          title: Text(
            editing ? 'Food Tracker (แก้ไข/ลบ)' : 'Food Tracker (เพิ่ม)',
          ),
        ),
        body: SafeArea(
          child: Center(
            child: ConstrainedBox(
              constraints: const BoxConstraints(maxWidth: 480),
              child: Form(
                key: form,
                child: ListView(
                  padding: const EdgeInsets.all(26),
                  children: [
                    Center(
                      child: IconButton(
                        onPressed: busy ? null : pickPhoto,
                        tooltip: kIsWeb ? 'เลือกรูปอาหาร' : 'ถ่ายรูปอาหาร',
                        icon: preview != null
                            ? Image.memory(
                                preview!,
                                width: 110,
                                height: 110,
                                fit: BoxFit.cover,
                              )
                            : (widget.original?.photoUrl?.isNotEmpty ?? false)
                            ? _Photo(url: widget.original!.photoUrl, size: 110)
                            : const SizedBox.square(
                                dimension: 110,
                                child: Icon(
                                  Icons.add_a_photo_outlined,
                                  size: 70,
                                  color: Colors.grey,
                                ),
                              ),
                      ),
                    ),
                    const SizedBox(height: 12),
                    field(
                      'กินอะไร',
                      name,
                      'เช่น KFC, Pizza',
                      validator: (value) =>
                          value.trim().isEmpty ? 'กรอกชื่ออาหาร' : null,
                    ),
                    const Text('กินมื้อไหน'),
                    FormField<Meal>(
                      initialValue: widget.original?.meal,
                      validator: (value) =>
                          value == null ? 'เลือกมื้ออาหาร' : null,
                      builder: (field) => Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Wrap(
                            spacing: 7,
                            children: Meal.values
                                .map(
                                  (option) => ChoiceChip(
                                    label: Text(option.label),
                                    selected: meal == option,
                                    showCheckmark: false,
                                    selectedColor: green,
                                    backgroundColor: Colors.grey.shade600,
                                    labelStyle: const TextStyle(
                                      color: Colors.white,
                                    ),
                                    onSelected: busy
                                        ? null
                                        : (_) {
                                            field.didChange(option);
                                            setState(() => meal = option);
                                          },
                                  ),
                                )
                                .toList(),
                          ),
                          if (field.hasError)
                            Text(
                              field.errorText!,
                              style: TextStyle(
                                color: Theme.of(context).colorScheme.error,
                              ),
                            ),
                        ],
                      ),
                    ),
                    const SizedBox(height: 10),
                    field(
                      'กินไปกี่บาท',
                      price,
                      'เช่น 299.50',
                      keyboard: const TextInputType.numberWithOptions(
                        decimal: true,
                      ),
                      validator: (value) {
                        final number = double.tryParse(value);
                        return number == null || !number.isFinite || number < 0
                            ? 'กรอกราคาเป็นตัวเลขตั้งแต่ 0 บาท'
                            : null;
                      },
                    ),
                    field(
                      'กินกับกี่คน',
                      people,
                      'เช่น 3',
                      keyboard: TextInputType.number,
                      validator: (value) {
                        final number = int.tryParse(value);
                        return number == null ||
                                number < 1 ||
                                number > 2147483647
                            ? 'กรอกจำนวนคนเป็นจำนวนเต็มบวก'
                            : null;
                      },
                    ),
                    const Text('กินไปวันไหน'),
                    FormField<DateTime>(
                      initialValue: widget.original?.date,
                      validator: (value) =>
                          value == null ? 'เลือกวันที่' : null,
                      builder: (field) => InkWell(
                        onTap: busy ? null : () => pickDate(field),
                        child: InputDecorator(
                          decoration: InputDecoration(
                            errorText: field.errorText,
                            suffixIcon: const Tooltip(
                              message: 'เลือกวันที่',
                              child: Icon(Icons.calendar_today_outlined),
                            ),
                          ),
                          child: Text(
                            date == null ? 'เช่น 2026-01-31' : dateLabel(date!),
                          ),
                        ),
                      ),
                    ),
                    const SizedBox(height: 16),
                    if (busy) const LinearProgressIndicator(),
                    action(editing ? 'บันทึกแก้ไข' : 'บันทึก', green, save),
                    action(
                      editing ? 'ลบข้อมูล' : 'ยกเลิก',
                      tomato,
                      editing ? delete : reset,
                    ),
                  ],
                ),
              ),
            ),
          ),
        ),
      ),
    );
  }

  Widget field(
    String label,
    TextEditingController controller,
    String hint, {
    required String? Function(String) validator,
    TextInputType? keyboard,
  }) => Padding(
    padding: const EdgeInsets.only(bottom: 14),
    child: Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Text(label),
        TextFormField(
          controller: controller,
          decoration: InputDecoration(hintText: hint),
          keyboardType: keyboard,
          enabled: !busy,
          validator: (value) => validator(value ?? ''),
        ),
      ],
    ),
  );

  Widget action(String label, Color color, VoidCallback callback) =>
      FilledButton(
        onPressed: busy ? null : callback,
        style: FilledButton.styleFrom(
          backgroundColor: color,
          foregroundColor: Colors.white,
          shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(5)),
        ),
        child: Text(label),
      );
}
