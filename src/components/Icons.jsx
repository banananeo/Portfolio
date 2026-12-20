/* Authentic 1984 Susan Kare 1-bit pixel-art icons (crisp integer pixel grids, shape-rendering="crispEdges") */

export function MacFolderIcon({ size = 64 }) {
  return (
    <svg
      width={size}
      height={Math.round(size * 0.875)}
      viewBox="0 0 32 28"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Classic 1984 Susan Kare 1-bit Macintosh folder silhouette */}
      {/* Tab top */}
      <rect x="4" y="3" width="9" height="1" fill="#000" />
      <rect x="3" y="4" width="1" height="1" fill="#000" />
      <rect x="13" y="4" width="1" height="1" fill="#000" />
      <rect x="2" y="5" width="1" height="1" fill="#000" />
      <rect x="14" y="5" width="1" height="1" fill="#000" />
      <rect x="1" y="6" width="1" height="1" fill="#000" />
      <rect x="15" y="6" width="15" height="1" fill="#000" />
      {/* Tab white fill */}
      <rect x="4" y="4" width="9" height="1" fill="#FFF" />
      <rect x="3" y="5" width="11" height="1" fill="#FFF" />
      <rect x="2" y="6" width="13" height="1" fill="#FFF" />
      {/* Main folder body white fill */}
      <rect x="2" y="7" width="28" height="18" fill="#FFF" />
      {/* Crisp 1px borders + authentic 2px right/bottom pixel drop depth */}
      <rect x="1" y="7" width="1" height="18" fill="#000" />
      <rect x="30" y="7" width="1" height="18" fill="#000" />
      <rect x="31" y="8" width="1" height="18" fill="#000" />
      <rect x="2" y="25" width="29" height="1" fill="#000" />
      <rect x="3" y="26" width="28" height="1" fill="#000" />
    </svg>
  );
}

export function MacAppIcon({ size = 60 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Classic 1984 System 1-6 Application / Document icon (dog-eared page with window graphic) */}
      {/* Shadow */}
      <rect x="6" y="30" width="22" height="1" fill="#000" />
      <rect x="27" y="9" width="1" height="21" fill="#000" />
      {/* White sheet fill */}
      <rect x="5" y="2" width="15" height="27" fill="#FFF" />
      <rect x="20" y="8" width="6" height="21" fill="#FFF" />
      {/* Outer outline */}
      <rect x="4" y="1" width="16" height="1" fill="#000" />
      <rect x="4" y="2" width="1" height="27" fill="#000" />
      <rect x="4" y="29" width="23" height="1" fill="#000" />
      <rect x="26" y="8" width="1" height="21" fill="#000" />
      {/* Dog-ear fold */}
      <rect x="20" y="2" width="1" height="1" fill="#000" />
      <rect x="21" y="3" width="1" height="1" fill="#000" />
      <rect x="22" y="4" width="1" height="1" fill="#000" />
      <rect x="23" y="5" width="1" height="1" fill="#000" />
      <rect x="24" y="6" width="1" height="1" fill="#000" />
      <rect x="25" y="7" width="1" height="1" fill="#000" />
      <rect x="20" y="3" width="1" height="5" fill="#000" />
      <rect x="20" y="7" width="6" height="1" fill="#000" />
      {/* Inner mini Macintosh browser window art */}
      <rect x="7" y="11" width="16" height="1" fill="#000" />
      <rect x="7" y="13" width="16" height="1" fill="#000" />
      <rect x="7" y="12" width="1" height="13" fill="#000" />
      <rect x="22" y="12" width="1" height="13" fill="#000" />
      <rect x="7" y="24" width="16" height="1" fill="#000" />
      {/* Pixel content lines inside app */}
      <rect x="10" y="16" width="10" height="1" fill="#000" />
      <rect x="10" y="19" width="8" height="1" fill="#000" />
      <rect x="10" y="21" width="5" height="1" fill="#000" />
    </svg>
  );
}

