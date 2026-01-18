import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from "axios"
import { useEffect } from 'react'





function App() {
  const [jokes, setJokes] = useState([])

  useEffect(() => {
  axios.get("/api/jokes")
    .then(response => {
      setJokes(response.data)
    }
    )
    .catch(error => {
      console.error("There was an error fetching the jokes!", error)
    })
}, [])

  return (
    <>
      <h1>chai and fullstack</h1>
      <p>jokes : {jokes.length}</p>

      {
        jokes.map((joke, index) => (
          <div key={joke.id}>
            <h3>{joke.joke}</h3>
          </div>
        ))
      }
    </>
  )
}

export default App
