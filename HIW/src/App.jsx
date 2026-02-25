import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import HowitWorks from './components/HowitWorks'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <HowitWorks />
    </>
  )
}

export default App
