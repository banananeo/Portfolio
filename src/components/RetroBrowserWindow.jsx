import { useState } from 'react';
import { MacWindow } from './MacWindow';

export function RetroBrowserWindow({ project, initialPos, zIndex, isActive, onFocus, onClose }) {
  const [reloadTick, setReloadTick] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isMaximized, setIsMaximized] = useState(false);

  const handleReload = () => {
    setIsLoading(true);
    setReloadTick((n) => n + 1);
  };

  const browserToolbar = (
    <div className="browser-toolbar">
      <div className="browser-toolbar__btns">
        <button
          type="button"
          className="mac-tool-btn"
          onClick={handleReload}
          title="Reload page"
          aria-label="Reload page"
        >
          Reload
        </button>
      </div>

      <div className="browser-url-bar">
        <span className="browser-url-label">Location:</span>
        <span className="browser-url-text">{project.displayUrl}</span>
        <span className="browser-live-tag">{isLoading ? 'Loading…' : 'Ready'}</span>
      </div>

      <div className="browser-toolbar__links">
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          className="mac-tool-btn mac-tool-btn--invert"
        >
          Open ↗
        </a>
        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mac-tool-btn"
        >
          GitHub ↗
        </a>
      </div>
    </div>
  );

  return (
    <MacWindow
      title={`MacWeb — ${project.name}`}
      initialPos={initialPos}
      width={Math.min(1040, typeof window !== 'undefined' ? window.innerWidth - 56 : 1040)}
      height={Math.min(680, typeof window !== 'undefined' ? window.innerHeight - 68 : 680)}
      zIndex={zIndex}
      isActive={isActive}
      isMaximized={isMaximized}
      onToggleZoom={() => setIsMaximized((v) => !v)}
      customSubBar={browserToolbar}
      onFocus={onFocus}
      onClose={onClose}
    >
      <div className="browser-viewport">
        {isLoading && (
          <div className="browser-loading">
            <div className="mac-alert-box">
              Opening {project.displayUrl}…
            </div>
          </div>
        )}
        <iframe
          key={reloadTick}
          src={project.url}
          title={`${project.name} live website`}
          className="browser-iframe"
          onLoad={() => setIsLoading(false)}
          allow="fullscreen; clipboard-write"
        />
      </div>
    </MacWindow>
  );
}
