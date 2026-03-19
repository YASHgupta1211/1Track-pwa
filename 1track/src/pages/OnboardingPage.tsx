import { useState } from "react"
import { doc, updateDoc } from "firebase/firestore"
import { db } from "@/services/firebase/firebase"
import { useAuthStore } from "@/stores/authStore"
import { useNavigate } from "react-router-dom"
import { mbtiQuestions } from "@/data/mbtiQuestions"
import { calculateMbtiAndArchetype } from "@/utils/calculateMbti"
import { INTEREST_OPTIONS, type Interest } from "@/data/interests"

function OnboardingPage() {
  const { user, fetchUserData } = useAuthStore()
  const navigate = useNavigate()

  const [step, setStep] = useState<"questions" | "interests">("questions")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<number, "A" | "B">>({})
  const [selectedInterests, setSelectedInterests] = useState<Interest[]>([])

  const currentQuestion = mbtiQuestions[currentIndex]

  const handlePick = async (optionId: "A" | "B") => {
    const updatedAnswers = {
      ...answers,
      [currentQuestion.id]: optionId,
    }

    setAnswers(updatedAnswers)

    const nextIndex = currentIndex + 1

    if (nextIndex < mbtiQuestions.length) {
      setCurrentIndex(nextIndex)
    } else {
      setStep("interests")
    }
  }

  const toggleInterest = (interest: Interest) => {
    setSelectedInterests((prev) => {
      const exists = prev.includes(interest)
      if (exists) return prev.filter((x) => x !== interest)
      if (prev.length >= 5) return prev
      return [...prev, interest]
    })
  }

  const handleComplete = async () => {
    if (!user) return

    const { mbtiType, breakdown, archetype, archetypeScores } =
      calculateMbtiAndArchetype(answers, mbtiQuestions)

    await updateDoc(doc(db, "users", user.uid), {
      personalityProfile: {
        mbtiType,
        breakdown,
      },
      archetype,
      archetypeScores,
      interests: selectedInterests,
      clusterId: archetype,
      onboardingCompleted: true,
    })

    await fetchUserData(user.uid)

    navigate("/feed")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-950 text-white p-6">
      <div className="max-w-md w-full space-y-8">
        {step === "questions" ? (
          <>
            <h2 className="text-xl font-semibold text-center">
              Question {currentIndex + 1} of {mbtiQuestions.length}
            </h2>

            <p className="text-lg text-center">{currentQuestion.prompt}</p>

            <div className="space-y-3">
              {currentQuestion.options.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handlePick(opt.id)}
                  className="w-full text-left bg-gray-900 hover:bg-blue-700/30 border border-gray-800 hover:border-blue-500/40 transition-colors p-4 rounded-xl"
                >
                  <div className="text-sm text-gray-400 mb-1">
                    Option {opt.id}
                  </div>
                  <div className="text-base">{opt.label}</div>
                </button>
              ))}
            </div>

            <div className="text-xs text-gray-400 text-center">
              Pick the option that feels most like you.
            </div>
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-center">
              Pick 5 interests
            </h2>

            <div className="text-sm text-gray-400 text-center">
              Selected {selectedInterests.length}/5
            </div>

            <div className="flex flex-wrap gap-2 justify-center">
              {INTEREST_OPTIONS.map((interest) => {
                const active = selectedInterests.includes(interest)
                return (
                  <button
                    key={interest}
                    onClick={() => toggleInterest(interest)}
                    className={[
                      "px-3 py-2 rounded-full border transition-colors text-sm",
                      active
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "bg-gray-900 border-gray-800 text-gray-200 hover:border-gray-600",
                    ].join(" ")}
                  >
                    {interest}
                  </button>
                )
              })}
            </div>

            <button
              disabled={selectedInterests.length !== 5}
              onClick={handleComplete}
              className={[
                "w-full mt-2 py-3 rounded-xl font-medium transition-colors",
                selectedInterests.length === 5
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-gray-800 text-gray-400 cursor-not-allowed",
              ].join(" ")}
            >
              Finish
            </button>
          </>
        )}

      </div>
    </div>
  )
}

export default OnboardingPage