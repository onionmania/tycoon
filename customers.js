// 세 게임이 같이 쓰는 손님 그림. cust/{이름}_{1~6}.webp (빈손)
// 1 반가움 · 2 기다림 · 3 초조 · 4 맛있음 · 5 시무룩 · 6 화남. 음식은 게임마다 손 위에 얹어요
window.CUST={
  // 새 그림이 들어온 손님: [손바닥 높이(아래에서 %), 맛있음 손 좌우 위치, 시무룩 손 좌우 위치] (그림 높이의 %)
  ready:{boy:[11,3,0],girl:[13,7,2],student:[18,0,0],office:[16,2,1],grandma:[17,0,0],rider:[19,7,0],santa:[15,6,5],police:[17,3,0],courier:[19,0,0],nurse:[19,-2,-2],mschool:[22,7,-4],grandpa:[17,-1,0],soldier:[19,-2,-1],dogmom:[18,-4,-5],tourist:[15,-2,-2]},
  // 음식 자리를 얼굴 칸에 적어 둬요. h = 손님 그림 높이(px)
  place(f,k,h){const r=this.ready[k];if(!r)return false;f.style.setProperty('--hand',r[0]+'%');f.style.setProperty('--x4',r[1]*h/100+'px');f.style.setProperty('--x5',r[2]*h/100+'px');return true},
  src:(k,n)=>'../cust/'+k+'_'+n+'.webp'
};
