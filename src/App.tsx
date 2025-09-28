import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ReportDashboard from './exposes/ReportDashboard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <ReportDashboard/>
  )
}

export default App
