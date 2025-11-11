"use client"

import { useEffect, useState } from "react"

interface Particle {
  id: number
  x: number
  y: number
  delay: number
}

export function BlockchainBackground() {
  const [particles, setParticles] = useState<Particle[]>([])

  useEffect(() => {
    const generateParticles = () => {
      const newParticles: Particle[] = []
      for (let i = 0; i < 50; i++) {
        newParticles.push({
          id: i,
          x: Math.random() * 100,
          y: Math.random() * 100,
          delay: Math.random() * 8,
        })
      }
      setParticles(newParticles)
    }

    generateParticles()
  }, [])

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="blockchain-particle"
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            animationDelay: `${particle.delay}s`,
          }}
        />
      ))}

      {/* Connecting lines */}
      <div className="blockchain-line w-32 top-1/4 left-1/4" style={{ animationDelay: "1s" }} />
      <div className="blockchain-line w-24 top-1/2 right-1/3" style={{ animationDelay: "2s" }} />
      <div className="blockchain-line w-40 bottom-1/3 left-1/2" style={{ animationDelay: "3s" }} />
    </div>
  )
}
