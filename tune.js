// 골목타이쿤 게임 수치 모음. 게임과 관리 화면(admin/)이 이 파일 하나를 같이 읽어요.
// 모두에게 적용할 값을 바꾸려면 여기의 기본값(세 번째 칸)을 고치면 돼요.
// 관리 화면에서 '적용'한 값은 그 기기의 localStorage에만 저장돼요.
(function(){
  // [키, 이름, 기본값, 단위, 최소, 최대, 설명]  · 단위 'text'는 글자 입력, 'flag'는 켜기/끄기
  const r=(k,n,d,u,min,max,h)=>({k,n,d,u,min,max,h:h||''});

  // ---------- 붕어빵 ----------
  const B={name:'붕어빵 타이쿤',store:'golmok-tune-b',groups:[
    {t:'시간과 목숨',rows:[
      r('daySec','10일 도전 하루 길이',180,'초',20,900),
      r('lives','무한 도전 하트 수',3,'개',1,8),
      r('levelSec','무한 도전 레벨이 오르는 간격',20,'초',3,300),
      r('firstSpawn','첫 손님이 오기까지',1.5,'초',0,30),
      r('noSpawnEnd','끝나기 전 손님이 안 오는 시간 (10일)',6,'초',0,120),
      r('seatSec','손님이 떠난 뒤 자리가 비는 시간',0.8,'초',0.5,10)
    ]},
    {t:'굽기',rows:[
      r('cookSec','기본 굽기 시간 (한 면)',7.98,'초',1,60,'굽기 정도 1.00이 되는 데 걸리는 시간'),
      r('okAt','뒤집거나 꺼낼 수 있는 때',0.8,'',0.1,3,'굽기 정도. 이보다 이르면 덜 익음'),
      r('goldAt','황금색 시작',1.0,'',0.2,4,'여기부터 황금'),
      r('goldEnd','황금색 끝',1.7,'',0.3,5,'이보다 늦으면 많이 구워짐'),
      r('burnAt','타 버리는 때',2.05,'',0.4,6),
      r('goldShrink','10일 도전 황금 구간이 하루마다 줄어드는 비율',0.03,'',0,0.3,'4일차부터'),
      r('goldShrinkMin','황금 구간 최소 비율',0.55,'',0.05,1),
      r('dayCookRate','10일 도전 하루마다 굽기 시간 배율',0.98,'배',0.5,1.2),
      r('dayCookMin','10일 도전 굽기 시간 배율 최소',0.4,'배',0.1,1)
    ]},
    {t:'손님 (10일 도전)',rows:[
      r('dPatBase','1일차 기다리는 시간: 기본',34,'초',5,300),
      r('dPatItem','1일차 기다리는 시간: 주문 1개마다 추가',8.5,'초',0,60),
      r('dPatDecay','하루마다 기다림이 줄어드는 비율',0.055,'',0,0.3),
      r('dPatMin','기다림 최소 비율',0.5,'',0.1,1),
      r('dGapBase','손님 간격 기준값',7.7,'초',0.5,60,'간격 = 기준값 − 날짜×감소 (최소 이상) + 0~무작위'),
      r('dGapStep','하루마다 간격 감소',0.49,'초',0,5),
      r('dGapMin','간격 최소',2.24,'초',0.3,30),
      r('dGapRand','간격에 더하는 무작위 시간 (최대)',4.2,'초',0,30),
      r('coldPat','추운 날 기다림 배율',0.8,'배',0.2,2),
      r('goldPat','황금 단골 기다림 배율',1.1,'배',0.2,3),
      r('rushSec','몰림 시간 길이',15,'초',0,120),
      r('rushGapMin','몰림 때 손님 간격 최소',0.9,'초',0.2,20),
      r('rushGapRand','몰림 때 간격 무작위 (최대)',0.9,'초',0,20)
    ]},
    {t:'손님 (무한 도전)',rows:[
      r('ePat0','Lv.1 기다리는 시간 (평균)',47,'초',5,300),
      r('ePatStep','Lv.10까지 레벨마다 감소',2,'초',0,20),
      r('ePatStep2','Lv.11부터 레벨마다 감소',0.5,'초',0,10),
      r('ePatMin','기다림 최소',20,'초',3,120),
      r('eGap0','Lv.1 손님 간격 (평균)',9.3,'초',0.5,60),
      r('eGapStep','Lv.10까지 레벨마다 감소',0.7,'초',0,5),
      r('eGapStep2','Lv.11부터 레벨마다 감소',0.1,'초',0,2),
      r('eGapMin','간격 최소',2.2,'초',0.3,30),
      r('eCookStep','Lv.10까지 레벨마다 굽기 시간 감소 비율',0.03,'',0,0.09),
      r('eCookStep2','Lv.11부터 레벨마다 굽기 시간 감소 비율',0.012,'',0,0.1),
      r('eCookMin','굽기 시간 배율 최소',0.4,'배',0.1,1),
      r('eItemMax','한 손님 최대 주문 개수',5,'개',1,5),
      r('eCream','슈크림이 열리는 레벨',4,'Lv',1,99),
      r('eSweet','고구마가 열리는 레벨',7,'Lv',1,99),
      r('ePizza','피자가 열리는 레벨',10,'Lv',1,99)
    ]},
    {t:'가격과 보너스',rows:[
      r('pRed','팥 붕어빵',500,'원',0,100000),
      r('pCream','슈크림 붕어빵',600,'원',0,100000),
      r('pSweet','고구마 붕어빵',700,'원',0,100000),
      r('pPizza','피자 붕어빵',900,'원',0,100000),
      r('goldBonus','황금 붕어빵 추가 금액',200,'원',0,100000),
      r('badRate','덜 익거나 탄 것의 값',0.5,'배',0,1),
      r('tipPer','팁: 주문 1개당 최대',120,'원',0,10000,'손님이 덜 기다렸을수록 많이 줘요'),
      r('goldCust','황금 단골 지불 배율',2,'배',1,10),
      r('comboPct','콤보 1당 추가 수익',1,'%',0,50)
    ]}
  ],
  tables:[
    {t:'10일 도전',key:'day',rowName:i=>(i+1)+'일차',count:10,cols:[
      {k:'goal',n:'목표 금액',u:'원',min:0,max:10000000,d:[15000,22000,28000,30000,34000,38000,44000,48000,46000,66000]},
      {k:'gold',n:'황금 단골 비율',u:'',min:0,max:1,d:[0,0,0,0,0.1,0.12,0.3,0.12,0.12,0.2]},
      {k:'cold',n:'추운 날',u:'flag',min:0,max:1,d:[0,0,0,0,0,1,0,0,1,0]},
      {k:'rush',n:'몰림 시점(하루의 %)',u:'text',d:['','','45','','','50','','30,68','50','20,50,80']}
    ]},
    {t:'가게 정비',key:'up',rowName:i=>['틀 늘리기','화력 강화','손님용 난로','진열대 넓히기'][i],count:4,cols:[
      {k:'cost',n:'가격 (단계 순서, 쉼표)',u:'list',min:0,max:10000000,d:['25000,60000','25000,55000,100000','20000,45000,80000','15000,35000']},
      {k:'lv',n:'단계별 효과 (첫 값은 처음 상태)',u:'list',min:1,max:30,d:['4,6,9','1,1.2,1.4,1.6','1,1.25,1.5,1.75','8,12,16'],
       h:['틀 개수 (4·6·9만 가능)','굽는 속도 배율','기다림 배율','보관 칸 수']}
    ]}
  ]};

  // ---------- 라면 ----------
  const R={name:'라면 타이쿤',store:'golmok-tune-r',groups:[
    {t:'시간과 목숨',rows:[
      r('daySec','10일 도전 하루 길이',180,'초',20,900),
      r('lives','무한 도전 하트 수',3,'개',1,8),
      r('levelSec','무한 도전 레벨이 오르는 간격',60,'초',3,300),
      r('firstSpawn','첫 손님이 오기까지',1.2,'초',0,30),
      r('noSpawnEnd','끝나기 전 손님이 안 오는 시간 (10일)',8,'초',0,120),
      r('leaveSec','받은 손님 자리가 비는 시간',0.7,'초',0.2,10),
      r('angrySec','화난 손님 자리가 비는 시간',0.9,'초',0.2,10)
    ]},
    {t:'냄비',rows:[
      r('pourSec','물 붓는 시간',0.9,'초',0,5),
      r('boil0','물 끓는 시간: 처음',6,'초',1,60),
      r('boil1','물 끓는 시간: 가장 어려울 때',5,'초',1,60),
      r('cook0','면이 보통까지: 처음',13,'초',2,90),
      r('cook1','면이 보통까지: 가장 어려울 때',7,'초',2,90),
      r('cookExtra','그 뒤 추가로 빨라지는 시간',0.8,'초',0,5),
      r('rawEnd','덜 익음이 끝나는 때 (꼬들 시작)',0.55,'',0.1,2,'익힘 정도. 1.00이 "면이 보통까지" 시간'),
      r('kEnd','꼬들이 끝나는 때 (보통 시작)',1.0,'',0.2,3),
      r('nEnd','보통이 끝나는 때 (푹 시작)',1.45,'',0.3,4),
      r('pEnd','푹이 끝나는 때 (퍼짐 시작)',1.9,'',0.4,5),
      r('spillAt','면이 넘치는 때',2.2,'',0.5,6),
      r('coldRate','안 끓는 물에서 익는 속도',0.35,'배',0,1),
      r('idleSpill','끓는 물을 두면 넘치기까지',10,'초',1,120),
      r('overReset','넘친 냄비를 안 닦으면 새로 씻기까지',8,'초',1,120),
      r('wipeN','넘친 냄비 닦는 횟수',3,'번',1,10),
      r('mixSec','스프가 풀리는 시간',2.4,'초',0,20)
    ]},
    {t:'손질',rows:[
      r('chopN','파·고추 써는 횟수',3,'번',1,3),
      r('crackN','계란 두드리는 횟수',2,'번',1,6),
      r('tteokN','떡 위로 쓸어 올리는 횟수',3,'번',1,6),
      r('manduN','만두 위로 쓸어 올리는 횟수',1,'번',1,6)
    ]},
    {t:'손님',rows:[
      r('pat0','기다리는 시간: 처음',68,'초',10,300),
      r('pat1','기다리는 시간: 가장 어려울 때',36,'초',5,300),
      r('patExtra','그 뒤 추가로 줄어드는 시간',6,'초',0,30),
      r('gap0','손님 간격: 처음',11,'초',1,60),
      r('gap1','손님 간격: 가장 어려울 때',5,'초',1,60),
      r('gapExtra','그 뒤 추가로 줄어드는 시간',1.2,'초',0,5),
      r('patTop','토핑 1개마다 더 기다리는 비율',0.12,'',0,1),
      r('patSpice','매운맛 1단계마다 더 기다리는 비율',0.04,'',0,1),
      r('topMax','한 손님 최대 토핑 수',3,'개',0,3)
    ]},
    {t:'무한 도전 해금',rows:[
      r('uPa','파가 열리는 레벨',2,'Lv',1,99),
      r('uCheese','치즈가 열리는 레벨',3,'Lv',1,99),
      r('uTteok','떡이 열리는 레벨',4,'Lv',1,99),
      r('uMandu','만두가 열리는 레벨',5,'Lv',1,99),
      r('uSpice1','매운 주문 1단계 레벨',2,'Lv',1,99),
      r('uSpice2','매운 주문 2단계 레벨',4,'Lv',1,99),
      r('uSpice3','매운 주문 3단계 레벨',6,'Lv',1,99),
      r('uKkodeul','꼬들 손님이 오는 레벨',3,'Lv',1,99),
      r('uPuk','푹 익힘 손님이 오는 레벨',5,'Lv',1,99)
    ]},
    {t:'가격과 벌점',rows:[
      r('pBase','라면 기본값',4000,'원',0,100000),
      r('pTop','토핑 1개 추가 금액',700,'원',0,100000),
      r('pSpice','매운맛 1단계 추가 금액',300,'원',0,100000),
      r('mMush','퍼진 라면의 값',0.5,'배',0,1),
      r('mOne','익힘이 한 단계 다를 때',0.8,'배',0,1),
      r('mTwo','익힘이 두 단계 다를 때',0.65,'배',0,1),
      r('mSpice','맵기 1단계 다를 때마다 깎는 비율',0.15,'',0,0.33),
      r('mSoggy','면이 불었을 때',0.75,'배',0,1),
      r('mExtra','안 시킨 토핑 1개마다',0.92,'배',0,1),
      r('comboStep','콤보 1마다 추가 비율',0.1,'',0,1),
      r('comboMax','콤보 추가 비율 최대',0.5,'',0,5)
    ]}
  ],
  tables:[
    {t:'10일 도전',key:'day',rowName:i=>(i+1)+'일차',count:10,cols:[
      {k:'goal',n:'목표 금액',u:'원',min:0,max:10000000,d:[12000,16000,22000,26000,32000,36000,40000,44000,48000,54000]},
      {k:'spice',n:'최대 맵기',u:'단계',min:0,max:3,d:[0,1,1,2,2,3,3,3,3,3]}
    ]},
    {t:'화구 늘리기',key:'up',rowName:i=>(i+2)+'구',count:3,cols:[
      {k:'cost',n:'가격',u:'원',min:0,max:10000000,d:[15000,30000,50000]}
    ]}
  ]};

  const GAMES={b:B,r:R};

  // 저장된 값이 올바른지 확인 (틀리면 null)
  function clean(v,u,min,max){
    if(u==='text'){v=String(v).replace(/\s/g,'');return /^(\d{1,2}(,\d{1,2})*)?$/.test(v)?v:null}
    if(u==='list'){const a=String(v).replace(/\s/g,'').split(',');return a.every(x=>x!==''&&isFinite(x)&&+x>=min&&+x<=max)?a.map(Number).join(','):null}
    if(v===''||v===null||!isFinite(v))return null;
    return Math.min(max,Math.max(min,+v));
  }
  // 모든 항목을 '키 → {기본값, 단위, 범위}' 목록으로
  function fields(g){
    const out={};
    g.groups.forEach(gr=>gr.rows.forEach(x=>out[x.k]=x));
    g.tables.forEach(tb=>{for(let i=0;i<tb.count;i++)tb.cols.forEach(c=>out[tb.key+'.'+i+'.'+c.k]={k:tb.key+'.'+i+'.'+c.k,n:tb.rowName(i)+' '+c.n,d:c.d[i],u:c.u,min:c.min,max:c.max})});
    return out;
  }
  // 값의 순서가 뒤바뀌면 게임이 이상해지므로 함께 확인해요
  const ORDER={b:['okAt','goldAt','goldEnd','burnAt'],r:['rawEnd','kEnd','nEnd','pEnd','spillAt']};
  function check(id,V){
    const g=GAMES[id],F=fields(g),bad=[];
    for(let i=1;i<ORDER[id].length;i++){const a=ORDER[id][i-1],b=ORDER[id][i];if(!(V[a]<V[b]))bad.push(`'${F[a].n}' 값은 '${F[b].n}'보다 작아야 해요`)}
    if(id==='b')for(let i=0;i<4;i++){
      const cost=String(V['up.'+i+'.cost']).split(','),lv=String(V['up.'+i+'.lv']).split(',');
      if(lv.length!==cost.length+1)bad.push(g.tables[1].rowName(i)+': 효과 값이 가격보다 하나 더 많아야 해요');
      if(i===0&&!lv.every(x=>x==='4'||x==='6'||x==='9'))bad.push('틀 개수는 4, 6, 9만 쓸 수 있어요');
      if(i===3&&!lv.every(x=>Number.isInteger(+x)))bad.push('보관 칸 수는 정수여야 해요');
    }
    return bad;
  }
  function overrides(id){
    let o={};try{o=JSON.parse(localStorage.getItem(GAMES[id].store)||'{}')||{}}catch(e){}
    const F=fields(GAMES[id]),out={};
    for(const k in o){const f=F[k];if(!f)continue;const v=clean(o[k],f.u,f.min,f.max);if(v!==null&&v!==f.d)out[k]=v}
    return out;
  }
  // 게임이 쓰는 값: 기본값 + 이 기기의 수정값
  function load(id){
    const F=fields(GAMES[id]),V={};for(const k in F)V[k]=F[k].d;
    const o=overrides(id);Object.assign(V,o);
    let n=Object.keys(o).length;
    if(n&&check(id,V).length){for(const k in F)V[k]=F[k].d;n=0} // 앞뒤가 안 맞으면 모두 기본값
    V.tuned=n>0;V.count=n;
    return V;
  }
  // 수치를 바꾼 상태라는 표시
  function badge(){
    const a=document.createElement('a');a.href='../admin/';a.id='tuneBadge';a.textContent='🔧 테스트 수치';
    a.style.cssText='position:fixed;left:6px;top:50%;z-index:99998;background:#1d2744e6;color:#ffe9a8;font:12px sans-serif;padding:5px 8px;border-radius:10px;text-decoration:none;writing-mode:vertical-rl';
    document.body.appendChild(a);
  }
  window.TUNE={games:GAMES,fields,clean,check,overrides,load,badge};
})();
