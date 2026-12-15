// Sound walks and the science club's paper bridge.
window.momoScene=function(h,id){
 id=+id;
 var root=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,P=h.prop,E=h.ease,
     pi=Math.PI,sin=Math.sin,abs=Math.abs,ink=0x253654,white=0xfff8e5,red=0xee5447,
     gold=0xffbb24,blue=0x327dc9,teal=0x159c92,green=0x75c440,sky=0x91e4ff,
     mia=h.kid(true),leo=h.kid(false),i,j,u;
 function at(a,len){return E((u-a)/(len||.65))}
 function pulse(a,len){return sin(pi*at(a,len))}
 function children(first,x,y,z,walk){
  var m=first===Math.floor(u)%2;
  mia(u,x,z,0,m?1:0,m?.55:0,walk,0);
  leo(u,y,z,0,m?0:1,m?0:.55,walk,0)
 }
 function cushion(p,x,y,z){
  var pad=G(p,x,y,z);
  Q(pad,0xf69394,0,.16,0,1.52,.32,.92,.16);
  Q(pad,white,0,.16,0,1.54,.04,.94,.02);return pad
 }
 h.sky(0x64cbef,0xfff3c8,0xffd599);
 if(id>=605)return bridge();
 var outdoor=id===592||id===596,rec=G(root,0,1,.9),waves=[],notes=[],drops=[];
 if(outdoor){
  h.sky(0x62c9ff,0xfff6cc,0xaddd84);
  Q(root,0xffdfae,0,.005,0,25,.02,3.3);
  P('school',root,-1,0,-5,.94);
  var tree=P('tree',root,2.1,0,-2,1.26);
  P('bush',root,3.7,0,-2,.9);
  for(i=-1;i<=1;i+=2){
   Q(root,teal,-1.55+i*1.24,1.67,-1.86,.23,3.34,.28,.06);
   B(root,gold,-1.55+i*1.24,3.39,-1.86,.22)
  }
  Q(root,teal,-1.55,3.14,-1.86,2.52,.46,.25,.08);
  h.label(root,'SCHOOL',-1.55,3.14,-1.71,1.82,.37,teal)
 }else{
  Q(root,0xb9e6ee,0,2.8,-4,32,5.65,.16);
  Q(root,teal,0,.18,-3.89,32,.36,.1);
  P('window',root,-2.48,2.07,-3.84,1.06);
 }
 Q(rec,ink,0,0,0,.55,.87,.29,.09);
 Q(rec,sky,0,.17,.15,.43,.26,.035);
 B(rec,red,0,-.17,.16,.105,.105,.035);
 for(i=-1;i<=1;i+=2)B(rec,0xa3a9bf,i*.14,.44,0,.13,.18,.12);
 for(i=0;i<3;i++)waves.push(O(root,i===1?white:gold,0,0,1.32,.34,.033));
 function ripple(x,y,phase){
  for(var k=0;k<3;k++){
   var f=(phase+k/3)%1,w=waves[k];w.position.set(x,y,1.35);
   w.visible=f<.92;w.scale.setScalar(.35+f*1.68)
  }
 }
 if(id===591||id===594||id===595||id===596){
  for(i=0;i<4;i++){
   var a=G(root),col=[red,blue,teal,gold][i];
   B(a,col,0,0,0,.152,.104,.06);Q(a,col,.11,.214,0,.08,.44,.08);
   Q(a,col,.21,.395,0,.26,.094,.084).rotation.z=-.32;notes.push(a)
  }
 }
 if(id===591||id===593||id===594){
  var ball=G(root);
  B(ball,0xff8328,0,0,0,.42);
  for(i=-1;i<=1;i++)O(ball,ink,0,0,0,.42,.016).rotation.y=i*1.07;
  O(ball,ink,0,0,0,.42,.016).rotation.x=pi/2
 }
 if(id===591){
  var map=G(root,0,1.85,.4),doors=G(root),book=P('book',root,0,.64,.8,.86,red);
  Q(map,ink,0,0,0,3.29,2.45,.16,.1);Q(map,white,0,0,.09,3.12,2.28,.04);
  for(i=0;i<4;i++){
   B(map,[red,teal,gold,blue][i],-1.08+.72*i,.47*(i%2?1:-1),.15,.21,.21,.04);
   if(i<3)Q(map,ink,-.72+.72*i,0,.14,.076,1.06,.04).rotation.z=i%2?.65:-.65
  }
  for(i=-1;i<=1;i++){
   Q(doors,blue,i*1.77,1.58,-2.27,1.59,3.16,.17,.07);
   B(doors,gold,i*1.77+.55,1.43,-2.11,.107)
  }
  var clock=P('clock',root,0,2.38,0,1.3);
  var shelf=P('shelf',root,0,0,-1.4,1)
 }
 if(id===592){
  var bird=h.animal(root,'bird',1.4,3.25,-.95,.39),bag=G(root),cup=G(bag,.43,1.18,.43),ticks=[];
  Q(bag,red,0,.64,0,1.28,1.28,.63,.21);Q(bag,ink,0,1.3,0,.48,.19,.15,.06);
  C(bag,sky,-.21,.5,.4,.219,.219,.8);C(bag,blue,-.21,.964,.4,.129,.129,.15);
  C(cup,0xb4bdcb,0,-.52,0,.199,.165,.46);C(cup,white,0,-.305,0,.211,.211,.055);
  O(cup,ink,0,-.17,0,.156,.034);
  for(i=0;i<6;i++)ticks.push(B(root,gold,-1.4+i*.56,3.91,1,.18))
 }
 if(id===593||id===596){
  var bin=G(root),flap=G(bin,0,2.35,.62),panel=G(bin,-1,.14,.6),vol=P('book',bin,0,0,0,1,red);
  if(id===593)P('shelf',root,2.12,0,-3.29,1.12);
  Q(bin,ink,0,1.25,-.45,2.08,2.5,.22,.06);
  for(i=-1;i<=1;i+=2)Q(bin,teal,i,1.25,0,.14,2.5,1.13,.05);
  Q(bin,teal,0,.085,0,2.03,.17,1.13);
  Q(bin,teal,0,2.48,0,2.18,.21,1.31,.05);
  Q(flap,gold,0,-.23,0,1.84,.46,.07);
  Q(panel,teal,1,.81,0,2,1.63,.1,.04);
  h.label(panel,'BOOKS',1,1,.063,1.65,.44,teal);
  cushion(bin,0,.17,0);vol.rotation.z=pi/2
 }
 if(id===594){
  var wall=Q(root,0x6ab5cc,3.37,2.67,0,.32,5.34,4.2,.1);
  for(i=0;i<3;i++)Q(root,[teal,blue,ink][i],-1.69,.31+.28*i,-1.36-i*.7,5,.58+.56*i,.71,.07);
  Q(root,white,0,.015,0,.09,.03,6);
  O(root,white,0,.03,0,1.14,.048).rotation.x=pi/2
 }
 if(id===595||id===596){
  for(i=0;i<15;i++)drops.push(B(root,blue,0,0,.88,.065,.161,.06))
 }
 if(id===595){
  var kids=[mia,h.kid(false),h.kid(true),h.kid(false),leo];
  for(i=1;i<=3;i++)kids[i].model.scale.setScalar(i===2?1:.73);
  P('rug',root,0,0,0,1.52,teal);
  P('window',root,2.48,2.07,-3.84,1.06);
  var cloud=P('cloud',root,0,3.87,0,1.34,0x809aba)
 }
 if(id===596){
  var june=h.kid(true),arrows=[];
  june.model.scale.setScalar(.79);
  Q(june.body,teal,0,1.25,0,1.02,.89,.85,.29);
  for(i=-1;i<=1;i+=2){
   var arrow=G(root,i*1.07,2.95,1);
   Q(arrow,red,0,0,0,.93,.13,.13,.04);
   for(j=-1;j<=1;j+=2)Q(arrow,red,i*.32,j*.13,0,.46,.13,.13,.04).rotation.z=-i*j*.72;
   arrows.push(arrow)
  }
 }
 function clap(kid,amount){
  for(var k=0;k<2;k++){
   kid.arms[k].rotation.x=-1.44;
   kid.arms[k].rotation.y=(k?1:-1)*amount*.64;
   kid.arms[k].rotation.z=0
  }
 }
 return function(n,t){
  u=n+t;
  mia.arms[0].rotation.y=mia.arms[1].rotation.y=leo.arms[0].rotation.y=leo.arms[1].rotation.y=0;
  children(id===591||id===593||id===595?0:1,-2.61,2.61,.05,0);
  rec.visible=false;
  for(i=0;i<3;i++)waves[i].visible=false;
  for(i=0;i<notes.length;i++){
   notes[i].visible=id===591&&n===5||id===594&&n===14||id===596&&(n===3||n===4);
   notes[i].position.set(-1.25+i*.73,2.62+.54*sin(5*u+i),1)
  }
  if(id===591){
   doors.visible=n===4||n===5||n===9||n===10;
   doors.children[2].rotation.y=-at(4.52,.47)*1.42*(1-at(6));
   map.visible=n<4||n===6||n===11||n===15;map.rotation.z=.041*sin(5*u);
   shelf.visible=n===7||n===8;clock.visible=n===12||n===13;clock.hand.rotation.z=.48-at(13)*1.44;
   ball.visible=n===4;ball.position.set(0,.42+abs(Math.cos(2*pi*t))*1.47,1);
   book.visible=rec.visible=n===14;book.position.x=.69;rec.position.x=-.7;
   if(n===2||n===6||n===11)ripple(0,1.9,u)
  }else if(id===592){
   var walk=n===0||n===7||n===8||n===10||n===13,step=sin(6*pi*t),click=n<9||n>=11&&n<15;
   children(1,-2.4+(walk?.72*E(t):0),walk?-.41+2.1*E(t):1.86,.08,walk?1:0);
   bird.pose({tilt:.16*sin(u*7),wave:n===4?1:0});
   tree.rotation.z=.034*sin(8*u);
   bag.position.set(n<9?leo.model.position.x-.6:0,n<9?.56+.11*abs(step):.09,1.01);
   bag.scale.setScalar(n>=11?1.63:1);
   cup.rotation.z=click?-.49*abs(step):0;cup.position.y=1.18+.52*pulse(15,.53)-.66*at(15.32,.42);
   cup.visible=u<15.67;
   for(i=0;i<6;i++)ticks[i].visible=(n===2||n===8||n===13)&&t*6>=i;
   rec.visible=n<3||n===15;rec.position.x=-1.56;
   if(click&&abs(step)>.6)ripple(bag.position.x+.26,1.22,t*6)
  }else if(id===593){
   panel.rotation.y=-1.38*at(11,.6);
   flap.rotation.x=1.44*(pulse(8,.62)+pulse(9,.62));
   vol.visible=n>=7&&n<14;
   var slide=n===8||n===9?E((t-.21)/.61):n<8?0:1;
   vol.position.set(0,2.72-2*slide,1.18-1.19*E(slide*3));
   vol.rotation.x=pi/2+.51*sin(slide*pi);
   rec.visible=n>=7;rec.position.x=-1.63;
   if(n===8||n===9)ripple(0,2.1-1.4*slide,t*2);
   ball.visible=n===14;ball.position.set(3-6*t,1.25+2*sin(pi*t),1.4)
  }else if(id===594){
   var near=at(9.2,.7),lx=-2.55+near*2.94,rx=-1.02+near*3.02;
   children(1,lx,rx,.56,n===9?1:0);
   ball.visible=n<8||n===13;ball.position.set(.36,.43+1.54*(1-pulse(2,.81)),.58);
   ball.rotation.z=-u;
   rec.visible=n<2||n>=12;rec.position.x=-.47;
   if(n>=8&&n<=11){clap(mia,pulse(n,.37));clap(leo,pulse(n,.37))}
   if(n!==2&&n<14)ripple(rx+(3.14-rx)*sin(pi*E(t*(1+near))),1.61,t*2)
  }else if(id===596){
   bin.visible=n===1||n===2;bin.position.x=-.34;vol.visible=false;flap.rotation.x=pulse(2,.7)*1.4;
   june(u,n===1||n===2?1.44:.47*sin(u*3),.72,0,n>=12?1:0,n>=10?1:0,n===7||n===13?1:0,0);
   rec.visible=n>=10;rec.position.x=-.93;
   arrows[0].visible=n>=6&&n<10;arrows[1].visible=n>=6&&n<11;
   if(n===12)ripple(-.93,1.59,t)
  }else{
   cloud.visible=n>=7&&n<=10;cloud.scale.setScalar(1.42*(1-at(10)));
   for(i=0;i<5;i++){
    var k=kids[i],level=at(3.9+i*.15,.23)-at(10+i*.16,.21)+(i===0||i===4?at(13.4):0);
    k.arms[0].rotation.y=k.arms[1].rotation.y=0;
    k(u,i*1.41-2.82,i===0||i===4?.64:i===2?-2.21:-1.36,0,
      i===(n%2?4:0)?1:0,0,0,0);
    if(level>.01){
     if(n===8||n===9){
      for(j=0;j<2;j++){k.arms[j].rotation.x=-.37-.42*sin(18*u);k.arms[j].rotation.z=0}
      k.head.rotation.x=.34
     }else clap(k,level*(.73+.26*sin(20*u+i)))
    }
   }
   rec.visible=n===12
  }
  for(i=0;i<drops.length;i++){
   drops[i].visible=id===596?n===3:n>=7&&n<=10&&u>=7+i*.05&&u<10+i*.06;
   drops[i].position.set((i%5-2)*.82,3.98-3.75*((u*1.86+i*.371)%1),.95)
  }
 };
 function bridge(){
  var table=P('table',root,0,0,0,1),paper=G(root),strips=[],folds=G(root),
      truck=id>=607,car=G(root),frog=G(root),rock=G(root),pad=cushion(root,0,1.52,0),
      wheels=[],girl,crate,train,flower=G(rock,0,0,.255);
  table.scale.set(1.83,1,1.53);
  P('window',root,0,2.02,-4,1.14);
  for(i=-1;i<=1;i+=2){
   var book=G(root,2.24*i,1.52,0),color=i===1?teal:red;
   Q(book,white,0,.55,0,1.76,.94,1.86,.04);
   for(j=0;j<2;j++)Q(book,color,0,.06+j*1,0,1.83,.12,1.96,.06);
   for(j=0;j<3;j++)Q(book,0xeacaa0,0,.29+j*.25,.93,1.7,.018,.013)
  }
  // Each hinged strip follows the changing slope of the paper.
  if(id!==608)for(i=0;i<14;i++){
   var section=G(paper),deck=Q(section,white,0,0,0,1,.047,1),edges=[];
   for(j=-1;j<=1;j+=2)edges.push(Q(section,sky,0,0,0,1,.04,1));
   strips.push({pivot:section,deck:deck,edges:edges})
  }
  if(truck)for(i=0;i<16;i++){
   var pleat=Q(folds,i%2?white:sky,0,.075,(i-7.5)*.11,3.18,.028,.191);
   pleat.rotation.x=(i%2?1:-1)*.966
  }
  Q(car,truck?red:gold,0,.31,0,1.39,.29,.81,.12);
  Q(car,ink,.62,.36,0,.12,.19,.77,.045);
  B(car,white,.68,.38,.24,.071);
  if(truck){
   for(i=-1;i<=1;i+=2)Q(car,blue,-.34+i*.37,.65,0,.063,.48,.83,.03);
   for(i=-1;i<=1;i+=2)Q(car,blue,-.34,.59,i*.39,.76,.29,.058,.02)
  }
  for(i=-1;i<=1;i+=2)for(j=-1;j<=1;j+=2){
   var tire=G(car,i*.43,.184,j*.45);
   C(tire,ink,0,0,0,.19,.19,.25).rotation.x=pi/2;
   B(tire,white,0,0,.122,.098,.098,.025);
   B(tire,blue,.046,0,.143,.033);wheels.push(tire)
  }
  B(frog,green,0,.16,0,.21,.24,.19);B(frog,green,0,.47,0,.35,.25,.26);
  B(frog,ink,0,.404,.246,.102,.036,.016);
  for(i=-1;i<=1;i+=2){
   B(frog,green,i*.19,.65,0,.145);
   B(frog,white,i*.19,.66,.08,.118);
   B(frog,ink,i*.19+.018,.667,.18,.059);
   B(frog,green,i*.243,.15,0,.149,.081,.091)
  }
  B(rock,0x747993,0,0,0,.27,.27,.27);
  for(i=0;i<5;i++)B(flower,gold,.112*sin(i*1.257),.112*Math.cos(i*1.257),0,.067);
  B(flower,red,0,0,.044,.059);
  if(id===605||id===606){
   crate=P('box',root,0,1.52,.1,.91);
   if(id===605)h.label(crate,'PAPER',0,.7,.82,1.42,.41,teal)
  }
  if(id===606||id===608){
   girl=h.kid(true);girl.model.scale.setScalar(.89);
   Q(girl.body,teal,0,1.25,0,1.04,.96,.85,.26);
   P('flower',girl.head,.68,.32,.54,.63,gold)
  }
  if(id===608)train=P('train',root,0,3.8,0,.71);
  return function(n,t){
   u=n+t;
   h.view(0,2.44,0,8.15,23);
   var x=-2.24,y=2.66,z=0,sag=0,lip=0,angle=0,fy=0,fx=0,fz=0,
       rx=0,ry=0,rz=0,lift=0,tilt=0,driver=truck?.34:.17;
   mia(u,-2.76,-2.28,x,0,n%2?.5:0,0,.55);
   leo(u,2.76,-2.28,x,0,n%2?0:.52,0,.55);
   pad.visible=id!==605||n>=8;
   paper.visible=id!==608;folds.visible=false;rock.visible=false;
   if(girl){
    var arrival=at(id===606?6:7);
    girl.model.visible=arrival>0;
    girl(u,5.12-4.07*arrival,-1.36,2,0,.68,arrival<1?1:0,0)
   }
   if(id===605){
    crate.visible=n===3;paper.visible=n>=3;
    car.visible=frog.visible=n>0;
    x+=1.94*at(6,.83)-1.94*at(7.61,.37);
    sag=1.05*(at(6.16,.66)-at(9,.67));
    y-=sag*(1-at(7.6,.37));angle=-.42*pulse(6,.88);
    fx=1.1*at(6.8,.6);fy=.46*pulse(6.8,.6)-.4*at(6.8,.6);
    if(n===7){fx=.68-x-driver;fy=1.89-y-.41+.65*pulse(7,.4);fz=.45}
    tilt=-pi*.5*(at(6.85,.53)-at(7.83,.17));
    if(n>=8){fx=0;fy=0}
    pad.position.x=4*(1-at(8));
    lift=.82*(at(3.37,.48)-at(4))+.69*at(9);
    paper.rotation.z=-.52*(at(9)-at(10));
    lip=.42*at(10)
   }else if(id===606){
    lip=.63-.32*at(2);lift=.81*(1-at(.42));
    x+=.79*at(1)+1.45*at(4)+2.24*at(5,.45);
    sag=.13*(at(4)-at(5,.45));y-=sag;
    fy=1.21*pulse(5.39,.61);fx=-1.73*pulse(5.39,.61);
    crate.visible=n===6;crate.position.set(1.03,2.98,-.3);crate.scale.setScalar(.47);
    rock.visible=n>=7&&u<8.72;
    var roll=at(8,.68);
    rx=x-.36-1.35*roll;ry=y+.73+1.22*(1-at(7)) -3.1*roll*roll;rz=1.74*at(8,.39)-2.14*at(8.49,.21)
   }else if(id===607){
    leo.model.position.set(2.45,-.56*(1-at(0)),2.11*(1-at(0))-2.28*at(0));
    lip=.31*(1-at(6));paper.visible=n<8;paper.scale.z=1-.87*at(7);
    folds.visible=n>=8;folds.scale.z=.13+.87*at(8);
    var push=n===4?abs(sin(3*pi*t)):0;
    x+=2.14*at(3)+.37*push-2.14*at(5.36,.61);
    sag=.45*(at(3.17)+.37*at(5,.38)-1.37*at(5.36,.61));
    y+=-sag+.16*push+.97*pulse(5.35,.65)-2.32*(1-at(0));
    z=1.69*(1-at(0));angle=.23*push;
    rock.visible=true;rx=x-.34+.092*sin(14*u)-.06*push;
    ry=y+.72+1.04*(1-at(2));rz=z;
    if(n<2){rx=1.34-3.92*at(1);ry=.4+4.02*at(0);rz=1.7*(1-at(0))}
   }else{
    train.visible=n===2;train.position.x=-1.64+3.28*t;
    folds.visible=true;folds.rotation.y=(1-at(3))*pi/2;
    folds.scale.set(1-.46*(1-at(3)),1,1+.8*(1-at(3)));
    folds.position.y=2.66+.57*pulse(3,.83);
    x+=.66*at(1)-.66*at(3)+2.24*at(5)+2.24*at(6);
    y+=.13*(at(4)-at(6))-.1*pulse(1,.77);
    angle=-.16*(at(1)-at(3));
    rock.visible=n>=4;rx=x-.34-.91*at(7);ry=y+.72+1.1*(1-at(4))+.63*at(7);
    rz=.52*at(7);rock.rotation.x=pi*(1-at(7.31));
    fx=.14*at(9);fy=.62*pulse(9,.87)-1.73*at(9);fz=-1.34*at(9);
    frog.visible=u<9.87
   }
   paper.position.y=2.66+lift;
   if(id!==608)folds.position.y=2.66;
   for(i=0;i<strips.length;i++){
    var s=strips[i],a=i/7-1,b=a+1/7,d=1.59*(b-a),dy=sag*(b*b-a*a),
        length=Math.sqrt(d*d+dy*dy)+.007,width=2.45-2*lip;
    s.pivot.position.set(.795*(a+b),sag*((a*a+b*b)*.5-1),0);
    s.pivot.rotation.z=Math.atan2(dy,d);
    s.deck.scale.set(length,.047,width);
    for(j=0;j<2;j++){
     s.edges[j].visible=lip>.005;
     s.edges[j].position.set(0,lip*.5,(j-.5)*width);
     s.edges[j].scale.set(length,lip,.049)
    }
   }
   car.position.set(x,y,z);car.rotation.z=angle;
   for(i=0;i<4;i++)wheels[i].rotation.z=-x/.19;
   frog.position.set(x+driver+fx,y+.42+fy,z+fz);frog.rotation.z=angle+tilt;frog.rotation.y=.39;
   rock.position.set(rx,ry,rz)
  }
 }
};
