// Shared miniature stage. Model dimensions are in scene units, with Y up.
window.momoTheater=function(canvas){
 var T=window.THREE,renderer=new T.WebGLRenderer({canvas:canvas,alpha:true,antialias:true,powerPreference:'low-power'});
 var camera=new T.OrthographicCamera(-4,4,3.2,-3.2,.1,100);
 var scene,root,animate,active=-1,aspect=1,dirty=true,last='',materials={},shapes={};
 var shadow=document.createElement('canvas');shadow.width=shadow.height=64;
 var ctx=shadow.getContext('2d'),fade=ctx.createRadialGradient(32,32,1,32,32,32);
 fade.addColorStop(0,'rgba(55,32,45,.34)');fade.addColorStop(.63,'rgba(55,32,45,.20)');fade.addColorStop(1,'rgba(55,32,45,0)');
 ctx.fillStyle=fade;ctx.fillRect(0,0,64,64);
 var ink=0x342738,cream=0xfff2d9,pink=0xff887f;
 var shadowMat=new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false});
 function attach(parent,obj,x,y,z){
  parent.add(obj);obj.position.set(x||0,y||0,z||0);return obj
 }
 function group(p,x,y,z){return attach(p,new T.Group(),x,y,z)}
 function mesh(p,g,color,x,y,z){
  var m=color&&color.isMaterial?color:materials[color]||(materials[color]=new T.MeshLambertMaterial({color:color}));
  return attach(p,new T.Mesh(g,m),x,y,z)
 }
 function shade(p,x,y,z,w,d){
  var o=mesh(p,shapes.shadow||(shapes.shadow=new T.PlaneGeometry(2,2)),shadowMat,x,y,z);
  o.rotation.x=-Math.PI/2;o.scale.set(w,d,1);return o
 }
 function ball(p,c,x,y,z,w,h,d){
  var b=mesh(p,shapes.ball||(shapes.ball=new T.SphereGeometry(1,20,14)),c,x,y,z);
  b.scale.set(w,h==null?w:h,d==null?w:d);return b
 }
 // Project the six subdivided faces onto a rounded cuboid with smooth corner normals.
 function rounded(w,h,d,r){
  var g=new T.BoxGeometry(2,2,2,6,6,6),v=g.attributes.position,n=g.attributes.normal;
  r=Math.min(w/2,h/2,d/2,r);
  var a=new T.Vector3(),b=new T.Vector3();
  function edge(t){return Math.sign(t)*Math.max(0,Math.abs(t)*1.5-.500001)}
  for(var j=0;j<v.count;j++){
   a.fromBufferAttribute(v,j);b.set(edge(a.x),edge(a.y),edge(a.z)).normalize();
   n.setXYZ(j,b.x,b.y,b.z);
   v.setXYZ(j,Math.sign(a.x)*(w/2-r)+r*b.x,Math.sign(a.y)*(h/2-r)+r*b.y,Math.sign(a.z)*(d/2-r)+r*b.z)
  }
  return g
 }
 function box(p,c,x,y,z,w,h,d,r){
  var key=r?[w,h,d,r].join('/'):'box';
  var o=mesh(p,shapes[key]||(shapes[key]=r?rounded(w,h,d,r):new T.BoxGeometry()),c,x,y,z);
  if(!r)o.scale.set(w,h,d);return o
 }
 function tube(p,c,x,y,z,a,b,h){
  var key='tube'+[a,b,h].join('/');
  return mesh(p,shapes[key]||(shapes[key]=new T.CylinderGeometry(a,b,h,24)),c,x,y,z)
 }
 function ring(p,c,x,y,z,r,t){
  var key='ring'+r+'/'+t;
  return mesh(p,shapes[key]||(shapes[key]=new T.TorusGeometry(r,t,8,32)),c,x,y,z)
 }
 // One character per spoken line. ^ and v are gaze targets, ? is a discovery,
 // + a happy response. Blank beats leave direction to the individual shot.
 var beats={
  536:'v.vv?vv.^?.v?+v+',537:'v.v.+....^v.v..+',
  538:'.v.??....?.v.++',539:'.vv^v...?..v..+',540:'.^.vv.vv..v^..+',541:'..?^^.^.v..+.?^',
  542:'^^^.vv.vv+..?.+',543:'.+..v..?.+.?.++',544:'.v^..++?.^?...+',545:'....v^......+.+',
  546:'v.vv.v.v..v?^v+',547:'...?..v?.+v?v.+',548:'..?...vv+.?^..+',549:'.vvvvvv+.v^^.v^',
  556:'^.?......^?..^+..+',557:'.?...v..+.......^',558:'..v..v.+v...?.?..v',
  559:'.......+..?.v..++',560:'....?.?.?..+^v..+',561:'...?.?.v?...?...',562:'......?+v^^....v',
  563:'.vv........+?.+^',564:'..??.....?.v...v',565:'.....?.+.+.+..?.+',566:'^.^^.^^..^....^.^',567:'...+.......?v',
  568:'v...+....?..^+?',569:'.v..?..+....?',570:'.+...v+.....+',571:'...^?+..+v....^',572:'v.....v.v.v+..v',573:'..+.v.+^..+..?',
  574:'...?.?.....+',575:'..v.+^..+?.+',576:'.^?.v..v^...?.^',577:'.v?vv.?..v..+',578:'?..v?v..v?..+',579:'...?...?.++..+',
  580:'^...+.?..?...',581:'v..?.+..?.+v+',582:'v..?.+?..v...+',583:'?.v.^...+.?v+',584:'.?v...++..++',585:'....??...+',
  586:'....+.v?...+',587:'...??.++?',588:'.......v..+',589:'..?...+..?',590:'.?^.....v..+',
  591:'.?.?.?..?.?',592:'....^v?.+.?.?',593:'?.?..?..+v?v',594:'?..?..?..+....+',595:'?......+.+...',596:'.?.?.?...?.?.+',
  597:'...+.?....?+',598:'..vv..?',599:'..^^.?..vv^^',600:'.v.??...?',601:'v...++?',602:'...?.v..?',603:'^v...v.^',604:'^.^^+.^^.vv+',
  605:'vv.vvvv?..?',606:'v..vv..?v',607:'v..vv.?..?',608:'vv.vvv.+?.+'
 };
 var gaze=0,wonder=0,joy=0;
 function expression(id,n,t){
  var mark=(beats[id]||'').charAt(n),weight=Math.min(1,t*5,(1-t)*5);
  gaze=(mark==='^'?-1:mark==='v'?1:0)*weight;
  wonder=mark==='?'?weight:0;joy=mark==='+'?weight:0
 }
 function eyesFollow(eye,side,x,y,z){
  eye.position.y=y-.045*gaze+.024*wonder;
  eye.position.z=z+.012*gaze-.012*wonder;
  eye.position.x=side*(x-.016*wonder);
  eye.scale.x=1+.18*wonder;
  eye.scale.y*=1+.2*wonder-.44*joy
 }
 function animal(p,kind,x,y,z,size){
  var body=group(p,x,y,z),cat=kind=='cat',dog=kind=='dog',bunny=kind=='bunny';
  var fur=cat?0xff9b42:dog?0xda915b:cream,coat=cat?0x287e83:dog?0x4785c3:0xff7657;
  var bird=kind=='duck'||kind=='chick'||kind=='bird',pig=kind=='pig',sheep=kind=='sheep';
  var palette={bear:[0xbb7040,0xdd423c],pig:[0xffb0ad,0x5685df],sheep:[0xffdfb9,0x57ac8f],
   duck:[cream,0x3973d6],chick:[0xffd338,0xffb21c],bird:[0x56bde6,0x2b8dac]};
  if(palette[kind]){fur=palette[kind][0];coat=palette[kind][1]}
  body.scale.setScalar(size||1);
  var head=body.head=group(body,0,1.55,0),ears=[],eyes=[],paws=[],feet=[];
  ball(body,coat,0,.72,0,.61,.59,.51);
  ball(body,cream,0,.52,.34,.37,.32,.2);
  ball(body,0xffc740,0,.88,.52,.105);
  ball(head,fur,0,0,0,.91,.76,.7);
  var tail=group(body,.42,.48,-.25);
  ball(tail,fur,.27,.08,0,.43,.16,.16);
  if(cat||dog)ball(tail,fur,.61,.24,0,.15,.32,.15).rotation.z=-.33;
  for(var j=0;j<2;j++){
   var s=j?1:-1;
   var ear=group(head,s*(bunny ? .39:.55),.42,0);ears.push(ear);
   if(kind=='bear'||pig){
    ball(ear,fur,0,.15,0,.27,.29,.18);
    ball(ear,pig?0xef747a:0x7b402e,0,.15,.12,.16,.165,.085)
   }else if(sheep){
    ball(ear,0xab7656,s*.24,-.2,0,.23,.37,.2);
    for(var l=0;l<5;l++)ball(head,cream,s*.81*Math.sin(l*.56),.64*Math.cos(l*.56),.19,.255)
   }else if(bird){
    if(kind!='duck')ball(head,fur,s*.065,.75,0,.085,.185,.085).rotation.z=-s*.48
   }else if(bunny){
    ball(ear,fur,0,.52,0,.225,.69,.2);
    ball(ear,pink,0,.56,.136,.12,.48,.07)
   }else if(cat){
    tube(ear,fur,0,.25,0,.042,.38,.69);
    tube(ear,pink,0,.28,.135,.02,.217,.43)
   }else ball(ear,0x86422f,s*.24,-.32,0,.27,.55,.36);
   var eye=group(head,s*.34,.035,.645);eyes.push(eye);
   ball(eye,ink,0,0,0,.09,.119,.054);
   ball(eye,0xffffff,-.022,.045,.046,.029);
   ball(head,pink,s*.56,-.155,.538,.13,.068,.045);
   if(!pig&&!bird)ball(head,cream,s*.10,-.18,.66,.14,.11,.065);
   if(cat)for(var k=0;k<2;k++)ball(head,0x733e32,s*.77,-.21-k*.09,.5,.206,.014,.016).rotation.z=s*(.18-k*.32);
   paws.push(ball(body,fur,s*.53,.65,.42,.17,.235,.18));
   feet.push(ball(body,bird?0xff832e:fur,s*.29,.17,.19,.245,.18,.34))
  }
  body.paws=paws;body.feet=feet;body.eyes=eyes;
  if(pig){
   ball(head,0xf47d8a,0,-.14,.698,.234,.149,.13);
   for(j=-1;j<=1;j+=2)ball(head,0x903949,j*.092,-.14,.82,.032,.06,.018)
  }else if(bird){
   ball(head,0xff8516,0,-.13,.75,kind=='duck'?.32:.19,.095,.198);
   ball(head,0xe45321,0,-.194,.756,kind=='duck'?.264:.14,.069,.163)
  }else ball(head,dog?ink:0x7d3d35,0,-.105,.735,.087,.062,.045);
  if(cat)for(j=-1;j<=1;j++)ball(head,0xdf622e,j*.2,.56,.39,.057,.16,.09).rotation.z=j*.25;
  var mouth=bird?null:ball(head,0x802f38,0,-.316,.661,.08,.022,.031);
  body.pose=function(q){
   if(mouth)mouth.scale.set(.08+.045*joy-.016*wonder,.022+.069*wonder+.036*joy,.031);
   head.rotation.set(.31*gaze-.085*wonder,q.look||0,q.tilt||0);
   var touch=q.ears||0,hug=q.hug||0,clap=q.clap||0,walk=q.walk||0;
   tail.rotation.z=.29+.45*(q.wiggle||0);
   for(var j=0;j<2;j++){
    var s=j?1:-1;
    ears[j].rotation.z=-s*((bunny ? .15:.38)+.86*touch)+.29*(q.wiggle||0);
    eyes[j].scale.y=1-.88*(q.blink||0);
    eyesFollow(eyes[j],s,.34,.035,.645);
    var up=(q.reach||0)+(j?q.wave||0:0);
    paws[j].position.set(s*(.55-.39*clap-.45*hug+.34*up+.39*touch),.62+.23*clap+.09*hug+1.02*up+1.42*touch,.39+.26*clap+.28*hug+.12*s*walk);
    paws[j].rotation.z=s*(.4+.95*clap+1.1*hug-.6*up);
    feet[j].position.y=.17+.21*Math.max(0,s*(walk+(q.tap||0)));
    feet[j].position.z=.19+.2*s*walk
   }
  };
  body.pose({});return body
 }
 function kid(mia){
  var G=group,R=root,B=ball,Q=box,C=tube,S=shade,sin=Math.sin,cos=Math.cos,
      ink=0x20344d,milk=0xfff8db,red=0xff414b,gold=0xffb41c,aqua=0x0bb9b1,blue=0x4285e8;
  var p=G(R),body=G(p),head=G(body,0,2.42,0),arms=[],feet=[],eyes=[],
   skin=mia?0xffc092:0xe99a6e,hair=mia?0x492b39:0x833d27,shirt=mia?gold:blue;
  S(p,0,.02,0,.9,.55);
  B(body,ink,0,.8,0,.47,.35,.38);
  Q(body,shirt,0,1.31,0,.99,1,.8,.32);
  B(body,milk,0,1.55,.36,.18,.18,.06);
  B(body,mia?red:aqua,0,1.55,.41,.1,.1,.03);
  B(head,hair,0,.13,-.1,.83,.84,.75);
  B(head,skin,0,0,.08,.8,.73,.72);
  for(var a=-1;a<=1;a+=2){
   var f=G(body,.25*a,.8,0),arm=G(body,.47*a,1.5,0);
   feet.push(f);arms.push(arm);
   C(f,ink,0,-.3,0,.174,.16,.57);
   Q(f,milk,0,-.64,.09,.42,.31,.62,.14);
   Q(f,shirt,0,-.59,.09,.425,.22,.63,.105);
   B(arm,shirt,0,-.22,0,.2,.34,.2);
   B(arm,skin,0,-.59,0,.17,.27,.17);
   B(head,skin,.76*a,-.06,0,.14,.19,.14);
   var eye=G(head,.29*a,.015,.751);
   eyes.push(eye);
   B(eye,ink,0,0,0,.079,.117,.05);
   B(eye,milk,-.018,.041,.042,.023);
   B(head,0xf07e67,.47*a,-.146,.638,.11,.052,.042);
   if(mia){
    B(head,red,.68*a,.51,-.08,.24);
    B(head,hair,.84*a,.63,-.15,.303);
   }
   B(head,hair,.51*a,.53,.427,.366,.232,.25).rotation.z=-a*.8;
  }
  B(head,hair,-.14,.658,.43,.55,.234,.275).rotation.z=.21;
  if(!mia)B(head,hair,.24,.86,.06,.32,.165,.19).rotation.z=.52;
  var mouth=B(head,0x812f3d,0,-.213,.772,.115,.05,.03);
  act.model=p;act.body=body;act.arms=arms;act.feet=feet;act.head=head;return act;
  function act(u,x,z,focus,talk,gesture,run,jump){
   p.position.set(x,0,z);
   var k=mia?1:-1,step=sin(u*14)*run,bob=sin(13*u);
   body.position.y=.03+.025*sin(u*6+k)+Math.abs(step)*.13+jump;
   body.rotation.y=Math.max(-.87,Math.min(.87,(focus-x)*.29))+.42*run;
   head.rotation.x=.097+.29*gaze-.08*wonder+.05*sin(5*u+k)-.12*gesture;
   head.rotation.z=.09*sin(3*u+k)+.08*k*gesture;
   mouth.scale.x=.115+.05*joy-.042*wonder;
   mouth.scale.y=.072*wonder+.05*(.57+talk*(1.25+.89*bob));
   for(var l=0;l<2;l++){
    var d=l*2-1;
    eyes[l].scale.y=1-.96*Math.pow(Math.max(0,cos(u*3.32+k)),160);
    eyesFollow(eyes[l],d,.29,.015,.751);
    arms[l].rotation.x=-.36+d*step*.75;
    arms[l].rotation.z=d*(.27+gesture*(1.36-.6*d*k)+talk*(.25+.18*bob));
    feet[l].rotation.x=-d*step*.76;
   }
  };
 }
 function view(x,y,z,width,elevation){
  var w=width||8,h=Math.max(w*.8,w/aspect);
  camera.right=h*aspect/2;camera.left=-camera.right;camera.top=h/2;camera.bottom=-h/2;
  var angle=(elevation==null?12:elevation)*Math.PI/180;
  camera.position.set(x,y+24*Math.sin(angle),z+24*Math.cos(angle));
  camera.lookAt(x,y,z);camera.updateProjectionMatrix()
 }
 var floor,lastTop,lastBottom,lastFloor;
 function sky(top,bottom,ground){
  if(lastTop===top&&lastBottom===bottom&&lastFloor===ground)return;
  lastTop=top;lastBottom=bottom;lastFloor=ground;
  function css(c){return '#'+new T.Color(c).getHexString()}
  canvas.style.background='linear-gradient('+css(top)+','+css(bottom)+' 76%)';
  floor.material.color.set(ground)
 }
 function build(factory,id){
  if(scene){
   var used={};
   scene.traverse(function(o){
    if(o.geometry&&!used[o.geometry.uuid]){o.geometry.dispose();used[o.geometry.uuid]=true}
    if(o.material&&o.material!==shadowMat&&!used[o.material.uuid]){if(o.material.map)o.material.map.dispose();
     o.material.dispose();used[o.material.uuid]=true}
   });
   materials={};shapes={}
  }
  scene=new T.Scene();root=group(scene);
  scene.add(new T.HemisphereLight(0xfffaff,0xe7e4ff,.70));
  var light=new T.DirectionalLight(0xfff2df,.51);light.position.set(-4,7,5);scene.add(light);
  floor=box(scene,new T.MeshLambertMaterial(),0,-1,53,160,2,120);
  lastTop=null;
  sky(0x69cddf,0xffedba,0xffd998);
  var h={T:T,root:root,group:group,mesh:mesh,shade:shade,ball:ball,box:box,tube:tube,ring:ring,animal:animal,kid:kid,
   sky:sky,view:view,ease:function(v){v=Math.min(1,Math.max(0,v));return v*v*(3-2*v)}};
  if(window.momoProps)window.momoProps(h);
  animate=factory(h,id);
  active=id;last=''
 }
 window.addEventListener('resize',function(){dirty=true});
 return {draw:function(factory,id,n,t){
  if(dirty){
   var area=canvas.parentNode,w=area.clientWidth,h=area.clientHeight;
   if(!w||!h)return;
   var scale=Math.min(window.devicePixelRatio||1,900/Math.max(w,h));
   renderer.setSize(Math.round(w*scale),Math.round(h*scale),false);aspect=w/h;dirty=false;last=''
  }
  if(active!==id)build(factory,id);
  var frame=n+':'+Math.round(t*1000);
  if(frame===last)return;
  expression(id,n,t);view(0,2.5,0,8,12);animate(n,t);renderer.render(scene,camera);last=frame
 }}
};
