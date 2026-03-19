import { Navigate, useLocation } from "react-router-dom"
import { useAuthStore } from "@/stores/authStore"

type Props = {
  children: React.ReactNode
}

function ProtectedRoute({ children }: Props) {
  const { user, loading, onboardingCompleted } = useAuthStore()
  const location = useLocation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white">
        Loading...
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/" replace />
  }

  // Treat unknown as not completed (until Firestore loads).
  // If onboarding not completed → force onboarding
  if (onboardingCompleted !== true && location.pathname !== "/onboarding") {
    return <Navigate to="/onboarding" replace />
  }

  // If onboarding completed → prevent going back to onboarding
  if (onboardingCompleted === true && location.pathname === "/onboarding") {
    return <Navigate to="/feed" replace />
  }

  return <>{children}</>
}

export default ProtectedRoute