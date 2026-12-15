// Models sit on y=0, face +Z, and are assembled only when used by a shot.
window.momoProps=function(h){
 var T=h.T,G=h.group,B=h.ball,Q=h.box,C=h.tube,O=h.ring;
 var red=0xe34445,blue=0x3e84ca,gold=0xffba23,green=0x298774,cream=0xfff5d9,ink=0x243952,
     sky=0x85dbeb,wood=0xc67e4f,leaf=0x67b64e,pi=Math.PI,swatches=[red,gold,blue,green,cream];
 function sign(p,text,x,y,z,w,d,bg,fg){
  var c=document.createElement('canvas');c.width=512;c.height=Math.max(32,Math.min(512,Math.round(512*d/w)));
  var ctx=c.getContext('2d');
  function css(value){return '#'+new T.Color(value).getHexString()}
  ctx.fillStyle=css(bg==null?ink:bg);ctx.fillRect(0,0,c.width,c.height);
  ctx.fillStyle=css(fg==null?cream:fg);ctx.font='bold '+Math.round(c.height*.78)+'px sans-serif';
  ctx.textBaseline='middle';ctx.textAlign='center';ctx.fillText(text,256,c.height*.52,478);
  var map=new T.CanvasTexture(c);map.minFilter=T.LinearFilter;map.generateMipmaps=false;
  return h.mesh(p,new T.PlaneGeometry(w,d),new T.MeshBasicMaterial({map:map}),x,y,z)
 }
 function disc(p,c,x,y,z,r,d){var o=C(p,c,x,y,z,r,r,d);o.rotation.x=pi/2;return o}
 function wheels(p,d,r,z){
  for(var j=-1;j<=1;j+=2){
   disc(p,ink,j*d,r,z,r,.16);disc(p,cream,j*d,r,z+.09,r*.53,.075);
   disc(p,gold,j*d,r,z+.14,r*.29,.032)
  }
 }
 function roof(p,c,y,w,d){
  for(var j=-1;j<=1;j+=2)Q(p,c,j*w*.23,y,0,w*.56,.18,d,.06).rotation.z=-j*.48
 }
 function prop(name,parent,x,y,z,scale,color){
  var p=G(parent,x,y,z),i,j,t;p.scale.setScalar(scale==null?1:scale);
  function tint(v){return color==null?v:color}
  function part(n,x,y,z,s,c){return prop(n,p,x,y,z,s,c)}
  switch(name){
  case 'train':
   Q(p,ink,0,.46,0,2.91,.28,1,.09);Q(p,tint(red),-.85,1.04,0,1.01,1.18,.96,.09);
   Q(p,gold,-.85,1.68,0,1.26,.15,1.13,.06);
   Q(p,sky,-.85,1.24,.485,.62,.51,.05,.025);
   C(p,tint(red),.45,.91,0,.42,.42,1.62).rotation.z=pi/2;
   C(p,ink,.91,1.39,0,.17,.12,.47);C(p,gold,.91,1.63,0,.21,.21,.093);
   B(p,gold,1.27,.9,0,.12,.23,.23);wheels(p,.98,.34,.474);
   disc(p,ink,0,.3,.474,.294,.16);disc(p,gold,0,.3,.565,.15,.07);break;
  case 'bus':
   Q(p,tint(gold),0,1.05,0,3.5,1.64,1.16,.22);
   Q(p,cream,0,.695,.581,3.22,.128,.03);
   for(i=-2;i<=2;i++)Q(p,ink,i*.63,1.31,.57,.54,.66,.058,.028);
   Q(p,sky,1.749,1.28,0,.033,.68,.9);B(p,red,-1.704,.71,.48,.07,.09,.07);
   wheels(p,1.06,.338,.564);break;
  case 'bike':
   for(j=-1;j<=1;j+=2){
    O(p,ink,j*.78,.54,0,.47,.068);
    Q(p,tint(red),j*.53,.88,0,.085,.98,.085).rotation.z=j*.61
   }
   Q(p,tint(red),0,.61,0,1.6,.09,.085);Q(p,ink,-.35,1.3,0,.46,.13,.23,.06);
   Q(p,ink,.48,1.29,0,.075,.8,.08).rotation.z=.49;
   Q(p,ink,.29,1.64,0,.09,.09,.62);break;
  case 'boat':
   C(p,tint(blue),0,.36,0,1.5,1.12,.68).scale.z=.42;
   Q(p,cream,0,.96,0,2.03,.64,.94,.12);
   for(i=-2;i<=2;i++)disc(p,ink,i*.34,.97,.47,.102,.029);
   Q(p,red,-.39,1.45,0,.34,.44,.37,.05);Q(p,ink,-.39,1.66,0,.39,.086,.4);break;
  case 'bag':
   Q(p,tint(green),0,.651,0,.97,1.06,.6,.144);
   Q(p,ink,0,1.25,0,.48,.16,.18,.067);
   for(j=-1;j<=1;j+=2){
    Q(p,gold,j*.274,.65,.298,.069,1,.029);
    B(p,ink,j*.32,.117,.09,.114)
   }
   Q(p,cream,-.06,.88,.326,.27,.19,.035).rotation.z=.28;break;
  case 'book':
   Q(p,tint(blue),0,.65,0,1,1.3,.25,.06);Q(p,cream,.043,.65,0,.945,1.23,.139);
   Q(p,gold,0,.95,.13,.61,.087,.02);Q(p,cream,0,.79,.13,.42,.062,.025);break;
  case 'pencil':
   C(p,tint(gold),0,.73,0,.079,.079,1.26);C(p,cream,0,1.45,0,.014,.08,.18);
   C(p,ink,0,1.55,0,.002,.031,.1);C(p,red,0,.08,0,.079,.079,.16);break;
  case 'ball':
   B(p,tint(red),0,.36,0,.36);B(p,cream,0,.36,0,.367,.164,.367);B(p,blue,0,.36,0,.37,.07,.37);break;
  case 'apple':
   for(j=-1;j<=1;j+=2)B(p,tint(red),j*.12,.38,0,.278,.348,.35).rotation.z=-j*.23;
   C(p,wood,0,.788,0,.03,.027,.26);B(p,green,.135,.84,0,.16,.064,.079).rotation.z=.48;break;
  case 'box':
   Q(p,wood,0,.063,0,2,.126,1.58);
   for(j=-1;j<=1;j+=2){
    Q(p,tint(wood),0,.59,j*.747,2,1.12,.1,.04);
    Q(p,tint(wood),j*.943,.59,0,.1,1.12,1.46,.04)
   }
   Q(p,cream,0,.8,.803,.57,.225,.016);break;
  case 'chair':case 'table':case 'bed':
   var bed=name=='bed',chair=name=='chair',w=bed?4.2:chair?1.25:3.9,d=bed?2:chair?1.25:1.7,y0=bed?.69:chair?.89:1.41;
   for(j=-1;j<=1;j+=2)for(i=-1;i<=1;i+=2)Q(p,wood,i*(w/2-.14),y0/2,j*(d/2-.14),.162,y0,.16,.036);
   Q(p,bed?wood:tint(wood),0,y0,0,w,.22,d,.097);
   if(chair){
    Q(p,tint(wood),0,1.54,-.54,1.25,1.2,.17,.08);
    Q(p,cream,0,1.82,-.45,.76,.081,.027)
   }
   if(bed){
    Q(p,cream,0,.87,0,4.16,.22,2,.1);
    Q(p,tint(blue),.62,.97,0,2.93,.41,2.07,.17);Q(p,cream,-1.47,1.11,0,1.04,.34,1.59,.15)
   }break;
  case 'shelf':
   Q(p,tint(wood),0,1.8,-.19,3,3.58,.37,.09);
   for(i=0;i<4;i++){
    Q(p,wood,0,.095+i*1.13,0,3,.19,.82,.06);
    if(i<3)for(j=0;j<7;j++){
     var ht=.6+.104*((i+2*j)%4);
     Q(p,swatches[(i+j)%5],(j-3)*.388,.19+i*1.13+ht/2,.13,.35,ht,.49,.029)
    }
   }break;
  case 'clock':
   disc(p,tint(green),0,.65,0,.65,.17);disc(p,cream,0,.65,.092,.561,.038);
   for(i=0;i<12;i++)B(p,ink,.48*Math.sin(i*pi/6),.65+.48*Math.cos(i*pi/6),.12,.026);
   p.hand=G(p,0,.65,.145);Q(p.hand,red,0,.18,0,.056,.44,.04);
   Q(p,ink,0,.757,.181,.081,.245,.034);break;
  case 'lamp':
   C(p,ink,0,.06,0,.26,.34,.12);C(p,wood,0,.54,0,.057,.057,.97);
   C(p,tint(gold),0,1.11,0,.25,.43,.58);break;
  case 'window':
   Q(p,tint(wood),0,1.175,0,3,2.35,.15,.07);Q(p,sky,0,1.175,.08,2.77,2.13,.04);
   B(p,gold,.78,1.78,.119,.23,.23,.035);
   for(i=-1;i<=1;i++)B(p,i?leaf:green,.795*i,.46,.114,.58,.34,.026);
   Q(p,cream,0,1.175,.17,.085,2.19,.06);Q(p,cream,0,1.175,.172,2.8,.08,.061);break;
  case 'rug':
   C(p,tint(red),0,.024,0,2,2,.048).scale.z=.65;C(p,cream,0,.049,0,1.88,1.88,.019).scale.z=.65;
   C(p,tint(red),0,.057,0,1.82,1.82,.015).scale.z=.65;break;
  case 'tree':case 'bush':case 'cloud':
   t=name=='tree';var cloud=name=='cloud';
   if(t)C(p,wood,0,1.35,0,.126,.242,2.7);
   for(i=-1;i<=1;i++)B(p,tint(cloud?cream:i===1?green:leaf),i*(cloud?.86:.635),t?2.63:cloud?.37:.44,0,
    t?.665:.56,t?(i?.89:1.37):i?.35:.63,t?.95:.51);break;
  case 'flower':
   C(p,green,0,.32,0,.035,.037,.64);
   for(i=0;i<5;i++)B(p,tint(red),.159*Math.sin(i*1.257),.61+.16*Math.cos(i*1.257),0,.114);
   B(p,gold,0,.61,.09,.115);break;
  case 'house':case 'school':
   var school=name=='school',width=school?5.55:3.16;
   Q(p,cream,0,1.2,0,width,2.4,2,.08);
   Q(p,wood,0,.77,1.01,.79,1.55,.085,.04);
   for(j=-1;j<=1;j+=2)for(i=1;i<=(school?2:1);i++){
    Q(p,blue,j*i*1.04,1.44,1,.642,.84,.07);
    Q(p,cream,j*i*1.04,1.44,1.04,.06,.84,.04)
   }
   if(school){
    Q(p,tint(red),0,2.52,0,5.64,.37,2.13,.085);
    Q(p,cream,0,2.86,0,2,1.34,2.1);part('clock',0,2.48,1.09,.73);roof(p,tint(red),3.61,2.36,2.21)
   }else roof(p,tint(red),2.66,3.43,2.16);
   break;
  default:throw new Error('Unknown theater prop '+name)
  }
  return p
 }
 h.prop=prop;h.label=sign
};
