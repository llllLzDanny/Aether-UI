/** Synchronize relative scroll position without feedback writes below one pixel. */
export function syncScrollRatio(from,to){
  if(!from||!to)return;
  const max=from.scrollHeight-from.clientHeight;
  const ratio=max>0?Math.max(0,Math.min(1,from.scrollTop/max)):1;
  const top=ratio*Math.max(0,to.scrollHeight-to.clientHeight);
  if(Math.abs(to.scrollTop-top)>1)to.scrollTop=top;
}
