// 누르는 순간 소리가 나게 돕는 공용 도구 (붕어빵·라면이 같이 써요)
window.QS={
  // 가장 짧은 지연으로 오디오를 열고, 조용할 때도 스피커가 잠들지 않게 해요
  open(){
    const C=window.AudioContext||window.webkitAudioContext;let a;
    try{a=new C({latencyHint:0})}catch(e){a=new C()}
    const b=a.createBuffer(1,a.sampleRate,a.sampleRate),d=b.getChannelData(0);
    for(let i=0;i<d.length;i++)d[i]=(i&1?1:-1)*1e-5;            // 귀에 안 들리는 크기
    const s=a.createBufferSource();s.buffer=b;s.loop=true;s.connect(a.destination);s.start();
    document.addEventListener('visibilitychange',()=>{try{document.hidden?a.suspend():a.resume()}catch(e){}});
    return a;
  },
  // 녹음 앞부분의 빈 시간(초). 이만큼 건너뛰고 재생해요
  lead(b){
    if(b._lead!=null)return b._lead;
    const c=b.getChannelData(0);let pk=0,i=0;
    for(let k=0;k<c.length;k++){const v=Math.abs(c[k]);if(v>pk)pk=v}
    while(i<c.length&&Math.abs(c[i])<pk*.08)i++;
    return b._lead=Math.max(0,Math.min(.25,i/b.sampleRate-.003));
  },
  // 메뉴 버튼은 손을 뗄 때가 아니라 닿는 순간 소리. 곧이어 나는 같은 소리는 한 번만
  _t:0,
  press(play){
    document.addEventListener('pointerdown',e=>{
      QS._t=0;const b=e.target.closest&&e.target.closest('.ov button,#pause,#pauseBtn');
      if(!b||b.disabled||/mute/i.test(b.id))return;play();QS._t=performance.now();
    },true);
  },
  dup(){if(QS._t&&performance.now()-QS._t<1200){QS._t=0;return true}return false}
};
