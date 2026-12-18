import { useEffect } from "react";
import PrivacyPolicy from "./PrivacyPolicy.jsx";
import DeleteAccount from "./DeleteAccount.jsx";
import MapLink from "./MapLink.jsx";

// A few static pages, so a pathname check is enough — no router needed.
const PAGES = {
  "/privacy": { title: "Privacy Policy", Component: PrivacyPolicy },
  "/delete-account": { title: "Delete Your Account", Component: DeleteAccount },
  // Venue QR code; opens the app directly when it is installed.
  "/map": { title: "Map", Component: MapLink },
};

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, "") || "/privacy";
  const page = PAGES[path] ?? PAGES["/privacy"];

  useEffect(() => {
    document.title = `${page.title} · Mood Indigo App`;
  }, [page]);

  return (
    <>
      <header className="site-header">
        <div className="wrap">
          <span className="brand">Mood Indigo App</span>
          <nav>
            <a href="/privacy" aria-current={page === PAGES["/privacy"] ? "page" : undefined}>
              Privacy
            </a>
            <a href="/delete-account" aria-current={page === PAGES["/delete-account"] ? "page" : undefined}>
              Delete account
            </a>
          </nav>
        </div>
      </header>
      <main className="wrap">
        <page.Component />
      </main>
      <footer className="wrap site-footer">
        Mood Indigo, IIT Bombay, Powai, Mumbai 400076 ·{" "}
        <a href="mailto:publicrelations@moodi.org">publicrelations@moodi.org</a>
      </footer>
    </>
  );
}
