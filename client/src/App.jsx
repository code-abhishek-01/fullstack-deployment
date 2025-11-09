import { useState } from 'react'
import './App.css'
import { useEffect } from 'react';

function App() {

  const [data, setData] = useState("");

  useEffect(() => {
    fetch(`http://localhost:4000/api/message`)
    .then((res) => res.json())
    .then((data) => setData(data?.message))
    .catch(err => console.log(err))
  }, [])

  return (
    <>
      <h1>Welcome to client frontend</h1>
      <h3>{data}</h3>
    </>
  )
}

export default App
