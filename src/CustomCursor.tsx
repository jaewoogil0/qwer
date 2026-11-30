import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [coords, setCoords] = useState({ x: -100, y: -100 });
  const [ringCoords, setRingCoords] = useState({ x: -100, y: -100 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);

  useEffect(() => {
    let currentX = window.innerWidth / 2;
    let currentY = window.innerHeight / 2;
    let targetX = currentX;
    let targetY = currentY;
    let frameId: number;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setCoords({ x: targetX, y: targetY });

      // Check if target is interactive
      const target = e.target as HTMLElement | null;
      if (target && target.closest('button, a, input, [role="button"], .interactive-cursor')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const lerpRing = () => {
      currentX += (targetX - currentX) * 0.18;
      currentY += (targetY - currentY) * 0.18;
      setRingCoords({ x: currentX, y: currentY });
      frameId = requestAnimationFrame(lerpRing);
    };

    lerpRing();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      {/* Center dot */}
      <div
        className="fixed pointer-events-none z-[10000] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-75"
        style={{
          left: `${coords.x}px`,
          top: `${coords.y}px`,
          width: isClicking ? '4px' : '6px',
          height: isClicking ? '4px' : '6px',
          backgroundColor: '#f59e0b',
          boxShadow: '0 0 8px #f59e0b'
        }}
      />
      {/* Outer tracking ring */}
      <div
        className="fixed pointer-events-none z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full transition-[width,height,border-color,background-color] duration-200"
        style={{
          left: `${ringCoords.x}px`,
          top: `${ringCoords.y}px`,
          width: isHovering ? '54px' : isClicking ? '26px' : '32px',
          height: isHovering ? '54px' : isClicking ? '26px' : '32px',
          border: isHovering ? '1.5px solid #f59e0b' : '1px solid rgba(245, 158, 11, 0.45)',
          backgroundColor: isHovering ? 'rgba(245, 158, 11, 0.08)' : 'transparent'
        }}
      />
    </>
  );
};
