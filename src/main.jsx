import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { ScoreboardProvider } from './scoreboard.jsx'
import { ErrorBoundary, Toaster } from './ui.jsx'
import './tokens.css'
import './App.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <ScoreboardProvider>
      <ErrorBoundary>
        <App />
      </ErrorBoundary>
      <Toaster />
    </ScoreboardProvider>
  </React.StrictMode>
)
