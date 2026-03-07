import { Routes, Route } from "react-router-dom"
import AuthPage from "./pages/AuthPage"
import FeedPage from "./pages/FeedPage"
import OnboardingPage from "./pages/OnboardingPage"
import ProtectedRoute from "./components/shared/ProtectedRoute"

function App() {
  return (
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
    </Routes>
  )
}

export default App