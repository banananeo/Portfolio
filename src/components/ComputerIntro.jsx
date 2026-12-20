import { useEffect, useRef, useState } from 'react';
import { IDENTITY } from '../data/portfolioData';
import { HappyMacPortraitIcon, MacAppleMenuMark, MacFolderIcon, MacTrashIcon } from './Icons';

const NAME_DELAYS = [160, 140, 150, 130, 160, 140, 150, 170];

export function ComputerIntro({ mode, onZoomComplete, onZoomOutComplete, onRequestZoomIn }) {
  const stageRef = useRef(null);
  const crtRef = useRef(null);
  const hasTypedOnceRef = useRef(false);

  const [poppedIn, setPoppedIn] = useState(false);
  const [crtOn, setCrtOn] = useState(false);
  const [showBeam, setShowBeam] = useState(false);
  const [typedName, setTypedName] = useState('');
  const [typedRole, setTypedRole] = useState('');
  const [cursorLine, setCursorLine] = useState('none'); // 'none' | 'name' | 'role'
  const [cursorBlinking, setCursorBlinking] = useState(false);
  const [enterReady, setEnterReady] = useState(false);
  const [cameraTransform, setCameraTransform] = useState('translate(0px, 0px) scale(1)');

  const showMiniDesktop = mode === 'zooming-in' || mode === 'zooming-out' || mode === 'desktop';

  // Run deliberate opening boot + letter-by-letter typing sequence on initial mount
  useEffect(() => {
    if (mode !== 'intro' || hasTypedOnceRef.current) return;

    const timers = [];
    const after = (ms, fn) => {
      timers.push(setTimeout(fn, ms));
    };

    after(420, () => {
      setPoppedIn(true);
    });

    after(1320, () => {
      setShowBeam(true);
    });

    after(1680, () => {
      setShowBeam(false);
      setCrtOn(true);
      setCursorLine('name');
      setCursorBlinking(true);
    });

    after(2480, () => {
      setCursorBlinking(false);
      const nameStr = IDENTITY.name;
      const roleStr = IDENTITY.role;

      let ni = 0;
      const typeName = () => {
        ni += 1;
        setTypedName(nameStr.slice(0, ni));
        if (ni < nameStr.length) {
          after(NAME_DELAYS[ni - 1] ?? 150, typeName);
        } else {
          setCursorBlinking(true);
          after(620, () => {
            setCursorBlinking(false);
            setCursorLine('role');
            after(260, () => {
              let ri = 0;
              const typeRole = () => {
                ri += 1;
                setTypedRole(roleStr.slice(0, ri));
                if (ri < roleStr.length) {
                  const ch = roleStr[ri - 1];
                  const stepMs = ch === ' ' ? 155 : ri % 3 === 0 ? 105 : 85;
                  after(stepMs, typeRole);
                } else {
                  setCursorBlinking(true);
                  after(280, () => {
                    hasTypedOnceRef.current = true;
                    setEnterReady(true);
                  });
                }
              };
              typeRole();
            });
          });
        }
      };
      typeName();
    });

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [mode]);

  // Trigger physical camera dolly straight into the CRT screen
  useEffect(() => {
    if (mode !== 'zooming-in') return;

    const computeDollyTransform = () => {
      if (!stageRef.current || !crtRef.current) {
        return 'translate(0px, 0px) scale(4.1)';
      }
      const stageRect = stageRef.current.getBoundingClientRect();
      const crtRect = crtRef.current.getBoundingClientRect();
      const scaleX = stageRect.width / crtRect.width;
      const scaleY = stageRect.height / crtRect.height;
      const s = Math.max(scaleX, scaleY) * 1.05;
      const stageCx = stageRect.left + stageRect.width / 2;
      const stageCy = stageRect.top + stageRect.height / 2;
      const crtCx = crtRect.left + crtRect.width / 2;
      const crtCy = crtRect.top + crtRect.height / 2;
      const dx = stageCx - crtCx;
      const dy = stageCy - crtCy;
      return `translate(${(dx * s).toFixed(1)}px, ${(dy * s).toFixed(1)}px) scale(${s.toFixed(3)})`;
    };

    const t1 = setTimeout(() => {
      setCameraTransform(computeDollyTransform());
    }, 140);

    const t2 = setTimeout(() => {
      onZoomComplete();
    }, 1040);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [mode, onZoomComplete]);

  // Reverse camera dolly smoothly pulling back out of the screen on Shut Down
  useEffect(() => {
    if (mode !== 'zooming-out') return;

    const t1 = setTimeout(() => {
      setCameraTransform('translate(0px, 0px) scale(1)');
    }, 40);

    const t2 = setTimeout(() => {
      onZoomOutComplete();
    }, 940);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [mode, onZoomOutComplete]);

  // Support pressing physical Enter key on keyboard once typing finishes
  useEffect(() => {
    if (mode !== 'intro' || !enterReady) return;
    const onKeyDown = (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        onRequestZoomIn();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mode, enterReady, onRequestZoomIn]);

  const isHiddenBehindDesktop = mode === 'desktop';
  const cameraTransition =
    mode === 'zooming-out'
      ? 'transform 0.88s cubic-bezier(0.32, 0.02, 0.18, 1)'
      : 'transform 0.92s cubic-bezier(0.55, 0.02, 0.18, 1)';

  const showRoleBar = cursorLine === 'role' || typedRole.length > 0;

  return (
    <div
      ref={stageRef}
      className={`intro-stage ${isHiddenBehindDesktop ? 'intro-stage--inactive' : ''}`}
      aria-hidden={isHiddenBehindDesktop}
    >
      <div
        className="camera-rig"
        style={{
          transform: cameraTransform,
          transition: cameraTransition,
        }}
      >
        <div className={`computer-unit ${poppedIn ? 'computer-unit--visible' : 'computer-unit--hidden'}`}>
          {/* Live Screen Interior positioned directly behind the hollow CRT bezel aperture */}
          <div ref={crtRef} className="crt-aperture">
            {/* Authentic 1984 1-Bit Monochrome Miniature Desktop inside the CRT glass during camera dolly */}
            <div className={`mini-desktop ${showMiniDesktop ? 'mini-desktop--visible' : ''}`}>
              <div className="mini-desktop__bar">
                <div className="mini-desktop__bar-left">
                  <span className="mini-desktop__apple">
                    <MacAppleMenuMark />
                  </span>
                  <span>File</span>
                  <span>Edit</span>
                  <span>View</span>
                  <span>Special</span>
                </div>
                <div className="mini-desktop__bar-right">
                  <span className="mini-desktop__shutdown">Shut Down</span>
                </div>
              </div>
              <div className="mini-desktop__canvas">
                <div className="mini-desktop__folders">
                  <div className="mini-desktop__folder">
                    <MacFolderIcon size={28} />
                    <span>Projects</span>
                  </div>
                  <div className="mini-desktop__folder">
                    <MacFolderIcon size={28} />
                    <span>About Me</span>
                  </div>
                  <div className="mini-desktop__folder">
                    <MacFolderIcon size={28} />
                    <span>Contact</span>
                  </div>
                </div>
                <div className="mini-desktop__trash">
                  <MacTrashIcon size={18} />
                  <span>Trash</span>
                </div>
              </div>
            </div>

            {/* Authentic 1984 1-Bit Monochrome Macintosh Intro Window matching the user's design */}
            <div className={`crt-terminal ${showMiniDesktop ? 'crt-terminal--hidden' : ''}`}>
              <div className={`crt-mac-window ${crtOn ? 'crt-mac-window--visible' : ''}`}>
                {/* 1984 6-Pinstripe Title Bar */}
                <div className="crt-mac-titlebar" aria-hidden="true">
                  <div className="crt-mac-stripes" />
                  <span className="crt-mac-box crt-mac-box--left" />
                  <span className="crt-mac-title">WELCOME</span>
                  <span className="crt-mac-box crt-mac-box--right" />
                </div>

                {/* Window Body: Happy Mac Card + Typed Name & Role Bar + Double-Ring Enter Button */}
                <div className="crt-mac-body">
                  <div className="crt-mac-hero">
                    <div className="crt-mac-card" aria-hidden="true">
                      <HappyMacPortraitIcon size={54} />
                    </div>

                    <div className="crt-mac-identity">
                      <div className="crt-name-line">
                        <span className="crt-name">{typedName}</span>
                        {cursorLine === 'name' && (
                          <span
                            className={`crt-cursor crt-cursor--lg ${cursorBlinking ? 'is-blinking' : ''}`}
                          />
                        )}
                      </div>

                      <div className="crt-role-line">
                        {showRoleBar && (
                          <span className="crt-role-badge">
                            <span className="crt-role">{typedRole}</span>
                            {cursorLine === 'role' && (
                              <span
                                className={`crt-cursor crt-cursor--inv ${cursorBlinking ? 'is-blinking' : ''}`}
                              />
                            )}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="crt-actions">
                    <span className={`crt-enter-ring ${enterReady ? 'is-visible' : ''}`}>
                      <button
                        type="button"
                        className="crt-enter-btn"
                        disabled={!enterReady}
                        onClick={onRequestZoomIn}
                      >
                        Enter &rarr;
                      </button>
                    </span>
                  </div>
                </div>

                {/* Crisp Bottom Status Bar */}
                <div className="crt-mac-statusbar" aria-hidden="true">
                  <span>System Profile</span>
                  <span>{IDENTITY.year}</span>
                </div>
              </div>
            </div>

            {/* Smoked CRT Off Glass */}
            <div className={`crt-off-glass ${crtOn ? 'crt-off-glass--off' : ''}`} />

            {/* Pure White 1-Bit CRT Phosphor Power-On Scanline Beam */}
            <div className={`crt-beam ${showBeam ? 'crt-beam--active' : ''}`} />
          </div>

          {/* Real Studio-Photographed Computer Bezel with Transparent CRT Hole */}
          <img
            src="/mac-computer-hollow.png"
            alt="Classic Macintosh 1984 desktop computer"
            className="computer-bezel-img"
            draggable={false}
          />
        </div>
      </div>
    </div>
  );
}
