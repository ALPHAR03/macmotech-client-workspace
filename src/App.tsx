
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import './App.css'

function FoundationPage() {
  return (
    <main className="foundation-page">
      <div className="foundation-content">
        <span className="foundation-label">
          INDEPENDENT DEMONSTRATION
        </span>

        <h1>Client Workspace</h1>

        <p>
          A central workspace for client relationships,
          onboarding, projects and support.
        </p>

        <span className="foundation-status">
          Application foundation in development
        </span>
      </div>
    </main>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<FoundationPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
