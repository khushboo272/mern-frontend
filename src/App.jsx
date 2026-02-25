import { useState ,useEffect} from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from axios

function App() {
  const [count, setCount] = useState([])
  const fetchProducts=async()=>
  {
    const res=await axios.get("")
  }
  useEffect(()=>{
    fetchProducts();
  })

  return (
    <>
      <h1>hello world</h1>
    </>
  )
}

export default App
