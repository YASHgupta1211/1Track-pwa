import { create } from "zustand"
import type { User } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { db } from "@/services/firebase/firebase"

interface AuthState {
  user: User | null
  loading: boolean
  onboardingCompleted: boolean | null
  setUser: (user: User | null) => void
  setLoading: (loading: boolean) => void
  fetchUserData: (uid: string) => Promise<void>
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: true,
  onboardingCompleted: null,

  setUser: (user) => set({ user }),

  setLoading: (loading) => set({ loading }),

  fetchUserData: async (uid) => {
    const docRef = doc(db, "users", uid)
    const snapshot = await getDoc(docRef)

    if (snapshot.exists()) {
      const data = snapshot.data()
      set({
        onboardingCompleted: Boolean(data.onboardingCompleted),
      })
      return
    }

    // If user doc doesn't exist yet, force onboarding flow.
    set({ onboardingCompleted: false })
  },
}))