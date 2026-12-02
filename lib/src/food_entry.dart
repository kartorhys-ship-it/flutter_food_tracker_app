enum Meal {
  breakfast('เช้า'),
  lunch('กลางวัน'),
  dinner('เย็น'),
  snack('ว่าง');

  const Meal(this.label);
  final String label;
}

class FoodEntry {
  const FoodEntry({
    required this.id,
    required this.name,
    required this.meal,
    required this.price,
    required this.people,
    required this.date,
    this.photoUrl,
  });

  factory FoodEntry.fromJson(Map<String, dynamic> json) => FoodEntry(
    id: json['id'] as String,
    name: json['foodName'] as String,
    meal: Meal.values.firstWhere((meal) => meal.label == json['foodMeal']),
    price: (json['foodPrice'] as num).toDouble(),
    people: json['foodPerson'] as int,
    date: DateTime.parse(json['foodDate'] as String),
    photoUrl: json['foodImageUrl'] as String?,
  );

  final String id;
  final String name;
  final Meal meal;
  final double price;
  final int people;
  final DateTime date;
  final String? photoUrl;

  Map<String, dynamic> toJson(String? imageUrl) => {
    'id': id,
    'foodName': name,
    'foodMeal': meal.label,
    'foodPrice': price,
    'foodPerson': people,
    'foodDate': dateLabel(date),
    'foodImageUrl': imageUrl,
  };
}

String dateLabel(DateTime date) =>
    '${date.year}-${date.month.toString().padLeft(2, '0')}-'
    '${date.day.toString().padLeft(2, '0')}';
