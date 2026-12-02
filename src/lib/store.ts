/** Shared, mutable state read every frame by the 3D scenes (zero React re-renders). */
export const mouse = { x: 0, y: 0 }
export const heroScroll = { progress: 0 }

if (typeof window !== 'undefined') {
  const onPointer = (e: PointerEvent) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1
    mouse.y = -((e.clientY / window.innerHeight) * 2 - 1)
  }
  window.addEventListener('pointermove', onPointer, { passive: true })
  window.addEventListener('pointerdown', onPointer, { passive: true })
}
