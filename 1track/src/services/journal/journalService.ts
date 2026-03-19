import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where,
  type Timestamp,
} from "firebase/firestore"
import { db } from "@/services/firebase/firebase"

export type JournalEntry = {
  id: string
  uid: string
  title: string
  content: string
  tags: string[]
  createdAt: Timestamp | null
  updatedAt: Timestamp | null
}

type JournalEntryCreate = {
  uid: string
  title: string
  content: string
  tags: string[]
}

type JournalEntryUpdate = {
  title?: string
  content?: string
  tags?: string[]
}

const COL = "journalEntries"

export async function listJournalEntries(uid: string): Promise<JournalEntry[]> {
  const q = query(
    collection(db, COL),
    where("uid", "==", uid),
    orderBy("updatedAt", "desc")
  )

  const snap = await getDocs(q)
  return snap.docs.map((d) => {
    const data = d.data() as Omit<JournalEntry, "id">
    return { id: d.id, ...data }
  })
}

export async function createJournalEntry(input: JournalEntryCreate) {
  const ref = await addDoc(collection(db, COL), {
    uid: input.uid,
    title: input.title,
    content: input.content,
    tags: input.tags,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  })
  return ref.id
}

export async function updateJournalEntry(id: string, patch: JournalEntryUpdate) {
  await updateDoc(doc(db, COL, id), {
    ...patch,
    updatedAt: serverTimestamp(),
  })
}

export async function deleteJournalEntry(id: string) {
  await deleteDoc(doc(db, COL, id))
}

