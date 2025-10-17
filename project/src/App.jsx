import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {fun1 as Fun1, fun2 as Fun2} from './components/Page1'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Fun1 />
      <Fun2 />  
    </>
  )
}

export default App
