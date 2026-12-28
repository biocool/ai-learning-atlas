/* State and pointer behavior shared with the shipped React concept map. */
window.atlasMapInteractions = function (R, layout, selected, world, basePosition) {
  const [offsets, setOffsets] = R.useState({});
  const [highlighted, highlight] = R.useState(null);
  const [expanded, expand] = R.useState(false);
  const [region, setRegion] = R.useState(null);
  const [details, setDetails] = R.useState(false);
  const detailsButton = R.useRef(null);
  const [notice, announce] = R.useState("");
  const drag = R.useRef(null);
  const skipClick = R.useRef(null);
  const wrap = R.useRef(null);
  const button = R.useRef(null);
  R.useEffect(() => { highlight(null); }, [selected]);
  R.useEffect(() => {
    const sync = () => {
      if (document.fullscreenElement === wrap.current) { expand(true); return; }
      if (wrap.current?.dataset.nativeFullscreen) {
        delete wrap.current.dataset.nativeFullscreen;
        expand(false); setRegion(null); button.current?.focus();
      }
    };
    document.addEventListener('fullscreenchange', sync);
    return () => document.removeEventListener('fullscreenchange', sync);
  }, []);
  R.useEffect(() => {
    const close = (event) => {
      if (event.key !== 'Escape' || !expanded) return;
      event.preventDefault(); event.stopPropagation();
      if(document.fullscreenElement === wrap.current) void document.exitFullscreen();
      else { expand(false); setRegion(null); button.current?.focus(); }
    };
    if (!expanded || details) return;
    document.documentElement.classList.add('atlas-map-expanded');
    document.addEventListener('keydown', close, true);
    return () => {
      document.documentElement.classList.remove('atlas-map-expanded');
      document.removeEventListener('keydown', close, true);
    };
  }, [expanded, details]);
  const position = (id) => {
    const base = basePosition(id) || null;
    if (!base || !offsets[id]) return base;
    const {x,y} = offsets[id]; return {...base,x:base.x+x,y:base.y+y};
  };
  const offsetPoint = (ev) => {
    const ctm = world.current?.getScreenCTM();
    return ctm ? new DOMPoint(ev.clientX, ev.clientY).matrixTransform(ctm.inverse()) : null;
  };
  const move = (id, x, y) => setOffsets(previous => ({
    ...previous, [id]: {x: Math.max(-layout.width,Math.min(layout.width,x)),
      y: Math.max(-layout.height,Math.min(layout.height,y))}
  }));
  const node = (id) => ({
    'data-atlas-node': id,
    'aria-keyshortcuts': 'ArrowUp ArrowDown ArrowLeft ArrowRight',
    onPointerDown(ev) {
      if (!ev.isPrimary || ev.button !== 0) return;
      const p = offsetPoint(ev);
      if (!p) return;
      skipClick.current = null;
      drag.current = {id, pointer: ev.pointerId, p, sx: ev.clientX, sy: ev.clientY,
        initial: offsets[id] || {x:0,y:0}, moving:false};
      ev.currentTarget.setPointerCapture(ev.pointerId);
    },
    onPointerMove(ev) {
      const d = drag.current;
      if (!d || d.pointer !== ev.pointerId || d.id !== id) return;
      if (!d.moving && Math.hypot(ev.clientX-d.sx,ev.clientY-d.sy) < 6) return;
      const p = offsetPoint(ev); if (!p) return;
      if (!d.moving) { d.moving=true; highlight(id); }
      move(id,d.initial.x+p.x-d.p.x,d.initial.y+p.y-d.p.y);
    },
    onPointerUp(ev) {
      const d = drag.current; if (!d || d.pointer !== ev.pointerId) return;
      drag.current=null;
      if (d.moving) {
        skipClick.current=id;
        announce(ev.currentTarget.getAttribute('aria-label').split(',')[0]+' moved.');
      }
      if (ev.currentTarget.hasPointerCapture(ev.pointerId)) ev.currentTarget.releasePointerCapture(ev.pointerId);
    },
    onPointerCancel(ev) {
      if (drag.current?.pointer !== ev.pointerId) return;
      drag.current=null; skipClick.current=null;
    },
    onLostPointerCapture(ev) { if (drag.current?.pointer === ev.pointerId) drag.current=null; },
    onClickCapture(ev) {
      if (skipClick.current === id && ev.detail > 0) {
        skipClick.current=null; ev.preventDefault(); ev.stopPropagation();
      } else { highlight(null); }
    },
    onKeyDownCapture(ev) {
      const arrows = {ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]};
      if (!arrows[ev.key]) { if(ev.key==='Enter'||ev.key===' ')highlight(null); return; }
      ev.preventDefault(); ev.stopPropagation();
      const o=offsets[id] || {x:0,y:0};
      const k=Math.hypot(world.current.getScreenCTM().a,world.current.getScreenCTM().b)||1;
      const [x,y]=arrows[ev.key], amount=(ev.shiftKey?35:10)/k;
      move(id,o.x+x*amount,o.y+y*amount); highlight(id);
      announce(ev.currentTarget.getAttribute('aria-label').split(',')[0]+' moved '+ev.key.slice(5).toLowerCase()+'.');
    }
  });
  const reset = () => { setOffsets({}); highlight(null); announce('Original node layout restored.'); };
  R.useEffect(() => {
    if (!details) return;
    const close = (e) => {
      if(e.key!=='Escape') return;
      e.stopPropagation(); e.preventDefault(); setDetails(false);
      requestAnimationFrame(()=>detailsButton.current?.focus());
    };
    document.addEventListener('keydown',close,true);
    return ()=>document.removeEventListener('keydown',close,true);
  },[details]);
  const toggleDetails = () => setDetails(v=>!v);
  const toggle = async (id = null) => {
    const target = wrap.current;
    if (!target) return;
    if (expanded && (id===null || region===id)) {
      if(document.fullscreenElement===target) await document.exitFullscreen();
      else { expand(false); setRegion(null); button.current?.focus(); }
    } else {
      setRegion(id);
      if(expanded) return;
      if (target.requestFullscreen) {
      try { target.dataset.nativeFullscreen='1'; await target.requestFullscreen(); expand(true); }
      catch { delete target.dataset.nativeFullscreen; expand(true); }
      } else { expand(true); }
    }
  };
  return {position,node,reset,expanded,region,details,detailsButton,toggleDetails,wrap,button,notice,focus:highlighted||selected,
    dirty:Object.keys(offsets).length>0, clear:()=>highlight(null),toggle};
};
