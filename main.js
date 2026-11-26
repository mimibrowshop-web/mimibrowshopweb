{
  const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];

  /* 탭 (서비스 / 기법) */
  const setupTabs=(list,onSelect)=>{
    if(!list)return;
    const tabs=[...list.querySelectorAll('[role=tab]')];
    const pick=t=>{tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1});onSelect(t)};
    tabs.forEach((t,i)=>{
      t.addEventListener('click',()=>pick(t));
      t.addEventListener('keydown',e=>{
        const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
        if(d){e.preventDefault();const n=tabs[(i+d+tabs.length)%tabs.length];n.focus();pick(n)}
      });
    });
    return pick;
  };
  const pickSvc=setupTabs($('[data-tabs=svc]'),t=>{
    $$('#services [role=tabpanel]').forEach(p=>{const on=p.id===t.getAttribute('aria-controls');p.hidden=!on;if(on)p.classList.add('in')});
  });
  /* 첫 화면 카드의 "자세히" 링크 → 해당 탭 열기 */
  $$('[data-open]').forEach(a=>a.addEventListener('click',()=>{const t=$('#t-'+a.dataset.open);if(t&&pickSvc)pickSvc(t)}));

  const tech={
    natural:['자연 눈썹','선만 사용해 한 올 한 올 내 눈썹처럼 연출해요. 결 표현 중심의 은은하고 자연스러운 기법이에요.','잔흔이 없고 기존 눈썹 숱이 어느 정도 있는 분','images/tech-natural.jpg'],
    combo:['콤보 눈썹','선과 점 기법을 함께 사용해 결과 그라데이션이 섞인 기법이에요. 또렷하면서도 자연스러워요.','또렷함과 자연스러움을 함께 원하는 분, 옅은 잔흔이 있거나 모량이 적어 자연 눈썹이 어려운 분','images/tech-combo.jpg'],
    shadow:['섀도우 눈썹','점만 사용한 그라데이션 기법으로, 메이크업을 한 듯 선명하고 또렷하게 연출해요.','눈썹모가 너무 두껍거나 얇은 분, 결이 옆으로 누운 분, 잔흔이 있는 분 · 추천 피부: 지성','images/tech-shadow.jpg']
  };
  const tImg=$('#techImg');
  setupTabs($('[data-tabs=tech]'),t=>{
    const [h,d,r,src]=tech[t.dataset.k];
    $('#techT').textContent=h;$('#techD').textContent=d;
    const R=$('#techR');R.innerHTML='<b>추천</b> ';R.append(r);
    tImg.style.opacity=0;setTimeout(()=>{tImg.src=src;tImg.alt=h+' 시술 결과';tImg.style.opacity=1},200);
  });

  /* 갤러리 */
  const grid=$('#grid');
  if(grid){
    const G=[
      ['brow','brow-g1.jpg','콤보 눈썹'],['lash','lash-3.jpg','수분 속눈썹펌'],['wax','wax-2.jpg','눈썹 왁싱 전후'],['lip','lip-main.jpg','입술 생기 톤'],
      ['brow','brow-g2.jpg','눈썹 전후'],['lash','lash-5.jpg','속눈썹펌'],['wax','wax-3.jpg','헤어라인 왁싱'],['brow','brow-g3.jpg','자연 눈썹'],
      ['brow','brow-men.jpg','남자 눈썹'],['lash','lash-6.jpg','속눈썹 디테일'],['lip','lip-2.jpg','입술 전후'],['wax','wax-4.jpg','콤보 눈썹 & 왁싱'],
      ['brow','brow-g4.jpg','눈썹 디자인'],['lash','lash-perm.jpg','또렷한 눈매'],['brow','brow-g5.jpg','결 표현'],['lip','lip-4.jpg','입술 컬러'],
      ['brow','brow-g6.jpg','콤보 눈썹'],['lash','lash-7.jpg','속눈썹 수분펌'],['brow','brow-g7.jpg','눈썹 전후'],['wax','wax-main.jpg','눈썹 정리']
    ];
    const tint={brow:'t-blush',lip:'t-peach',lash:'t-lilac',wax:'t-indie'};
    grid.innerHTML=G.map(([c,f,l])=>`<button class="gi" data-c="${c}" data-src="images/${f}" aria-label="${l} 크게 보기"><img src="images/${f}" alt="${l}" loading="lazy"><span class="glass ${tint[c]}">${l}</span></button>`).join('');
    $$('#filters .tab').forEach(b=>b.addEventListener('click',()=>{
      $$('#filters .tab').forEach(x=>x.setAttribute('aria-pressed',x===b));
      grid.querySelectorAll('.gi').forEach(g=>g.hidden=!(b.dataset.f==='all'||g.dataset.c===b.dataset.f));
    }));
    const lb=$('#lb'),lbimg=$('#lbimg');let last=null;
    const close=()=>{lb.classList.remove('open');if(last)last.focus()};
    grid.addEventListener('click',e=>{const g=e.target.closest('.gi');if(!g)return;last=g;lbimg.src=g.dataset.src;lbimg.alt=g.querySelector('img').alt;lb.classList.add('open');$('#lbx').focus()});
    lb.addEventListener('click',e=>{if(e.target===lb)close()});
    $('#lbx').addEventListener('click',close);
    addEventListener('keydown',e=>{if(e.key==='Escape'&&lb.classList.contains('open'))close()});
  }

  /* 후기 슬라이더 */
  const sl=$('#slider');
  if(sl){
    sl.innerHTML=[1,2,3,4,5,6,7,8].map(n=>`<figure><img src="images/review-${n}.jpg" alt="미미브로우샵 실제 고객 후기 ${n}" loading="lazy"></figure>`).join('');
    const step=d=>{const w=sl.querySelector('figure').offsetWidth+16;sl.scrollBy({left:d*w,behavior:'smooth'})};
    $('#prev').addEventListener('click',()=>step(-1));
    $('#next').addEventListener('click',()=>step(1));
    sl.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'){e.preventDefault();step(-1)}if(e.key==='ArrowRight'){e.preventDefault();step(1)}});
  }

  /* 여성/남성 토글 */
  const sw=$('#sex');
  if(sw)sw.addEventListener('click',()=>{
    const m=sw.getAttribute('aria-checked')!=='true';
    sw.setAttribute('aria-checked',m);
    $('#bn').textContent=m?'남성 눈썹문신':'여성 눈썹문신';
    $('#bo').textContent=m?'190,000원':'170,000원';
    $('#bp').textContent=m?'152,000원':'136,000원';
    $('#lf').classList.toggle('on',!m);$('#lm').classList.toggle('on',m);
  });

  /* 플로팅 예약 버튼 + 등장 애니메이션 */
  const hero=$('#hero'),side=$('#side'),bar=$('#bar'),totop=$('#totop');
  let pastHero=false,nearEnd=false;
  const sync=()=>{side.classList.toggle('show',pastHero);side.classList.toggle('dim',nearEnd);bar.classList.toggle('show',pastHero);totop.classList.toggle('show',pastHero)};
  if('IntersectionObserver' in window){
    new IntersectionObserver(([e])=>{pastHero=!e.isIntersecting&&e.boundingClientRect.top<0;sync()},{threshold:0}).observe(hero);
    const vis=new Set();
    const cio=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));nearEnd=vis.size>0;sync()},{threshold:.25});
    $$('#contact, footer').forEach(el=>cio.observe(el));
    document.documentElement.classList.add('js');
    const rio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}}),{threshold:.1,rootMargin:'0px 0px -40px 0px'});
    $$('.rv').forEach(el=>rio.observe(el));
  }else{pastHero=true;sync()}

  /* 메타 픽셀 연결 자리: 픽셀 설치 후 아래 주석을 해제하면 예약 버튼 클릭이 Contact 이벤트로 기록됩니다.
  document.addEventListener('click',e=>{const a=e.target.closest('[data-track]');if(!a||typeof fbq!=='function')return;
    const k=a.dataset.track;if(['kakao','naver','call'].includes(k))fbq('track','Contact',{method:k});});
  */
}
