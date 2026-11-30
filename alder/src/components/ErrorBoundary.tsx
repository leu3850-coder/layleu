import {Component, ErrorInfo, ReactNode} from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    errorMessage: '',
  };

  public static getDerivedStateFromError(error: Error): State {
    return {hasError: true, errorMessage: error.message || 'An unexpected error occurred.'};
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Application ErrorBoundary caught:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      let displayMsg = this.state.errorMessage;
      try {
        const parsed = JSON.parse(this.state.errorMessage);
        if (parsed?.error) {
          displayMsg = `Database request failed (${parsed.operationType} on ${parsed.path}): ${parsed.error}`;
        }
      } catch {
        // Keep raw message
      }

      return (
        <div className="min-h-screen bg-[#F9F9F8] flex items-center justify-center p-6">
          <div className="max-w-md w-full bg-white border border-[#E5E5E0] rounded-xl p-6 space-y-4">
            <h1 className="font-display text-xl font-semibold text-[#18181B]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#52525B] leading-relaxed break-words">{displayMsg}</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143325] rounded-lg transition-colors cursor-pointer"
            >
              Reload Application
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
