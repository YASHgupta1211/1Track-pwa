import { useEffect, useState } from "react"
import { useAuthStore } from "@/stores/authStore"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/services/firebase/firebase"
import { STATIC_CONTENT, type ContentItem } from "@/data/staticContent"
import { rankContent } from "@/utils/rankContent"
import type { Archetype } from "@/data/mbtiQuestions"
import type { Interest } from "@/data/interests"
import { usePwaStore } from "@/stores/pwaStore"
import { useNavigate } from "react-router-dom"

type UserProfileDoc = {
  archetype?: Archetype
  interests?: Interest[]
  personalityProfile?: {
    mbtiType?: string
    breakdown?: Record<string, number>
  }
}

function FeedPage() {
  const { user } = useAuthStore()
  const { needRefresh, updateApp, checkForUpdates } = usePwaStore()
  const navigate = useNavigate()
  const [profileLoading, setProfileLoading] = useState(true)
  const [profile, setProfile] = useState<UserProfileDoc | null>(null)
  const [profileError, setProfileError] = useState("")
  const [liked, setLiked] = useState<Record<string, boolean>>({})
  const [saved, setSaved] = useState<Record<string, boolean>>({})
  const [completed, setCompleted] = useState<Record<string, boolean>>({})
  const [settingsOpen, setSettingsOpen] = useState(false)
  const [checkStatus, setCheckStatus] = useState("")

  useEffect(() => {
    let cancelled = false

    async function loadProfile() {
      setProfileLoading(true)
      setProfileError("")

      if (!user) {
        setProfile(null)
        setProfileLoading(false)
        return
      }

      try {
        const snap = await getDoc(doc(db, "users", user.uid))
        if (!cancelled) {
          setProfile(snap.exists() ? (snap.data() as UserProfileDoc) : null)
        }
      } catch (e: any) {
        if (!cancelled) setProfileError(e?.message ?? "Failed to load profile")
      } finally {
        if (!cancelled) setProfileLoading(false)
      }
    }

    loadProfile()
    return () => {
      cancelled = true
    }
  }, [user])

  const feedItems: ContentItem[] = rankContent(STATIC_CONTENT, {
    userArchetype: profile?.archetype ?? null,
    userInterests: profile?.interests ?? [],
  })

  const toggle =
    (setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>) =>
    (id: string) => {
      setter((prev) => ({ ...prev, [id]: !prev[id] }))
    }

  const formatMeta = (item: ContentItem) => {
    const bits = [
      item.type.toUpperCase(),
      item.category,
      item.durationMinutes ? `${item.durationMinutes}m` : null,
      item.difficulty ? item.difficulty : null,
    ].filter(Boolean)
    return bits.join(" • ")
  }

  return (
    <div className="min-h-screen p-6 bg-gray-950 text-white">
      <div className="flex items-center justify-between gap-3 mb-4">
        <h1 className="text-xl">Feed</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate("/journal")}
            className="px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
          >
            Journal
          </button>
          <button
            onClick={() => setSettingsOpen(true)}
            className="px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
          >
            Settings
          </button>
        </div>
      </div>

      {settingsOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setSettingsOpen(false)}
          />
          <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-800 bg-gray-950 text-white shadow-xl">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div className="font-semibold">Settings</div>
              <button
                onClick={() => setSettingsOpen(false)}
                className="px-2 py-1 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
              >
                Close
              </button>
            </div>

            <div className="p-4 space-y-4">
              <div className="space-y-1">
                <div className="text-xs text-gray-400">App version</div>
                <div className="text-sm">{__APP_VERSION__}</div>
              </div>

              <div className="space-y-1">
                <div className="text-xs text-gray-400">Build time</div>
                <div className="text-sm">{__BUILD_TIME__}</div>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-gray-400">Updates</div>

                <div className="flex gap-2">
                  <button
                    onClick={async () => {
                      setCheckStatus("Checking…")
                      try {
                        checkForUpdates?.()
                        setTimeout(() => {
                          setCheckStatus(
                            needRefresh
                              ? "Update available (tap Reload)"
                              : "You're on the latest version"
                          )
                        }, 1200)
                      } catch (e: any) {
                        setCheckStatus(e?.message ?? "Update check failed")
                      }
                    }}
                    className="flex-1 px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
                  >
                    Check for updates
                  </button>
                  <button
                    disabled={!needRefresh}
                    onClick={() => updateApp?.()}
                    className={[
                      "flex-1 px-3 py-2 rounded-xl text-sm transition-colors",
                      needRefresh
                        ? "bg-blue-600 hover:bg-blue-700"
                        : "bg-gray-800 text-gray-400 cursor-not-allowed",
                    ].join(" ")}
                  >
                    Reload
                  </button>
                </div>

                {checkStatus && (
                  <div className="text-xs text-gray-300">{checkStatus}</div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="mb-6 rounded-2xl border border-gray-800 bg-gray-900/40 p-4">
        <div className="text-sm text-gray-400 mb-2">Your profile</div>

        {profileLoading ? (
          <div className="text-gray-300">Loading profile…</div>
        ) : profileError ? (
          <div className="text-red-400 text-sm">{profileError}</div>
        ) : (
          <div className="space-y-3">
            <div className="flex flex-wrap gap-2 items-center">
              <span className="text-xs text-gray-400">MBTI</span>
              <span className="px-2 py-1 rounded-full bg-gray-800 text-sm">
                {profile?.personalityProfile?.mbtiType ?? "—"}
              </span>

              <span className="text-xs text-gray-400 ml-2">Archetype</span>
              <span className="px-2 py-1 rounded-full bg-gray-800 text-sm">
                {profile?.archetype ?? "—"}
              </span>
            </div>

            <div>
              <div className="text-xs text-gray-400 mb-2">Interests</div>
              <div className="flex flex-wrap gap-2">
                {(profile?.interests ?? []).length ? (
                  (profile?.interests ?? []).map((i) => (
                    <span
                      key={i}
                      className="px-2 py-1 rounded-full bg-blue-700/30 border border-blue-500/30 text-sm"
                    >
                      {i}
                    </span>
                  ))
                ) : (
                  <div className="text-gray-400 text-sm">—</div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-3 space-y-3">
          <div className="text-sm text-gray-400 mb-1">Recommended for you</div>

          {feedItems.map((item) => (
            <div
              key={item.id}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-xs text-gray-400 mb-1">
                    {formatMeta(item)}
                  </div>
                  <div className="text-lg font-semibold leading-snug">
                    {item.title}
                  </div>
                  <div className="text-sm text-gray-300 mt-2">
                    {item.description}
                  </div>
                </div>

                <a
                  className="shrink-0 text-sm px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors"
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                >
                  Open
                </a>
              </div>

              <div className="flex flex-wrap gap-2 mt-3">
                {item.tags.slice(0, 4).map((t) => (
                  <span
                    key={t}
                    className="px-2 py-1 rounded-full bg-gray-800 text-xs text-gray-200"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mt-4">
                <button
                  onClick={() => toggle(setLiked)(item.id)}
                  className={[
                    "px-3 py-2 rounded-xl border text-sm transition-colors",
                    liked[item.id]
                      ? "bg-pink-600/20 border-pink-500/40"
                      : "bg-gray-900 border-gray-800 hover:border-gray-600",
                  ].join(" ")}
                >
                  {liked[item.id] ? "Liked" : "Like"}
                </button>

                <button
                  onClick={() => toggle(setSaved)(item.id)}
                  className={[
                    "px-3 py-2 rounded-xl border text-sm transition-colors",
                    saved[item.id]
                      ? "bg-yellow-600/20 border-yellow-500/40"
                      : "bg-gray-900 border-gray-800 hover:border-gray-600",
                  ].join(" ")}
                >
                  {saved[item.id] ? "Saved" : "Save"}
                </button>

                <button
                  onClick={() => toggle(setCompleted)(item.id)}
                  className={[
                    "px-3 py-2 rounded-xl border text-sm transition-colors",
                    completed[item.id]
                      ? "bg-green-600/20 border-green-500/40"
                      : "bg-gray-900 border-gray-800 hover:border-gray-600",
                  ].join(" ")}
                >
                  {completed[item.id] ? "Completed" : "Mark complete"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default FeedPage