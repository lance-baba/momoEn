// Bluebird, from the closet to the spring festival
window.momoScene=function(h,id){
 var T=h.T,R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,P=h.prop,L=h.label,
     sin=Math.sin,cos=Math.cos,pi=Math.PI,e=h.ease,i,j,k,d=+id-597,
     milk=0xfff6dc,ink=0x283454,blue=0x1767d5,sky=0x52c8ff,red=0xf04c43,
     gold=0xffbd22,wood=0xb8713d,green=0x25a277,out=d===2||d>=6;
 function size(o,a){o.visible=a>.001;o.scale.setScalar(Math.max(.001,a))}
 function face(p,c,xy,z){
  var s=new T.Shape();s.moveTo(xy[0],xy[1]);
  for(var a=2;a<xy.length;a+=2)s.lineTo(xy[a],xy[a+1]);
  return h.mesh(p,new T.ShapeGeometry(s),new T.MeshLambertMaterial({color:c,side:T.DoubleSide}),0,0,z)
 }
 var nora=h.kid(true),pop=h.kid(false),rosa=d>=4?h.kid(true):null;
 nora.model.scale.setScalar(.8);
 function elder(f,woman){
  f.model.traverse(function(o){
   if(!o.material||!o.material.color)return;
   var c=o.material.color.getHex();
   if(c===(woman?0x492b39:0x833d27)||c===0xff414b)o.material=new T.MeshLambertMaterial({color:woman?0xaea2b2:0xe1e5ef});
   if(c===(woman?0xffb41c:0x4285e8))o.material=new T.MeshLambertMaterial({color:woman?red:green})
  });
  var glasses=G(f.head,0,0,.81);
  Q(glasses,ink,0,.04,0,.2,.046,.04);
  for(var a=-1;a<=1;a+=2){
   h.ring(glasses,ink,a*.29,0,0,.209,.029);
   if(!woman)B(f.head,0xe1e5ef,a*.128,-.136,.789,.162,.066,.05).rotation.z=-.23*a
  }
  return glasses
 }
 var specs=elder(pop,false);if(rosa)elder(rosa,true);
 var kite=G(R),front=G(kite),back=G(kite),tails=[],holes=[],patch=[];
 // Swept wings with scalloped tips, paper feathers and flexible cloth streamers.
 for(i=-1;i<=1;i+=2){
  var wing=G(kite);wing.scale.x=i;
  face(wing,blue,[0,.23,1.66,.74,1.45,.24,1.21,.28,1.13,-.08,.9,.05,.77,-.28,0,-.44],0);
  face(wing,0x259fe9,[0,.26,1.65,.74,1.3,.32,.94,.26,.71,-.07,0,-.31],.011);
  for(j=0;j<3;j++)B(wing,sky,.51+.293*j,.093+.121*j,.025,.087,.222,.013).rotation.z=-.94;
  B(front,ink,i*.164,.47,.171,.055,.077,.029);
  B(front,milk,i*.178,.493,.197,.018);
  var cloth=new T.PlaneGeometry(.14,1,1,16);
  var strip=h.mesh(kite,cloth,new T.MeshLambertMaterial({color:i<0?blue:0x109cee,side:T.DoubleSide}));
  strip.frustumCulled=false;tails.push(cloth.attributes.position)
 }
 B(kite,blue,0,0,0,.36,.61,.092);
 B(front,milk,0,-.092,.08,.26,.4,.065);
 B(front,sky,0,.435,.05,.361,.335,.157);
 face(front,gold,[-.138,.386,0,.2,.138,.386],.211);
 for(i=0;i<4;i++){
  var x=i===3?-.87:.64+.28*i,y=i===3?.14:.083+.099*i;
  holes.push(B(front,0xffffdd,x,y,.048,.079,.079,.013));
  patch.push(B(front,0x92f9ef,x,y,.065,.109,.234,.021));
  patch[i].rotation.z=i===3?-.58:.58;
 }
 back.rotation.y=pi;
 Q(back,milk,0,.01,.13,2.04,.78,.038,.032);
 L(back,'Grandpa   +   Rosa',0,.208,.16,1.9,.24,milk,ink);
 var club=L(back,'Made at the Blue Door Club',0,0,.16,1.94,.159,milk,ink),
     name=L(back,'Nora',0,-.222,.16,.73,.26,milk,blue);
 var table,door,chip,storm,sun,leaves=[],box,pack,calendar,lamp,tools,phone,
     paper,star,bag,brush,toys,form,mic,pencil,friend,kids=[],festival,drawer;
 if(out){
  h.sky(0x60ccff,0xfff2c3,0xb2df79);
  sun=B(R,0xffdc51,3,4,-5,.51);
  for(i=-3;i<=3;i++)B(R,i%2?0x83c779:0x64bc8e,i*2.9,-.37,-6,2.45,1.55+.33*cos(i*3),1.4);
  P('cloud',R,-2.8,3.43,-5,.75);
  P('tree',R,-3.94,0,-3,.84);
  P('flower',R,3.61,0,.54,.78);P('flower',R,-3.5,0,1,.52);
  for(i=0;i<4;i++)leaves.push(B(R,i%2?gold:0x369354,0,0,0,.177,.084,.046))
 }else{
  h.sky(0xffd797,0xffefce,0xf5c790);
  Q(R,0x97d9d3,0,3,-3.6,40,8,.18);Q(R,milk,0,.29,-3.44,40,.58,.13);
  P('window',R,0,1.5,-3.34,1.38);
  if(d>=4)P('shelf',R,-3.3,0,-2.7,.93);
  else P('rug',R,0,0,.35,1.55,0xf98858);
  if(d===1||d===3)table=P('table',R,0,0,.44,1);
 }
 if(d===0||d===3||d===4||d===6){
  door=G(R,0,0,-2.62);
  Q(door,wood,0,2,0,2.93,4.2,.27,.075);
  Q(door,d===4||d===6?green:blue,0,1.97,.15,2.63,3.94,.16);
  for(j=0;j<2;j++)Q(door,d===4||d===6?0x50bf83:sky,0,1+j*1.87,.24,2.18,1.53,.085,.05);
  B(door,gold,.98,1.9,.36,.15);
  chip=face(door,blue,[1.31,2.17,.95,2.48,1.07,2.64,.82,2.71,1.31,3.05],.291)
 }
 if(!d){
  box=P('box',R,0,0,1.1,1.2);
  for(i=0;i<3;i++)Q(box,[red,green,gold][i],(i-1)*.57,1.1,0,.55,.47,1.41,.18);
  pack=G(R);Q(pack,0xd68a4d,0,0,0,2.95,.68,.5,.12);
  for(i=-1;i<=1;i+=2)Q(pack,milk,i*.85,0,0,.085,.69,.51);
  calendar=G(R,0,3.52,-1.85);Q(calendar,milk,0,0,0,2.9,1.38,.1,.05);
  L(calendar,'KITE FESTIVAL',0,.446,.06,2.9,.443,red,milk);
  for(i=-3;i<=3;i++)L(calendar,''+(i+4),i*.384,-.211,.06,.31,.39,milk,ink);
  h.ring(calendar,red,1.152,-.211,.068,.25,.026);
 }
 if(d===0||d===4){
  storm=G(R,0,3.72,-.3);P('cloud',storm,0,0,0,1,0x6f7899);
  face(storm,gold,[0,.5,-.36,-.16,-.03,-.13,-.16,-.61,.36,.1,.11,.07,.38,.5],.61)
 }
 if(d===1||d===2){
  bag=G(R);Q(bag,0xe4995d,0,0,0,1.12,.81,.44,.13);
  Q(bag,blue,0,.29,0,1.14,.094,.46);
  for(i=0;i<4;i++)Q(bag,i%2?sky:blue,(i-1.5)*.216,.44,.02,.31,.53,.066).rotation.z=(1.5-i)*.31
 }
 if(d===1){
  paper=G(R,0,2.16,1.54);
  Q(paper,0xd98e51,0,0,0,1.86,1.26,.055,.06);
  tools=G(R,-1.63,1.96,1.55);
  for(i=0;i<4;i++){
   var points=[];
   for(j=0;j<10;j++){var radius=j%2?.164:.339;points.push(radius*sin(.6283*j),radius*cos(.6283*j))}
   var sticker=face(tools,[red,green,blue,gold][i],points,.12);
   if(i===3)star=sticker;else sticker.position.set(-.59+i*.44,0,.08)
  }
  var torn=face(star,0xb66c37,[-.31,.18,.27,.09,.31,-.36,-.06,-.29],-.022);
  brush=G(R);C(brush,wood,0,.55,0,.053,.062,.91);
  B(brush,milk,0,.046,0,.087,.174,.086);brush.rotation.z=-.69
 }
 if(d===3){
  lamp=P('lamp',R,1.47,1.54,.79,.88);
  var glow=new T.PointLight(0xffdd88,1,5);lamp.add(glow);glow.position.set(-.52,.91,1);
  toys=G(R,0,1.54,1);P('train',toys,.88,0,0,.54);P('boat',toys,-.89,0,0,.55);
  var bike=P('bike',R,0,0,1,.91);
  phone=Q(R,ink,0,0,0,.31,.63,.14,.071)
 }
 var reel=G(R),line=Q(R,ink,0,0,0,.019,1,.019);
 C(reel,wood,0,0,0,.089,.089,.88);C(reel,milk,0,0,0,.155,.155,.35);
 for(i=-1;i<=1;i+=2)C(reel,wood,0,i*.205,0,.19,.19,.077);
 if(d===4||d===6){
  festival=G(R);
  for(i=0;i<6;i++)B(festival,red,-2.32+.34*i,.27+.128*sin(2*i),0,.281,.24,.088);
  B(festival,red,-2.39,.351,0,.43,.34,.11);B(festival,ink,-2.55,.401,.11,.052);
  for(i=0;i<3;i++){
   var fish=G(festival,.54+i*.91,i%2?.64:.22,0);
   B(fish,gold,0,0,0,.42,.259,.081);B(fish,ink,-.19,.051,.079,.053);
   face(fish,gold,[.29,0,.58,.22,.58,-.22],0)
  }
 }
 if(d===4){
  drawer=G(R,0,.64,.49);Q(drawer,wood,0,0,0,1.65,1.24,.95,.075);
  Q(drawer,0xffba66,0,.29,.47,1.48,.464,.13);B(drawer,ink,0,.29,.57,.08)
 }
 if(d===5){
  form=G(R);Q(form,blue,0,0,0,1.54,1.77,.08,.048);
  L(form,'KITE FESTIVAL',0,.58,.06,1.42,.26,milk,red);
  for(i=0;i<3;i++)L(form,['1   Grandpa','2   Rosa','3   Nora'][i],0,.19-.39*i,.061,1.42,.36,milk,ink)
 }
 if(d===5||d===6){
  mic=G(R,.51,0,1);C(mic,ink,0,.84,0,.036,.047,1.68);B(mic,ink,0,.06,0,.31,.056,.31);
  B(mic,ink,-.073,1.74,0,.146,.195,.14);C(mic,red,-.073,1.72,0,.148,.148,.068);
  // The audience faces the speaker. Each hand can rise independently.
  for(i=0;i<(d===6?7:3);i++){
   var child=G(R,(i-(d===6?3:1))*(d===6?.98:2.62),0,2.05+.23*cos(i));
   B(child,[green,blue,gold,red][i%4],0,.274,0,.376,.342,.32);
   B(child,[0x8a4632,ink,0xc7793e][i%3],0,.767,0,.443,.415,.4);
   if(i===1)B(child,sky,0,.94,0,.461,.278,.403);
   var arm=G(child,.32,.38,0);
   C(arm,0xffb281,0,.29,0,.081,.085,.58);B(arm,0xffb281,0,.61,0,.129);
   kids.push(arm)
  }
 }
 if(d===7){
  pencil=P('pencil',R,0,0,0,.66);pencil.rotation.z=-2.51;
  friend=front.clone();R.add(friend);
  friend.traverse(function(o){if(o.material&&o.material.color.getHex()===sky)o.material=new T.MeshLambertMaterial({color:gold})});
  // Wings belong to the frame, shared by front and back.
  for(i=0;i<2;i++)friend.add(kite.children[2+i*2].clone())
 }
 var speech=['000201220012','011101120010','000001200010','000120001313','000033200030','331113010110','00200110000','003002000011'];
 return function(n,t){
  var u=n+t,speak=+speech[d][n],pulse=sin(pi*t),wave=sin(5*u),fly=0,wind=.08,
      a=-2.32,b=2.32,c=-2.65,z=.05,v=.05,w=.05,
      X=0,Y=2.11,Z=1.21,S=.94,roll=0,flip=0,flat=0,spread=0,
      rx=-1.66,ry=1.21,rz=.81,show=true,zoom=0,walk=0,shake=0,boost=0;
  function at(start,len){return e((u-start)/(len||.6))}
  function during(start,end){return at(start,.37)-at(end,.37)}
  if(rosa)rosa.model.visible=true;
  reel.visible=line.visible=false;
  if(door){door.visible=false;chip.visible=d===4||d===6}
  if(!d){
   var open=at(2,.77),raise=at(1,.75);
   box.visible=n<3;pack.visible=n<3;door.visible=n<3;
   pack.position.set(0,.72+1.34*raise-1.35*open,.4+raise);size(pack,1-open);
   specs.visible=n>=3;specs.position.y=.83*(1-at(3));
   calendar.visible=n===9;storm.visible=n===7;storm.position.x=.4*wave;
   flip=at(4)-at(6);zoom=during(4,5.82);
   Y=1.68+.56*open+.7*during(10,11.17);S=open;
   reel.visible=n===8;rx=.12;ry=3.62;
  }else if(d===1){
   var test=at(4),pull=at(5),lay=at(11),offer=at(3);
   tools.visible=n>=2&&n<=6;paper.visible=n>=3&&n<=6;
   paper.position.x=1.77*(1-offer);
   star.position.set(.07+1.56*test-.22*pull,.68-.48*test+.73*pull,.125+.18*pull);
   star.rotation.z=.39*pull;torn.visible=n===5||n===6;
   bag.visible=n>=7&&n<=10;bag.position.set(1.09,1.99+.32*sin(pi*at(7)),1.29);
   Y=2.8+.77*during(2,8.71)-1.13*lay;flat=lay*1.45;Z=1.12-.88*lay;
   brush.visible=n===9;
   brush.position.set(.48+t,2.85+.119*sin(19*t),1.52);
   zoom=.51*(1-at(1.68))+.45*during(9,10.6)
  }else if(d===2){
   walk=1-at(.32);a-=walk;b-=walk;
   var first=at(2,.75),fall=at(3.34,.62),again=at(4,.31),down=at(4.39,.57),fix=at(10.36),up=at(11,.8);
   fly=first-fall+again-down+up;
   X=.69+.43*first-.95*down+.35*sin(2*pi*fall)+.33*sin(4*pi*down)+wave*.24*up;
   Y=1.36*(1-first)+3.42*fly+.97*at(3,.36)*(1-fall)+.23+.79*(fall-again+down-up)+.72*up;
   roll=-pi*(2*fall+4*down)+.14*wave*fly;
   flat=1.16*(fall-again+down-up);spread=down-up;wind=fly;
   bag.visible=n===9||n===10;bag.position.set(-1.58,1.24,1.2);bag.children[1].visible=fix<.6;
   reel.visible=line.visible=n>=2&&(n<5||n===11);
   zoom=.25*during(7,8.6);
   h.view(0,2.49-1.28*zoom,0,8-4*zoom,14+83*zoom)
  }else if(d===3){
   table.visible=lamp.visible=n<5;glow.intensity=at(1)*2;
   toys.visible=n===4;door.visible=n===5;bike.visible=n===6||n===7;
   phone.visible=n>=8;phone.position.set(-1.82,1.83,.554);
   show=n<4||n>=8;flip=at(.74)-at(3.55);
   zoom=during(1,3);flat=1.18*(1-at(.22));Y=2.52-.84*(1-at(.22))-.77*at(8);Z=1.46;
   pop.model.visible=n<8
  }else if(d===4){
   var enter=at(2.79),hug=at(7,.32)-at(7.66,.34),give=at(9,.91);
   walk=1-at(.68);door.visible=n<3;
   a=-2.6-walk+2.63*enter;b=1.95-walk+.45*enter-1.75*hug;
   c=-4.8+2.39*at(3.67)+1.77*hug;
   z=1.02*enter-2.41*hug;v=-1.35*(1-enter);
   rosa.model.visible=n>=3;festival.visible=n>=3;festival.position.set(0,3.74,-1);
   drawer.visible=n>=9;drawer.position.x=-1.26;
   storm.visible=n===8;festival.visible=n>=3&&n!==8;
   X=-1.64*(1-enter);Z=1.93;Y=1.36+.22*wave-.66*hug;S=.73-.29*hug;
   show=n!==7;reel.visible=n>=9;rx=-1.32;ry=1.04+1.17*give;rz=1.23;
   if(n===2)h.view(.98,2.55,-2.36,7.87-4.57*pulse,10)
  }else if(d===5||d===6){
   var field=d===6,practice=field?at(3):at(5.48),raiseHands=field?during(7,8.68):during(8,9);
   a=0;b=2.63;z=.12;w=v=-.42;
   shake=field?during(4,5.19):during(3.82,4.9)+during(7,8);
   mic.visible=field?n>=3:n===3;
   for(i=0;i<kids.length;i++){
    kids[i].parent.visible=practice>.32;
    kids[i].rotation.z=-2.22+(field||i===1?1.96*raiseHands:0)+.11*wave
   }
   if(field){
    festival.position.set(0,.25,1.27);festival.visible=n<4;
    door.visible=n===8;size(door,.85);
    X=1.6-3*practice;Y=.39+1.27*practice+.66*at(9);flat=1.25*(1-practice);
    wind=at(9.65);S=.71;Z=.94;
   }else{
    form.visible=n<3||n===5;
    form.position.set(-1.66+1.56*at(0),1.17+.25*at(0),1.14);
    show=n>=2;X=2.07*(1-practice)+1.23*at(8.89);Y=1.38+.75*at(9);S=.68;
    reel.visible=n===2;rx=-1.87;ry=1.42
   }
  }else{
   var hand=at(5),pass=at(7,.81),land=at(7.41),sunset=at(6.99,1.02),write=at(9.41,.47);
   a=0;b=2.54;v=w=-.44;
   fly=at(2,.79)-land;wind=.15+.8*(at(1.32)-land);
   X=1.57+.45*wave*fly-1.57*land-.85*at(11);
   Y=2.04+2.13*fly+1.09*(at(3)-land)+.14*wave*fly-.61*land;
   Z=1.18;S=.78+.21*during(9,10);roll=.2*wave*fly;
   flip=at(9,.38)-at(10);zoom=during(9,9.82);
   rx=-1.86+1.86*hand+1.69*pass;ry=1.31+.16*sin(7*u);reel.visible=line.visible=n<8;
   boost=.21*Math.abs(sin(10*u))*during(4,4.8);
   pencil.visible=n===8||n===9;pencil.position.set(-1.86+1.02*flip+.56*write,1.73+.32*flip+.055*sin(27*u),1.61);
   sun.position.y=4.31-3.37*sunset;
   h.sky(new T.Color(0x60ccff).lerp(new T.Color(0xff9074),sunset).getHex(),0xffefbb,0xb2df79);
   friend.position.set(.98,1.49+.15*wave,1.43);size(friend,.49*at(11));
   h.view(0,2.32+.55*fly,0,8+.76*fly,11)
  }
  if(zoom&&d!==2)h.view(X*zoom,2.4+(Y-2.4)*zoom,Z*zoom,8-4.14*zoom,12-8*zoom);
  nora(u,a+.041*shake*sin(45*u),z,X,speak===1?pulse:0,.36+pulse*.38,walk+.43*shake,0);
  pop(u,b,v,X,speak===2?pulse:0,.46+pulse*.3,walk,boost);
  if(rosa)rosa(u,c,w,X,speak===3?pulse:0,.48+.26*pulse,0,0);
  if(d===4&&n===7){pop.body.rotation.y=-.67-.75*hug;rosa.body.rotation.y=.67+.75*hug;for(i=0;i<2;i++){pop.arms[i].rotation.set(-1.36,0,i?.59:-.59);rosa.arms[i].rotation.set(-1.73,0,i?.72:-.72)}}
  if(d===4&&n===1)pop.arms[0].rotation.set(-.23,0,-1.79);
  if(d===7&&n>=5&&n<=6)for(i=0;i<2;i++)nora.arms[i].rotation.set(-1.51,0,i?-.46:.46);
  pop.head.rotation.x-=.46*fly;nora.head.rotation.x-=.53*fly;
  kite.position.set(X,Y,Z);size(kite,show?S:0);
  kite.rotation.set(-flat,pi*flip,roll+.035*wave);
  front.visible=flip<.5;back.visible=!front.visible;
  club.visible=d===3?u>=2:d===7;name.visible=d===7&&u>=9.66;
  for(i=0;i<4;i++){
   var m=d===1?at(i===3?10.24:9.14+.24*i,.22):d>1?1:0;
   holes[i].visible=d===1&&i<3&&m<.8;patch[i].visible=m>0;
   patch[i].scale.set(.109*m,.234*m,.021*m)
  }
  for(i=0;i<2;i++){
   var side=i?1:-1,len=1.62-(i||d>2?0:.69*(d===2?1-at(10.36):1));
   for(k=0;k<=16;k++){
    var f=k/16,amp=wind*f,dx=side*(.11+f*(.39+.25*spread))+.1*f*sin(u*6+f*6)+amp*(.68+.22*sin(u*11-6*f)),
        dy=-.42-len*f+.39*amp*sin(7*u-4*f);
    var excess=Math.max(0,-dy*Math.cos(flat)*S-Y+.09);
    if(excess>0&&S>.01){dy+=excess/S;dx+=side*excess*.66}
    for(j=0;j<2;j++)tails[i].setXYZ(k*2+j,dx+(j?1:-1)*.078,dy,-.01)
   }
   tails[i].needsUpdate=true
  }
  reel.position.set(rx,ry,rz);reel.rotation.z=.86+.13*wave;
  line.position.set((X+rx)/2,(Y+ry)/2,(Z+rz)/2);
  var delta=new T.Vector3(X-rx,Y-ry,Z-rz);
  line.scale.y=delta.length();line.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());
  for(i=0;i<leaves.length;i++){
   var gust=d===6?at(9+.37*i,.51):d===2?at(1+.14*i):at(1.21+.13*i);
   leaves[i].position.set(-3.31+i*.34+gust*(d===6&&i<2?3.25:7.29),
    .16+sin(pi*gust)*(1+i*.24)+(d===6&&i===1?2.55*gust:0),.61);
   leaves[i].rotation.z=gust*10+i
  }
 }
};