export function MacTrashIcon({ size = 56 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Susan Kare's iconic 1984 1-bit Macintosh Trash Can */}
      {/* Handle */}
      <rect x="13" y="2" width="6" height="1" fill="#000" />
      <rect x="12" y="3" width="1" height="2" fill="#000" />
      <rect x="19" y="3" width="1" height="2" fill="#000" />
      <rect x="13" y="3" width="6" height="2" fill="#FFF" />
      {/* Lid */}
      <rect x="7" y="5" width="18" height="1" fill="#000" />
      <rect x="6" y="6" width="1" height="2" fill="#000" />
      <rect x="25" y="6" width="1" height="2" fill="#000" />
      <rect x="7" y="6" width="18" height="2" fill="#FFF" />
      <rect x="6" y="8" width="20" height="1" fill="#000" />
      {/* Can body */}
      <rect x="8" y="9" width="16" height="20" fill="#FFF" />
      <rect x="7" y="9" width="1" height="20" fill="#000" />
      <rect x="24" y="9" width="1" height="20" fill="#000" />
      <rect x="25" y="10" width="1" height="20" fill="#000" />
      <rect x="8" y="29" width="17" height="1" fill="#000" />
      <rect x="9" y="30" width="16" height="1" fill="#000" />
      {/* Iconic vertical ribs */}
      <rect x="11" y="12" width="1" height="14" fill="#000" />
      <rect x="15" y="12" width="2" height="14" fill="#000" />
      <rect x="20" y="12" width="1" height="14" fill="#000" />
    </svg>
  );
}

export function HappyMacIcon({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 26"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Classic 1984 Susan Kare Happy Mac pixel emblem */}
      <rect x="3" y="1" width="18" height="23" fill="#FFF" />
      <rect x="3" y="0" width="18" height="1" fill="#000" />
      <rect x="2" y="1" width="1" height="21" fill="#000" />
      <rect x="21" y="1" width="1" height="21" fill="#000" />
      <rect x="3" y="22" width="18" height="1" fill="#000" />
      {/* Base */}
      <rect x="4" y="23" width="16" height="2" fill="#FFF" />
      <rect x="3" y="23" width="1" height="2" fill="#000" />
      <rect x="20" y="23" width="1" height="2" fill="#000" />
      <rect x="3" y="25" width="18" height="1" fill="#000" />
      {/* CRT Screen frame */}
      <rect x="5" y="3" width="14" height="1" fill="#000" />
      <rect x="5" y="4" width="1" height="10" fill="#000" />
      <rect x="18" y="4" width="1" height="10" fill="#000" />
      <rect x="5" y="14" width="14" height="1" fill="#000" />
      {/* Smiling Happy Mac face! */}
      <rect x="9" y="6" width="1" height="2" fill="#000" />
      <rect x="14" y="6" width="1" height="2" fill="#000" />
      <rect x="11" y="7" width="1" height="3" fill="#000" />
      <rect x="10" y="10" width="2" height="1" fill="#000" />
      <rect x="9" y="11" width="1" height="1" fill="#000" />
      <rect x="14" y="11" width="1" height="1" fill="#000" />
      <rect x="10" y="12" width="4" height="1" fill="#000" />
      {/* Floppy slot & badge dot */}
      <rect x="5" y="18" width="2" height="1" fill="#000" />
      <rect x="13" y="18" width="6" height="1" fill="#000" />
    </svg>
  );
}

export function MacAppleMenuMark() {
  return (
    <svg
      width="14"
      height="16"
      viewBox="0 0 14 16"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Classic 1-bit pixel Apple silhouette for authentic 1984 left menu bar mark */}
      <rect x="8" y="1" width="2" height="1" fill="currentColor" />
      <rect x="7" y="2" width="2" height="1" fill="currentColor" />
      <rect x="7" y="3" width="1" height="1" fill="currentColor" />
      <rect x="3" y="4" width="3" height="1" fill="currentColor" />
      <rect x="8" y="4" width="3" height="1" fill="currentColor" />
      <rect x="2" y="5" width="10" height="1" fill="currentColor" />
      <rect x="1" y="6" width="10" height="1" fill="currentColor" />
      <rect x="1" y="7" width="9" height="2" fill="currentColor" />
      <rect x="1" y="9" width="10" height="1" fill="currentColor" />
      <rect x="1" y="10" width="11" height="1" fill="currentColor" />
      <rect x="2" y="11" width="10" height="2" fill="currentColor" />
      <rect x="3" y="13" width="8" height="1" fill="currentColor" />
      <rect x="4" y="14" width="2" height="1" fill="currentColor" />
      <rect x="8" y="14" width="2" height="1" fill="currentColor" />
    </svg>
  );
}

