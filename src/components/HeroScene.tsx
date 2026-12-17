import type { PointerEvent } from 'react';

export default function HeroScene() {
  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    event.currentTarget.style.setProperty('--tilt-x', `${x * 12}deg`);
    event.currentTarget.style.setProperty('--tilt-y', `${-y * 9}deg`);
  };

  const resetPointer = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.style.setProperty('--tilt-x', '0deg');
    event.currentTarget.style.setProperty('--tilt-y', '0deg');
  };

  return (
    <div
      className="scene-stage"
      aria-hidden="true"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <div className="scene-grid" />
      <div className="scene-orbit-system">
        <div className="scene-orbit scene-orbit--one" />
        <div className="scene-orbit scene-orbit--two" />
        <div className="scene-orbit scene-orbit--three" />
        <div className="scene-core">
          <div className="scene-core-mark">
            D<span>R</span>
          </div>
          <div className="scene-core-label">Full stack systems</div>
        </div>
        <div className="scene-chip scene-chip--react">React · UI</div>
        <div className="scene-chip scene-chip--api">Node · APIs</div>
        <div className="scene-chip scene-chip--data">SQL · Data</div>
      </div>
      <div className="scene-caption font-mono-code">
        <span className="scene-caption-dot" />
        Engineering in motion
      </div>
    </div>
  );
}
