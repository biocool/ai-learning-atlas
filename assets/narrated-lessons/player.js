(() => {
  const feed=window.AtlasNarratedLessons||{};
  customElements.define('atlas-narrated-lesson', class extends HTMLElement {
    connectedCallback() {
      if(this.firstChild)return; const data=feed[this.dataset.event]; if(!data)return;
      const episodes=Array.isArray(data)?data:[data];
      for(const item of episodes){
        const box=document.createElement('section'); box.className='nm-box';
        box.innerHTML='<div class="nm-top"><h3></h3><div class="nm-actions"><button type="button" aria-label="Narration sound" aria-pressed="false">Unmute narration</button><button type="button" class="nm-cc" aria-label="English captions" aria-pressed="false" hidden>Show captions</button></div></div><video controls playsinline muted preload="metadata"></video><div class="nm-captions" hidden></div><details><summary>Read narration transcript</summary><ol></ol></details>';
        box.querySelector('h3').textContent=item.title;
        const v=box.querySelector('video'), b=box.querySelector('button'), list=box.querySelector('ol');
        v.src=item.video; v.poster=item.poster; v.defaultMuted=true;v.muted=true;v.setAttribute('aria-label',item.title);
        let track;
        if(item.cues?.length && typeof VTTCue==='function'){
          track=v.addTextTrack('captions','English','en');
          for(const [from,to,text] of item.cues) track.addCue(new VTTCue(from,to,text));
        } else if(item.captions){
          const t=document.createElement('track');
          t.kind='captions'; t.label='English'; t.srclang='en'; t.src=item.captions;
          v.append(t); track=t.track;
        }
        if(track){
          track.mode='disabled';
          const cc=box.querySelector('.nm-cc'), strip=box.querySelector('.nm-captions');
          let cueText='';
          const updateCaptions=()=>{
            const enabled=track.mode!=='disabled';
            const belowVideo=track.mode==='hidden';
            const next=belowVideo?Array.from(track.activeCues||[],cue=>cue.text).join('\n'):'';
            if(next!==cueText){strip.textContent=next; cueText=next;}
            strip.hidden=!belowVideo;
            cc.textContent=enabled?'Hide captions':'Show captions';
            cc.setAttribute('aria-pressed',String(enabled));
          };
          cc.hidden=false;
          cc.addEventListener('click',()=>{track.mode=track.mode==='disabled'?'hidden':'disabled';updateCaptions();});
          track.addEventListener('cuechange',updateCaptions);
          v.textTracks.addEventListener('change',updateCaptions);
          v.addEventListener('seeked',updateCaptions);
          updateCaptions();
        }
        for(const line of item.transcript||[]){ const li=document.createElement('li');li.textContent=line;list.append(li)}
        if(item.source){const a=document.createElement('a'); a.href=item.source;a.textContent='Primary source';a.rel='noopener noreferrer';a.target='_blank';box.querySelector('details').append(a)}
        const sync=()=>{const on=!v.muted&&v.volume>0;b.textContent=on?'Mute narration':'Unmute narration';b.setAttribute('aria-pressed',String(on))};
        b.addEventListener('click',()=>{if(v.muted||v.volume===0){if(v.volume===0)v.volume=1;v.muted=false}else v.muted=true;sync()});
        v.addEventListener('volumechange',sync);sync();this.append(box);
      }
    }
  });
})();
