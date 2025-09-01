"use client"
import { useState } from 'react'

export default function Home() {
  const [contador, setContador] = useState(0)

  const menos = () => {
    setContador(contador -1)
  }
  const zero = () => {
    setContador(0)
  }
  const mais = () => {
    setContador(contador +1)
  }

  return (
    <div>
      <h1>Contador</h1>
      <p>{contador}</p>
      <button onClick={menos}>-1</button>
      <button onClick={zero}>Reset</button>
      <button onClick={mais}>+1</button>
    </div>
  )
}