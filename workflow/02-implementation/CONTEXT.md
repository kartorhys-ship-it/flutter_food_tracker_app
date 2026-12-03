# Implementation

The app entry point selects the repository and opens the tracker list after the splash. Add and edit share a form. The form keeps text controllers and selection state. It calls the [pure Dart form rules](../../lib/src/food_form_rules.dart) both to show validation feedback and to normalize values before constructing a typed entry. [Unit tests](../../test/food_form_rules_test.dart) exercise name trimming, finite prices, numeric boundaries, and date formatting.

Supabase stores the four Thai meal names exactly as specified. The migration scopes entry access and photo writes to the anonymous user's ID. A replacement uploads a new photo, writes its URL, then removes the old object. A rejected row write attempts to clean up the new upload. Database and Storage use separate requests, so the app can report cleanup failure after a successful row mutation.

The Splash uses bundled food emoji images. The Splash and list share the credited food illustration. The unconfigured demo keeps entries in memory. The browser uses a file chooser for photos and Android uses the camera.
