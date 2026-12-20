import { useState } from 'react';
import { MacCautionIcon } from './Icons';
import { MacWindow } from './MacWindow';

export function RetroBrowserWindow({ project, initialPos, zIndex, isActive, onFocus, onClose }) {
  const [reloadTick, setReloadTick] = useState(0);
  const [forceEmbed, setForceEmbed] = useState(false);
  const [isLoading, setIsLoading] = useState(!project.embedBlocked);
  const [isMaximized, setIsMaximized] = useState(false);

  const showFallback = Boolean(project.embedBlocked) && !forceEmbed;

  const handleReload = () => {
    if (showFallback) {
      setForceEmbed(true);
    }
    setIsLoading(true);
    setReloadTick((n) => n + 1);
  };

  const handleTryEmbed = () => {
    setForceEmbed(true);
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
        <span className="browser-live-tag">
          {showFallback ? 'External' : isLoading ? 'Loading…' : 'Ready'}
        </span>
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
        {showFallback ? (
          <div className="browser-fallback">
            <div className="mac-fallback-dialog" role="region" aria-label={`${project.name} external launch`}>
              <div className="mac-fallback-dialog__top">
                <div className="mac-fallback-dialog__icon">
                  <MacCautionIcon size={46} />
                </div>
                <div className="mac-fallback-dialog__copy">
                  <h3 className="mac-fallback-dialog__title">{project.name}</h3>
                  <div className="mac-fallback-dialog__sub">{project.shortHost}</div>
                  <p className="mac-fallback-dialog__msg">
                    <strong>{project.displayUrl}</strong> blocks embedded framing via its security
                    headers (<code>frame-ancestors &apos;none&apos;</code>). Open it directly in a
                    new browser tab.
                  </p>
                </div>
              </div>

              <div className="mac-fallback-dialog__actions">
                <button
                  type="button"
                  className="mac-btn mac-btn--sm"
                  onClick={handleTryEmbed}
                >
                  Try Frame
                </button>

                <div className="mac-fallback-dialog__right">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mac-btn"
                  >
                    GitHub ↗
                  </a>
                  <span className="mac-btn-default-ring">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mac-btn mac-btn--default"
                    >
                      Open {project.name} ↗
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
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
          </>
        )}
      </div>
    </MacWindow>
  );
}
