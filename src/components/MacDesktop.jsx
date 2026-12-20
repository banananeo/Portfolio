import { useEffect, useRef, useState } from 'react';
import { ABOUT, CONTACTS, IDENTITY, PROJECTS } from '../data/portfolioData';
import {
  HappyMacPortraitIcon,
  MacAppIcon,
  MacAppleMenuMark,
  MacFolderIcon,
  MacProfileFileIcon,
  MacSkillsFileIcon,
  MacTrashIcon,
} from './Icons';
import { MacWindow } from './MacWindow';
import { RetroBrowserWindow } from './RetroBrowserWindow';

function formatMacDateTime(date) {
  const datePart = date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
  const timePart = date.toLocaleTimeString('en-US', {
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  return `${datePart}  ${timePart}`;
}

function getCenteredPos(w, h, offset = 0) {
  if (typeof window === 'undefined') return { x: 240 + offset, y: 120 + offset };
  const vw = window.innerWidth;
  const vh = window.innerHeight - 28;
  return {
    x: Math.max(12, Math.round((vw - Math.min(w, vw - 24)) / 2) + offset),
    y: Math.max(12, Math.round((vh - Math.min(h, vh - 24)) / 2) + offset),
  };
}

function getSideBySidePos(side, w, h) {
  if (typeof window === 'undefined') {
    return side === 'left' ? { x: 80, y: 60 } : { x: 668, y: 60 };
  }
  const vw = window.innerWidth;
  const vh = window.innerHeight - 28;
  const pairWidth = 560 + 28 + 500;
  if (vw >= pairWidth + 48) {
    const startX = Math.round((vw - pairWidth) / 2);
    const topY = Math.max(20, Math.round((vh - 464) / 2));
    return side === 'left'
      ? { x: startX, y: topY }
      : { x: startX + 560 + 28, y: topY };
  }
  return getCenteredPos(w, h, side === 'left' ? -18 : 18);
}

export function MacDesktop({ visible, onShutDown }) {
  const [openWindows, setOpenWindows] = useState([]);
  const [selectedIcon, setSelectedIcon] = useState(null);
  const [activeMenu, setActiveMenu] = useState(null);
  const [copiedId, setCopiedId] = useState(null);
  const [clockText, setClockText] = useState(() => formatMacDateTime(new Date()));
  const menubarRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => {
      setClockText(formatMacDateTime(new Date()));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  // Close open 1984 dropdown menu on outside click or Escape
  useEffect(() => {
    if (!activeMenu) return;
    const onPointerDown = (e) => {
      if (menubarRef.current && !menubarRef.current.contains(e.target)) {
        setActiveMenu(null);
      }
    };
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveMenu(null);
    };
    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeMenu]);

  const openWindow = (id) => {
    setActiveMenu(null);
    setSelectedIcon(id);
    setOpenWindows((prev) => [...prev.filter((w) => w !== id), id]);
  };

  const closeWindow = (id) => {
    setOpenWindows((prev) => prev.filter((w) => w !== id));
  };

  const closeActiveWindow = () => {
    setActiveMenu(null);
    setOpenWindows((prev) => prev.slice(0, -1));
  };

  const closeAllWindows = () => {
    setActiveMenu(null);
    setSelectedIcon(null);
    setOpenWindows([]);
  };

  const focusWindow = (id) => {
    setActiveMenu(null);
    setOpenWindows((prev) => {
      if (prev[prev.length - 1] === id) return prev;
      return [...prev.filter((w) => w !== id), id];
    });
  };

  const handleCopyEmail = (e, item) => {
    if (item.id !== 'email') return;
    e.preventDefault();
    navigator.clipboard?.writeText(item.label).catch(() => {});
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1600);
    window.location.href = item.href;
  };

  const handleMenuCopyEmail = () => {
    const emailItem = CONTACTS.find((c) => c.id === 'email');
    if (emailItem) {
      navigator.clipboard?.writeText(emailItem.label).catch(() => {});
      setCopiedId('email');
      setTimeout(() => setCopiedId(null), 1600);
    }
    setActiveMenu(null);
  };

  const handleShutDownClick = () => {
    setActiveMenu(null);
    setSelectedIcon(null);
    setOpenWindows([]);
    onShutDown();
  };

  const toggleMenu = (menuName) => {
    setActiveMenu((prev) => (prev === menuName ? null : menuName));
  };

  const hoverMenu = (menuName) => {
    if (activeMenu && activeMenu !== menuName) {
      setActiveMenu(menuName);
    }
  };

  const hasOpenWindows = openWindows.length > 0;
  const totalSkillCount = ABOUT.languages.length + ABOUT.frameworks.length;

  return (
    <div
      className={`mac-desktop ${visible ? 'mac-desktop--visible' : ''}`}
      aria-hidden={!visible}
    >
      {/* Authentic 1984 Macintosh Rounded Black CRT Screen Corner Bevels */}
      <div className="mac-crt-corner mac-crt-corner--tl" aria-hidden="true" />
      <div className="mac-crt-corner mac-crt-corner--tr" aria-hidden="true" />
      <div className="mac-crt-corner mac-crt-corner--bl" aria-hidden="true" />
      <div className="mac-crt-corner mac-crt-corner--br" aria-hidden="true" />

      {/* Authentic 1984 Macintosh System 1-6 Top Menu Bar */}
      <nav ref={menubarRef} className="mac-menubar" aria-label="Macintosh menu bar">
        <div className="mac-menubar__left">
          {/* Apple Menu (1984 Desk Accessories & About) */}
          <div className="mac-menu-wrap">
            <button
              type="button"
              className={`mac-menubar__item mac-menubar__apple ${activeMenu === 'apple' ? 'is-open' : ''}`}
              onClick={() => toggleMenu('apple')}
              onMouseEnter={() => hoverMenu('apple')}
              aria-haspopup="menu"
              aria-expanded={activeMenu === 'apple'}
              aria-label="Apple menu"
            >
              <MacAppleMenuMark />
            </button>
            {activeMenu === 'apple' && (
              <div className="mac-dropdown" role="menu">
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('about:profile')}
                >
                  About Sabareesh...
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('about:skills')}
                >
                  Skills...
                </button>
                <div className="mac-dropdown__divider" role="separator" />
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('projects')}
                >
                  Projects
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('about')}
                >
                  About Me Folder
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('contact')}
                >
                  Contact
                </button>
              </div>
            )}
          </div>

          {/* File Menu */}
          <div className="mac-menu-wrap">
            <button
              type="button"
              className={`mac-menubar__item ${activeMenu === 'file' ? 'is-open' : ''}`}
              onClick={() => toggleMenu('file')}
              onMouseEnter={() => hoverMenu('file')}
              aria-haspopup="menu"
              aria-expanded={activeMenu === 'file'}
            >
              File
            </button>
            {activeMenu === 'file' && (
              <div className="mac-dropdown" role="menu">
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('projects')}
                >
                  <span>Open Projects</span>
                  <span className="mac-dropdown__key">⌘O</span>
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('about')}
                >
                  <span>Open About Me</span>
                  <span className="mac-dropdown__key">⌘I</span>
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('contact')}
                >
                  <span>Open Contact</span>
                </button>
                <div className="mac-dropdown__divider" role="separator" />
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  disabled={!hasOpenWindows}
                  onClick={closeActiveWindow}
                >
                  <span>Close Window</span>
                  <span className="mac-dropdown__key">⌘W</span>
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  disabled={!hasOpenWindows}
                  onClick={closeAllWindows}
                >
                  <span>Close All</span>
                </button>
              </div>
            )}
          </div>

          {/* Edit Menu */}
          <div className="mac-menu-wrap">
            <button
              type="button"
              className={`mac-menubar__item ${activeMenu === 'edit' ? 'is-open' : ''}`}
              onClick={() => toggleMenu('edit')}
              onMouseEnter={() => hoverMenu('edit')}
              aria-haspopup="menu"
              aria-expanded={activeMenu === 'edit'}
            >
              Edit
            </button>
            {activeMenu === 'edit' && (
              <div className="mac-dropdown" role="menu">
                <button type="button" className="mac-dropdown__item" role="menuitem" disabled>
                  <span>Undo</span>
                  <span className="mac-dropdown__key">⌘Z</span>
                </button>
                <div className="mac-dropdown__divider" role="separator" />
                <button type="button" className="mac-dropdown__item" role="menuitem" disabled>
                  <span>Cut</span>
                  <span className="mac-dropdown__key">⌘X</span>
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={handleMenuCopyEmail}
                >
                  <span>{copiedId === 'email' ? 'Email Copied!' : 'Copy Email'}</span>
                  <span className="mac-dropdown__key">⌘C</span>
                </button>
                <button type="button" className="mac-dropdown__item" role="menuitem" disabled>
                  <span>Paste</span>
                  <span className="mac-dropdown__key">⌘V</span>
                </button>
              </div>
            )}
          </div>

          {/* View Menu */}
          <div className="mac-menu-wrap">
            <button
              type="button"
              className={`mac-menubar__item ${activeMenu === 'view' ? 'is-open' : ''}`}
              onClick={() => toggleMenu('view')}
              onMouseEnter={() => hoverMenu('view')}
              aria-haspopup="menu"
              aria-expanded={activeMenu === 'view'}
            >
              View
            </button>
            {activeMenu === 'view' && (
              <div className="mac-dropdown" role="menu">
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => setActiveMenu(null)}
                >
                  <span>✓ by Icon</span>
                </button>
                <button type="button" className="mac-dropdown__item" role="menuitem" disabled>
                  <span>&nbsp;&nbsp;&nbsp;by Small Icon</span>
                </button>
                <button type="button" className="mac-dropdown__item" role="menuitem" disabled>
                  <span>&nbsp;&nbsp;&nbsp;by Name</span>
                </button>
                <div className="mac-dropdown__divider" role="separator" />
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('browser:flash')}
                >
                  <span>Launch Flash</span>
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('browser:ledger')}
                >
                  <span>Launch Ledger</span>
                </button>
              </div>
            )}
          </div>

          {/* Special Menu */}
          <div className="mac-menu-wrap">
            <button
              type="button"
              className={`mac-menubar__item ${activeMenu === 'special' ? 'is-open' : ''}`}
              onClick={() => toggleMenu('special')}
              onMouseEnter={() => hoverMenu('special')}
              aria-haspopup="menu"
              aria-expanded={activeMenu === 'special'}
            >
              Special
            </button>
            {activeMenu === 'special' && (
              <div className="mac-dropdown" role="menu">
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={closeAllWindows}
                >
                  Clean Up Desktop
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={() => openWindow('trash')}
                >
                  Empty Trash...
                </button>
                <div className="mac-dropdown__divider" role="separator" />
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={handleShutDownClick}
                >
                  Restart
                </button>
                <button
                  type="button"
                  className="mac-dropdown__item"
                  role="menuitem"
                  onClick={handleShutDownClick}
                >
                  Shut Down
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Live Date & Time + Shut Down Button ONLY */}
        <div className="mac-menubar__right">
          <time className="mac-menubar__clock">{clockText}</time>
          <button
            type="button"
            className="mac-menubar__shutdown"
            onClick={handleShutDownClick}
          >
            Shut Down
          </button>
        </div>
      </nav>

      {/* Authentic 1984 1-Bit Stippled Desktop Surface: 3 Centered Folders + Bottom-Right Trash */}
      <main
        className="mac-surface"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            setSelectedIcon(null);
            setActiveMenu(null);
          }
        }}
      >
        <div className="desktop-folders" role="list" aria-label="Root folders">
          <button
            type="button"
            className={`desktop-icon ${selectedIcon === 'projects' ? 'is-selected' : ''}`}
            onClick={() => openWindow('projects')}
          >
            <MacFolderIcon size={72} />
            <span className="desktop-icon__label">Projects</span>
          </button>

          <button
            type="button"
            className={`desktop-icon ${selectedIcon === 'about' ? 'is-selected' : ''}`}
            onClick={() => openWindow('about')}
          >
            <MacFolderIcon size={72} />
            <span className="desktop-icon__label">About Me</span>
          </button>

          <button
            type="button"
            className={`desktop-icon ${selectedIcon === 'contact' ? 'is-selected' : ''}`}
            onClick={() => openWindow('contact')}
          >
            <MacFolderIcon size={72} />
            <span className="desktop-icon__label">Contact</span>
          </button>
        </div>

        {/* Classic Bottom-Right 1984 Susan Kare Trash Can */}
        <button
          type="button"
          className={`desktop-icon desktop-trash ${selectedIcon === 'trash' ? 'is-selected' : ''}`}
          onClick={() => openWindow('trash')}
        >
          <MacTrashIcon size={58} />
          <span className="desktop-icon__label">Trash</span>
        </button>

        {/* Active Cascading 1984 System 1-6 Windows & Live MacWeb Project Browsers */}
        {openWindows.map((winId, idx) => {
          const isActive = idx === openWindows.length - 1;
          const zIndex = 20 + idx;

          if (winId === 'projects') {
            return (
              <MacWindow
                key="projects"
                title="Projects"
                subLeft={`${PROJECTS.length} items`}
                subCenter="400K in disk"
                subRight="128K available"
                initialPos={getCenteredPos(600, 380)}
                width={600}
                height={380}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow('projects')}
                onClose={() => closeWindow('projects')}
              >
                <div className="folder-grid">
                  {PROJECTS.map((proj) => (
                    <button
                      key={proj.id}
                      type="button"
                      className="desktop-icon desktop-icon--project"
                      onClick={() => openWindow(`browser:${proj.id}`)}
                    >
                      <MacAppIcon size={64} />
                      <span className="desktop-icon__label">{proj.name}</span>
                      <span className="desktop-icon__sub">{proj.shortHost}</span>
                    </button>
                  ))}
                </div>
              </MacWindow>
            );
          }

          if (winId.startsWith('browser:')) {
            const projId = winId.replace('browser:', '');
            const project = PROJECTS.find((p) => p.id === projId);
            if (!project) return null;
            return (
              <RetroBrowserWindow
                key={winId}
                project={project}
                initialPos={getCenteredPos(1040, 680, 18)}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow(winId)}
                onClose={() => closeWindow(winId)}
              />
            );
          }

          /* About Me Folder Window containing the 2 files: About Me & Skills */
          if (winId === 'about') {
            return (
              <MacWindow
                key="about"
                title="About Me"
                subLeft="2 items"
                subCenter="400K in disk"
                subRight="128K available"
                initialPos={getCenteredPos(540, 340, 10)}
                width={540}
                height={340}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow('about')}
                onClose={() => closeWindow('about')}
              >
                <div className="folder-grid">
                  <button
                    type="button"
                    className="desktop-icon desktop-icon--project"
                    onClick={() => openWindow('about:profile')}
                  >
                    <MacProfileFileIcon size={64} />
                    <span className="desktop-icon__label">About Me</span>
                    <span className="desktop-icon__sub">System Profile</span>
                  </button>

                  <button
                    type="button"
                    className="desktop-icon desktop-icon--project"
                    onClick={() => openWindow('about:skills')}
                  >
                    <MacSkillsFileIcon size={64} />
                    <span className="desktop-icon__label">Skills</span>
                    <span className="desktop-icon__sub">{totalSkillCount} items</span>
                  </button>
                </div>
              </MacWindow>
            );
          }

          /* File 1: ABOUT ME Window (exact match to user's mockup) */
          if (winId === 'about:profile') {
            return (
              <MacWindow
                key="about:profile"
                title="ABOUT ME"
                hideInfoBar
                hideScrollbars
                footerLeft="System Profile"
                footerRight={IDENTITY.year}
                initialPos={getSideBySidePos('left', 560, 388)}
                width={560}
                height={388}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow('about:profile')}
                onClose={() => closeWindow('about:profile')}
              >
                <div className="profile-win">
                  <div className="profile-win__top">
                    <div className="profile-mac-card" aria-hidden="true">
                      <HappyMacPortraitIcon size={94} />
                    </div>

                    <div className="profile-win__info">
                      <h2 className="profile-win__name">{ABOUT.headline}</h2>
                      <div className="profile-win__role">{ABOUT.role}</div>
                      <p className="profile-win__bio">
                        {ABOUT.tagline}
                        <span className="profile-win__cursor" aria-hidden="true" />
                      </p>
                    </div>
                  </div>

                  <div className="profile-win__actions">
                    <span className="mac-btn-default-ring">
                      <button
                        type="button"
                        className="mac-btn mac-btn--default profile-action-btn"
                        onClick={() => openWindow('projects')}
                      >
                        Projects
                      </button>
                    </span>
                    <button
                      type="button"
                      className="mac-btn profile-action-btn"
                      onClick={() => openWindow('contact')}
                    >
                      Contact
                    </button>
                  </div>
                </div>
              </MacWindow>
            );
          }

          /* File 2: SKILLS Window (exact match to user's mockup) */
          if (winId === 'about:skills') {
            return (
              <MacWindow
                key="about:skills"
                title="SKILLS"
                hideInfoBar
                hideScrollbars
                footerLeft={`${totalSkillCount} items`}
                footerRight=""
                initialPos={getSideBySidePos('right', 500, 464)}
                width={500}
                height={464}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow('about:skills')}
                onClose={() => closeWindow('about:skills')}
              >
                <div className="skills-win">
                  <div className="skills-sec-bar">01 // Languages</div>
                  <div className="skills-lang-row">
                    {ABOUT.languages.map((lang) => (
                      <div key={lang.name} className="skills-lang-item">
                        <div className="skill-doc-icon" aria-hidden="true">
                          <span
                            className={`skill-doc-icon__corner ${
                              lang.code === 'JS' ? 'skill-doc-icon__corner--hollow' : ''
                            }`}
                          />
                          <span className="skill-doc-icon__code">{lang.code}</span>
                        </div>
                        <span className="skills-lang-item__name">{lang.name}</span>
                      </div>
                    ))}
                  </div>

                  <div className="skills-sec-bar skills-sec-bar--mid">
                    02 // Frameworks &amp; Tools
                  </div>
                  <div className="skills-fw-list">
                    {ABOUT.frameworks.map((fw) => (
                      <div key={fw.name} className="skills-fw-row">
                        <span className="skills-fw-badge">{fw.code}</span>
                        <div className="skills-fw-meta">
                          <span className="skills-fw-name">{fw.name}</span>
                          <span className="skills-fw-detail">{fw.detail}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </MacWindow>
            );
          }

          if (winId === 'contact') {
            return (
              <MacWindow
                key="contact"
                title="Contact"
                subLeft={`${CONTACTS.length} items`}
                subCenter="Sabareesh / Contact"
                subRight="128K available"
                initialPos={getCenteredPos(600, 390, 20)}
                width={600}
                height={390}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow('contact')}
                onClose={() => closeWindow('contact')}
              >
                <div className="contact-panel">
                  <h2 className="contact-panel__title">Get in touch</h2>
                  <div className="contact-list">
                    {CONTACTS.map((c) => (
                      <a
                        key={c.id}
                        href={c.href}
                        target={c.external ? '_blank' : undefined}
                        rel={c.external ? 'noopener noreferrer' : undefined}
                        className="contact-row"
                        onClick={(e) => handleCopyEmail(e, c)}
                      >
                        <span className="contact-row__left">
                          <span className="contact-row__tag">{c.tag}</span>
                          <span className="contact-row__val">{c.label}</span>
                        </span>
                        <span className="contact-row__arrow">
                          {copiedId === c.id ? 'Copied!' : '→'}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              </MacWindow>
            );
          }

          if (winId === 'trash') {
            return (
              <MacWindow
                key="trash"
                title="Trash"
                subLeft="0 items"
                subCenter="0K in Trash"
                subRight="128K available"
                initialPos={getCenteredPos(440, 260, 24)}
                width={440}
                height={260}
                zIndex={zIndex}
                isActive={isActive}
                onFocus={() => focusWindow('trash')}
                onClose={() => closeWindow('trash')}
              >
                <div className="trash-empty">Trash is empty.</div>
              </MacWindow>
            );
          }

          return null;
        })}
      </main>
    </div>
  );
}
