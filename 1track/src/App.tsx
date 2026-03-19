import { Routes, Route } from "react-router-dom"
import AuthPage from "./pages/AuthPage"
import FeedPage from "./pages/FeedPage"
import OnboardingPage from "./pages/OnboardingPage"
import JournalPage from "./pages/JournalPage"
import ProtectedRoute from "./components/shared/ProtectedRoute"
import PwaUpdateBanner from "./components/shared/PwaUpdateBanner"

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<AuthPage />} />

        <Route
          path="/onboarding"
          element={
            <ProtectedRoute>
              <OnboardingPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/feed"
          element={
            <ProtectedRoute>
              <FeedPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/journal"
          element={
            <ProtectedRoute>
              <JournalPage />
            </ProtectedRoute>
          }
        />
      </Routes>

      <PwaUpdateBanner />
    </>
  )
}

export default App