# Implementation

The app entry point selects the repository and opens the tracker list after the splash. Add and edit share a form. The form keeps text controllers and selection state, then sends a typed entry to the repository.

Supabase stores the four Thai meal names exactly as specified. The migration scopes entry access and photo writes to the anonymous user's ID. A replacement uploads a new photo, writes its URL, then removes the old object. A rejected row write attempts to clean up the new upload. Database and Storage use separate requests, so the app can report cleanup failure after a successful row mutation.

The visual implementation uses a food illustration that varies by system emoji font. The unconfigured demo keeps entries in memory. The browser uses a file chooser for photos and Android uses the camera.
