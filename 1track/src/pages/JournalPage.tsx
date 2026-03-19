import { useEffect, useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"
import {
  createJournalEntry,
  deleteJournalEntry,
  listJournalEntries,
  updateJournalEntry,
  type JournalEntry,
} from "@/services/journal/journalService"

function parseTags(raw: string): string[] {
  return raw
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
    .slice(0, 10)
}

function formatDate(entry: JournalEntry): string {
  const ts = entry.updatedAt ?? entry.createdAt
  if (!ts) return ""
  const d = ts.toDate()
  return d.toLocaleString()
}

export default function JournalPage() {
  const navigate = useNavigate()
  const { user } = useAuthStore()

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [entries, setEntries] = useState<JournalEntry[]>([])

  const [editorOpen, setEditorOpen] = useState(false)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [title, setTitle] = useState("")
  const [content, setContent] = useState("")
  const [tagsRaw, setTagsRaw] = useState("")
  const [saving, setSaving] = useState(false)

  const selectedEntry = useMemo(
    () => entries.find((e) => e.id === editingId) ?? null,
    [entries, editingId]
  )

  const resetEditor = () => {
    setEditingId(null)
    setTitle("")
    setContent("")
    setTagsRaw("")
  }

  const openNew = () => {
    resetEditor()
    setEditorOpen(true)
  }

  const openEdit = (entry: JournalEntry) => {
    setEditingId(entry.id)
    setTitle(entry.title)
    setContent(entry.content)
    setTagsRaw(entry.tags.join(", "))
    setEditorOpen(true)
  }

  const refresh = async () => {
    if (!user) return
    setLoading(true)
    setError("")
    try {
      const list = await listJournalEntries(user.uid)
      setEntries(list)
    } catch (e: any) {
      setError(e?.message ?? "Failed to load journal")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    void refresh()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.uid])

  const onSave = async () => {
    if (!user) return
    const trimmedTitle = title.trim()
    const trimmedContent = content.trim()
    if (!trimmedTitle || !trimmedContent) {
      setError("Title and content are required.")
      return
    }

    setSaving(true)
    setError("")
    try {
      const tags = parseTags(tagsRaw)
      if (editingId) {
        await updateJournalEntry(editingId, {
          title: trimmedTitle,
          content: trimmedContent,
          tags,
        })
      } else {
        await createJournalEntry({
          uid: user.uid,
          title: trimmedTitle,
          content: trimmedContent,
          tags,
        })
      }

      setEditorOpen(false)
      resetEditor()
      await refresh()
    } catch (e: any) {
      setError(e?.message ?? "Save failed")
    } finally {
      setSaving(false)
    }
  }

  const onDelete = async (id: string) => {
    const ok = window.confirm("Delete this entry?")
    if (!ok) return
    setError("")
    try {
      await deleteJournalEntry(id)
      await refresh()
    } catch (e: any) {
      setError(e?.message ?? "Delete failed")
    }
  }

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold">Journal</h1>
          <div className="text-sm text-gray-400">
            Thoughts, ideas, and observations.
          </div>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => navigate("/feed")}
            className="px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
          >
            Back
          </button>
          <button
            onClick={openNew}
            className="px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors text-sm"
          >
            New
          </button>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-2xl border border-red-500/30 bg-red-950/30 p-3 text-sm text-red-200">
          {error}
        </div>
      )}

      {loading ? (
        <div className="text-gray-300">Loading…</div>
      ) : entries.length === 0 ? (
        <div className="rounded-2xl border border-gray-800 bg-gray-900/40 p-6">
          <div className="font-semibold mb-1">No entries yet</div>
          <div className="text-sm text-gray-300">
            Create your first journal entry to start tracking your thoughts.
          </div>
          <button
            onClick={openNew}
            className="mt-4 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 transition-colors text-sm"
          >
            Create entry
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {entries.map((e) => (
            <div
              key={e.id}
              className="rounded-2xl border border-gray-800 bg-gray-900/40 p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="text-lg font-semibold leading-snug">
                    {e.title}
                  </div>
                  <div className="text-xs text-gray-400 mt-1">
                    {formatDate(e)}
                  </div>
                </div>

                <div className="flex gap-2 shrink-0">
                  <button
                    onClick={() => openEdit(e)}
                    className="px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => onDelete(e.id)}
                    className="px-3 py-2 rounded-xl border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>

              <div className="text-sm text-gray-200 mt-3 whitespace-pre-wrap">
                {e.content.length > 400 ? e.content.slice(0, 400) + "…" : e.content}
              </div>

              {e.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3">
                  {e.tags.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-1 rounded-full bg-gray-800 text-xs text-gray-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {editorOpen && (
        <div className="fixed inset-0 z-50">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => {
              setEditorOpen(false)
              resetEditor()
            }}
          />
          <div className="absolute left-1/2 top-1/2 w-[92vw] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-2xl border border-gray-800 bg-gray-950 text-white shadow-xl">
            <div className="p-4 border-b border-gray-800 flex items-center justify-between">
              <div className="font-semibold">
                {selectedEntry ? "Edit entry" : "New entry"}
              </div>
              <button
                onClick={() => {
                  setEditorOpen(false)
                  resetEditor()
                }}
                className="px-2 py-1 rounded-lg border border-gray-800 bg-gray-900 hover:border-gray-600 transition-colors text-sm"
              >
                Close
              </button>
            </div>

            <div className="p-4 space-y-3">
              <div className="space-y-1">
                <div className="text-xs text-gray-400">Title</div>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-gray-800 bg-gray-900 p-3 text-sm"
                  placeholder="Give it a short title…"
                />
              </div>

              <div className="space-y-1">
                <div className="text-xs text-gray-400">Content</div>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full rounded-xl border border-gray-800 bg-gray-900 p-3 text-sm"
                  rows={8}
                  placeholder="Write your thoughts…"
                />
              </div>

              <div className="space-y-1">
                <div className="text-xs text-gray-400">Tags (comma-separated)</div>
                <input
                  value={tagsRaw}
                  onChange={(e) => setTagsRaw(e.target.value)}
                  className="w-full rounded-xl border border-gray-800 bg-gray-900 p-3 text-sm"
                  placeholder="e.g. productivity, ideas"
                />
              </div>

              <button
                disabled={saving}
                onClick={onSave}
                className={[
                  "w-full py-3 rounded-xl font-medium transition-colors text-sm",
                  saving
                    ? "bg-gray-800 text-gray-400 cursor-not-allowed"
                    : "bg-blue-600 hover:bg-blue-700",
                ].join(" ")}
              >
                {saving ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

