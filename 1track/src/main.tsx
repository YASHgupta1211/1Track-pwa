import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import "./services/firebase/firebase"

import { onAuthStateChanged } from "firebase/auth"
import { auth } from "./services/firebase/firebase"
import { useAuthStore } from "./stores/authStore"
import { registerSW } from "virtual:pwa-register"
import { usePwaStore } from "./stores/pwaStore"
import AppErrorBoundary from "./components/shared/AppErrorBoundary"

const { setUser, setLoading, fetchUserData } = useAuthStore.getState()

onAuthStateChanged(auth, async (user) => {
  setUser(user)

  if (user) {
    await fetchUserData(user.uid)
  }

  setLoading(false)
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppErrorBoundary>
        <App />
      </AppErrorBoundary>
    </BrowserRouter>
  </StrictMode>,
)

const { setNeedRefresh, setUpdateApp, setCheckForUpdates } =
  usePwaStore.getState()

const updateSW = registerSW({
  immediate: true,
  onNeedRefresh() {
    setNeedRefresh(true)
  },
})

setUpdateApp(() => {
  // This will activate the new SW and reload the page.
  void updateSW(true)
})

setCheckForUpdates(() => {
  // This checks for a new SW; if found, onNeedRefresh triggers.
  void updateSW()
})