// Global 404 (exported as /404.html for the static host). It is outside the locale layout, so it brings its
// own <html>, loads no font and links to the three languages.
export default function GlobalNotFound() {
  return (
    <html lang="fr">
      <body style={{ margin: 0, fontFamily: "system-ui, sans-serif", background: "#f7f1e6", color: "#14201b", display: "grid", placeItems: "center", minHeight: "100vh", textAlign: "center", padding: 24 }}>
        <main>
          <p style={{ fontSize: 96, fontWeight: 800, margin: 0, color: "#0e3b2e" }}>404</p>
          <h1 style={{ color: "#0e3b2e", fontSize: 28 }}>Page introuvable · Page not found · Página no encontrada</h1>
          <p>
            <a href="/fr/" style={{ color: "#0e3b2e", fontWeight: 600 }}>Français</a> ·{" "}
            <a href="/en/" style={{ color: "#0e3b2e", fontWeight: 600 }}>English</a> ·{" "}
            <a href="/es/" style={{ color: "#0e3b2e", fontWeight: 600 }}>Español</a>
          </p>
        </main>
      </body>
    </html>
  );
}
