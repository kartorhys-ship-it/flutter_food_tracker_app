String? normalizeFoodName(String value) {
  final name = value.trim();
  return name.isEmpty ? null : name;
}

double? parseFoodPrice(String value) {
  final price = double.tryParse(value);
  return price != null && price.isFinite && price >= 0 ? price : null;
}

int? parseFoodPeople(String value) {
  final people = int.tryParse(value);
  // foodPerson is stored as a signed 32-bit PostgreSQL integer.
  return people != null && people >= 1 && people <= 2147483647 ? people : null;
}
