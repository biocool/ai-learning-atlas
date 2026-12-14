(() => {
  const feed=window.AtlasNarratedLessons||{};
  customElements.define('atlas-narrated-lesson', class extends HTMLElement {
    connectedCallback() {
      if(this.firstChild)return; const data=feed[this.dataset.event]; if(!data)return;
      const episodes=Array.isArray(data)?data:[data];
      for(const item of episodes){
        const box=document.createElement('section'); box.className='nm-box';
        box.innerHTML='<div class="nm-top"><h3></h3><button type="button" aria-label="Narration sound" aria-pressed="false">Unmute narration</button></div><video controls playsinline muted preload="metadata"></video><details><summary>Read narration transcript</summary><ol></ol></details>';
        box.querySelector('h3').textContent=item.title;
        const v=box.querySelector('video'), b=box.querySelector('button'), list=box.querySelector('ol');
        v.src=item.video; v.poster=item.poster; v.defaultMuted=true;v.muted=true;v.setAttribute('aria-label',item.title);
        if(item.cues?.length){const t=v.addTextTrack('captions','English','en'); for(const [from,to,text] of item.cues) t.addCue(new VTTCue(from,to,text)); t.mode='disabled';} else if(item.captions){const t=document.createElement('track');t.kind='captions';t.label='English';t.srclang='en';t.src=item.captions;v.append(t)}
        for(const line of item.transcript||[]){ const li=document.createElement('li');li.textContent=line;list.append(li)}
        if(item.source){const a=document.createElement('a'); a.href=item.source;a.textContent='Primary source';a.rel='noopener noreferrer';a.target='_blank';box.querySelector('details').append(a)}
        const sync=()=>{const on=!v.muted&&v.volume>0;b.textContent=on?'Mute narration':'Unmute narration';b.setAttribute('aria-pressed',String(on))};
        b.addEventListener('click',()=>{if(v.muted||v.volume===0){if(v.volume===0)v.volume=1;v.muted=false}else v.muted=true;sync()});
        v.addEventListener('volumechange',sync);sync();this.append(box);
      }
    }
  });
})();
