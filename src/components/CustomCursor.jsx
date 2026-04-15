import { useCustomCursor } from '../hooks/useCustomHooks';

export default function CustomCursor() {
  const { cursorRef, dotRef, isHovering } = useCustomCursor();

  return (
    <>
      <div 
        ref={cursorRef} 
        className={`custom-cursor ${isHovering ? 'hovering' : ''}`} 
      />
      <div ref={dotRef} className="cursor-dot" />
    </>
  );
}
