import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Basic from './pages/ReactBasics/Basic'
import Hck from './pages/Hooks/Hck'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <Basic></Basic> */}
     <Hck></Hck>
    </>
  )
}

export default App
