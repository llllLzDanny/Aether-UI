/*! Aether UI v2.1.0-alpha16 | theme: amber | MIT License | Author: Danny Liang */
const AetherAutoSave = (() => {
/** Aether AutoSave: app-owned snapshots, coalesced writes and explicit verification.
 * write/readBack may return promises; synchronous adapters flush immediately.
 */
function createAutoSaveManager({onError=()=>{},windowTarget=globalThis.window,documentTarget=globalThis.document}={}){
  const pending=new Set(),writers=new Set();
  let destroyed=false;
  function create({read,write,readBack,equals=(a,b)=>JSON.stringify(a)===JSON.stringify(b),interval=120}){
    if(destroyed)throw Error('AutoSave manager disposed');
    let timer=null,revision=0,saved=0,inFlight=null,disposed=false;
    const clear=()=>{if(timer!==null)clearTimeout(timer);timer=null;};
    const report=error=>{try{onError(error);}catch{}};
    function flush(){
      clear();
      if(disposed)return;
      if(inFlight)return inFlight;
      if(saved===revision)return;
      const version=revision;
      const finish=()=>{saved=version;if(saved===revision)pending.delete(writer);};
      const fail=error=>{pending.add(writer);throw error;};
      try{
        const snapshot=structuredClone(read());
        const check=()=>{if(!readBack)return;const actual=readBack();const validate=value=>{if(!equals(value,snapshot))throw Error('AutoSave read-back mismatch');};return actual?.then?Promise.resolve(actual).then(validate):validate(actual);};
        const result=write(snapshot);
        const outcome=result?.then?Promise.resolve(result).then(check):check();
        if(outcome?.then){
          inFlight=Promise.resolve(outcome).then(finish,fail).finally(()=>{inFlight=null;if(saved===version&&saved!==revision&&!disposed)safeFlush();});
          return inFlight;
        }
        finish();
      }catch(error){return fail(error);}
    }
    function safeFlush(){try{const result=flush();result?.catch(report);}catch(error){report(error);}}
    function save(){if(disposed)return;revision++;pending.add(writer);if(timer===null)timer=setTimeout(()=>{timer=null;safeFlush();},interval);}
    async function verify(){
      if(disposed)throw Error('AutoSave writer disposed');
      if(saved===revision)save();
      while(saved!==revision||inFlight){await flush();}
    }
    function dispose(){clear();disposed=true;pending.delete(writer);writers.delete(writer);}
    const writer={save,flush,safeFlush,verify,dispose,get dirty(){return saved!==revision;}};
    writers.add(writer);return writer;
  }
  function flushPending(){for(const writer of [...pending])writer.safeFlush();}
  async function verifyPending(){for(const writer of [...pending])await writer.verify();}
  const hidden=()=>{if(documentTarget?.hidden)flushPending();};
  windowTarget?.addEventListener?.('pagehide',flushPending);
  documentTarget?.addEventListener?.('visibilitychange',hidden);
  function bind(root){const handler=()=>queueMicrotask(flushPending);for(const event of ['change','focusout'])root.addEventListener?.(event,handler);return ()=>{for(const event of ['change','focusout'])root.removeEventListener?.(event,handler);};}
  return {create,flushPending,verifyPending,bind,destroy(){destroyed=true;windowTarget?.removeEventListener?.('pagehide',flushPending);documentTarget?.removeEventListener?.('visibilitychange',hidden);for(const writer of [...writers])writer.dispose();}};
}
return {createAutoSaveManager};
})();
