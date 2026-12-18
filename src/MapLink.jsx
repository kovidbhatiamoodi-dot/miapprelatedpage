// Target of the venue map QR (https://miapp.moodi.org/map).
//
// With the app installed, Android (App Links) and iOS (Universal Links) open
// the app on the Map tab before this page ever loads. This page is only seen
// by people without the app, or when a scanner opened the link in a browser.
const PLAY_URL = "https://play.google.com/store/apps/details?id=com.moodindigo.app";
const APP_STORE_URL = "https://apps.apple.com/app/id6823717976";

// Android: open the installed app on /map even when the link was opened in a
// browser; Chrome falls back to the Play Store when it isn't installed.
const ANDROID_OPEN_URL =
  "intent://miapp.moodi.org/map#Intent;scheme=https;package=com.moodindigo.app;" +
  "S.browser_fallback_url=" + encodeURIComponent(PLAY_URL) + ";end";

function platform() {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return "android";
  if (/iphone|ipad|ipod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1)) return "ios";
  return "other";
}

export default function MapLink() {
  const os = platform();
  return (
    <article className="map-link">
      <h1>Mood Indigo map</h1>
      <p className="muted">
        The festival map, with every venue, stall and event, is in the Mood Indigo app.
      </p>

      {os === "android" && (
        <p>
          <a className="button" href={ANDROID_OPEN_URL}>Open the map in the app</a>
        </p>
      )}

      <h2>Don't have the app?</h2>
      <p className="store-links">
        {os !== "ios" && <a className="button secondary" href={PLAY_URL}>Get it on Google Play</a>}
        {os !== "android" && <a className="button secondary" href={APP_STORE_URL}>Download on the App Store</a>}
      </p>
      <p>
        After installing, scan the QR code again, or open the app and tap <strong>Maps</strong>.
      </p>
    </article>
  );
}
