import { usePwaStore } from "@/stores/pwaStore"

export default function PwaUpdateBanner() {
  const { needRefresh, updateApp, setNeedRefresh } = usePwaStore()

  if (!needRefresh) return null

  return (
    <div className="fixed left-0 right-0 bottom-4 z-50 flex justify-center px-4">
      <div className="w-full max-w-md rounded-2xl border border-gray-800 bg-gray-950/95 text-white shadow-xl">
        <div className="p-4 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="font-semibold">Update available</div>
            <div className="text-sm text-gray-300">
              Reload to get the latest version.
            </div>
          </div>

          <div className="flex gap-2 shrink-0">
            <button
              onClick={() => setNeedRefresh(false)}
              className="px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
            >
              Later
            </button>
            <button
              onClick={() => updateApp?.()}
              className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors text-sm"
            >
              Reload
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

