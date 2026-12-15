window.momoScene=function(h,id){
 var T=h.T,root=h.root,group=h.group,ball=h.ball,box=h.box,tube=h.tube,ring=h.ring,shade=h.shade,
     sin=Math.sin,cos=Math.cos,pi=Math.PI,ease=h.ease,rain=+id===5,i,j;
 function span(time,start,end){return ease((time-start)/(end-start));}
 function bump(t,a,b){return sin(pi*span(t,a,b));}
 function size(obj,s){obj.visible=s>.001;obj.scale.setScalar(Math.max(.001,s));}
 function cloud(x,y,z,color){
   var g=group(root,x,y,z);
   ball(g,color,0,0,0,1.24,.36,.47);
   ball(g,color,-.29,.24,0,.55,.55,.49);
   ball(g,color,.36,.18,0,.43,.42,.43);
   return g;
 }
 // Batch the meadow details and repeating patterns into single draw calls.
 var dummy=new T.Object3D();
 function batch(p,geometry,count){
   var m=new T.InstancedMesh(geometry,new T.MeshLambertMaterial(),count);
   m.frustumCulled=false;p.add(m);return m;
 }
 function put(m,k,c,x,y,z,w,d,l,r){
   dummy.position.set(x,y,z);dummy.scale.set(w,d,l);dummy.rotation.set(0,0,r||0);
   dummy.updateMatrix();m.setMatrixAt(k,dummy.matrix);
   if(c!==null)m.setColorAt(k,new T.Color(c));
 }
 h.sky(rain?0x7599c7:0x70d6f3,rain?0xd4e8f3:0xfff8d6,rain?0x7dc7b3:0xbbe976);
 var meadow=batch(root,new T.SphereGeometry(1,14,10),140),k=0;
 for(i=-7;i<=4;i++){
   put(meadow,k++,i%2?0x74c792:0x97d690,i*2.9,-.32,-6.7,3,1.95+.64*cos(i*2),1.9);
   for(j=0;j<3;j++)
     put(meadow,k++,[0x359d73,0x54b778,0x76ce68][j],i*2.9+j,0,-3.8+.31*j,1.2,.75+.34*sin(4*i+j),.75);
 }
 for(i=0;i<10;i++){
   var x=[-3.5,3.6,-3.1,3.24,-2.7,2.7,-10.5,-4,-10,-5][i],
       z=[1.4,1.7,-.65,-.9,-2.6,-2.4,.72,1.92,-2,-1][i],y=.49+.1*sin(i*4);
   for(j=-1;j<=1;j+=2)put(meadow,k++,0x39965f,x+.1*j,.19,z,.1,.27,.11,-.65*j);
   for(j=0;j<5;j++)put(meadow,k++,i%2?0xff8da7:0xfffaf0,x+.125*sin(1.257*j),y+.125*cos(1.257*j),z,.097,.098,.08);
   put(meadow,k++,0xffb721,x,y,z+.08,.103,.1,.073);
 }
 meadow.count=k;
 var pup=h.animal(root,'dog',0,0,0,1.08),cat=h.animal(root,'cat',0,0,0,1.06);
 var dogShade=shade(root,0,.025,0,1,.67),catShade=shade(root,0,.026,0,1,.67);
 function blink(t){return Math.pow(Math.max(0,cos(t*3.8)),55);}
 if(!rain){
   cloud(-9.35,3.12,-5.8,0xfffdf1);cloud(-4.5,3.68,-6,0xfffdf1);cloud(-2.1,2.53,-6,0xfffdf1);
   var tree=group(root,1.69,0,-2.02);
   shade(tree,-1.13,.012,.9,4.35,2.97);
   tube(tree,0xad6139,0,1.89,0,.32,.57,3.85);
   for(i=-1;i<=1;i+=2){
     tube(tree,0xad6139,.59*i,2.84,0,.215,.26,2.32).rotation.z=-i*.9;
     ball(tree,0xad6139,.43*i,.19,0,.55,.19,.39);
   }
   ball(tree,0x3ba360,-.87,4.02,0,1.97,1.29,1.34);
   ball(tree,0x68bc45,.89,4.41,0,1.65,1.67,1.35);
   ball(tree,0x89d148,-.55,5.15,.24,1.78,1.42,1.39);
   ball(tree,0x71c94e,-1.89,4.17,.24,1.29,.98,1.26);
   for(i=0;i<7;i++){
     x=i*.71-2.47;y=3.91+.43*sin(i*4);
     ball(tree,0xff5151,x,y,1.29,.17,.18,.16);
     ball(tree,0x287947,x+.071,y+.19,1.29,.12,.061,.068).rotation.z=.58;
   }
   var mat=group(root,0,.05,.41),checks=batch(mat,new T.BoxGeometry(1,1,1),140);
   box(mat,0xfff6d8,0,0,0,5.3,.072,3.65,.036);
   for(i=0;i<14;i++)for(j=0;j<10;j++)
     put(checks,10*i+j,[0xffefce,0xff9080,0xe73950][i%2+j%2],(i-6.5)*.37,.038,(j-4.5)*.35,.371,.008,.351);
   var basket=group(root);
   shade(basket,0,.011,0,.99,.61);
   box(basket,0xbc6933,0,.41,0,1.62,.81,1,.2);
   for(i=0;i<4;i++)box(basket,i===3?0xfda73a:0xe59a45,0,.18+i*.2,0,1.59+i*.06,.135,1.01+i*.046,.065);
   for(i=-1;i<=1;i+=2)box(basket,0xaa532e,.5*i,.43,.55,.12,.68,.1,.04);
   h.mesh(basket,new T.TorusGeometry(.796,.077,8,36,pi),0x974626,0,.74,-.3);
   ball(basket,0xffda66,0,.49,.574,.13,.13,.055);
   function apple(color){
     var a=group(root);
     for(var side=-1;side<=1;side+=2)ball(a,color,.087*side,0,0,.295,.346,.33);
     tube(a,0x804320,0,.36,0,.04,.04,.28).rotation.z=.23;
     ball(a,0x459e38,.118,.456,0,.19,.083,.08).rotation.z=.46;
     ball(a,0xfff2dc,-.144,.156,.305,.05,.073,.018);return a;
   }
   var red=apple(0xf42139),green=apple(0x9ddd27),juice=group(root);
   box(juice,0xffa107,0,0,0,.645,1.04,.53,.062);
   box(juice,0xfff6d6,0,.45,0,.65,.16,.55,.045);
   tube(juice,0x28ac86,.14,.65,0,.042,.042,.36);
   tube(juice,0x28ac86,.22,.88,0,.042,.042,.25).rotation.z=-1;
   ball(juice,0xfff8dc,0,-.036,.268,.26,.26,.022);
   ball(juice,0xff8614,0,-.061,.29,.178,.18,.023);
   ball(juice,0x43ac48,.071,.133,.294,.12,.055,.025).rotation.z=.46;
   return function(n,t){
     var q=n+t,pan=span(q,5,6.55),travel=span(q,5.43,6.83),leave=span(q,11.38,12),
       center=-7*(1-travel)-5.3*leave,step=sin(q*23)*(bump(q,5.41,6.88)+bump(q,11.31,12)),
       sit=span(q,6.57,6.97)-span(q,11,11.35),bob=.15*Math.abs(step),
       speak=bump(t,.04,.87),first='111212112221'[n]==='1',offer=span(q,7,7.54),take=span(q,8.13,8.84),
       sip=span(q,9,9.84),bite=bump(q,10,10.72),pack=span(q,11,11.41);
     h.view(-7*(1-pan),1.79+.64*bump(q,4.94,6.94),0,6.25+2.2*bump(q,4.93,6.98),18);
     mat.scale.set(Math.max(.001,sit),1,Math.max(.001,sit));
     var stand=.11*sit+bob;
     cat.position.set(center-1.41,stand,0);pup.position.set(center+1.41,stand,0);
     catShade.position.set(center-1.41,.021+.08*sit,0);dogShade.position.set(center+1.41,.021+.08*sit,0);
     cat.rotation.y=.41+.59*step*step-1.41*leave;pup.rotation.y=-.41+1.42*step*step-.59*leave;
     cat.scale.y=1.06-.15*sit;pup.scale.y=1.08-.15*sit;
     cat.pose({walk:step,blink:blink(q+.83),tilt:.15*speak*(first?-1:1),wiggle:sin(9*q),reach:(n===1||n===7||n===9)?speak:0,wave:n===0||n===5?speak:0,look:.2});
     pup.pose({walk:-step,blink:Math.max(blink(q+.36),bite),tilt:.19*speak*(first?-1:1),wiggle:sin(12*q),reach:n===3||n===8||n===10?speak:0,wave:n===2?speak:0,look:.79*bump(q,5,6.87)});
     basket.position.set(center,.12*sit+bob+.38*(travel-pan+1-sit)*span(q,4.68,5),1.08);
     function carry(o,appear,load,slot,high,sx,sy,sz,pass,tx,ty,tz){
       var a=span(q,appear,appear+.38),b=span(q,load,load+.51),f=pass*(1-pack);
       size(o,a*(1-.27*b+.27*f));
       o.position.set(center+sx*(1-b)+slot*b+(tx-slot)*f,
         sy*(1-b)+(basket.position.y+high)*b+(ty-basket.position.y-high)*f+.52*sin(pi*b)+.35*sin(pi*f),
         sz*(1-b)+1.11*b+(tz-1.11)*f);
     }
     carry(green,1.21,4,-.51,.91,-1.63,1.05,.86,offer,.02,.47,1.94);
     carry(red,1,4.13,0,1.04,-.82,1.38,.88,offer,-.77+1.84*take,1.06+.4*sin(pi*take)+.18*bite,1);
     if(n===10||n===11)size(red,(1-.35*span(q,10.26,10.56))*(1-.27*pack));
     carry(juice,3,4.38,.52,1.03,.93,1.29+.19*bump(q,3.23,4),.91,sip,-1.07,.685,1.02);
     juice.rotation.z=-.19*bump(q,3,4)+.22*bump(q,9,9.84);
   };
 }
 function pool(x,z,w,d){
   ball(root,0xa6efff,x,.013,z,w,.028,d);
   ball(root,0x41bae6,x,.032,z,.93*w,.031,.93*d);
   ball(root,0xdbfcff,x-.41*w,.058,z+.28*d,.24*w,.012,.06*d);
   ball(root,0xdbfcff,x+.52*w,.058,z-.38*d,.13*w,.011,.05*d);
 }
 pool(.61,.37,1.76,1.47);pool(-2.26,.49,.78,.68);pool(3.18,-1.26,.87,.73);
 var clouds=[cloud(-2,3.2,-4.9,0xb7cde1),cloud(0,3.44,-5,0xd5deeb),cloud(2.09,3.18,-4.86,0xb7cde1)],
     sun=group(root,-2.18,3,-5.2),boots=[],wet=[],drops=batch(root,new T.SphereGeometry(1,6,5),116);
 ball(sun,0xffd128,0,0,0,.59);
 for(i=0;i<10;i++)ball(sun,0xffb61f,.83*sin(i*pi/5),.83*cos(i*pi/5),0,.053,.139,.054).rotation.z=-i*pi/5;
 for(i=0;i<4;i++){
   var b=group(root),upper=i<2?0xffc313:0xff5e50,sole=i<2?0xe46418:0x973764;
   boots.push(b);
   box(b,sole,0,.085,.12,.601,.14,.99,.067);
   box(b,upper,0,.237,.115,.59,.34,.98,.155);
   tube(b,upper,0,.365,-.05,.32,.28,.49);
   tube(b,sole,0,.581,-.05,.339,.337,.084);
   if(i<2){
     var dew=group(b);
     wet.push(dew);
     ball(dew,0x47c9ff,.08,.386,.367,.069,.12,.065);
     ball(dew,0xb6f6ff,-.12,.245,.613,.056,.075,.047);
   }
 }
 // The curved panels meet along raised ribs and dip at each tip.
 var umbrella=group(root),fabric=group(umbrella,0,3.37,0);
 tube(umbrella,0x5d4354,0,2.29,0,.043,.043,2.51);
 h.mesh(umbrella,new T.TorusGeometry(.153,.052,8,16,pi),0x5d4354,.153,1.05,0).rotation.z=pi;
 for(i=0;i<10;i++){
   var vertices=[],faces=[];
   for(j=0;j<=8;j++)for(k=0;k<=8;k++){
     var theta=(i+k/8)*pi/5,radius=2.32*sin(j*pi/16);
     vertices.push(radius*sin(theta),1.03*cos(j*pi/16)+.16*sin(k*pi/8)*Math.pow(j/8,5),radius*cos(theta));
     var a=j*9+k;
     if(j*k)faces.push(a-10,a-1,a,a-10,a,a-9);
   }
   var geo=new T.BufferGeometry();
   geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));geo.setIndex(faces);geo.computeVertexNormals();
   h.mesh(fabric,geo,new T.MeshLambertMaterial({color:[0xff4746,0xffbd19,0xff783b,0xffdd54,0xf74765][i%5],side:T.DoubleSide}));
   ball(fabric,0xfff0bf,2.32*sin(i*pi/5),0,2.32*cos(i*pi/5),.066);
 }
 ball(fabric,0x714054,0,1.07,0,.094,.18,.094);
 var splash=batch(root,new T.SphereGeometry(1,10,7),22),ripple=ring(root,0xdcffff,0,.082,0,1,.027);
 ripple.rotation.x=-pi/2;
 return function(n,t){
   var q=n+t,putOn=span(q,1.1,1.72),off=span(q,11.04,11.75),
       small=bump(q,2,2.39)+bump(q,2.46,2.89),big=bump(q,4.12,5.17),
       join=span(q,8,8.82),clear=span(q,9.06,9.92),sunrise=span(q,10,10.69),
       px=-2.24+2.83*span(q,4.12,5.17)-1.53*join-.95*off,
       cx=2.38-1.34*join+.85*off,hop=small*.69+big*1.51,
       lift=.53*bump(q,1,1.84)+.62*bump(q,11,11.84),
       booted=putOn-off,jump=.24*booted+hop+lift,
       focus=bump(q,5.84,7.22),wide=bump(q,3,4.31),open=span(q,8.24,8.86)-span(q,10,10.61);
   h.view(.35*focus,2.06-1.14*focus-.37*wide,0,7.48-3.98*focus,14+11*wide+4*focus);
   function clearColor(a,b){return new T.Color(a).lerp(new T.Color(b),sunrise).getHex();}
   h.sky(clearColor(0x7599c7,0x63cff7),clearColor(0xd4e8f3,0xfff5ce),clearColor(0x7dc7b3,0xa9dc83));
   for(i=0;i<3;i++)clouds[i].position.x=(i-1)*2.11+.144*sin(q+i)+(i===0?-4:4)*sunrise;
   size(sun,sunrise);sun.rotation.z=q;
   pup.position.set(px,jump,0);cat.position.set(cx,.24*booted+lift,0);
   dogShade.position.set(px,.079,0);catShade.position.set(cx,.079,0);
   pup.rotation.y=.26+.46*big;cat.rotation.y=-.29;
   pup.pose({blink:Math.max(blink(q+.64),bump(q,5.1,5.53)),tilt:.18*sin(q*4),reach:Math.max(big,small),wave:bump(q,3,4)+bump(q,10,11),wiggle:sin(q*8)});
   cat.pose({blink:blink(q+.12),tilt:-.146*cos(q*4),wave:bump(q,1,2)+bump(q,4,5),hug:open,wiggle:cos(q*9)});
   for(i=0;i<4;i++){
     var side=i%2?1:-1;
     boots[i].position.set((i<2?px:cx)+side*.323, .075+(i<2?hop:0),.23+1.26*(1-booted));
     if(i<2)size(wet[i],span(q,5.18,5.5));
   }
   size(umbrella,open);umbrella.position.set(.69*(1-join),.05,.44);
   var hit=q>=5?5.17:q>=2.8?2.89:2.39,age=(q-hit)/.69,large=hit>5;
   splash.visible=ripple.visible=age>=0&&age<1;
   if(splash.visible){
     ripple.position.set(px,.087,.37);ripple.scale.setScalar((large?1.49:.75)*(.36+.64*age));
     for(i=0;i<22;i++){
       var angle=2*pi*i/22,force=large?1:.54,amp=.36+age*force*(1.23+.4*cos(i*9)),s=.091*force*(1-age);
       put(splash,i,i%3?0x44c6ff:0xcaffff,px+amp*sin(angle),.09+force*(1.4+.66*cos(i*14))*sin(pi*age),.36+amp*cos(angle),s,2*s,s,-sin(angle)*age);
     }
     splash.instanceMatrix.needsUpdate=splash.instanceColor.needsUpdate=true;
   }
   drops.visible=clear<1;
   for(i=0;i<116&&drops.visible;i++){
     var dy=6.3*(1-((q*1.12+i*.618)%1)),dx=(i*3.72)%12-6+dy*.152,dz=(i*1.754)%7-5;
     var length=(i%4?.125:.19)*(1-clear);
     if((open>.68&&Math.abs(dx)<2.26&&dy<4.2&&dz>-1.6)||(dz>.55&&dy<2.7&&(Math.abs(dx-px)<.99||Math.abs(dx-cx)<.99)))length=0;
     put(drops,i,i%2?0xc7faff:0x7ac2ff,dx,dy,dz,.022*(1-clear),length,.022,-.15);
   }
   drops.instanceMatrix.needsUpdate=true;
   if(drops.instanceColor)drops.instanceColor.needsUpdate=true;
 };
};
