// A single reusable canvas. Render once on lesson changes, never in an animation loop.
(function(T){
 var renderer,cam,world;
 window.drawLesson=function(id){
  if(!renderer){
   renderer=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true});
   renderer.setSize(504,432,false);document.getElementById('art').appendChild(renderer.domElement);
   cam=new T.OrthographicCamera(-3.5,3.5,3,-3,.1,50);cam.position.set(0,1.5,12);cam.lookAt(0,0,0)
  }
  if(world)world.traverse(function(o){if(o.isMesh){o.geometry.dispose();o.material.dispose()}});
  world=new T.Scene();
  world.add(new T.HemisphereLight(0xfff9ef,0xe3ddfc,.77));
  var light=new T.DirectionalLight(0xfff6dd,.52);light.position.set(-5,8,6);world.add(light);
  var cream=0xfff7dd,green=0x278a76,red=0xf57445,gold=0xffca49,dark=0x263c47,blue=0x5796da,pink=0xffa894;
  function mesh(geo,c,x,y,z,angle){
   var m=new T.Mesh(geo,new T.MeshLambertMaterial({color:c}));
   m.position.set(x,y,z);m.rotation.z=angle||0;world.add(m);return m
  }
  function ball(c,x,y,z,w,h,d,r){
   var m=mesh(new T.SphereGeometry(1,24,16),c,x,y,z,r);m.scale.set(w,h,d);return m
  }
  function box(c,x,y,z,w,h,d,r){return mesh(new T.BoxGeometry(w,h,d),c,x,y,z,r)}
  function cone(c,x,y,z,w,h,r){return mesh(new T.ConeGeometry(w,h,24),c,x,y,z,r)}
  function ring(c,x,y,z,w,t){return mesh(new T.TorusGeometry(w,t,10,32),c,x,y,z)}
  function face(y,z){
   for(var s=-1;s<=1;s+=2){ball(dark,s*.47,y,z,.09,.135,.08);ball(pink,s*.77,y-.23,z-.11,.18,.1,.08)}
   ball(dark,0,y-.16,z+.05,.105,.075,.08)
  }
  ball(id==2?0x496492:0xffd576,0,-.18,-2,2.8,2.8,.18);
  ball(green,.1,-2.25,-.6,3.2,.8,1.5);
  ball(0x68b388,-1.6,-2.5,-.3,2,.85,1.8);
  for(var s=-1;s<=1;s+=2){
   ball(cream,s*2,1.36,-1,.65,.19,.24);ball(cream,s*2,1.49,-1,.33,.28,.24)
  }
  if(id==0||id==3||id==8){
   var fur=id==0?cream:id==3?0xffa44e:0xd99d63;
   ball(fur,0,-1.69,0,1.02,1,1);ball(fur,0,-.15,0,1.43,1.15,1.03);
   for(s=-1;s<=1;s+=2){
    if(id==0){ball(cream,s*.56,1.15,0,.36,1.19,.36,-s*.17);ball(pink,s*.59,1.45,.29,.17,.68,.12,-s*.17)}
    if(id==3){cone(fur,s*.93,.92,0,.59,1.4,-s*.32);cone(pink,s*.96,1,.29,.31,.76,-s*.32)}
    if(id==8)ball(0x885137,s*1.39,0,0,.46,1,.42,s*.24);
    ball(fur,s*.84,-1.8,.86,.44,.34,.44)
   }
   face(0,.97);box(green,0,-1.25,.79,1.5,.24,.24);ball(gold,0,-1.43,1,.23,.23,.08)
  }else if(id==1){
   for(s=-1;s<=1;s+=2){ball(red,s*.53,.14,0,.98,1.68,.69,-s*.68);for(var j=0;j<3;j++)box(red,s*(1.85+j*.13),.8-j*.55,0,.57,.13,.18,s*(.5-j*.4))}
  }else if(id==2){
   for(j=0;j<27;j++){var t=1.04+j*.162;ball(gold,1.4*Math.cos(t),1.4*Math.sin(t),0,.08+.63*Math.sin(j*Math.PI/26),.21+.56*Math.sin(j*Math.PI/26),.5)}
   for(j=0;j<5;j++)cone(cream,1+.32*Math.sin(1.257*j),.25+.32*Math.cos(1.257*j),0,.29,.64,-1.257*j)
  }else if(id==4){
   box(0x76563f,0,1.1,0,.16,1,.16,-.15);ball(green,.54,1.55,0,.65,.3,.23,.45);
   for(s=-1;s<=1;s+=2)ball(red,s*.48,-.44,0,1,1.3,1,-s*.25);face(-.25,1)
  }else if(id==5){
   box(dark,0,-.41,0,.12,3,.12);ring(dark,-.29,-1.53,0,.29,.07);
   mesh(new T.SphereGeometry(2,24,10,0,Math.PI*2,0,Math.PI/2),red,0,-.05,0).scale.y=.8;
   for(j=-2;j<=2;j++)ball(j%2?red:cream,j*.78,-.03,Math.sqrt(4-j*j*.61),.41,.22,.28);
   for(j=0;j<6;j++)ball(blue,j-2.5,-.9-j%2*.48,0,.08,.27,.08,-.2)
  }else if(id==6){
   for(j=-1;j<=1;j++){box([red,green,blue][j+1],j,0,0,.66,2.9,.66);cone(cream,j,1.8,0,.46,.8);cone(dark,j,2.12,0,.12,.26);box(pink,j,-1.6,0,.66,.33,.66)}
  }else if(id==7){
   for(j=0;j<4;j++){var x=(j%2-.5)*.5,y=j*.79-1.47;box([red,blue,cream,green][j],x,y,0,3.4,.76,1.6);box(cream,x+.1,y,.11,3.3,.5,1.44)}
  }else if(id==9){
   for(j=-1;j<=1;j++){var h=j?2.7:4;cone(j?green:blue,j*1.32,h/2-1.8,0,1.45,h);cone(cream,j*1.32,h*.84-1.79,0,.48,h*.32)}
  }else if(id==10){
   ring(red,1.18,-.32,0,.65,.2);mesh(new T.CylinderGeometry(1.3,1,2.2,32),red,0,-.42,0);ball(0x734730,0,.69,0,1.21,.07,1.21);ball(cream,0,-1.55,0,1.93,.15,1.6);face(-.18,1.15)
  }else{
   box(red,0,0,0,2.95,3.45,1.6);box(cream,0,.54,.85,2.6,1.55,.1);
   for(s=-1;s<=1;s+=2){box(dark,s*.62,.53,.95,1.12,1.29,.1);ball(gold,s*.92,-.93,.87,.29,.29,.1);box(dark,s*.9,-1.77,0,.5,.45,1)}
  }
  renderer.render(world,cam)
 }
})(THREE);
