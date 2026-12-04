export default function AdSlot({ size = 'banner', title = 'Your Ad Here' }) {
  return (
    <aside className={`ad-slot ad-${size}`} aria-label="Advertisement">
      <span className="ad-label">Advertisement</span>
      <a className="ad-creative" href="https://example.com" target="_blank" rel="sponsored noopener noreferrer">
        <strong>{title}</strong>
        <small>{size === 'banner' ? '728 x 90' : '300 x 250'} dummy ad</small>
      </a>
    </aside>
  )
}