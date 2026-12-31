/* 게임에 들어갈 때: 가운데 음식 그림 둘레로 게이지가 차요. 그림을 실제로 불러온 만큼 차고, 다 차면 사라져요 */
(function(){
  var s=document.currentScript,pic=s.getAttribute('data-pic'),msg=s.getAttribute('data-msg')||'준비하는 중',
      list=(s.getAttribute('data-load')||'').split(/\s+/).filter(Boolean);
  var R=54,C=2*Math.PI*R,d=document.createElement('div');d.id='ld';
  d.innerHTML='<style>#ld{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;background:radial-gradient(circle at 50% 45%,#2b3560,#10162a 75%);transition:opacity .35s;font:20px Jua,sans-serif;color:#ffe9c4}#ld.out{opacity:0;pointer-events:none}#ld .r{position:relative;width:168px;height:168px}#ld svg{width:100%;height:100%;transform:rotate(-90deg)}#ld circle{fill:none;stroke-width:9}#ld img{position:absolute;left:19%;top:19%;width:62%;height:62%;object-fit:contain;animation:ldb 1.1s ease-in-out infinite}@keyframes ldb{50%{transform:translateY(-6px)}}</style><div class="r"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" stroke="#ffffff22"/><circle class="g" cx="60" cy="60" r="54" stroke="#ffc34d" stroke-linecap="round" stroke-dasharray="'+C+'" stroke-dashoffset="'+C+'"/></svg><img src="'+pic+'" alt=""></div><div>'+msg+'...</div>';
  document.body.appendChild(d);
  var g=d.querySelector('.g'),done=0,n=list.length||1,shown=0,t0=performance.now();
  list.forEach(function(u){var i=new Image();i.onload=i.onerror=function(){done++};i.src=u});
  if(!list.length)done=1;
  var iv=setInterval(function(){
    var t=performance.now()-t0,real=t>6000?1:done/n;
    shown=Math.min(real,t/700,shown+.09);                 // 너무 빨라도 게이지가 차는 게 보이게
    g.setAttribute('stroke-dashoffset',C*(1-shown));
    if(shown>=1){clearInterval(iv);d.classList.add('out');setTimeout(function(){d.remove()},380)}
  },40);
})();
