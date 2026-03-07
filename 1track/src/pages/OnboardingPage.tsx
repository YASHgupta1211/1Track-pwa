import { useState } from "react"
import { doc, updateDoc } from "firebase/firestore"
import { db } from "@/services/firebase/firebase"
import { useAuthStore } from "@/stores/authStore"
import { useNavigate } from "react-router-dom"
import { personalityQuestions } from "@/data/personalityQuestions"
import { calculatePersonality } from "@/utils/calculatePersonality"
import { determineArchetype } from "@/utils/determineArchetype"

function OnboardingPage() {
  const { user, fetchUserData } = useAuthStore()
  const navigate = useNavigate()

  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, number>>({})

  const currentQuestion = personalityQuestions[currentIndex]

  const handleAnswer = async (score: number) => {
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: score,
    }

    setAnswers(updatedAnswers)

    const nextIndex = currentIndex + 1

    if (nextIndex < personalityQuestions.length) {
      setCurrentIndex(nextIndex)
    } else {
      await handleComplete(updatedAnswers)
    }
  }

  const handleComplete = async (finalAnswers: Record<number, number>) => {
    if (!user) return

    const profile = calculatePersonality(finalAnswers, personalityQuestions)
    const archetype = determineArchetype(profile)

    await updateDoc(doc(db, "users", user.uid), {
      personalityProfile: profile,
      archetype,
      onboardingCompleted: true,
    })

    await fetchUserData(user.uid)

    navigate("/feed")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white p-6">
      <div className="max-w-md w-full space-y-8">

        <h2 className="text-xl font-semibold text-center">
          Question {currentIndex + 1} of {personalityQuestions.length}
        </h2>

        <p className="text-lg text-center">
          {currentQuestion.text}
        </p>

        <div className="flex justify-between gap-2">
          {[1, 2, 3, 4, 5].map((score) => (
            <button
              key={score}
              onClick={() => handleAnswer(score)}
              className="flex-1 bg-gray-800 hover:bg-blue-600 transition-colors py-3 rounded-lg"
            >
              {score}
            </button>
          ))}
        </div>

        <div className="text-sm text-gray-400 text-center">
          1 = Strongly Disagree | 5 = Strongly Agree
        </div>

      </div>
    </div>
  )
}

export default OnboardingPage