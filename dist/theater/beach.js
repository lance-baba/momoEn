// Penny's beach troupe and Toby's Saturday workshop.
window.momoScene=function(h,id){
 var R=h.root,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring,A=h.animal,P=h.prop,L=h.label,
     pi=Math.PI,sin=Math.sin,abs=Math.abs,E=h.ease,red=0xf04840,blue=0x2878c9,ink=0x243751,
     gold=0xffb332,milk=0xfff6df,pink=0xff7d9f,wood=0xad673d,leaf=0x77c857,
     i,j,u,n,t,a,b,beat,move;
 id=+id;
 function at(o,x,y,z){o.position.set(x,y,z);return o}
 function from(k){return E(u-k)}
 function friend(p,kind,x,z,s){
  var g=G(p,x,0,z),peng=kind=='P',seal=kind=='S',old=kind=='G',turtle=!peng&&!seal,
      fur=peng?ink:seal?0x9bbbd5:old?0x93b956:leaf,head=g.head=G(g,0,1.62,0),arms=[],eyes=[];
  g.scale.setScalar(s||1);h.shade(g,0,.02,0,1,.62);
  B(g,turtle?0x35845f:fur,0,.82,0,.69,.77,.57);
  B(g,turtle?0xffda70:milk,0,.73,.31,.54,.56,.35);
  B(head,fur,0,0,0,.84,.77,.68);
  for(var k=-1;k<=1;k+=2){
   B(g,peng?gold:fur,k*.33,.14,.16,.32,.14,.39);
   var arm=G(g,k*.53,1,.19);arms.push(arm);B(arm,fur,0,-.34,0,.175,.48,.19);
   if(peng)B(head,milk,k*.245,-.065,.405,.4,.5,.29);
   if(seal)B(head,milk,k*.16,-.16,.62,.23,.17,.15);
   if(old)O(head,ink,k*.315,.05,.715,.245,.033);
   var eye=G(head,k*.31,.05,.68);eyes.push(eye);
   B(eye,ink,0,0,0,.084,.125,.057);B(eye,milk,-.023,.04,.05,.025);
   B(head,pink,k*.5,-.16,.552,.1,.056,.044)
  }
  if(old)Q(head,ink,0,.06,.72,.17,.05,.045);
  if(!turtle)B(head,peng?gold:ink,0,-.09,.75,peng?.21:.118,.106,.156);
  else B(head,ink,0,-.16,.66,.112,.036,.035);
  if(peng){O(g,red,0,1.16,0,.585,.107).rotation.x=pi/2;Q(g,red,.31,.94,.613,.19,.55,.105,.04).rotation.z=.35}
  g.act=function(lift,clap,close,look){
   head.rotation.set(0,look||0,.085*sin(5*u+x));
   for(var m=0;m<2;m++){
    eyes[m].scale.y=close?.07:1;
    arms[m].rotation.z=(m*2-1)*(.49+lift*1.76-(clap||0)*1.94);
    arms[m].position.z=.27+.44*(clap||0)
   }
  };return g
 }
 function drum(p,x,y,z,s){
  var d=G(p,x,y,z);d.scale.setScalar(s);C(d,red,0,0,0,.7,.7,.92);
  for(var k=-1;k<=1;k+=2){
   C(d,gold,0,.45*k,0,.75,.75,.13);
   Q(d,milk,k*.36,0,.608,.07,.89,.07).rotation.z=k*.54
  }
  C(d,milk,0,.52,0,.67,.67,.025);return d
 }
 function umbrella(p,x,z,s){
  var g=G(p,x,0,z);g.scale.setScalar(s);
  C(g,wood,0,1.7,0,.04,.04,3.4);C(g,red,0,3.22,0,.09,1.45,.66);
  for(var k=0;k<12;k++){
   var w=k*pi/6;B(g,k%2?milk:red,1.21*sin(w),2.91,1.21*Math.cos(w),.4,.19,.38)
  }
  B(g,gold,0,3.59,0,.12);return g
 }
 var update=id<586?coast():shop();
 return function(index,time){
  n=index;t=time;u=n+t;a=E(t);b=sin(pi*t);beat=abs(sin(u*3*pi));move=sin(u*6*pi);
  update()
 };
 function coast(){
  var first=id===580,last=id===585,tide=id===583,show=id===584,loss=id===582,
      sea=G(R),water=G(sea,0,0,-2),p=friend(R,'P',-2.33,0,1.14),s=friend(sea,'S',2.25,0,1.12),
      bird=A(sea,'bird',0,0,0,.45),crab=G(sea),orb=B(sea,red,0,0,0,.4),
      rock=C(sea,0x858ba3,0,.18,0,2,2.17,.36),guests=[];
  h.sky(last?0xff867b:0x54bcff,last?0xffda84:0xcffff8,0xffda93);
  B(sea,last?0xffe185:0xffdc55,-2.92,last?1.82:3.77,-6,.7);
  P('cloud',sea,1.75,3.08,-6,.8);
  Q(water,0x23bfce,0,-.07,-5,45,.34,10);
  for(i=-9;i<=9;i++){
   B(water,milk,i*.72,.069,.06,.6,.085,.27);
   Q(water,0xa6f6ff,i*.67,.11,-1.3-.99*(i*i%4),.67,.03,.09,.013)
  }
  rock.scale.z=.67;
  B(crab,red,0,.42,0,.52,.33,.36);h.shade(crab,0,.02,0,.77,.47);
  for(i=-1;i<=1;i+=2){
   B(crab,red,i*.57,.5,0,.18,.2,.16);
   B(crab,milk,i*.19,.72,.16,.13);B(crab,ink,i*.19,.73,.276,.065);
   for(j=0;j<3;j++)B(crab,0xe84327,i*(.22+.14*j),.18,.21-j*.17,.068,.2,.065).rotation.z=i*.6
  }
  if(show||tide||last||first){
   var sunshade=umbrella(sea,2.34,-1.55,1.12),mat=Q(sea,blue,0,.04,1.49,3.65,.07,.54,.03),rows=G(sea);
   for(i=-1;i<=1;i+=2)for(j=0;j<6;j++)
    B(rows,j%2?milk:pink,i*1.74,.073,1.03-j*.4,.127,.074,.103)
  }
  if(tide||show){
   var crowd=G(sea);
   for(i=0;i<3;i++)guests.push(A(crowd,['pig','bear','cat'][i],(i-1)*1.42,0,0,.59))
  }
  if(!loss){
   var band=G(sea,-2.86,0,-1.65),drummer=A(band,'duck',0,0,0,.78),kit=drum(band,0,.48,.66,.86)
  }
  if(loss||show){
   var drawing=G(sea,0,.055,.76),circle=O(drawing,wood,0,0,0,1,.056);
   circle.rotation.x=pi/2;circle.scale.y=1.21;
   if(loss){
    var crack=G(drawing),stone=B(sea,0x626784,0,0,0,.45),
        balloon=G(sea);B(balloon,pink,0,0,0,.44,.54,.44);C(balloon,milk,0,-1.16,0,.022,.022,1.3);
    for(i=-1;i<=1;i+=2)Q(crack,wood,i*.37,0,.145,.86,.049,.083).rotation.y=i*.59
   }
  }
  if(loss||last){
   var boat=P('boat',sea,0,.09,-4.6,.73),fisher=A(boat,'cat',0,1.24,0,.58)
  }
  if(first||last){
   var home=G(R),pip=A(R,'bunny',2.12,0,0,.95),shell=G(R),card=G(R),front=G(card),back=G(card),
       train=P('train',home,0,0,-2.3,1.6),bedroom=G(home);
   for(i=-2;i<=2;i++)B(shell,i%2?pink:0xffb5c9,i*.121,.24,0,.1,.31,.11).rotation.z=-i*.32;
   Q(card,milk,0,0,0,2.84,1.78,.096,.09);
   if(first){
    P('bed',bedroom,1.25,0,-1.55,1);Q(bedroom,wood,1,2.54,-1.42,3.7,.15,.94,.04);
    P('flower',bedroom,2.2,2.63,-1.35,1.24);
    var bag=P('bag',bedroom,-.24,0,.4,1.23);
    Q(front,0x82d7ef,0,0,.06,2.59,1.55,.04);P('boat',front,0,-.7,.11,.58);
    C(front,0xffffff,.17,.36,.23,.008,.41,.7).scale.z=.17
   }else{
    umbrella(front,-.62,-.01,.36).position.y=-.6;A(front,'bird',.5,-.56,.12,.43);
    for(i=-2;i<=2;i++)B(front,pink,i*.44,-.67,.2,.09,.057,.08)
   }
   L(back,first?'Come and see':'Tap three times,',0,.26,.058,2.61,.48,milk,ink);
   L(back,first?'our show!':'then clap with me!',0,-.26,.058,2.61,.48,milk,blue)
  }
  return function(){
   var coastOn=first?n>=8:last?n<10:true,dance=last&&n===12,clap=show&&n>=11||loss&&n===12||last&&n===8&&t>.5;
   h.view(0,2,0,8.45,show||loss&&n>=9?23:14);
   sea.visible=coastOn;rock.visible=!show&&!last&&!first&&(!tide||n<5)&&(!loss||n<6);
   water.position.z=-2.24+.134*sin(6*u);
   p.act(show&&n===1||dance?.7+.29*move:show&&n===9?.52:.1,clap?beat:0,first&&n===1||last&&n===7,.31);
   s.act(first&&n===8?.7+.29*move:show&&n===2?.94:.15,show&&n===11?beat:0,false,-.26);
   at(p,show?-1.32:loss?-2.49:-2.2,dance?.32*beat:0,show?.34:.52);
   bird.visible=false;orb.visible=false;crab.visible=!first&&!last;
   bird.pose({walk:move,wave:beat,tilt:.24*move});
   if(!loss){
    band.visible=coastOn&&(!first||n>=11)&&(!tide||n>=7);
    drummer.pose({clap:beat,tilt:.17*move});kit.rotation.z=.091*move
   }
   if(sunshade){
    sunshade.visible=(!tide||n>=7)&&(!first||n>=11);
    mat.visible=(!tide||n>=5)&&(!first||n>=11);rows.visible=(!tide||n>=6)&&(!first||n>=11)
   }
   if(first||last){
    home.visible=!coastOn;bedroom.visible=first&&n<7;train.visible=!bedroom.visible;
    train.position.x=first?7*a-3.5:-1;
    pip.visible=first?n>=2&&n<5:n>=10;
    pip.pose({clap:last&&n===11?beat:0,wave:dance?beat:.35,walk:move,tilt:.2*move});pip.position.y=dance?.3*beat:0;
    shell.visible=first?n<2||n===6||n===7:n>=6&&n<12;
    at(shell,first&&n===0?.64:last&&n>=10?1.22:-1.3,first&&n===0?2.66:first&&n===1||last&&n===7?1.56:.86,first&&n===0?-1.21:1.19);
    shell.rotation.z=.25*move;
    card.visible=first?n>=2&&n<5:n>=2&&n<6||n>=9&&n<12;
    at(card,0,1.58,1.21);back.visible=first?n===4:n>=9;front.visible=!back.visible&&(first||n>=3);
    card.rotation.y=.1*sin(u*5);if(first){bag.visible=n>=5;return}
   }
   if(loss||last){
    boat.visible=last?n===0:n===5||n===6;boat.position.x=last?3-3*a:2.2-2*from(5);
    boat.rotation.z=.09*sin(6*u);fisher.pose({wave:beat})
   }
   if(last){
    s.visible=n<2;orb.visible=n<2;bird.visible=n<2;at(bird,-.87,0,.85);
    at(orb,n===0?2.1:1.65-2.02*b,n===0?.4+1.3*(1-a):.42,n===0?-3.5+4.7*a:1.2);return
   }
   var x=0;
   if(id===581){
    var drop=n>=8?9:4,f=from(drop),jump=from(3);
    at(s,2.42-.92*jump,.36*jump+(n===3?.8*b:0),0);
    s.head.rotation.x=-.61*jump*(1-f);
    orb.visible=n>=3;at(orb,1.5-4.76*E((u-drop-.2)/1.19),.42+.36*(1-E((u-drop-.95)*3))+2.47*(1-E((u-drop)*2.7)),.83);
    x=n<3?1.22*sin(pi*u):-.46-2*E((u-drop-.6)*1.15)+2*from(drop+2);
    bird.visible=n>=11;at(bird,.13,.36+3.4*(1-from(11)),.45)
   }
   if(loss){
    var wave=from(2),draw=from(10);
    water.position.z+=3.65*(wave-from(4));water.position.y=.38*(wave-from(4));
    at(s,2.31+3*(from(1)-from(2)),0,.7);
    orb.visible=n<7;at(orb,1.65*(1-from(0))-.89*wave,.76+.13*sin(13*u)-.21*wave,.31-4*from(3));
    stone.visible=n===7;at(stone,2.21,2.83-2.38*a,1.4);
    balloon.visible=n===8;at(balloon,1.67*move,2.18+2*a,1);
    drawing.visible=n>=10;drawing.scale.setScalar(Math.max(.001,Math.min(1,draw*2)));crack.visible=t>.53||n>10;
    bird.visible=n>=11;at(bird,-1.52+3.04*from(11),.79*abs(sin(2*pi*from(11))),.71);
    x=n===10?1.17*sin(t*2*pi):-.86
   }
   if(tide||show){
    var come=tide?from(13):1;
    at(crowd,-1.66*(1-come),0,tide?-1.34+4.08*come:2.8);
    for(i=0;i<3;i++){
     guests[i].rotation.y=show&&n>=7&&n<=10?0:pi;
     guests[i].pose({blink:show&&(n===8||n===9||n===10&&t<.6)?1:0,clap:show&&n>=11?beat:0,walk:tide&&n===13?move:0})
    }
    crowd.visible=!tide||n>=11;
    bird.visible=show||n>=8;
    if(show){
     drawing.visible=n>=3;drawing.scale.setScalar(Math.max(.001,from(3)));
     at(bird,2.87-3.41*from(9)+.65*from(10),n>=10?.59*beat:0,-1.24+2*from(9));
     x=-2.63+3.98*from(3);s.position.x=1.57;s.head.rotation.x=n===2?.65*b:0
    }else{
     water.position.z+= (3.14+1.4*from(2)+from(3))*(1-from(4));
     water.position.y=(.23+.24*from(2))*(1-from(4));
     at(bird,.15,1+2.4*(from(8)-from(10)),0);
     mat.scale.x=Math.max(.01,from(5));rows.scale.z=Math.max(.01,from(6));sunshade.scale.y=Math.max(.01,from(7));
     x=n<5?0:1.39*sin(4*u)
    }
   }
   at(crab,x,(id===581&&abs(x)<2?.36:0)+.088*beat,tide?1.06+.84*from(3):.92);
   crab.rotation.z=.084*move
  }
 }
 function shop(){
  h.sky(0xace6ee,0xffefc9,0xffd9a9);
  var room=G(R),toby=friend(R,'T',1.93,.05,1.13),grand=friend(R,'G',2.85,-1.86,1.15),
      visitor=A(R,['bunny','pig','bear','cat','bunny'][id-586],-2.14,0,.36,1.02),
      clock=P('clock',room,0,2.87,-3.44,1.09);
  Q(room,0xffdfa6,0,2.38,-3.82,23,4.8,.26);
  Q(room,0xc97449,0,.22,-3.59,22,.44,.16);
  P('window',room,-2.79,1.8,-3.52,.86);P('chair',room,2.52,0,-2.65,.92);
  if(id===586){
   var train=P('train',R,0,0,0,.74,blue),manual=P('book',R,0,2.25,.27,1.55,milk),spokes=[];
   var roof=Q(train,red,-.85,1.69,0,1.31,.19,1.19,.04);
   for(i=-1;i<=1;i++)spokes.push(Q(train,milk,i*.98,.33,.65,.061,.49,.035));
   P('train',manual,0,.38,.33,.28,blue);Q(manual,red,-.24,.85,.35,.36,.07,.36);
   P('table',room,-2.3,0,-2,.74)
  }
  if(id===587){
   var kit=drum(R,0,.61,1,1.18),lid=Q(kit,blue,0,0,.7,.54,.62,.09,.04),sticks=[],stuff=G(R),
       bedroom=G(R),bro=A(bedroom,'pig',1.71,.87,-.8,.69),quilt=Q(bedroom,blue,1.74,1.24,-.13,1.69,.88,.38,.14);
   P('bed',bedroom,1.43,0,-1.13,1);
   for(i=-1;i<=1;i++){
    var stick=G(R,i*.42,1.27,1.16);C(stick,wood,0,.57,0,.039,.039,1.14);B(stick,gold,0,0,0,.11);sticks.push(stick)
   }
   Q(stuff,blue,-.79,.4,0,.29,.62,.25,.1);B(stuff,blue,-.95,.15,0,.31,.14,.15);
   B(stuff,pink,0,.32,0,.24,.34,.19);B(stuff,pink,.2,.25,0,.14,.18,.14);
   B(stuff,leaf,.86,.19,0,.36,.33,.32);B(stuff,gold,.86,.54,0,.112);C(stuff,milk,.86,.12,0,.39,.39,.14)
  }
  if(id===588||id===590){
   var table=G(R);C(table,wood,0,1.34,0,1.34,1.34,.19);
   for(i=-1;i<=1;i+=2)for(j=-1;j<=1;j+=2)C(table,wood,i*.81,.65,j*.71,.105,.082,1.3)
   if(id===588){
    var mug=G(table,0,1.44,0),hole=B(R,0x64433b,.81,.015,.71,.32,.035,.31),
        toast=Q(table,gold,-.6,1.53,.46,.57,.16,.53,.068),kitchen=G(R);
    C(mug,blue,0,.26,0,.26,.218,.52);O(mug,blue,.266,.28,0,.14,.042);C(mug,wood,0,.52,0,.218,.218,.02);
    P('table',kitchen,-1,0,-2.53,1);for(i=-1;i<=1;i++)P('apple',kitchen,i*.61-1,1.54,-2.54,.56)
   }
  }
  if(id===589){
   var toy=G(R),ear=B(toy,wood,.36,1.41,0,.19),cloth=G(R),scarf=G(R),note=Q(scarf,milk,.61,.24,.067,.4,.54,.04);
   B(toy,wood,0,.52,0,.41,.51,.34);B(toy,wood,0,1.07,0,.56,.47,.4);B(toy,wood,-.36,1.41,0,.21,.15,.14);
   B(toy,milk,0,.96,.35,.19,.13,.1);B(toy,ink,0,1,.44,.074);
   for(i=-1;i<=1;i+=2){
    B(toy,ink,i*.19,1.13,.37,.064);B(toy,wood,i*.29,.17,.17,.18);B(toy,wood,i*.39,.61,.12,.15,.23,.16);
    Q(cloth,i<0?0x673629:0xe5ac69,i*.38,1,0,.68,.65,.27,.06).rotation.z=.2*i
   }
   P('box',cloth,0,0,0,.86);
   Q(scarf,red,0,0,0,2.38,.67,.11,.05);var patch=Q(scarf,wood,-.61,0,.11,.58,.49,.06,.04);
   Q(scarf,wood,.61,0,.11,.58,.49,.06,.04)
  }
  if(id===590){
   var board=G(R,0,3.42,-.72),pig=A(R,'pig',2.81,0,.82,.83),cat=A(R,'cat',-.93,0,.23,.77),
       ben=A(R,'bear',-2.53,0,-1.38,.85),pair=G(board),paint=P('pencil',R,0,0,0,.78,blue);
   Q(board,wood,0,0,0,6.98,2.17,.23,.1);Q(board,milk,0,0,.13,6.74,1.95,.07);
   var engine=P('train',board,-2.62,-.27,.32,.43,blue),icon=drum(board,2.68,.12,.38,.79),
       title=L(board,'REPAIR SHOP',0,.43,.18,3.83,.7,milk,blue),bear=A(board,'bear',1.54,-.84,.34,.37);
   friend(pair,'G',-.58,.43,.46).position.y=-.92;friend(pair,'T',.54,.45,.35).position.y=-.92
  }
  return function(){
   h.view(0,2.14,0,8.58,15);
   clock.hand.rotation.z=-u*(id===586&&n===1?14:.53);
   grand.visible=id===586&&n<3||id===587&&n===7||id===589&&n===7;
   grand.act(.29*beat,0,false,-.34);
   toby.act(.16+.12*beat,0,false,-.35);
   visitor.pose({look:.36,tilt:.14*sin(6*u),wave:.48*beat,walk:n===0?move:0});
   if(id===586){
    visitor.visible=n>=4;visitor.position.x=-2.08-3*(1-from(4))-3*(from(7)-from(8));
    visitor.pose({walk:n===4||n===7||n===8?move:0,wave:n===10?.9:.16,look:.34});
    train.visible=n>=3;manual.visible=n>=8;
    at(train,-5*(1-from(3))+.46*(from(4)-from(8)),.94*from(5)-.61*from(9)-.33*from(10),1.24);
    train.rotation.x=n===6?-1.4*b:0;
    for(i=0;i<3;i++)spokes[i].rotation.z=-18*Math.min(u,10.45);
    roof.position.y=1.69-(n===10?.1*b:0)
   }
   if(id===587){
    bedroom.visible=n>=8;toby.visible=n<8;kit.visible=n<8;
    grand.position.y=n===7?.8*b:0;grand.rotation.z=n===7?-.39*b:0;
    kit.rotation.z=pi*(from(2)-from(3));kit.position.y=.62+.89*(from(2)-from(5));
    lid.position.x=.56*from(5);stuff.visible=n>=5;
    at(stuff,0,1.42*(1-from(5)),2.12);stuff.scale.setScalar(Math.max(.01,from(5)));
    for(i=0;i<2;i++){
     sticks[i].visible=n===1||n===7;sticks[i].rotation.z=(i?1:-1)*(.19+.65*beat);
     sticks[i].position.y=1.27+.58*beat
    }
    quilt.position.y=1.24+.86*from(9);bro.pose({blink:n>=9?1:0})
   }
   if(id===588){
    kitchen.visible=hole.visible=n>=6;clock.visible=n<6;
    at(table,-.59*from(8),0,.22);table.rotation.z=n===1||n===6||n===7?-.074+.074*move:0;
    mug.visible=n===1||n>=3;mug.position.x=n===1?.18+.81*a:.18;
    toast.visible=n===1||n>=9;toast.position.x=-.6+2.18*from(9);
    toby.rotation.z=n===7?.96*b:0;toby.position.x=n===7?2.58:2.13;
    if(n===7||n===8)h.view(.36,1.1,0,6.2,21)
   }
   if(id===589){
    cloth.visible=n>=2&&n<=4;at(cloth,.01,0,.95);
    scarf.visible=n>=6;at(scarf,.11,1.01,1.16);patch.visible=n<8;note.visible=n===10;
    ear.visible=n>=8;at(toy,-1.89+.53*from(8),.39+.67*from(8),1.23);
    visitor.pose({hug:1,blink:n===8?1:0,look:.2,tilt:n===9?.24*move:-.14})
   }
   if(id===590){
    var working=n>=4&&n<=8;
    grand.visible=n===0||n>=9;at(grand,n===0?-2-3*a:-2.11-3*(1-from(9)),0,.61);
    grand.act(n===11?.88:.14,0,false,.4);
    board.visible=n>=2;title.visible=n>=7;title.scale.x=Math.max(.01,from(7));
    engine.visible=n>=4;icon.visible=bear.visible=n>=5;pair.visible=n>=8;
    visitor.visible=working;visitor.position.x=-2.91;
    pig.visible=cat.visible=working&&n>=5;ben.visible=n===6;
    table.visible=n>=6&&n<=8;table.position.x=-5*(1-from(6));
    toby.position.x=working?.86:1.6;toby.position.y=cat.position.y=working?1.44*from(6):0;
    paint.visible=n>=3&&n<=8;paint.rotation.z=-.46;
    at(paint,n===4?-3:n===5?2.31:n===7?3*a-1.8:.08,1.61+.16*move+(n===7?1.14:0),.98);
    if(n===10)h.view(0,2.87,0,6.46,10)
   }
  }
 }
};