export function MacCheckIcon() {
  return (
    <svg width="11" height="11" viewBox="0 0 11 11" fill="none" shapeRendering="crispEdges" aria-hidden="true">
      <rect x="0" y="0" width="11" height="11" fill="#000" />
      <rect x="1" y="1" width="9" height="9" fill="#FFF" />
      <rect x="2" y="5" width="1" height="2" fill="#000" />
      <rect x="3" y="6" width="1" height="2" fill="#000" />
      <rect x="4" y="7" width="1" height="2" fill="#000" />
      <rect x="5" y="6" width="1" height="2" fill="#000" />
      <rect x="6" y="5" width="1" height="2" fill="#000" />
      <rect x="7" y="4" width="1" height="2" fill="#000" />
      <rect x="8" y="3" width="1" height="2" fill="#000" />
    </svg>
  );
}

export function HappyMacPortraitIcon({ size = 86 }) {
  return (
    <svg
      width={Math.round(size * 0.78)}
      height={size}
      viewBox="0 0 18 23"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Thick 1-bit pixel Macintosh body matching user mockup */}
      <rect x="0" y="0" width="18" height="23" fill="#000" />
      <rect x="2" y="2" width="14" height="19" fill="#FFF" />
      {/* Solid black CRT screen */}
      <rect x="4" y="4" width="10" height="9" fill="#000" />
      {/* White square Happy Mac eyes */}
      <rect x="6" y="6" width="2" height="2" fill="#FFF" />
      <rect x="10" y="6" width="2" height="2" fill="#FFF" />
      {/* White pixel smile */}
      <rect x="6" y="9" width="1" height="1" fill="#FFF" />
      <rect x="11" y="9" width="1" height="1" fill="#FFF" />
      <rect x="6" y="10" width="6" height="1" fill="#FFF" />
      {/* Floppy slot & square LED badge */}
      <rect x="4" y="16" width="7" height="2" fill="#000" />
      <rect x="12" y="16" width="2" height="2" fill="#000" />
    </svg>
  );
}

export function MacProfileFileIcon({ size = 64 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Shadow */}
      <rect x="6" y="30" width="22" height="1" fill="#000" />
      <rect x="27" y="9" width="1" height="21" fill="#000" />
      {/* White page */}
      <rect x="5" y="2" width="15" height="27" fill="#FFF" />
      <rect x="20" y="8" width="6" height="21" fill="#FFF" />
      {/* Outline */}
      <rect x="4" y="1" width="16" height="1" fill="#000" />
      <rect x="4" y="2" width="1" height="27" fill="#000" />
      <rect x="4" y="29" width="23" height="1" fill="#000" />
      <rect x="26" y="8" width="1" height="21" fill="#000" />
      {/* Dog-ear fold */}
      <rect x="20" y="2" width="1" height="1" fill="#000" />
      <rect x="21" y="3" width="1" height="1" fill="#000" />
      <rect x="22" y="4" width="1" height="1" fill="#000" />
      <rect x="23" y="5" width="1" height="1" fill="#000" />
      <rect x="24" y="6" width="1" height="1" fill="#000" />
      <rect x="25" y="7" width="1" height="1" fill="#000" />
      <rect x="20" y="3" width="1" height="5" fill="#000" />
      <rect x="20" y="7" width="6" height="1" fill="#000" />
      {/* Mini Happy Mac inside document */}
      <rect x="10" y="11" width="10" height="13" fill="#000" />
      <rect x="11" y="12" width="8" height="11" fill="#FFF" />
      <rect x="12" y="13" width="6" height="5" fill="#000" />
      <rect x="13" y="14" width="1" height="1" fill="#FFF" />
      <rect x="16" y="14" width="1" height="1" fill="#FFF" />
      <rect x="13" y="16" width="4" height="1" fill="#FFF" />
      <rect x="12" y="20" width="4" height="1" fill="#000" />
      <rect x="17" y="20" width="1" height="1" fill="#000" />
    </svg>
  );
}

