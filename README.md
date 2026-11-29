# Golf Course – GPS rangefinder & scorecard

A free golf GPS app in the style of Hole19. It works as an installable web app (PWA) on Android and iPhone, and as an Android APK.

**Web app:** https://m9r1u5.github.io/Golf-course-/
**Android APK:** https://github.com/m9r1u5/Golf-course-/releases/latest/download/golf-course.apk

## Features
- **Find courses:** search by name, or tap *Near me* to list courses within 60 km. Course hole data is downloaded from OpenStreetMap.
- **Satellite hole view:** the map turns so the green is always at the top, like Hole19.
- **Distances:** live FRONT / CENTER / BACK to the green from your GPS position, or from the tee when you are not near the hole.
- **Target ring:** drag it, or tap the map, to see "you → target" and "target → green" distances. Double-tap the map to reset the view.
- **Hazards:** bunker and water distances, showing reach / carry and left / centre / right.
- **Shot measuring:** tap 📏 where you hit, walk to your ball, then save the shot. Your longest shot shows in Performance.
- **Scorecard:** strokes, putts, penalties, fairway hit and GIR. Supports stroke play or Stableford with handicap and allowance, over 18 holes, the front 9 or the back 9.
- **Performance:** rounds, average score, fairways hit, greens in regulation, putts per hole, and round history you can share.
- **Map holes yourself:** if a course or hole isn't on OpenStreetMap, tap ✏️ and tap the tee and green on the satellite map, or stand on them and tap *My position*. Greens found on the map are outlined in yellow and snap into place when tapped.
- **Share courses:** send a mapped course to a friend as a file; they import it in Settings.
- **Offline:** *Save map offline* stores the course's satellite images (web app version) for courses with poor signal.
- Keeps the screen on while you play, and has metres/yards, backup and restore.

## Files
| File | Purpose |
|---|---|
| `index.html` | The whole app (HTML, CSS and JavaScript) |
| `manifest.json`, `sw.js`, `icon-*.png` | PWA install and offline support |
| `.github/workflows/build-apk.yml` | Builds the Android APK with Capacitor on every push |

## Setup (from your phone)
1. **GitHub Pages:** go to repo **Settings → Pages → Build and deployment**. Set the source to *Deploy from a branch*, then choose `main` and `/ (root)`, and tap Save. The web app link above works a minute later.
2. **APK:** this builds automatically on every push (see the **Actions** tab). The finished APK is attached to the **latest** release, and the in-app *Update (APK)* button downloads it from there.

## Data sources and licences – read before selling the app
- **Course data:** © OpenStreetMap contributors (ODbL). It's free to use, including commercially, but you must show the attribution.
- **Satellite imagery:** Esri World Imagery. That's fine for a free or personal app. **Before charging money**, switch `TILE_URL` at the top of `index.html` to a licensed provider such as Mapbox Satellite or MapTiler Satellite. Both have free tiers.
