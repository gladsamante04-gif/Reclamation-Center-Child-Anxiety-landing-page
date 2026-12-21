import { useState } from 'react'

/**
 * Renders a real photo from /public/images/.
 * If the file isn't there yet, it shows a soft styled placeholder
 * (so the page never looks broken while photos are being chosen).
 *
 * Drop optimized JPGs (<250 KB each) into public/images/ using the
 * exact filenames referenced in App.jsx.
 */
export default function SmartImage({ src, alt, className = '', eager = false, fallback = null }) {
  const [failed, setFailed] = useState(false)

  if (failed && fallback) return fallback

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-gradient-to-br from-sky to-meadowwash text-dusk text-center text-sm font-semibold p-6 ${className}`}
      >
        <span>
          Photo: {alt}
          <br />
          <span className="font-normal opacity-70">(add {src} to public/images)</span>
        </span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  )
}
