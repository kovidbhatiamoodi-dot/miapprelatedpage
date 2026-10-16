export default function PrivacyPolicy() {
  return (
    <article>
      <h1>Privacy Policy</h1>
      <p className="muted">Effective date: 27 September 2026</p>

      <p>
        This policy explains how the Mood Indigo app, operated by Mood Indigo, the cultural festival of IIT
        Bombay ("we", "us"), collects, uses and protects your information. It applies to both versions of the
        app: the Android app (package <code>com.moodindigo.app</code>) on Google Play and the iOS app (bundle
        ID <code>org.moodi.app.moodiApp</code>) on the Apple App Store.
      </p>

      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Account details:</strong> your email address, or your Google account's name and email if you
          sign in with Google.
        </li>
        <li>
          <strong>Profile details you provide at registration:</strong> full name, phone number, date of birth,
          gender, city, state, pincode, college, stream, year of study, place of residence, avatar, and
          optionally your Instagram handle, LinkedIn link and a referral code.
        </li>
        <li>
          <strong>Location:</strong> with your permission, your device's precise and approximate location while
          you use the app. We use it for the festival map, finding nearby places, event check-in, occupancy
          features and nearby event notifications, and we store your most recent location on our servers. You
          can deny or revoke location permission at any time in your device settings (Android: Settings → Apps;
          iPhone: Settings → Mood Indigo → Location); the rest of the app keeps working. If you allow "always"
          location access, the app also updates your latest location in the background to keep nearby event
          notifications fresh. We never use location for advertising or sell it.
        </li>
        <li>
          <strong>Content you post:</strong> community posts, place suggestions and any photos you upload.
        </li>
        <li>
          <strong>App activity:</strong> event bookings, waitlists, tasks completed, points, referrals and
          leaderboard rank.
        </li>
        <li>
          <strong>Device information:</strong> a push notification token (delivered through Firebase Cloud
          Messaging on Android and the Apple Push Notification service on iOS) so we can send you festival
          announcements. You can turn notifications off at any time in your device settings.
        </li>
        <li>
          <strong>Camera:</strong> used only to scan QR codes inside the app. Camera images are not stored or
          sent to us.
        </li>
      </ul>

      <h2>How we use your information</h2>
      <ul>
        <li>To create and secure your account, including sending one-time login codes.</li>
        <li>To run festival features: bookings, check-ins, maps, community, tasks, points and leaderboards.</li>
        <li>To send you notifications about events and announcements.</li>
        <li>To prevent fraud, spam and abuse.</li>
      </ul>
      <p>
        We do not show ads, we do not sell your personal information, and we do not use it to track you across
        other companies' apps or websites.
      </p>

      <h2>Service providers</h2>
      <p>We share data only with providers that help us run the app, and only for that purpose:</p>
      <ul>
        <li><strong>Google Firebase:</strong> sign-in and push notifications (on iOS, via Apple's push service).</li>
        <li><strong>Amazon Web Services (SES):</strong> sending login code emails.</li>
        <li><strong>Cloudinary:</strong> storing images you upload.</li>
        <li><strong>DigitalOcean:</strong> hosting our servers and database.</li>
        <li>
          <strong>OpenFreeMap and OSRM:</strong> map tiles and routing. These services receive map requests
          from your device, which include your IP address.
        </li>
        <li>
          <strong>Photon (komoot):</strong> place search on the map. It receives what you type in the search
          box and an approximate location to rank nearby results, and is not linked to your account.
        </li>
      </ul>
      <p>We may also disclose information if required by law.</p>

      <h2>Security</h2>
      <p>
        All data is sent over encrypted connections (HTTPS). Access to our servers and database is restricted
        to authorised festival team members.
      </p>

      <h2>Data retention and deletion</h2>
      <p>
        We keep your account data while your account is active. You can delete your account at any time, on both
        Android and iOS, from <strong>Profile → Delete account</strong> in the app. Your account is removed
        from the app immediately, and the remaining backup copy of your profile is permanently erased within 30
        days. See{" "}
        <a href="/delete-account">Delete your account</a> for details, including how to request deletion
        without the app.
      </p>

      <h2>Children</h2>
      <p>
        The app is intended for users aged 18 and over and is not directed at children. If you believe a child
        has given us personal information, contact us and we will delete it.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        We may update this policy. We will change the effective date above and, for significant changes, notify
        you in the app.
      </p>

      <h2>Contact</h2>
      <p>
        Mood Indigo, IIT Bombay, Powai, Mumbai 400076, India
        <br />
        Email: <a href="mailto:publicrelations@moodi.org">publicrelations@moodi.org</a>
      </p>
    </article>
  );
}
