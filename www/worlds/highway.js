// ROADVERSE module: World 1, area 2 "Highway Rush" (stages 11-20)
(()=>{const C=window.RV_CITY,city=C.scenery;
// lanes/traffic/chicane/barrel: metres between obstacles; hill: road rises and falls
C.stages.push(
 {en:'The Highway',ar:'الطريق السريع',de:'A wide road and higher speed.',da:'طريق واسع وسرعة أعلى.',len:1700,w:12.5,traffic:80,fast:1,level:2},
 {en:'Between Trucks',ar:'بين الشاحنات',de:'Slip between the moving trucks.',da:'عدي بين الشاحنات اللي ماشية.',len:1600,w:12,traffic:55,trucks:1,level:3},
 {en:'Change Lanes',ar:'تغيير المسارات',de:'Only one lane is open. Switch fast.',da:'حارة واحدة بس مفتوحة، غيّر بسرعة.',len:1600,w:12,lanes:75,fast:1,level:3},
 {en:'The Slope',ar:'المنحدر',de:'A road that climbs and drops.',da:'طريق طالع ونازل.',len:1600,w:11,traffic:70,hill:3.2,level:3},
 {en:'Speed Bridge',ar:'جسر السرعة',de:'A long fast bridge.',da:'جسر طويل وسريع.',len:2200,w:10,traffic:75,theme:'bridge',fast:1,level:3},
 {en:'Heavy Traffic',ar:'المرور الكثيف',de:'Many cars at different speeds.',da:'عربيات كتير بسرعات مختلفة.',len:1700,w:12.5,traffic:24,level:4},
 {en:'Sunset Road',ar:'طريق الغروب',de:'Drive into the sunset.',da:'سواقة وقت الغروب.',len:1800,w:12,traffic:45,barrel:150,sky:0xf2784b,level:4},
 {en:'Sharp Turn',ar:'الانعطاف الحاد',de:'Tight bends. Use the brake.',da:'منعطفات حادة، استخدم الفرامل.',len:1500,w:10,chicane:44,level:4},
 {en:'Out of the Jam',ar:'الهروب من الزحام',de:'Reach the end without touching anything.',da:'وصل للآخر من غير ما تخبط.',len:1300,w:12.5,traffic:36,f:['N'],level:5},
 {en:'Highway Master',ar:'سيد الطريق السريع',de:'Beat the boss on the longest road.',da:'اكسب الزعيم على أطول طريق.',len:2800,w:12,traffic:60,lanes:260,fast:1,f:['B','h'],sky:0x20243c,night:1,level:5});
C.scenery=(K,S)=>{if(!S.fast&&!S.trucks&&!S.lanes&&!S.hill&&C.stages.indexOf(C.stages.find(s=>s.en==S.en))<10)return city(K,S);
 const L=S.len,W=S.w,bridge=S.theme=='bridge';
 K.box('asphalt',0,.02,-L/2,W*2+1,.1,L+260);
 for(let d=0;d<L+80;d+=10){K.box('paint',-W/3,.09,-d,.25,.04,4.5);K.box('paint',W/3,.09,-d,.25,.04,4.5)}
 for(const s of[-1,1]){K.box('paint',s*(W-.3),.09,-L/2,.25,.04,L+200);K.box('steel',s*(W+.7),.8,-L/2,.25,.35,L+200);
  for(let d=0;d<L+80;d+=6)K.box('steel',s*(W+.7),.4,-d,.2,.8,.2);
  for(let d=30;d<L+60;d+=54){K.box('steel',s*(W+1.4),4,-d,.22,8,.22);K.box('steel',s*(W+.6),8,-d,1.8,.16,.16);K.box('lamp',s*(W-.2),7.9,-d,.7,.22,.45)}}
 for(let d=200;d<L-60;d+=320){for(const s of[-1,1])K.box('metal',s*(W+1.2),4,-d,.5,8,.5);K.box('sign',0,8.4,-d,W*2+2.4,1.7,.25)}
 if(bridge){K.box('water',0,-9,-L/2,220,.1,L+300);for(let d=0;d<L;d+=60)K.box('walk',0,-4.6,-d,W*1.6,9,4);return}
 K.box('ground',0,-.12,-L/2,150,.1,L+300);
 for(const s of[-1,1])for(let d=10,i=0;d<L+90;d+=34,i++){const x=s*(W+12+(i*5+(s>0?2:0))%11);K.cyl('walk',x,1.4,-d,.3,2.8);K.cyl('tree',x,4,-d,1.5+i%3*.4,3.2);
  if(i%5==2)K.box('house'+(i%3),s*(W+34),7,-d,11,14,16)}}
})();
