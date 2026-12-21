import { useEffect, useRef } from 'react'

const COLORS = ['#ffc93c', '#ff6b57', '#5ab8ff', '#43d9a3', '#f6f2e9']

export default function Confetti({ active }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!active || reduceMotion) {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      return
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    const W = window.innerWidth, H = window.innerHeight
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    // Two bursts from the bottom corners, like stage cannons.
    const pieces = Array.from({ length: 110 }, (_, i) => {
      const left = i % 2 === 0
      const angle = (left ? -60 : -120) * Math.PI / 180 + (Math.random() - 0.5) * 0.7
      const speed = 11 + Math.random() * 7
      return {
        x: left ? 0 : W, y: H,
        vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed,
        w: 6 + Math.random() * 6, h: 9 + Math.random() * 8,
        color: COLORS[i % COLORS.length],
        rot: Math.random() * 360, vr: (Math.random() - 0.5) * 14,
      }
    })

    let animId
    const start = performance.now()
    function frame(now) {
      const t = now - start
      ctx.clearRect(0, 0, W, H)
      const alpha = Math.max(0, 1 - Math.max(0, t - 1400) / 600)
      for (const p of pieces) {
        p.vy += 0.32; p.vx *= 0.99
        p.x += p.vx; p.y += p.vy; p.rot += p.vr
        ctx.save()
        ctx.globalAlpha = alpha
        ctx.translate(p.x, p.y)
        ctx.rotate(p.rot * Math.PI / 180)
        ctx.fillStyle = p.color
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h)
        ctx.restore()
      }
      if (alpha > 0) animId = requestAnimationFrame(frame)
      else ctx.clearRect(0, 0, W, H)
    }
    animId = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(animId)
  }, [active])

  return <canvas ref={canvasRef} className="confetti" aria-hidden="true" />
}
