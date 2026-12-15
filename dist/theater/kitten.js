// 找小猫
window.momoScene=function(h,id){
 var T=h.T,root=h.root,group=h.group,ball=h.ball,box=h.box,tube=h.tube,ring=h.ring,shade=h.shade;
 var pi=Math.PI,sin=Math.sin,cos=Math.cos,ease=h.ease,i;
 var cream=0xfff7df,wood=0xeb9559,gold=0xffc14a,blue=0x6578df,mint=0x38c9bf,red=0xf34a50;
 h.sky(0x91d9dd,0xbcebe1,0xffdbab);
 function star(p,x,y,z,r,c){
   var s=new T.Shape();
   for(var k=0;k<10;k++){
     var a=k*pi/5,d=r*(k%2?.50:1);
     s[k?'lineTo':'moveTo'](sin(a)*d,cos(a)*d);
   }
   s.closePath();
   return h.mesh(p,new T.ExtrudeGeometry(s,{depth:.015,bevelSegments:2,bevelThickness:.015,bevelSize:.015}),c,x,y,z);
 }
 // Nursery wall and circular window
 box(root,0xa3e2db,0,7,-4.2,40,14,.25);
 box(root,cream,0,.22,-4,40,.44,.22,.065);
 for(i=-11;i<=11;i++) box(root,0xb5eae1,i*.91,5,-4.07,.16,10,.02);
 var win=group(root,2.15,3.36,-3.93);
 tube(win,0x65cfff,0,0,0,1.19,1.19,.1).rotation.x=pi/2;
 ring(win,wood,0,0,.04,1.16,.14);
 ring(win,cream,0,0,.12,1.13,.105);
 ball(win,gold,.42,.48,.09,.31,.31,.07);
 for(i=0;i<3;i++) ball(win,0xffffff,-.46+i*.25,.25,.11,.26,i===1?.24:.13,.06);
 ball(win,0x59bea1,.24,-.65,.08,.67,.35,.06);
 ball(win,0x86ce6b,-.22,-.77,.11,.55,.26,.06);
 box(win,cream,0,0,.2,2.24,.085,.09,.04);
 box(win,cream,0,0,.2,.085,2.24,.09,.04);
 // Hanging stars
 for(i=0;i<4;i++){
   var x=-3.35+i*.99,y=[4.22,3.88,4.51,3.64][i];
   tube(root,cream,x,y+3,-3.77,.015,.015,6);
   star(root,x,y,-3.77,i%2?.22:.31,[gold,cream,0xff837d,gold][i]).rotation.z=.23*(i%2?-1:1);
 }
 var bed=group(root,-1.53,0,-1.43);
 shade(bed,0,.01,0,2.96,1.89);
 for(i=0;i<4;i++){
   var l=i%2?-2.04:2.04,back=i>1?-1.04:1.04,ht=l<0?3.01:2.22;
   tube(bed,wood,l,ht/2,back,.135,.155,ht);
   ball(bed,gold,l,ht,back,.177);
   shade(bed,l,.013,back,.3,.28);
 }
 box(bed,wood,-2.04,2.29,0,.23,1.14,2.16,.11);
 box(bed,wood,0,1.68,0,4.22,.3,2.26,.105);
 box(bed,cream,0,1.98,0,4.09,.38,2.25,.185);
 box(bed,blue,.54,2.13,0,2.99,.57,2.55,.21);
 box(bed,0x9faaff,-.84,2.17,0,.39,.58,2.59,.155);
 box(bed,cream,-1.49,2.4,0,.86,.39,1.91,.18).rotation.z=-.32;
 for(i=0;i<5;i++) star(bed,-.32+i*.506,2.13,1.28,.119,i%2?cream:gold).rotation.z=i*.39;
 // Low oval carpet
 var rug=group(root,0,0,2.29);
 tube(rug,0xeba076,0,.023,0,3.98,3.98,.046).scale.z=.48;
 tube(rug,cream,0,.05,0,3.84,3.84,.013).scale.z=.48;
 tube(rug,0xffca88,0,.06,0,3.68,3.68,.012).scale.z=.48;
 // High-top sneaker. The front and back of the cuff straddle the kitten.
 var shoe=group(root,2.02,.07,1.37);
 shade(shoe,0,.006,0,1.88,.98);
 box(shoe,cream,0,.2,0,2.95,.39,1.43,.19);
 box(shoe,0x294479,0,.15,0,2.97,.064,1.45,.032);
 box(shoe,red,-.28,.56,0,2.27,.65,1.34,.31);
 box(shoe,cream,-1.04,.54,0,.86,.59,1.36,.29);
 box(shoe,red,.54,.66,0,1.73,.94,1.32,.23);
 box(shoe,red,.54,1.31,-.59,1.76,.63,.23,.105);
 box(shoe,0xbb3747,.54,1.53,-.48,1.61,.22,.13,.06);
 box(shoe,red,.54,1.12,.59,1.76,.89,.23,.105);
 box(shoe,0xff7671,.54,1.52,.6,1.77,.23,.28,.115);
 box(shoe,red,1.35,1.18,0,.18,.83,1.27,.09);
 box(shoe,red,-.31,1,0,.61,.95,1.31,.19).rotation.z=.52;
 for(i=0;i<3;i++){
   x=-.64+.17*i;y=.72+.21*i;
   ring(shoe,0xb42c41,x,y,.676,.074,.026);
   box(shoe,cream,x-.058,y+.09,.34,.101,.31,.8,.05).rotation.z=.52;
 }
 ball(shoe,cream,.67,.936,.708,.39,.39,.052);
 ring(shoe,blue,.67,.936,.761,.321,.018);
 star(shoe,.67,.936,.76,.235,blue);
 // Sweep the room before narrowing the search to the bed and shoe.
 var lens=group(root);
 ring(lens,0x254962,0,0,0,.655,.071);
 ring(lens,cream,0,0,.012,.572,.023);
 box(lens,wood,.75,-.75,0,.225,.92,.20,.09).rotation.z=pi/4;
 ball(lens,cream,-.28,.328,.044,.16,.045,.04).rotation.z=.78;
 var cat=h.animal(root,'cat',2.56,.08,1.37,.583);
 var shadow=shade(root,0,.081,0,.74,.49);
 var toy=group(root);
 ball(toy,0x13bdbe,0,0,0,.338);
 ball(toy,cream,0,0,0,.342,.119,.342);
 ball(toy,0x1479b0,0,0,0,.344,.053,.344);
 var drop=shade(root,0,.087,0,.43,.33);
 // End poses. Camera coordinates then cat and ball positions.
 var cues=[
 [0,1.94,0,8.3,11,2.56,.08,1.37],
 [-1.53,1.34,-.35,5.3,5,2.56,.08,1.37],
 [2,1.44,1.37,4.64,8,2.56,.39,1.37],
 [2.43,1.82,1.37,3.15,7,2.56,.69,1.37],
 [2.43,1.92,1.37,3.15,7,2.56,1.05,1.37],
 [2,1.47,1.37,4.43,9,2.56,1.15,1.37],
 [1.48,1.23,2,5,12,.49,.074,2.69],
 [1.4,1.04,2.75,4.57,13,.49,.074,2.69,2.71,3.39],
 [.15,1,2.78,5,14,.49,.074,2.69,-.64,3.39],
 [-1.42,1.14,1.88,5.34,15,-1.1,.074,1.88,-2.57,1.1],
 [-1.68,1.21,0,5.15,7,-1.18,.074,.94,-2.43,-1.12],
 [-1.71,1.1,-.74,4.89,5,-1.23,.01,-.95,-2.43,-1.12]
 ];
 return function(n,t){
   var a=cues[Math.max(0,n-1)],b=cues[n],u=ease(t*1.32),v=ease((t-.09)*1.23);
   function mix(i,f){return a[i]+(b[i]-a[i])*f;}
   lens.visible=n<2;
   lens.position.set(n===0?.74-2.29*v:-1.55+.6*sin(t*2*pi),n===0?2.55-1.05*v+.29*sin(pi*v):1.5-.31*v,3.05);
   lens.scale.setScalar(n===1?1-ease((t-.57)*3):1);
   var pan=n===0?sin(pi*t):0;
   h.view(mix(0,u)-.27*pan,mix(1,u)+.27*(n===6?sin(pi*v):pan),mix(2,u),mix(3,u)+.33*pan,mix(4,u));
   var jump=n===6?sin(pi*v):0,run=n===9||n===11,phase=sin(8*pi*v);
   var x=mix(5,v),y=mix(6,v),z=mix(7,v);
   if(n===6){
     x=mix(5,ease((t-.32)*1.65));
     z=mix(7,ease((t-.23)*2.06));
     y+=1.29*jump;
   }
   var bob=run?.105*Math.abs(phase):n>=2?.025*sin(2*pi*t):0;
   cat.position.set(x,y+Math.max(0,bob),z);
   shadow.visible=n>=7||(n===6&&v>.55);
   shadow.position.set(x,n===11&&z<.48?.014:.079,z);
   var look=n===7?.64*v:n===8?.64-1.42*v:n===9?-.78:n===10?-.78+.46*v:n===11?-.32*(1-v):0;
   cat.rotation.y=look*.69;
   cat.pose({blink:t>.77&&t<.85?sin((t-.77)*pi/.08):0,tilt:n===4?.18*v:n===5?.18*(1-v):.094*sin(t*2*pi),look:look*.55,wiggle:sin(4*pi*t),walk:run?phase:0,reach:jump,wave:n===11?ease((t-.63)*3):0});
   toy.visible=drop.visible=n>=7;
   if(n>=7){
     var f=n===8?t*t:n===9?t:n===10?1-Math.pow(1-t,2):v;
     var bx=n===7?b[8]:mix(8,f),bz=n===7?b[9]:mix(9,f);
     var bounce=n===7?2.97*Math.pow(1-t,2)*Math.abs(cos(t*2.65*pi)):0;
     var base=.07*ease((bz-.63)*3);
     toy.position.set(bx,.34+base+bounce,bz);
     toy.rotation.set((bz-3.39)*2.95,0,.48+(2.71-bx)*2.95);
     drop.position.set(bx,bz<.81?.014:.084,bz);
   }
 };
};