export function MacSkillsFileIcon({ size = 64 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Shadow */}
      <rect x="6" y="30" width="22" height="1" fill="#000" />
      <rect x="27" y="9" width="1" height="21" fill="#000" />
      {/* White page */}
      <rect x="5" y="2" width="15" height="27" fill="#FFF" />
      <rect x="20" y="8" width="6" height="21" fill="#FFF" />
      {/* Outline */}
      <rect x="4" y="1" width="16" height="1" fill="#000" />
      <rect x="4" y="2" width="1" height="27" fill="#000" />
      <rect x="4" y="29" width="23" height="1" fill="#000" />
      <rect x="26" y="8" width="1" height="21" fill="#000" />
      {/* Dog-ear fold */}
      <rect x="20" y="2" width="1" height="1" fill="#000" />
      <rect x="21" y="3" width="1" height="1" fill="#000" />
      <rect x="22" y="4" width="1" height="1" fill="#000" />
      <rect x="23" y="5" width="1" height="1" fill="#000" />
      <rect x="24" y="6" width="1" height="1" fill="#000" />
      <rect x="25" y="7" width="1" height="1" fill="#000" />
      <rect x="20" y="3" width="1" height="5" fill="#000" />
      <rect x="20" y="7" width="6" height="1" fill="#000" />
      {/* Crisp tech checklist/grid graphic inside document */}
      <rect x="8" y="12" width="4" height="4" fill="#000" />
      <rect x="9" y="13" width="2" height="2" fill="#FFF" />
      <rect x="14" y="13" width="9" height="1" fill="#000" />
      <rect x="14" y="15" width="6" height="1" fill="#000" />

      <rect x="8" y="18" width="4" height="4" fill="#000" />
      <rect x="9" y="19" width="2" height="2" fill="#FFF" />
      <rect x="14" y="19" width="9" height="1" fill="#000" />
      <rect x="14" y="21" width="7" height="1" fill="#000" />

      <rect x="8" y="24" width="15" height="1" fill="#000" />
    </svg>
  );
}

export function MacCautionIcon({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {/* Classic 1984 Susan Kare 1-bit Macintosh Caution Alert Triangle */}
      <rect x="15" y="2" width="2" height="1" fill="#000" />
      <rect x="14" y="3" width="4" height="2" fill="#000" />
      <rect x="13" y="5" width="6" height="2" fill="#000" />
      <rect x="12" y="7" width="8" height="2" fill="#000" />
      <rect x="11" y="9" width="10" height="2" fill="#000" />
      <rect x="10" y="11" width="12" height="2" fill="#000" />
      <rect x="9" y="13" width="14" height="2" fill="#000" />
      <rect x="8" y="15" width="16" height="2" fill="#000" />
      <rect x="7" y="17" width="18" height="2" fill="#000" />
      <rect x="6" y="19" width="20" height="2" fill="#000" />
      <rect x="5" y="21" width="22" height="2" fill="#000" />
      <rect x="4" y="23" width="24" height="2" fill="#000" />
      <rect x="3" y="25" width="26" height="2" fill="#000" />
      <rect x="2" y="27" width="28" height="2" fill="#000" />
      {/* Inner white triangle */}
      <rect x="15" y="6" width="2" height="1" fill="#FFF" />
      <rect x="14" y="7" width="4" height="2" fill="#FFF" />
      <rect x="13" y="9" width="6" height="2" fill="#FFF" />
      <rect x="12" y="11" width="8" height="2" fill="#FFF" />
      <rect x="11" y="13" width="10" height="2" fill="#FFF" />
      <rect x="10" y="15" width="12" height="2" fill="#FFF" />
      <rect x="9" y="17" width="14" height="2" fill="#FFF" />
      <rect x="8" y="19" width="16" height="2" fill="#FFF" />
      <rect x="7" y="21" width="18" height="2" fill="#FFF" />
      <rect x="6" y="23" width="20" height="2" fill="#FFF" />
      <rect x="5" y="25" width="22" height="2" fill="#FFF" />
      {/* Bold 1-bit exclamation mark */}
      <rect x="15" y="11" width="2" height="9" fill="#000" />
      <rect x="15" y="22" width="2" height="2" fill="#000" />
    </svg>
  );
}
