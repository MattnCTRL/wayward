"use client";

import { Component, type ReactNode } from "react";

type Props = { children: ReactNode };
type State = { error: Error | null };

/**
 * Last line of defense: a component error must never take the whole planner
 * down (especially on the road, on a phone). Your trip data lives in
 * localStorage, so recovery is just a re-render.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  render() {
    if (this.state.error) {
      return (
        <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-slate-50 p-6 text-center">
          <div className="text-4xl">🧭</div>
          <h1 className="text-lg font-bold text-slate-800">
            Something went sideways
          </h1>
          <p className="max-w-sm text-sm text-slate-500">
            Don&apos;t worry — your trip data is safe on this device. Tap below
            to reload the planner.
          </p>
          <pre className="max-w-full overflow-x-auto rounded bg-slate-100 p-2 text-left text-[10px] text-slate-400">
            {this.state.error.message}
          </pre>
          <button
            onClick={() => this.setState({ error: null })}
            className="rounded bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-700"
          >
            Reload planner
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}
