/*! Aether UI v2.1.0-alpha28 | theme: amber | MIT License | Author: Danny Liang */
const AetherLogDock = (() => {
/** Synchronize relative scroll position without feedback writes below one pixel. */
function syncScrollRatio(from,to){
  if(!from||!to)return;
  const max=from.scrollHeight-from.clientHeight;
  const ratio=max>0?Math.max(0,Math.min(1,from.scrollTop/max)):1;
  const top=ratio*Math.max(0,to.scrollHeight-to.clientHeight);
  if(Math.abs(to.scrollTop-top)>1)to.scrollTop=top;
}
/**
 * Aether UI · Log dock
 *
 * Compact live-log panel: title + hint header, timestamp-trimmed lines and
 * relative scroll sync. Hosts can override the class names/ids so existing
 * markup keeps its own skin.
 */

function createLogDock(container, source, {
  title = '运行日志',
  hint = '实时同步',
  initialVisible = true,
  stripTimestamps = true,
  id = '',
  linesId = '',
  classes = { panel: 'aether-log-dock', head: 'aether-log-dock-head', lines: 'aether-log-dock-lines' }
} = {}) {
  const section = document.createElement('section');
  section.className = classes.panel;
  if (id) section.id = id;
  section.hidden = !initialVisible;
  section.setAttribute('aria-label', title);
  const head = document.createElement('div');
  head.className = classes.head;
  const titleEl = document.createElement('span');
  titleEl.textContent = title;
  const hintEl = document.createElement('span');
  hintEl.textContent = hint;
  head.append(titleEl, hintEl);
  const log = document.createElement('pre');
  log.className = classes.lines;
  if (linesId) log.id = linesId;
  log.tabIndex = 0;
  log.setAttribute('aria-label', title);
  section.append(head, log);
  container.append(section);

  let frame = 0, disposed = false, lastText = null, currentSource = null;
  const clean = (text) => stripTimestamps
    ? String(text || '').replace(/^\s*\[?\d{1,2}:\d{2}:\d{2}\]?\s*/gm, '')
    : String(text || '');
  const sync = () => {
    frame = 0;
    if (disposed || section.hidden || !currentSource) return;
    const next = clean(currentSource.textContent);
    if (next !== lastText) { log.textContent = next; lastText = next; }
    syncScrollRatio(currentSource, log);
  };
  const schedule = () => { if (!frame && !section.hidden) frame = requestAnimationFrame(sync); };
  let observer = null;
  const fromSource = () => { if (!section.hidden && currentSource) syncScrollRatio(currentSource, log); };
  const fromDock = () => { if (!section.hidden && currentSource) syncScrollRatio(log, currentSource); };
  log.addEventListener('scroll', fromDock);

  const setSource = (nextSource) => {
    if (currentSource === nextSource) return;
    if (currentSource) { currentSource.removeEventListener('scroll', fromSource); observer?.disconnect(); }
    currentSource = nextSource || null;
    lastText = null;
    if (currentSource) {
      currentSource.addEventListener('scroll', fromSource);
      observer = new MutationObserver(schedule);
      observer.observe(currentSource, { childList: true, subtree: true, characterData: true });
      sync();
    }
  };
  setSource(source);

  return {
    element: section,
    setVisible(visible) {
      if (section.hidden === !visible) return;
      section.hidden = !visible;
      if (visible) schedule();
      else { cancelAnimationFrame(frame); frame = 0; }
    },
    setSource,
    destroy() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer?.disconnect();
      currentSource?.removeEventListener('scroll', fromSource);
      log.removeEventListener('scroll', fromDock);
      section.remove();
    }
  };
}

/** Page-scoped overlay lifecycle. No observers or animation frames survive disposal. */
return {createLogDock};
})();
