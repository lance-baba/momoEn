// Mia and Leo • the delivery route and the pocket planetarium
window.momoScene=function(h,id){
 var R=h.root,T=h.T,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,P=h.prop,
     pi=Math.PI,sin=Math.sin,cos=Math.cos,e=h.ease,u,i,j,
     ink=0x20344d,milk=0xfff8db,red=0xff414b,gold=0xffbd1c,aqua=0x0bb9b1,
     blue=0x2978f7,wood=0xd28a51,night=0x19204f,
     leo=h.kid(false),mia=h.kid(true);
 function ramp(a,b){return e((u-a)/(b-a))}
 function span(a,b,c,d){return ramp(a,b)-ramp(c,d)}
 function glow(c){return new T.MeshBasicMaterial({color:c,side:T.DoubleSide})}
 function star(p,c,x,y,z,r){
  var s=new T.Shape();
  for(var k=0;k<10;k++){
   var a=k*pi/5,d=k%2?.47:1;
   s[k?'lineTo':'moveTo'](d*sin(a),d*cos(a))
  }
  s.closePath();
  var m=h.mesh(p,new T.ShapeGeometry(s),c,x,y,z);
  m.scale.setScalar(r);return m
 }
 function talk(n,t,focus,wide,z,walk,jump){
  var m=n%2===(id===532?0:1),voice=Math.min(1,t*8,(1-t)*8),wave=voice*(.43+.22*sin(6*u));
  mia(u,-wide,z,focus,m?voice:0,m?wave:0,walk,jump*Math.abs(sin(7*u)));
  leo(u,wide,z,focus,m?0:voice,m?0:wave,walk,jump*Math.abs(cos(7*u)))
 }
 h.sky(0x91daef,0xe2fff7,0xffdfa6);
 if(id===532){
  // Facing the junction from the hall. Door lintels stay above the children.
  var rooms=[],markers=[],road=G(R),bot=G(R),head=G(bot,0,1.86,-.1),eyes=[],wheels=[];
  Q(R,0x9ddfdc,0,3,-5,40,6,.12);
  Q(R,0x47adb5,0,.67,-4.87,40,1.34,.15);
  for(i=-1;i<=1;i+=2){
   var room=G(R,i*4.3,0,-4.52),tone=i<0?blue:red;
   rooms.push(room);
   Q(room,milk,0,2.32,0,3.83,4.74,.35,.15);
   Q(room,ink,0,1.76,.21,3.36,3.52,.1);
   h.label(room,i<0?'LIBRARY':'MUSIC',0,4.05,.22,3.35,.85,tone,milk);
   if(i<0)P('shelf',room,0,.04,.65,.94);
   else{
    Q(room,wood,0,1.08,.52,3,1.87,.6,.13);
    for(j=0;j<11;j++)Q(room,milk,(j-5)*.25,1.14,.94,.226,.11,.49);
    for(j=0;j<10;j++)if(j%4!==2)Q(room,ink,(j-4.5)*.25,1.22,.87,.095,.12,.32);
    for(j=0;j<3;j++){
     B(room,[gold,aqua,red][j],j-1,2.32+.22*(j%2),.5,.21,.15,.06).rotation.z=.44;
     Q(room,[gold,aqua,red][j],j-.83,2.63+.22*(j%2),.5,.08,.64,.07)
    }
   }
   var marker=G(road,i*2.12,.05,1.25);
   markers.push(marker);
   star(marker,ink,0,0,0,.92);
   star(marker,glow(i<0?gold:blue),0,0,.013,.81);
   marker.rotation.x=-pi/2;
   Q(road,0xf6f4de,0,.012,1.28+i*1.11,11,.015,.074)
  }
  Q(road,0x78c8c4,0,.006,1.28,11,.01,2.44);
  Q(road,0x78c8c4,0,.008,-2,2.31,.01,4.72);
  for(i=0;i<3;i++)Q(road,milk,0,.02,-.5-i*1.32,.08,.01,.57);
  P('clock',R,0,3.49,-4.61,.94);
  h.shade(bot,0,.024,0,1.35,.87);
  Q(bot,aqua,0,.7,0,1.57,.78,1.14,.24);
  for(i=-1;i<=1;i+=2){
   var wheel=G(bot,i*.76,.34,.04);
   wheels.push(wheel);
   C(wheel,ink,0,0,0,.35,.35,.31).rotation.z=pi/2;
   Q(wheel,gold,i*.16,0,0,.04,.43,.13,.018);
   B(head,aqua,i*.82,.01,0,.19,.31,.3);
   eyes.push(B(head,glow(0x74ffe6),i*.32,.06,.56,.092,.156,.04))
  }
  Q(bot,milk,0,1.18,-.23,.94,.89,.7,.16);
  Q(head,milk,0,0,0,1.73,1.12,1.04,.32);
  Q(head,ink,0,0,.47,1.5,.85,.17,.08);
  B(head,gold,0,-.14,.56,.13,.057,.03);
  C(head,ink,0,.69,0,.038,.038,.33);
  B(head,red,0,.89,0,.14);
  var basket=P('box',bot,0,.49,.77,.66,gold);
  var book=P('book',R,0,0,0,.76,red),lost=P('book',R,4.28,.04,-1.1,1.02,aqua);
  var drum=G(R,-4.3,0,-1.05),sticks=[];
  C(drum,red,0,.53,0,.71,.71,.89);
  for(i=0;i<2;i++){
   C(drum,gold,0,.12+.84*i,0,.75,.75,.14);
   var stick=G(drum,(i-.5)*.62,1.13,.08);
   C(stick,wood,0,.49,0,.047,.047,.98);
   B(stick,milk,0,0,0,.115);sticks.push(stick)
  }
  C(drum,milk,0,1.04,0,.68,.68,.04);
  for(i=0;i<5;i++)Q(drum,milk,.68*sin(i*.6-1.2),.55,.71*cos(i*.6-1.2),.07,.75,.09).rotation.z=i%2?.34:-.34;
  // Memory of their balloon-powered car
  var car=G(R);
  Q(car,aqua,0,.38,0,2.1,.33,.97,.12);
  B(car,red,0,1.08,0,.91,.59,.54);
  for(i=-1;i<=1;i+=2)for(j=-1;j<=1;j+=2)B(car,ink,i*.72,.27,j*.5,.27,.27,.13);
  return function(n,t){
   u=n+t;
   var enter=ramp(0,.91),start=ramp(7.1,7.95),drive=ramp(11,12.22),
       wrong=ramp(13.08,14.82),reset=ramp(20.05,21),swap=ramp(21.08,21.9),
       retry=ramp(21.91,22.49),left=ramp(22.41,23.04),finish=ramp(24.01,24.99),
       x=4.28*(wrong-reset-left+finish),
       z=-2.96+3.94*(enter-start+drive-reset+retry)-1.48*(wrong-reset+left-finish),
       yaw=1.23*(span(13,13.55,14.39,15)-span(22.27,22.61,22.92,23.37)),
       loud=span(5,5.59,6.82,7.32),mem=span(8,8.33,9.44,9.96),
       map=span(11.47,12.28,23.05,23.67),music=span(2.13,2.88,4.32,5.52),
       detail=span(17.88,18.4,18.8,19.53)-span(18.8,19.53,19.93,20.5);
   bot.position.set(x,0,z);bot.rotation.y=yaw;
   head.rotation.z=.07*sin(5*u)+.24*span(15,15.44,15.86,16.4);
   for(i=0;i<2;i++){
    eyes[i].scale.y=.156*(1-.94*Math.pow(Math.max(0,cos(4*u)),48));
    wheels[i].rotation.x=(x+z)*3;
    sticks[i].rotation.z=(i?1:-1)*(.48+.31*sin(28*u)*loud);
    sticks[i].position.y=1.14+loud*(.23+.23*sin(28*u+i*pi));
    var lift=sin(pi*swap),pulse=span(17+i*.5,17.25+i*.5,17.4+i*.5,17.62+i*.5);
    markers[i].position.set((i?1:-1)*2.12*cos(pi*swap),.05+lift*.68,1.25+(i?1:-1)*lift*1.22);
    markers[i].scale.setScalar(1+.22*pulse);
    markers[i].rotation.z=swap*2*pi
   }
   drum.position.y=loud*.17*Math.abs(sin(14*u));
   lost.position.y=.04+.43*span(3,3.32,4.18,4.8);
   car.position.set(1.5-3*ramp(8.32,9.5),.03,2.18);
   car.rotation.y=-1.28*ramp(8.32,9.5);car.scale.setScalar(mem);
   var load=ramp(10.04,10.91),drop=ramp(23.09,23.91),pick=ramp(24,24.74);
   book.visible=u>=10;
   book.position.set(x+.78*sin(yaw)-1.7*(1-load)+.45*drop-4.28*finish,
    .68+.75*(1-load)+sin(pi*load)+.77*sin(pi*drop)-.64*drop,z+.78*cos(yaw)-.65*drop-1.48*finish);
   book.rotation.z=.42*(1-load)-.09;
   drum.position.x=-4.3-.37*pick+4.67*finish;
   drum.position.z=-1.05+2.82*pick;
   drum.position.y+=.69*pick+1.1*sin(pi*pick);drum.scale.setScalar(1-.34*pick);
   var walk=sin(pi*start)+sin(pi*drive)+sin(pi*retry);
   talk(n,t,x+3*(music-loud),2.04+.05*map-.58*finish,-.28-2.41*start+1.35*drive-1.35*reset+1.35*retry+1.16*finish,walk,.32*span(25,25.4,26.67,27));
   h.view(2.58*(music-loud)+.12*x+1.05*detail,2.03-.38*map,0,7.72+5.56*map+2*(music+loud)-1.35*Math.abs(detail),14+24*map)
  }
 }
 // The lid and projection share the same pinhole pattern.
 Q(R,0xffe8bc,0,5,-5,44,10,.2);
 Q(R,0x62beb7,0,.75,-4.82,44,1.5,.14);
 for(i=-1;i<=1;i+=2)P('window',R,4.26*i,2.17,-4.64,1.26);
 var sun=G(R,4.6,4.22,-4),light=glow(0xffed7a);
 B(sun,light,0,0,0,.51);
 for(i=0;i<10;i++)Q(sun,light,.77*sin(i*pi/5),.77*cos(i*pi/5),0,.089,.29,.09).rotation.z=-i*pi/5;
 var table=P('table',R,0,0,0,1),device=G(R),lid=G(device,0,.81,-.61);
 Q(device,aqua,0,.09,0,1.85,.18,1.28,.064);
 for(i=-1;i<=1;i+=2)Q(device,aqua,.86*i,.48,0,.13,.75,1.28,.056);
 Q(device,aqua,0,.48,-.59,1.8,.76,.11);
 Q(device,aqua,0,.32,.59,1.84,.44,.13,.051);
 B(device,red,0,.32,.68,.16,.16,.06);
 C(device,ink,0,.23,0,.2,.24,.17);
 var bulb=glow(milk),holes=glow(ink);
 B(device,bulb,0,.52,0,.26);
 Q(lid,ink,0,.07,.62,1.96,.15,1.37,.06);
 var tent=G(R),roof=G(tent),chairs=[],paper=G(tent,0,0,-1.72),
     screen=glow(0xfff9ee),shine=glow(0xffe16a),dots=glow(0xfff6d7),
     stars=[],links=G(paper,0,0,.063),lines=glow(0x74c9fe);
 for(i=-1;i<=1;i+=2){
  var chair=P('chair',R,2.18*i,0,-1,1.61);
  chair.rotation.y=-i*pi/2;chairs.push(chair);
  Q(roof,0x444ea0,2.28*i,1.76,0,.15,3.6,4.3,.074).rotation.z=i*.064;
  Q(roof,0x545cbe,i*1.08,3.89,0,2.49,.18,4.3,.08).rotation.z=-i*.334;
  Q(roof,gold,i*1.08,3.89,2.16,2.49,.14,.07,.034).rotation.z=-i*.334
 }
 Q(roof,night,0,1.81,-1.96,4.44,3.63,.12);
 Q(roof,night,0,3.69,-1.96,2.45,.39,.11);
 Q(paper,screen,0,0,0,4.18,2.93,.09,.04);
 var bear=[[-.84,.36],[-1.06,.7],[-.96,1],[-.63,1.06],[-.43,.8],[0,.87],[.43,.8],[.63,1.06],[.96,1],[1.06,.7],[.84,.36],[.94,-.14],[.77,-.54],[.4,-.77],[0,-.84],[-.4,-.77],[-.77,-.54],[-.94,-.14],[-.38,.21],[.38,.21],[0,-.11],[0,-.38],[-.24,-.48],[.24,-.48]];
 function connect(a,b){
  var f=bear[a],g=bear[b],x=f[0]-g[0],y=f[1]-g[1];
  Q(links,lines,(f[0]+g[0])/2,(f[1]+g[1])/2,0,Math.sqrt(x*x+y*y),.028,.01).rotation.z=Math.atan2(y,x)
 }
 for(i=0;i<18;i++)connect(i,(i+1)%18);
 connect(20,21);connect(21,22);connect(21,23);
 for(i=0;i<100;i++){
  var main=i<bear.length,px=main?bear[i][0]:1.98*sin(32.9*i),py=main?bear[i][1]:1.37*cos(i*39.13);
  if(!main&&Math.abs(px)<1.19&&Math.abs(py)<1.12)px=(i%2?1:-1)*(1.23+.68*Math.abs(px));
  B(lid,holes,px*.436,.151,.62+py*.41,main?.027:.016,.008,main?.027:.016);
  stars.push(star(paper,main?shine:dots,px,py,.089,1))
 }
 // The fair entrance behind the demonstration table
 var doors=[],visitors=[],clock=G(R,0,4.81,-4.35);
 Q(R,0x74cddd,8.6,1.97,-4.7,4.4,3.94,.13);
 for(i=-1;i<=1;i+=2){
  var door=G(R,8.6+i*2.19,0,-4.51);
  Q(door,wood,-1.09*i,1.96,0,2.18,3.92,.22,.075);
  Q(door,0x9ddcef,-1.09*i,2.64,.13,1.51,1.69,.06,.028);
  B(door,gold,-1.92*i,1.51,.19,.14);doors.push(door);
  visitors.push(h.kid(i>0))
 }
 C(clock,red,0,0,0,.73,.73,.19).rotation.x=pi/2;
 C(clock,milk,0,0,.12,.64,.64,.06).rotation.x=pi/2;
 Q(clock,ink,-.17,0,.18,.39,.078,.05);
 var hand=G(clock,0,0,.19);
 Q(hand,ink,0,.25,0,.055,.52,.055);
 B(clock,red,0,0,.24,.077);
 var folded=G(R);
 for(i=0;i<3;i++)Q(folded,i===1?gold:0x505db2,0,.16+.23*i,0,2.07,.29,1.18,.14);
 var moon=G(R,0,3.04,-2.56);
 Q(moon,night,0,0,0,3.8,2.05,.14,.07);
 B(moon,shine,-.6,0,.1,.74,.74,.06);
 B(moon,glow(night),-.33,.18,.18,.64,.64,.06);
 for(i=0;i<6;i++)star(moon,dots,.28+i*.25,.59*sin(8*i),.19,.123);
 return function(n,t){
  u=n+t;
  var on=ramp(4.24,4.57),open=span(4,4.29,4.62,4.99)+span(7.13,7.87,8.81,9.28),
      inspect=span(2.72,3.32,4.52,5.28)+span(7.12,7.86,9.73,10.28),
      dark=span(11.88,12.3,12.79,13.26),sunny=span(12.92,13.74,14.82,15.58),
      under=span(15.98,16.37,16.77,17.42),move=ramp(16.87,17.74),build=ramp(17.52,18.77),
      sheet=ramp(19.02,19.87),slide=ramp(20,20.96),show=ramp(20.91,21.41),
      trace=ramp(21.96,22.7),zoom=span(21.27,22.17,24.47,25.21),
      crowd=ramp(25.34,26.34),end=span(26.86,27.4,27.74,28.16),arrive=span(0,.36,.76,1.46);
  hand.rotation.z=pi/3*(1-crowd);
  moon.scale.setScalar(dark);
  sun.rotation.z=u*.29;sun.scale.setScalar(1+.52*sunny);
  table.position.x=-7*move;
  device.position.set(-4.24*move+4.24*slide,1.52*(1-move)+.6*sin(pi*move)+.03,2.56*move-1.54*slide);
  device.scale.setScalar(1-.39*slide);
  lid.rotation.x=-1.67*open;
  bulb.color.setHex(on>.5?0xffec63:0xd6dad9);
  holes.color.setHex(on>.5?0xffe67c:ink);
  folded.position.set(-.91*move,.03+2.94*move,.31+move);
  folded.scale.setScalar(1-build);
  roof.scale.set(Math.max(.001,build),Math.max(.001,build),Math.max(.001,build));
  roof.position.y=3.18*(1-build);roof.visible=build>0;
  paper.position.y=1.87+.8*sin(pi*sheet);paper.scale.setScalar(sheet);
  screen.color.setHex(0xfff9ee).lerp(new T.Color(night),ramp(19.52,20.22));
  links.visible=trace>0;lines.color.setHex(night).lerp(new T.Color(0x74c9fe),trace);
  for(i=0;i<stars.length;i++){
   var s=i<bear.length?.078+.037*trace:.027+.017*(i%3);
   stars[i].scale.setScalar(s*show*(.91+.17*sin(i+7*u)))
  }
  for(i=0;i<2;i++){
   var d=i?1:-1;
   chairs[i].position.x=d*(7.4-4.39*move);
   doors[i].rotation.y=d*1.4*ramp(25,25.49);
   visitors[i](u,8.6-3.46*crowd+.78*d,-4.1+5.62*crowd,0,0,.69*crowd,sin(pi*crowd),.19*crowd*Math.abs(sin(7*u+i)));
   visitors[i].model.scale.setScalar(.73);
   visitors[i].model.visible=crowd>.01
  }
  talk(n,t,3.9*sunny-3.4*(move-slide),2.11+1.2*move,-.07+2.03*move,sin(pi*move),.29*show);
  var wide=arrive+end,entrance=span(24.55,25.31,25.63,26.37);
  h.view(6.13*entrance+2.27*sunny,2.14+.24*inspect-.96*under+.66*wide-.31*zoom,-1.65*zoom,
    7.88-3.33*inspect+1.07*sunny+2.23*move-5*zoom+2.78*crowd+1.09*wide,12+29*inspect-7*under-6*move)
 }
};
