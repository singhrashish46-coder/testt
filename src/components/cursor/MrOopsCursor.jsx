/**
 * MrOopsCursor — GPU-accelerated, zero-lag custom cursor
 *
 * Position: set directly via translate3d in useCursor (no RAF lag)
 * Offset:   -15px / -14px centers the arrow tip at the actual mouse point
 * Scale:    CSS `scale` property with its own transition — doesn't touch
 *           the transform that drives position, so grow is smooth and
 *           position is always 1:1
 */

import useCursor from '@hooks/useCursor'
import mrOopsImg from '@/assets/mroops.png'

const MrOopsCursor = () => {
  const { cursorRef, isGrowing } = useCursor()

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      style={{
        position:      'fixed',
        top:           '-14px',   // arrow SVG tip offset
        left:          '-5px',    // align tip with mouse point
        width:         30,
        height:        30,
        pointerEvents: 'none',
        zIndex:        99999,
        opacity:       0,         // revealed on first real mousemove
        willChange:    'transform',
        // Position and scale are SEPARATE CSS properties so they don't interfere
        scale:         isGrowing ? 1.4 : 1,
        transition:    'opacity 0.2s ease, scale 0.1s ease-out',
      }}
    >
      <img
        src={mrOopsImg}
        alt=""
        draggable="false"
        style={{
          width: 30,
          height: 30,
          objectFit: 'contain',
          display: 'block',
          userSelect: 'none',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

export default MrOopsCursor
