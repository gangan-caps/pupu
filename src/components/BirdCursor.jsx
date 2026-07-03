import { useEffect, useRef, useState } from 'react'

/*
 * 水墨雨燕光标 — 直接使用用户提供的水墨画燕子图
 * 头部朝左上 · hover链接/按钮时原位扇翅
 */
export default function BirdCursor() {
  const cursorRef = useRef(null)
  const posRef = useRef({ x: -100, y: -100 })
  const targetRef = useRef({ x: -100, y: -100 })
  const [isClickable, setIsClickable] = useState(false)
  const [isTouchDevice, setIsTouchDevice] = useState(false)
  const rafRef = useRef(null)

  useEffect(() => {
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0
    setIsTouchDevice(isTouch)
    if (isTouch) return

    const handleMouseMove = (e) => {
      targetRef.current = { x: e.clientX, y: e.clientY }
      const el = document.elementFromPoint(e.clientX, e.clientY)
      const clickable = el?.closest('a, button, [role="button"], input, textarea, select, label')
      setIsClickable(!!clickable)
    }

    const animate = () => {
      const lerp = 0.15
      posRef.current.x += (targetRef.current.x - posRef.current.x) * lerp
      posRef.current.y += (targetRef.current.y - posRef.current.y) * lerp
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate(${posRef.current.x - 22}px, ${posRef.current.y - 22}px)`
      }
      rafRef.current = requestAnimationFrame(animate)
    }

    document.addEventListener('mousemove', handleMouseMove, { passive: true })
    rafRef.current = requestAnimationFrame(animate)

    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      if (rafRef.current) cancelAnimationFrame(rafRef.current)
    }
  }, [])

  if (isTouchDevice) return null

  return (
    <div ref={cursorRef} className="bird-cursor" aria-hidden="true" data-qoder-id="qel-bird-cursor-b6fcc031" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-bird-cursor-b6fcc031&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/BirdCursor.jsx&quot;,&quot;componentName&quot;:&quot;BirdCursor&quot;,&quot;elementRole&quot;:&quot;bird-cursor&quot;,&quot;loc&quot;:{&quot;line&quot;:49,&quot;column&quot;:5}}">
      {/* Inner wrapper: receives flap animation, does NOT override outer positioning */}
      <div className={isClickable ? 'bird-cursor-clickable' : 'bird-cursor-idle'} data-qoder-id="qel-div-1587267b" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-div-1587267b&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/BirdCursor.jsx&quot;,&quot;componentName&quot;:&quot;BirdCursor&quot;,&quot;elementRole&quot;:&quot;div&quot;,&quot;loc&quot;:{&quot;line&quot;:51,&quot;column&quot;:7}}">
        <img
          src="/assets/bird-cursor.png"
          alt=""
          className="bird-cursor-img"
          draggable={false}
         data-qoder-id="qel-bird-cursor-img-79f0efb5" data-qoder-source="{&quot;qoderId&quot;:&quot;qel-bird-cursor-img-79f0efb5&quot;,&quot;filePath&quot;:&quot;react-vite/src/components/BirdCursor.jsx&quot;,&quot;componentName&quot;:&quot;BirdCursor&quot;,&quot;elementRole&quot;:&quot;bird-cursor-img&quot;,&quot;loc&quot;:{&quot;line&quot;:52,&quot;column&quot;:9}}"/>
      </div>
    </div>
  )
}
