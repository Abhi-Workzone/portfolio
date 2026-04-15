import { useAudioToggle } from '../hooks/useCustomHooks';

export default function SoundToggle() {
  const { isMuted, toggle } = useAudioToggle();

  return (
    <button
      onClick={toggle}
      className="fixed bottom-8 left-8 z-[1000] flex items-center gap-3 glass-card px-4 py-2 border-none cursor-none bg-opacity-40"
      data-cursor-hover
      aria-label="Toggle Sound"
    >
      <div className="flex gap-1 items-end h-4 w-6">
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            className="w-1 bg-[var(--color-neon-cyan)]"
            style={{
              height: isMuted ? '20%' : '100%',
              animation: isMuted ? 'none' : `pulse-glow ${0.5 + i * 0.2}s infinite alternate ease-in-out`,
              boxShadow: '0 0 10px var(--color-neon-cyan)',
              transition: 'height 0.3s ease'
            }}
          />
        ))}
      </div>
      <span style={{
        fontFamily: 'var(--font-display)',
        fontSize: '0.6rem',
        letterSpacing: '0.2em',
        color: isMuted ? 'var(--color-text-muted)' : 'var(--color-neon-cyan)',
        textShadow: isMuted ? 'none' : '0 0 10px var(--color-neon-cyan)'
      }}>
        {isMuted ? 'SOUND OFF' : 'SOUND ON'}
      </span>
    </button>
  );
}
