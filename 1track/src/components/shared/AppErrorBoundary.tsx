import React from "react"

type Props = {
  children: React.ReactNode
}

type State = {
  error: Error | null
}

export default class AppErrorBoundary extends React.Component<Props, State> {
  state: State = { error: null }

  static getDerivedStateFromError(error: Error): State {
    return { error }
  }

  componentDidCatch(error: Error) {
    try {
      // Persist for mobile debugging (so refresh still shows it)
      localStorage.setItem(
        "app:last_error",
        JSON.stringify({
          message: error.message,
          stack: error.stack ?? null,
          time: new Date().toISOString(),
        })
      )
    } catch {
      // ignore
    }
  }

  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-gray-950 text-white p-6">
          <div className="max-w-lg mx-auto space-y-3">
            <div className="text-xl font-semibold">App crashed</div>
            <div className="text-sm text-gray-300">
              Screenshot this and send it to me.
            </div>
            <pre className="whitespace-pre-wrap break-words text-xs bg-gray-900 border border-gray-800 rounded-2xl p-4">
              {String(this.state.error.message || this.state.error)}
              {"\n\n"}
              {this.state.error.stack ?? ""}
            </pre>
            <button
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors"
              onClick={() => {
                try {
                  localStorage.removeItem("app:last_error")
                } catch {
                  // ignore
                }
                window.location.reload()
              }}
            >
              Reload
            </button>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}

