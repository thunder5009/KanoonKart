import { useEffect, useRef } from 'react'

type Particle = {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
}

export function useParticleCanvas(particleCount = 80) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const context = canvas.getContext('2d')
    if (!context) return

    const mouse = { x: 0, y: 0 }
    const parent = canvas.parentElement
    let width = parent?.clientWidth ?? window.innerWidth
    let height = parent?.clientHeight ?? window.innerHeight

    canvas.width = width
    canvas.height = height

    const particles: Particle[] = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: 1 + Math.random() * 1.6,
    }))

    const resize = () => {
      const nextParent = canvas.parentElement
      width = nextParent?.clientWidth ?? window.innerWidth
      height = nextParent?.clientHeight ?? window.innerHeight
      canvas.width = width
      canvas.height = height
    }

    const draw = () => {
      context.clearRect(0, 0, width, height)
      context.fillStyle = 'rgba(244, 208, 63, 0.85)'

      particles.forEach((particle) => {
        const dx = mouse.x - particle.x
        const dy = mouse.y - particle.y
        const distance = Math.hypot(dx, dy)
        if (distance > 0 && distance < 180) {
          particle.vx += (dx / distance) * 0.001
          particle.vy += (dy / distance) * 0.001
        }

        particle.x += particle.vx
        particle.y += particle.vy

        if (particle.x < 0 || particle.x > width) particle.vx *= -1
        if (particle.y < 0 || particle.y > height) particle.vy *= -1

        context.beginPath()
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        context.fill()
      })

      for (let i = 0; i < particles.length; i += 1) {
        for (let j = i + 1; j < particles.length; j += 1) {
          const a = particles[i]
          const b = particles[j]
          const dist = Math.hypot(a.x - b.x, a.y - b.y)
          if (dist < 140) {
            const alpha = 1 - dist / 140
            context.strokeStyle = `rgba(255, 255, 255, ${alpha * 0.15})`
            context.beginPath()
            context.moveTo(a.x, a.y)
            context.lineTo(b.x, b.y)
            context.stroke()
          }
        }
      }

      requestAnimationFrame(draw)
    }

    const handleMove = (event: MouseEvent) => {
      mouse.x = event.clientX
      mouse.y = event.clientY
    }

    draw()
    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMove)

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMove)
    }
  }, [particleCount])

  return canvasRef
}
