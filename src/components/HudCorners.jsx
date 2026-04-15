export default function HudCorners({ color = 'var(--color-neon-cyan)', size = 20, className = '' }) {
  const style = { borderColor: color, width: size, height: size };
  return (
    <div className={`absolute inset-0 pointer-events-none ${className}`}>
      <div className="hud-corner top-left" style={style} />
      <div className="hud-corner top-right" style={style} />
      <div className="hud-corner bottom-left" style={style} />
      <div className="hud-corner bottom-right" style={style} />
    </div>
  );
}
