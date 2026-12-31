/* 접속 수: 어느 화면으로 들어오든 기기당 하루 한 번만 세고, #visL 이 있는 화면(골목 타이쿤)에만 보여줘요 */
(async()=>{
  const PID='tycoon-85007',KEY='AIzaSyBI1lOBfZCWs6k231fnFH7CqGNGbpei7fM';
  const url=p=>'https://firestore.googleapis.com/v1/projects/'+PID+'/databases/(default)/documents'+p;
  const el=document.getElementById('visL');
  const get_=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
  const show=(t,d)=>{if(el&&t>0)el.textContent='Today '+d.toLocaleString('ko-KR')+'명 · Total '+t.toLocaleString('ko-KR')+'명'};
  const dk=new Date(Date.now()+9*36e5).toISOString().slice(0,10).replace(/-/g,'');
  const P={t:'/visits/total',d:'/visits/d'+dk};
  let last=null;try{last=JSON.parse(get_('vis-last')||'null')}catch(e){}
  if(last&&last.t>0)show(last.t,last.dk===dk?last.d:0);
  try{
    let t=0,d=0;
    if(!/^(localhost|127\.)/.test(location.hostname)&&get_('vis-day')!==dk){
      set('vis-day',dk);
      const body={writes:['t','d'].map(k=>({transform:{document:'projects/'+PID+'/databases/(default)/documents'+P[k],fieldTransforms:[{fieldPath:'n',increment:{integerValue:'1'}}]}}))};
      let r=null;try{r=await fetch(url(':commit')+'?key='+KEY,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body),keepalive:true})}catch(e){}
      if(r&&r.ok){const w=(await r.json()).writeResults||[],n=i=>+((w[i]&&w[i].transformResults&&w[i].transformResults[0]&&w[i].transformResults[0].integerValue)||0);t=n(0);d=n(1)}
      else set('vis-day',null);
    }
    if(!el)return;
    if(!(t>0)){
      const get=async k=>{const r=await fetch(url(P[k])+'?key='+KEY);if(!r.ok)return 0;const j=await r.json();return +((j.fields&&j.fields.n&&j.fields.n.integerValue)||0)};
      [t,d]=await Promise.all([get('t'),get('d')]);
    }
    if(t>0){show(t,d);set('vis-last',JSON.stringify({t,d,dk}))}
  }catch(e){}
})();
