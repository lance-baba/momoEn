// Each story is sampled directly at dialogue time, including during a seek.
window.momoScene=function(h,id){
 var T=h.T,R=h.root,G=h.group,B=h.ball,Q=h.box,S=h.shade,P=h.prop,
     sin=Math.sin,cos=Math.cos,pi=Math.PI,u,i,j,red=0xed4452,gold=0xffb122,
     milk=0xfff3d4,teal=0x1daaa5,wood=0xb56a42,navy=0x34466d;
 function go(a,b){return h.ease((u-a)/(b-a))}
 function pulse(a,b){return sin(pi*go(a,b))}
 function path(k){
  var x=k[1];
  for(var l=2;l<k.length;l+=2)x+=(k[l+1]-k[l-1])*go(k[l-2],k[l]);
  return x
 }
 function pop(g,s){g.visible=s>.001;g.scale.setScalar(Math.max(.001,s))}
 function friend(kind,s){
  var m=h.animal(R,kind,0,0,0,s),sh=S(R,0,.023,0,s,.64*s);
  function act(x,z,y,turn,run,q){
   var step=sin(17*u)*run;
   q.walk=step;q.wiggle=.22*sin(7*u)+step*.42;
   if(q.blink==null)q.blink=Math.pow(Math.max(0,cos(4.7*u+x)),90);
   q.tilt=(q.tilt||0)+.04*sin(5*u+x);
   m.pose(q);m.rotation.y=turn;
   m.position.set(x,y+.12*Math.abs(step)+.014*(1+sin(7*u+x)),z);
   sh.position.set(x,.025,z)
  }
  act.m=m;return act
 }
 function meadow(){
  h.sky(0x54c8f9,0xfff7ce,0xb9e676);
  for(i=-4;i<=4;i++){
   B(R,i%2?0x84d693:0x67c596,i*2.9,-.26,-6.5,3,1.7+.46*sin(i*4),2);
   P('bush',R,i*2.5,0,-3.85,.86+.12*sin(i));
   if(i%2)P('cloud',R,i*2.5,3.1+.48*sin(i),-5,.86);
   P('flower',R,i*2.22,0,-2.25,.55,i%2?milk:gold)
  }
 }
 function room(c,f){
  h.sky(c,c,f);Q(R,c,0,5,-3.2,40,10,.2);
  Q(R,milk,0,.18,-3,40,.36,.16,.04);
  for(i=0;i<9;i++)Q(R,wood,0,.004,i-2.8,40,.006,.015)
 }
 function marks(c){
  var g=G(R);
  for(var l=-1;l<=1;l++)Q(g,c,l*.29,.39-.08*Math.abs(l),0,.093,.38,.09,.043).rotation.z=-l*.72;
  return g
 }
 if(+id===32){
  room(0x93d8cf,0xffd699);
  P('window',R,-2.24,1.64,-2.95,.88);P('rug',R,0,0,.48,1.35);
  Q(R,milk,1.6,1.94,-2.85,3.19,4.09,.33,.14);
  Q(R,0x438883,1.6,1.82,-2.65,2.78,3.73,.08,.05);
  var door=G(R,2.99,0,-2.54),knock=marks(gold),shock=marks(red);
  Q(door,wood,-1.39,1.85,0,2.78,3.7,.18,.08);
  for(i=0;i<2;i++)Q(door,0xe49551,-1.39,.93+1.82*i,.09,2.38,1.48,.09,.09);
  B(door,gold,-2.38,1.75,.26,.175);
  var cat=friend('cat',1),dog=friend('dog',1),carton=P('box',R,0,0,0,1),
    lid=G(carton,0,1.15,-.8),toy=P('ball',R,0,0,0,1.26,red),train=P('train',R,0,0,0,.53),
    ts=S(R,0,.07,0,.63,.44),rs=S(R,0,.07,0,1,.45);
  Q(lid,0xf4a542,0,.06,.8,2.07,.15,1.66,.04);
  Q(lid,milk,0,.138,.8,.29,.02,1.63);
  return function(n,t){
   u=n+t;
   var open=go(1.43,2.19),enter=go(2,3),heave=pulse(4,5.1),close=go(11,11.86),
    fly=go(5,5.96),find=go(8.16,8.84),answer=pulse(10,11),board=go(10,11),ride=1.22*go(11,12),push=go(3.92,4.7)-go(5,5.55)+close;
   h.view(.52*(1-enter),1.85-.56*enter,0,7.5-1.37*enter,14+5*enter);
   door.rotation.y=1.53*open+.03*sin(31*u)*pulse(0,1);
   knock.position.set(.58,1.94,-2.05);pop(knock,pulse(.03,.93)*(1+.26*sin(25*u)));
   dog.m.visible=u>=1.51;
   dog(1.56+.22*enter-.32*push,-2.12+2.17*enter,.2*pulse(5,5.53),-.63*enter,pulse(2,3),
    {reach:.43*push+.37*(1-enter),wave:.68*pulse(3,4)+.81*pulse(8,9),tilt:-.25*pulse(7,8)});
   cat(-1.81+.45*push+.53*pulse(1,2.23),.1,.42*pulse(5.04,5.71),.68-.34*answer,pulse(1,2.23),
    {tilt:-.32*pulse(1,2)-.34*pulse(6,7),reach:.47*push+.88*pulse(5,6),wave:.78*answer,look:.32*pulse(7,8)});
   cat.m.head.rotation.x=.41*pulse(6,7)-.4*pulse(5,5.81);
   carton.visible=u>=1.55;carton.position.set(1.46*(1-enter)-.09*heave,.4*(1-enter)+.06,-1.35+2.14*enter);
   carton.rotation.z=.07*heave*sin(19*u);
   lid.rotation.x=-1.89*(go(4.28,5.07)-close);
   toy.visible=u>=5;ts.visible=u>=5;
   toy.position.set(1.61*fly-2.93*board+ride,1.16-.99*fly+2.04*sin(pi*fly)+.39*pulse(5.96,6.39)+1.35*answer+1.3*board,.87+1.05*fly+.05*board);
   toy.rotation.y=fly*9+answer*5;ts.position.x=toy.position.x;ts.position.z=toy.position.z;
   shock.position.set(-1.9,2.54,.1);pop(shock,pulse(6,7));
   train.visible=u>=8.16;rs.visible=u>=8.7;
   train.position.set(-.87*find+ride,.48-.39*find+2.02*sin(pi*find),.8+1.17*find);
   train.rotation.z=.22*sin(pi*find);rs.position.set(-1.41,.07,1.97)
  }
 }
 if(+id===34){
  meadow();
  P('tree',R,-2.5,0,-1.34,1.31);P('tree',R,4.4,0,-2.45,1.21);
  var pig=friend('pig',.91),wool=friend('sheep',.84),sock=G(R,-2.62,0,.46),
    coat=G(R,2.52,2.54,.56),glow=marks(gold),laugh=marks(red),digits=[];
  S(sock,0,.012,0,.81,.46);
  Q(sock,red,0,.72,0,.73,1.39,.41,.19);
  Q(sock,milk,0,1.37,0,.85,.32,.45,.09);
  Q(sock,red,-.29,.29,0,1.29,.57,.55,.27);
  B(sock,milk,-.8,.29,0,.32,.282,.28);
  Q(sock,gold,0,.99,0,.74,.135,.42,.06);
  h.tube(R,wood,2.52,1.38,-.91,.063,.092,2.76);
  Q(R,wood,2.52,2.59,-.13,.11,.11,1.74,.04);
  B(R,gold,2.52,2.62,.67,.134);
  Q(coat,teal,0,-1.22,0,1.74,2.29,.5,.23);
  Q(coat,navy,0,-1.31,.25,.04,2,.02);
  for(i=-1;i<=1;i+=2){
   Q(coat,teal,i*.93,-.91,.03,.5,1.48,.46,.2).rotation.z=i*.31;
   Q(coat,milk,.35*i,-.34,.29,.72,.29,.13,.08).rotation.z=i*.59;
   Q(coat,0x028785,.49*i,-1.77,.24,.48,.39,.09,.07)
  }
  for(i=0;i<4;i++)B(coat,gold,0,-.72-i*.4,.29,.086);
  for(i=1;i<=5;i++)digits.push(h.label(R,''+i,0,0,0,.61,.62,navy,milk));
  return function(n,t){
   u=n+t;
   var hide=go(2,2.95),seek=go(3.06,4.66),cross=go(5.42,7.72),peek=pulse(4,5.27),
    giggle=pulse(8,9)*sin(25*u),found=go(8.79,9.55),flee=go(11,12),
    count=go(.9,1.15)-go(2.88,3.12),swap=go(9.96,10.23),x=-.92-1.63*seek+3.17*cross-.92*found-3.11*flee;
   h.view(-1.5*(seek-cross)+1.43*(cross-flee),1.77,0,8.65-2.5*(seek-cross)-1.65*(cross-flee),12);
   pig(x,.97-.47*seek-1.32*peek+.54*cross-1.69*flee,.35*pulse(9,9.5),
    .42-.42*count-1.16*pulse(3,4.27)+.65*pulse(5.45,7.91)-1.55*flee,
    pulse(3,4.63)+pulse(5.42,7.72)+pulse(11,12),
    {blink:count,tilt:.27*peek-.25*pulse(7,8),wave:.94*pulse(9,10),reach:.6*pulse(5,6)});
   wool(1.14+1.38*hide-.93*found,-.12-.35*hide+.89*found,.11*Math.abs(giggle)+.44*pulse(8.94,9.64),
    -.44+.44*swap+1.39*pulse(2,3),pulse(2,3)+pulse(9,9.55),{blink:swap,wave:pulse(9,10)});
   for(j=0;j<2;j++){
    var s=j*2-1;
    pig.m.paws[j].position.lerp(new T.Vector3(.34*s,1.56,.78),count);
    wool.m.paws[j].position.lerp(new T.Vector3(.34*s,1.56,.78),swap)
   }
   for(j=0;j<5;j++){
    digits[j].position.set(count?x:1.31,2.71,.91);
    pop(digits[j],pulse(1+j*.2,1.23+j*.2)+pulse(10.13+j*.31,10.49+j*.31))
   }
   sock.scale.setScalar(.6);sock.rotation.z=.54*peek;
   coat.rotation.z=.085*sin(20*u)*pulse(6,7)+.085*giggle+.28*found;
   glow.position.set(2.2,2.6,.8);pop(glow,pulse(6,7));
   laugh.position.set(1.73,2.53,.9);pop(laugh,(1+.18*giggle)*pulse(8,9))
  }
 }
 if(+id===38){
  meadow();
  P('tree',R,-7,0,-2,1.26);P('tree',R,7,0,-1.95,1.36);
  P('chair',R,0,0,-.18,1.08,0x388cd0).rotation.y=-.38;
  S(R,0,.016,0,1.2,.78);
  var bun=friend('bunny',.86),sheep=friend('sheep',.9),basket=G(R),pillow=G(R,6.1,.23,1.34);
  Q(pillow,milk,0,0,0,1.41,.44,1.08,.219);
  Q(pillow,0x6199ef,0,0,0,1.14,.46,1.11,.22);
  pillow.rotation.y=.38;
  Q(basket,wood,0,.26,0,1.27,.52,.81,.14);
  Q(basket,gold,0,.48,0,1.32,.13,.86,.055);
  h.mesh(basket,new T.TorusGeometry(.55,.053,8,28,pi),wood,0,.46,-.24);
  var lunch=[P('apple',R,0,0,0,.58),P('apple',R,0,0,0,.58,0xaad642)],leaves=[];
  for(i=0;i<12;i++)leaves.push(B(R,i%3?0x60a92b:gold,0,0,0,.19,.064,.047));
  // Duplicated seam vertices keep the woven checks crisp while the surface bends.
  var cloth=new T.BufferGeometry(),coords=[],colors=[],indices=[],nx=36,nz=24;
  for(i=0;i<nx;i++)for(j=0;j<nz;j++){
   var c=new T.Color(!i||!j||i===nx-1||j===nz-1?0xbf264c:
    [milk,0xff9390,red][Math.floor(i/3)%2+Math.floor(j/3)%2]),k=coords.length/3;
   indices.push(k,k+2,k+1,k+1,k+2,k+3);
   for(var l=0;l<4;l++){coords.push(0,0,0);colors.push(c.r,c.g,c.b)}
  }
  cloth.setIndex(indices);cloth.setAttribute('position',new T.Float32BufferAttribute(coords,3));
  cloth.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  h.mesh(R,cloth,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})).frustumCulled=false;
  var shadow=S(R,0,.019,.57,2,1.3);
  return function(n,t){
   u=n+t;
   var spread=go(1,1.97),wind=go(2,2.81)-go(6,6.94),land=go(5.95,6.95),
    x=path([0,-3,1,-3,2,-4,3,-3.24,3.94,-1.64,5,1.35,6,3.26,7,4]),
    y=path([1,.68,2,.052,3,2.42,4,3.13,4.6,3.73,5.5,2.96,6,2.49,7,.052]),
    left=go(7.18,7.83)-go(9,9.58),right=go(8.16,8.79)-go(9,9.58),
    sit=go(9.08,9.87),gust=pulse(9.98,11.21),eat=go(11.09,11.83),
    bx=path([2.73,-5.48,3.76,-3.58,5.15,-2.83,6.17,.92,7.18,1.99,9,1.99,9.89,2.67]),
    sx=path([2.8,-2.49,4.8,-1.29,5.47,.24,6.08,1.79,7.99,6.01,9,6.01,9.89,5.33]),
    sz=-.78+2.35*(go(4.56,5.27)-go(5.62,6.41))-.5*(go(6.28,6.87)-go(7.54,8.06)),
    reach=pulse(3,4.1),run=go(2.69,3.19)-go(6.77,7.25);
   h.view(-4+8*go(2.96,6.94),1.32+.81*wind,0,7.56+1.85*wind-1.4*sit,24-10*wind+4*sit);
   bun(bx,-.8,.73*reach-.12*sit,.51+.42*run,run,
    {wave:.93*reach+.28*left+.54*pulse(0,1),tilt:.17*gust,hug:.62*eat});
   sheep(sx,sz,-.12*sit,-.48+1.47*(go(2.08,3.1)-go(7.48,8.21)),
    go(2.93,3.54)-go(7.71,8.06),{reach:.31*(1-spread+right),tilt:-.17*gust,hug:.62*eat});
   bun.m.head.rotation.x=-.45*wind+.4*pulse(7,8);
   sheep.m.head.rotation.x=-.46*wind+.34*pulse(8,9);
   for(j=0;j<2;j++){
    var pet=j?sheep.m:bun.m;
    pet.feet[0].position.z=pet.feet[1].position.z=.19+.46*sit;
    pet.feet[0].position.y+=.09*sit;pet.feet[1].position.y+=.09*sit
   }
   basket.position.set(bx-.45+.94*sit,.04+.54*run+.07*sin(17*u)*run,.34-.79*run+.74*sit);
   for(j=0;j<2;j++){
    var pack=pulse(.02+j*.45,.56+j*.43);
    lunch[j].position.set(basket.position.x+(j?.28:-.28)+pack*.64+eat*(j?1.77:-.36),
     basket.position.y+.39+.96*pack+eat*.34,basket.position.z+.14-1.33*eat)
   }
   shadow.position.x=x;shadow.scale.x=.61+1.35*spread;
   for(i=0;i<nx;i++)for(j=0;j<nz;j++)for(var d=0;d<4;d++){
    var a=(i+d%2)/nx,b=(j+(d>>1))/nz,A=a*2-1,D=b*2-1,
     wave=sin(7*a+3*b-10*u),lift=Math.pow(1-b,2)*(left*Math.pow(1-a,3)+right*Math.pow(a,3)),
     fold=(1-spread)*sin(17*a),edge=gust*.12*b*b*(1+.77*wave);
    cloth.attributes.position.setXYZ((i*nz+j)*4+d,
     x+A*(.46+1.29*spread-.19*wind)+.09*wind*sin(7*u+D*3),
     y+.21*fold+wind*(.29*wave-.47*D+.28*A*cos(5*u))+.83*lift+edge,
     .63+D*(1.23-.19*wind)+.13*fold+.21*lift)
   }
   cloth.attributes.position.needsUpdate=true;cloth.computeVertexNormals();
   for(i=0;i<leaves.length;i++){
    var v=(.618*i+u*.81)%1,g=leaves[i];
    g.visible=wind+gust>.01;
    g.position.set(x+11*v-5.5,.64+i%4*.73+.38*sin(11*v+i),i%3-1.06);
    g.rotation.set(8*u+i,0,.63*cos(10*v+i))
   }
  }
 }
 // At bedtime, the cloud above Chick alternates between the two dream objects.
 room(0x586798,0xbd8494);
 var chick=friend('chick',.72),bird=friend('bird',.9),book=G(R),
  dream=G(R,-1.58,3.52,-.64),brush=G(dream),clock=G(dream),rain=[],tap=marks(gold),
  marble=P('ball',R,0,0,0,.92,red),under=S(R,0,.027,0,.52,.34);
 chick.m.children.forEach(function(o){if(o.isGroup&&o!==chick.m.head)o.visible=false});
 P('bed',R,-1.74,0,.02,.96);
 Q(R,0x5781dc,-1.21,1.24,.06,2.76,.76,1.91,.31);
 Q(R,0x95d8ff,-2.35,1.27,.04,.42,.81,1.93,.16);
 for(i=0;i<4;i++)B(R,milk,-2+i*.58,1.18,1.007,.096,.096,.031);
 Q(R,milk,2.13,2.79,-2.79,3.42,2.91,.22,.11);
 Q(R,0x263666,2.13,2.79,-2.65,3.18,2.68,.09);
 B(R,0xffdb78,2.78,3.54,-2.55,.39,.39,.049);
 B(R,0x263666,2.64,3.65,-2.49,.34,.34,.042);
 for(i=0;i<27;i++)rain.push(B(R,0x84ddff,0,0,-2.43,.022,.103,.022));
 Q(R,milk,2.13,2.79,-2.36,.098,2.78,.126);
 Q(R,milk,2.13,2.79,-2.36,3.24,.098,.126);
 Q(R,wood,2.13,1.38,-2.42,3.69,.18,.69,.06);
 for(i=-1;i<=1;i+=2){
  var page=G(book);page.rotation.y=-.46*i;
  Q(page,teal,.34*i,0,0,.68,.83,.1,.04);
  Q(page,milk,.34*i,0,-.07,.64,.74,.08,.03);
  B(page,gold,.34*i,0,.059,.15,.15,.015)
 }
 B(dream,milk,0,0,0,1.81,.85,.32);
 for(i=-1;i<=1;i++)B(dream,milk,i*.97,.24,-.03,.82,.83,.29);
 B(dream,milk,-.79,-.84,0,.2);B(dream,milk,-1.04,-1.16,0,.114);
 Q(brush,red,-.36,0,0,1.38,.28,.25,.13);
 Q(brush,red,.56,0,0,1.12,.59,.3,.14);
 for(i=0;i<6;i++)Q(brush,navy,.16+i*.157,.39,0,.087,.46,.17,.043);
 P('clock',clock,0,-.65,0,1,red);
 return function(n,t){
  u=n+t;
  var sleep=go(0,.92)-.56*go(8,8.64)+.56*go(10.79,11.73),hear=pulse(2,3)+pulse(6,7),
   walk=go(8.58,9.57),x=2.08-1.29*walk,read=1-go(2,2.81),
   first=go(2.88,3.21)-go(3.82,4.16),second=go(4.9,5.21)-go(5.8,6.14),
   bye=go(9.91,10.23)-go(10.79,11.21),roll=path([4,4.59,5,.78,6,.78,7,3.39,8,1.3]);
  h.view(0,2.02,0,8.42,11);
  chick(-1.79,.09,1.26,-.01,0,{blink:sleep,tilt:.1*sin(4*u)});
  chick.m.rotation.z=.99+.17*sleep;
  for(j=0;j<2;j++){chick.m.feet[j].visible=false;chick.m.paws[j].visible=false}
  chick.m.eyes[1].scale.y=1-.93*go(.07,.89);
  bird(x,-1.03+1.72*walk,0,-.28-.73*walk+.58*hear,pulse(8.58,9.57),
    {hug:.87*read,wave:.84*pulse(9,10),tilt:.28*hear});
  bird.m.head.rotation.x=.29*read-.23*hear;
  book.position.set(x+.82*(1-read)-.19*read,.54+.52*read,-.23+walk*1.26);
  book.rotation.set(-.49*read,read*.32,1.48*(1-read));
  for(i=0;i<rain.length;i++){
   var v=(i*.371+u*1.24)%1;
   rain[i].visible=u>=2;
   rain[i].position.set(.81+i%9*.354-.17*v,4.01-2.44*v,-2.43);
   rain[i].rotation.z=-.13
  }
  tap.position.set(1.22,3.09,-2.17);pop(tap,(pulse(2,3)+pulse(7,7.76))*(1+.27*sin(27*u)));
  marble.position.set(roll,.03,1.43);marble.rotation.y=roll*3;under.position.set(roll,.03,1.43);
  pop(dream,first+second+bye);
  pop(brush,first+.65*bye);brush.position.set(-.76*bye,.03+.13*sin(11*u),.61);brush.rotation.z=.38+.22*sin(12*u);
  pop(clock,second+.87*bye);clock.position.set(second*(.94-1.88*go(5,6))+.74*bye,.06,.62);
  clock.rotation.z=pi*2*go(5,6)
 }
};
