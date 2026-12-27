import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, info) {
    // eslint-disable-next-line no-console
    console.error('Elsewhere runtime error:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="tw-scope tw-bg-cream tw-font-sans tw-text-charcoal tw-flex tw-min-h-screen tw-items-center tw-justify-center tw-px-5">
          <div className="tw-max-w-[520px] tw-rounded-[28px] tw-border tw-border-line tw-bg-white tw-p-7 tw-text-center tw-shadow-soft">
            <h1 className="tw-font-sans tw-text-2xl tw-font-semibold tw-tracking-[-0.03em] tw-text-charcoal">
              Something went wrong.
            </h1>
            <p className="tw-mt-2 tw-text-sm tw-leading-relaxed tw-text-muted">
              An unexpected error occurred while loading this page. Please reload and try again.
            </p>
            {this.state.error?.message && (
              <p className="tw-mt-3 tw-rounded-xl tw-bg-shell tw-px-3 tw-py-2 tw-text-xs tw-text-muted">
                {this.state.error.message}
              </p>
            )}
            <button
              type="button"
              onClick={this.handleReload}
              className="tw-mt-5 tw-inline-flex tw-items-center tw-gap-2 tw-rounded-full tw-bg-forest tw-px-5 tw-py-2.5 tw-text-sm tw-font-bold tw-text-white tw-transition-colors hover:tw-bg-forest-deep"
            >
              Reload page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}