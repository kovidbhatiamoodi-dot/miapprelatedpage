const REQUEST_MAIL =
  "mailto:publicrelations@moodi.org" +
  "?subject=" + encodeURIComponent("Delete my Mood Indigo app account") +
  "&body=" + encodeURIComponent(
    "Please delete my Mood Indigo app account.\n\nRegistered email: \nFull name: \n"
  );

export default function DeleteAccount() {
  return (
    <article>
      <h1>Delete your Mood Indigo app account</h1>
      <p className="muted">
        App: Mood Indigo — Android (<code>com.moodindigo.app</code>) and iOS (<code>org.moodi.app.moodiApp</code>) ·
        Developer: Mood Indigo, IIT Bombay
      </p>

      <h2>Delete from the app</h2>
      <ol className="steps">
        <li>Open the Mood Indigo app and sign in.</li>
        <li>Go to the <strong>Profile</strong> tab.</li>
        <li>Tap <strong>Delete account</strong> and confirm.</li>
      </ol>
      <p>The steps are the same on Android and iPhone. Your account is deleted immediately and you are signed out.</p>

      <h2>Don't have the app anymore?</h2>
      <p>
        Email us from the address linked to your account and we will delete it for you within 30 days.
      </p>
      <p>
        <a className="button" href={REQUEST_MAIL}>Email a deletion request</a>
      </p>
      <p className="muted">
        Or write to <a href="mailto:publicrelations@moodi.org">publicrelations@moodi.org</a> with the subject
        "Delete my Mood Indigo app account" and include your registered email and full name.
      </p>

      <h2>What gets deleted</h2>
      <ul>
        <li>Your profile: name, email, phone, date of birth, gender, address details, college and social links</li>
        <li>Your saved location and push notification token</li>
        <li>Your community posts and the photos in them, and your likes</li>
        <li>Your points, rank, referral code and MI number</li>
        <li>Your event bookings and waitlist places (your seats are released to other attendees)</li>
      </ul>

      <h2>What we keep, and for how long</h2>
      <p>
        A backup copy of your profile is kept for up to <strong>30 days</strong> after deletion to handle
        disputes and prevent abuse, and is then permanently erased. Nothing else is retained.
      </p>

      <h2>Signing up again</h2>
      <p>
        If you sign up again with the same email, you get a brand-new account: a new MI number, zero points,
        and only the details you enter at that time. Your old account cannot be restored.
      </p>
    </article>
  );
}
