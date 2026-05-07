import { useParticleCanvas } from '../hooks/useParticleCanvas'

function ParticleBackground() {
  const canvasRef = useParticleCanvas(90)

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 h-full w-full opacity-70 mix-blend-screen"
      aria-hidden="true"
    />
  )
}

export default ParticleBackground
