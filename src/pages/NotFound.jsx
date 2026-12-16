export default function NotFound() {
  return (
    <main>
      <section className="section">
        <div className="container">
          <div className="empty-state">
            <span aria-hidden="true">✉️</span>
            <h1>This page could not be found</h1>
            <p>
              The link may be old or mistyped. Everything else is still here —
              templates, pricing and the free preview builder.
            </p>
            <div className="empty-actions">
              <a className="btn btn-primary" href="#/">
                Go to the home page
              </a>
              <a className="btn btn-ghost" href="#/builder">
                Create a free preview
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
