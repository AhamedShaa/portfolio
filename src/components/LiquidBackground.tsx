const blobs = [
  { w: 46, left: '-10%', top: '-12%', color: 'hsl(214 95% 72%)', delay: '0s' },
  { w: 38, left: '62%', top: '8%', color: 'hsl(248 85% 78%)', delay: '-8s' },
  { w: 34, left: '18%', top: '58%', color: 'hsl(195 95% 74%)', delay: '-15s' },
  { w: 30, left: '72%', top: '62%', color: 'hsl(226 90% 70%)', delay: '-4s' },
]

export default function LiquidBackground() {
  return (
    <div className="liquid-field" aria-hidden>
      {blobs.map((b, i) => (
        <div
          key={i}
          className="liquid-blob"
          style={{ width: `${b.w}vmax`, height: `${b.w}vmax`, left: b.left, top: b.top, ['--blob' as string]: b.color, animationDelay: b.delay }}
        />
      ))}
    </div>
  )
}
