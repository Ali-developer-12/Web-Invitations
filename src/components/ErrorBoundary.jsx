import { Component } from 'react';

// Catches render/lazy-chunk failures so visitors never see a blank page
// (e.g. a stale cached page asking for a chunk that no longer exists).
export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  componentDidCatch(error) {
    // Keep a console trail for debugging; visitors see the friendly panel.
    console.error('Bytellia Digital Invitations error:', error);
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <main className="section">
        <div className="container">
          <div className="empty-state" role="alert">
            <span aria-hidden="true">✉️</span>
            <h1>Something did not load</h1>
            <p>
              This can happen on a slow connection or after the site updates.
              Reloading usually fixes it.
            </p>
            <div className="empty-actions">
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => window.location.reload()}
              >
                Reload the page
              </button>
              <a className="btn btn-ghost" href="#/">
                Go to the home page
              </a>
            </div>
          </div>
        </div>
      </main>
    );
  }
}
