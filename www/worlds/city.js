// ROADVERSE module: World 1, area 1 "City Streets" (stage data and scenery only)
window.RV_CITY={
 // w: half road width, traffic/chicane/barrel: metres between obstacles, first: must finish 1st
 stages:[
  {en:'Start of the Road',ar:'بداية الطريق',de:'A straight asphalt road to learn the controls.',da:'طريق أسفلت مستقيم تتعرف فيه على التحكم.',len:800,w:11,barrel:140,level:1},
  {en:'Narrow Streets',ar:'الشوارع الضيقة',de:'Squeeze between the city buildings.',da:'عدي بين مباني المدينة.',len:900,w:6,barrel:75,level:1},
  {en:'Danger Bends',ar:'منعطف الخطر',de:'Weave through one bend after another.',da:'منعطفات ورا بعض محتاجة تحكم.',len:1000,w:9,chicane:55,level:2},
  {en:'Traffic',ar:'حركة المرور',de:'Dodge the moving cars.',da:'فادي العربيات اللي ماشية.',len:1100,w:11,traffic:38,level:2},
  {en:'Crowded Road',ar:'الطريق المزدحم',de:'More cars and road blocks.',da:'عربيات وعوائق أكتر.',len:1200,w:11,traffic:30,barrel:100,level:3},
  {en:'Industrial Zone',ar:'المنطقة الصناعية',de:'Past factories and warehouses.',da:'جنب المصانع والمخازن.',len:1200,w:10,barrel:40,theme:'factory',level:3},
  {en:'City Bridge',ar:'جسر المدينة',de:'A high road with bends over the river.',da:'طريق مرتفع فوق النهر وفيه منعطفات.',len:1200,w:8,chicane:80,theme:'bridge',level:3},
  {en:'Speed Race',ar:'سباق السرعة',de:'A long road. Beat all three cars.',da:'طريق طويل، واسبق التلات عربيات.',len:1800,w:11,barrel:220,first:true,level:4},
  {en:'Night Streets',ar:'شوارع الليل',de:'Night driving under street lamps.',da:'سواقة بالليل تحت عواميد النور.',len:1300,w:10,traffic:55,night:true,level:4},
  {en:'City Challenge',ar:'تحدي المدينة',de:'Everything the city has, together.',da:'كل تحديات المدينة مع بعض.',len:1700,w:10,traffic:65,chicane:130,barrel:110,night:true,level:5}],
 // K: helpers from the game. box/cyl add static pieces that get merged for speed
 scenery(K,S){
  const L=S.len,W=S.w;
  K.box('asphalt',0,.02,-L/2,W*2+1,.1,L+260);
  for(let d=0;d<L+80;d+=12){K.box('paint',-W/3,.09,-d,.25,.04,5);K.box('paint',W/3,.09,-d,.25,.04,5)}
  for(const s of[-1,1]){K.box('paint',s*(W-.3),.09,-L/2,.25,.04,L+200);
   if(S.theme=='bridge'){K.box('steel',s*(W+.8),.9,-L/2,.35,.3,L+200);for(let d=0;d<L+80;d+=7)K.box('steel',s*(W+.8),.45,-d,.3,.9,.3);
    for(let d=40;d<L;d+=130)K.box('red',s*(W+1.6),9,-d,1.2,19,1.2)}
   else K.box('walk',s*(W+2.6),.18,-L/2,4.4,.36,L+200);
   for(let d=15;d<L+60;d+=36){K.box('steel',s*(W+1.3),3,-d,.18,6,.18);K.box('steel',s*(W+.6),6,-d,1.6,.14,.14);K.box('lamp',s*(W-.1),5.9,-d,.6,.2,.4)}}
  if(S.theme=='bridge'){K.box('water',0,-7,-L/2,200,.1,L+300);for(let d=0;d<L;d+=60)K.box('walk',0,-3.6,-d,W*2,7,4);return}
  K.box('ground',0,-.12,-L/2,130,.1,L+300);
  for(const s of[-1,1])for(let d=-20,i=0;d<L+90;d+=15,i++){const h=6+((i*7+(s>0?3:0))%9)*2.2,x=s*(W+10+(i%3));
   if(S.theme=='factory'){K.box('metal',x,3.5,-d,9,7,13);K.box('red',x,7.3,-d,9.4,.6,13.4);if(i%4==1){K.cyl('walk',x+s*6,9,-d,1.3,18);K.cyl('red',x+s*6,17,-d,1.45,1.6)}}
   else K.box('house'+(i%3),x,h/2,-d,9,h,12)}
 }
};
