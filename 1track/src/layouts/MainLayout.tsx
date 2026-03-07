import type { ReactNode } from "react"

type MainLayoutProps = {
  children: ReactNode
}

function MainLayout({ children }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      <div className="max-w-md mx-auto p-6">
        {children}
      </div>
    </div>
  )
}

export default MainLayout