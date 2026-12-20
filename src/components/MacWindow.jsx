import { useEffect, useRef, useState } from 'react';

export function MacWindow({
  title,
  subLeft,
  subCenter,
  subRight,
  footerLeft,
  footerRight,
  hideInfoBar = false,
  hideScrollbars = false,
  initialPos,
  width,
  height,
  zIndex,
  isActive,
  isMaximized = false,
  allowZoom = true,
  onToggleZoom,
  customSubBar = null,
  onFocus,
  onClose,
  children,
}) {
  const [pos, setPos] = useState(initialPos);
  const [localMax, setLocalMax] = useState(false);
  const dragRef = useRef(null);

  const maximized = onToggleZoom ? isMaximized : localMax;

  useEffect(() => {
    const handleMove = (e) => {
      if (!dragRef.current) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      setPos({
        x: Math.max(4, dragRef.current.origX + dx),
        y: Math.max(4, dragRef.current.origY + dy),
      });
    };
    const handleUp = () => {
      dragRef.current = null;
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, []);

  const startDrag = (e) => {
    if (maximized) return;
    if (e.target.closest('button')) return;
    onFocus();
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: pos.x,
      origY: pos.y,
    };
  };

  const handleZoomClick = (e) => {
    e.stopPropagation();
    if (onToggleZoom) {
      onToggleZoom();
    } else {
      setLocalMax((v) => !v);
    }
  };

  const style = maximized
    ? {
        left: '8px',
        top: '8px',
        width: 'calc(100% - 16px)',
        height: 'calc(100% - 16px)',
        zIndex,
      }
    : {
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        width: `${width}px`,
        height: `${height}px`,
        maxWidth: 'calc(100vw - 16px)',
        maxHeight: 'calc(100dvh - 44px)',
        zIndex,
      };

  const hasFooter = footerLeft !== undefined || footerRight !== undefined;

  return (
    <section
      className={`mac-win ${isActive ? 'mac-win--active' : 'mac-win--inactive'} ${hideScrollbars ? 'mac-win--clean' : ''}`}
      style={style}
      onMouseDown={onFocus}
      aria-label={title}
    >
      {/* Authentic 1984 Macintosh System 1-6 Title Bar (6 exact 1px pinstripes when active) */}
      <header
        className="mac-win__titlebar"
        onPointerDown={startDrag}
        onDoubleClick={allowZoom ? handleZoomClick : undefined}
      >
        {isActive && <div className="mac-win__stripes" aria-hidden="true" />}

        <button
          type="button"
          className="mac-win__close"
          onClick={(e) => {
            e.stopPropagation();
            onClose();
          }}
          aria-label={`Close ${title}`}
          title="Close"
        >
          <svg width="7" height="7" viewBox="0 0 7 7" shapeRendering="crispEdges" aria-hidden="true">
            <rect x="0" y="0" width="1" height="1" fill="currentColor" />
            <rect x="1" y="1" width="1" height="1" fill="currentColor" />
            <rect x="2" y="2" width="1" height="1" fill="currentColor" />
            <rect x="3" y="3" width="1" height="1" fill="currentColor" />
            <rect x="4" y="4" width="1" height="1" fill="currentColor" />
            <rect x="5" y="5" width="1" height="1" fill="currentColor" />
            <rect x="6" y="6" width="1" height="1" fill="currentColor" />
            <rect x="6" y="0" width="1" height="1" fill="currentColor" />
            <rect x="5" y="1" width="1" height="1" fill="currentColor" />
            <rect x="4" y="2" width="1" height="1" fill="currentColor" />
            <rect x="2" y="4" width="1" height="1" fill="currentColor" />
            <rect x="1" y="5" width="1" height="1" fill="currentColor" />
            <rect x="0" y="6" width="1" height="1" fill="currentColor" />
          </svg>
        </button>

        <span className="mac-win__title">{title}</span>

        {allowZoom && (
          <button
            type="button"
            className="mac-win__zoom"
            onClick={handleZoomClick}
            aria-label={maximized ? `Restore ${title}` : `Zoom ${title}`}
            title={maximized ? 'Restore' : 'Zoom'}
          >
            <span className="mac-win__zoom-inner" />
          </button>
        )}
      </header>

      {/* Finder Double-Line Info Bar OR Retro Browser Bar (optional) */}
      {customSubBar ? (
        customSubBar
      ) : !hideInfoBar ? (
        <div className="mac-win__infobar">
          <span>{subLeft}</span>
          <span>{subCenter}</span>
          <span>{subRight}</span>
        </div>
      ) : null}

      {/* Window Body + Optional Classic 1984 Stippled Scrollbars */}
      <div className={`mac-win__main ${hideInfoBar && !customSubBar ? 'mac-win__main--flush' : ''}`}>
        <div className="mac-win__content">{children}</div>
        {!hideScrollbars && (
          <div className={`mac-win__sb-right ${isActive ? '' : 'mac-win__sb--inactive'}`} aria-hidden="true">
            {isActive && (
              <>
                <div className="mac-sb-arrow">
                  <svg width="9" height="9" viewBox="0 0 9 9" shapeRendering="crispEdges">
                    <path d="M4 1h1v1h1v1h1v1h1v1H6v3H3V5H1V4h1V3h1V2h1V1z" fill="#FFF" stroke="#000" strokeWidth="1" />
                  </svg>
                </div>
                <div className="mac-sb-track-v">
                  <div className="mac-sb-thumb" />
                </div>
                <div className="mac-sb-arrow">
                  <svg width="9" height="9" viewBox="0 0 9 9" shapeRendering="crispEdges">
                    <path d="M3 1h3v3h2v1H7v1H6v1H5v1H4V7H3V6H2V5H1V4h2V1z" fill="#FFF" stroke="#000" strokeWidth="1" />
                  </svg>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {!hideScrollbars && (
        <div className={`mac-win__sb-bottom ${isActive ? '' : 'mac-win__sb--inactive'}`} aria-hidden="true">
          <div className="mac-win__sb-horiz">
            {isActive && (
              <>
                <div className="mac-sb-arrow mac-sb-arrow--h">
                  <svg width="9" height="9" viewBox="0 0 9 9" shapeRendering="crispEdges">
                    <path d="M1 4v1h1v1h1v1h1v1h1V6h3V3H5V1H4v1H3v1H2v1H1z" fill="#FFF" stroke="#000" strokeWidth="1" />
                  </svg>
                </div>
                <div className="mac-sb-track-h">
                  <div className="mac-sb-thumb mac-sb-thumb--h" />
                </div>
                <div className="mac-sb-arrow mac-sb-arrow--h">
                  <svg width="9" height="9" viewBox="0 0 9 9" shapeRendering="crispEdges">
                    <path d="M1 3h3V1h1v1h1v1h1v1h1v1H7v1H6v1H5v1H4V6H1V3z" fill="#FFF" stroke="#000" strokeWidth="1" />
                  </svg>
                </div>
              </>
            )}
          </div>
          <div className="mac-win__resize-grip">
            {isActive && (
              <>
                <span className="mac-win__grip-sq1" />
                <span className="mac-win__grip-sq2" />
              </>
            )}
          </div>
        </div>
      )}

      {/* Optional Crisp Bottom Status Bar (used by ABOUT ME & SKILLS document windows) */}
      {hasFooter && (
        <footer className="mac-win__statusbar">
          <span>{footerLeft}</span>
          <span>{footerRight}</span>
        </footer>
      )}
    </section>
  );
}
