// Each cue is a pure function of the current audio position. No independent animation clock.
(function(){
var canvas=document.getElementById('stage'),c=canvas.getContext('2d'),pics={},lastFrame='',timer;
var green='#227763',ink='#244552',gold='#ffbf36',red='#ef714a',blue='#5ba7d8',white='#fff9e8',wood='#ac6a3c',pink='#ffb896';
var low=/Android [2-7]\./.test(navigator.userAgent)||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
canvas.width=low?300:480;canvas.height=canvas.width*5/6;
if(c)c.scale(canvas.width/360,canvas.width/360);
function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function path(col,w,points){
 c.beginPath();c.moveTo(points[0],points[1]);
 for(var j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
 if(w){c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}
}
function label(s,x,y,size,col){c.fillStyle=col||ink;c.textAlign='center';c.font='bold '+size+'px Arial,sans-serif';c.fillText(s,x,y)}
function pic(name,x,y,h){
 var img=pics[name];
 if(!img){img=pics[name]=new Image();img.onload=function(){lastFrame='';if(window.syncStory)window.syncStory()};img.src='assets/'+name+'.png'}
 if(img.naturalWidth)c.drawImage(img,x-h*7/12,y-h/2,h*7/6,h)
}
function cloud(x,y,col){disc(x-22,y,14,col);disc(x,y-9,22,col);disc(x+23,y,15,col);box(x-21,y,44,14,col)}
function sun(x,y,r){for(var j=0;j<8;j++){var a=j*Math.PI/4;path('#f99c35',5,[x+1.23*r*Math.cos(a),y+1.23*r*Math.sin(a),x+1.49*r*Math.cos(a),y+1.49*r*Math.sin(a)])}disc(x,y,r,gold)}
function tree(x,y){box(x-7,y-84,14,88,wood);disc(x,y-95,43,green);disc(x-20,y-77,24,'#429c70');disc(x+15,y-109,19,'#5ab679')}
function house(x,y,col,sign){box(x-49,y-74,98,74,white);path(col,0,[x-64,y-74,x,y-118,x+64,y-74]);box(x-11,y-36,22,36,wood);label(sign,x,y-48,15)}
function person(x,y,s,wave){
 path(ink,9,[x-12,y+35+s,x,y+5,x+12,y+35-s]);path(green,12,[x-22,y+5,x,y-15,x+22,y+5-wave]);
 box(x-13,y-22,26,37,green);disc(x,y-43,21,wood);disc(x,y-37,18,'#ffcb9a');disc(x-6,y-38,2,ink);disc(x+6,y-38,2,ink)
}
function book(x,y,z){box(x-55,y-37,110,76,green);if(z){box(x-51,y-40,49,72,white);box(x+2,y-40,49,72,white);for(var j=0;j<4;j++)for(var s=-1;s<2;s+=2)box(x+s*26-17,y-23+j*12,34,3,blue)}else label('ABC',x,y+8,24,white)}
function boot(x,y){box(x-13,y-57,30,54,gold);box(x-14,y-60,32,9,red);disc(x+21,y-12,13,gold);box(x-13,y-22,33,22,gold);box(x-15,y,50,6,ink)}
function pencil(x,y){path(red,14,[x-37,y+37,x+35,y-35]);path(white,0,[x-32,y+42,x-42,y+32,x-50,y+50]);disc(x-49,y+49,4,ink);path(gold,14,[x+33,y-33,x+42,y-42])}
// Extended library. Coordinates are shared by the full and reduced-resolution canvases.
function icon(name,x,y,size){
 c.save();c.translate(x,y);c.scale(size/100,size/100);
 var j,key='library/'+name;
 if(name=='table'){
  box(-40,-4,9,43,wood);box(30,-4,9,43,wood);box(-49,-17,98,17,wood);box(-48,-20,96,7,'#e5ad69')
 }else if(name=='pillow'){
  box(-40,-26,80,52,white);
  for(j=0;j<4;j++)disc(j%2?37:-37,j<2?-22:22,8,white);
  path('#d8e6fc',5,[-34,18,29,18,34,8])
 }else if(name=='blanket'||name=='towel'||name=='napkin'){
  var col=name=='blanket'?red:name=='towel'?blue:white;
  box(-36,-41,72,82,col);
  if(name=='napkin')path('#bddcd8',0,[-36,-41,36,41,-36,41]);
  else for(j=-30;j<=30;j+=12){box(j,41,3,7,col);if(name=='blanket'){box(j,-41,3,82,pink);box(-36,j,72,3,pink)}}
  if(name=='towel'){box(-36,21,72,5,white);box(-36,30,72,3,white)}
 }else if(name=='starfish'){
  var pts=[];for(j=0;j<10;j++){var ang=j*.628-1.57,r=j%2?21:48;pts.push(r*Math.cos(ang),r*Math.sin(ang))}
  path(red,0,pts);for(j=0;j<5;j++)disc(24*Math.cos(j*1.257-1.57),24*Math.sin(j*1.257-1.57),3,gold)
 }else if(name=='windmill'){
  box(-10,0,20,46,wood);for(j=0;j<4;j++){c.rotate(Math.PI/2);path(j%2?red:blue,0,[0,0,0,-47,22,-37])}disc(0,0,7,white)
 }else if(name=='brush'){
  c.rotate(.6);path(wood,13,[0,0,0,45]);box(-13,-43,26,53,wood);for(j=-40;j<=6;j+=7)path(ink,4,[-27,j,-12,j])
 }else if(name=='lid'){
  disc(0,-17,10,ink);path(wood,0,[-45,12,-22,-12,22,-12,45,12]);path(ink,7,[-44,13,44,13])
 }else if(name=='sock'){
  path(red,26,[-12,-32,-12,24,23,24]);path(white,6,[-24,-22,0,-22])
 }else if(name=='doll'){
  path(red,0,[-31,41,0,-22,31,41]);disc(0,-17,27,wood);disc(0,-12,20,pink);disc(-7,-13,3,ink);disc(7,-13,3,ink);
  for(j=-1;j<=1;j+=2){disc(j*25,14,7,pink);disc(j*17,41,8,ink)}
 }else{
  var img=pics[key];
  if(!img){
   img=pics[key]=new Image();
   img.onload=function(){lastFrame='';window.syncStory()};
   img.src='library/icons/'+name+'.png'
  }
  if(img.naturalWidth)c.drawImage(img,-50,-50,100,100)
 }
 c.restore()
}
function activity(key,t){
 var a=key.split(':'),kind=a[0],first=a[1],r=+a[2],n=+a[3],second=a[4];
 var p=Math.min(t*1.55,1);p=p*p*(3-2*p);
 var hop=Math.sin(t*Math.PI),y=145;
 c.clearRect(0,0,360,300);
 disc(180,148,139,kind=='talk'?'#bce3d3':'#ffe4a0');
 cloud(71,68,white);cloud(283,88,white);
 c.save();c.translate(180,247);c.scale(1,.16);disc(0,0,154,'#90c7a7');c.restore();
 if(kind=='flag'){
  icon(first,180,120-7*hop,148);
  var city=a[3];label(city,180,227,Math.min(26,238/city.length*1.7));return
 }
 if(kind=='talk'){
  icon(first,180,139-6*hop,118);
  if(r==1||r==2){
   person(65,200,0,r==1?27+11*hop:0);person(294,200,0,r==2?27+11*hop:0);
   disc(r==1?65:294,105,19,green);label('···',r==1?65:294,112,21,white)
  }else label(r==0?'LISTEN':'REVIEW',180,232,19,green);
  return
 }
 if(kind=='play'||kind=='pair'){
  second=kind=='play'&&a.length==3?'':a[2];var phase=+a[a.length-1];
  if(!second)icon(first,180,154-16*hop,140+12*p);
  else{
   icon(first,97+17*p,150-(phase%2?4:18)*hop,105);
   icon(second,262-17*p,150-(phase%2?18:4)*hop,105)
  }
  return
 }
 if(kind=='tile'){
  if(r==0||r==3||r==5){icon(first,180,159-14*hop,130+20*p);return}
  if(r==1){
   var x=180,z=140;
   if(n==0)y=195-105*p;
   if(n==1)y=92+104*p;
   if(n==2)x=240-140*p;
   if(n==3)x=100+144*p;
   if(n==4||n==5||n==6){z=122;x=177+63*(n==6?p:1-p)}
   if(n==7)z=65+106*p;
   if(n==8)z=136-75*p;
   if(n==9)y-=14*Math.sin(6*t);
   icon(first,x,y,z);
   if(n>=4&&n<=6){box(94,80,128,136,green);label('?',158,170,65,white)}
   return
  }
  if(r==4&&(n==2||n==3)){icon(first,180,n==2?90:205,87);icon(second,180,n==2?205:90,87);return}
  var reverse=r==4&&n==5;
  icon(first,reverse?249:108,151-13*hop,107);
  if(n!=6||r!=4||t>.25)icon(second,reverse?108:249,152,104);return
 }
 if(r==1){icon(first,180,91-4*hop,88);icon(second,180,207,88);return}
 if(r==2){icon(first,125,142,146+7*hop);icon(second,266,173,57);return}
 if(r==3){icon(first,68+90*p,151,84);icon(second,256,151,84);return}
 if(r==4){c.save();c.globalAlpha=1-p;icon(first,110,151,105);c.restore();icon(second,250,151,105);return}
 if(r==6){icon(first,75,158,79);icon(first,285,158,79);icon(second,180,158-9*hop,79);return}
 if(r==8){icon(second,216,116,119);icon(first,151,176,132);return}
 icon(first,109,157-7*hop,105);if(r!=9||t>.26)icon(r==5?first:second,251,157,105)
}

function draw(id,k,t){
 if(id>=12){activity(k,t);return}
 var u=Math.min(1,t*1.4),p=u*u*(3-2*u),bounce=Math.sin(t*Math.PI),beat=Math.abs(Math.sin(t*2*Math.PI)),j,x,y,s;
 var night=id==2,wet=k=='rain'||k=='clear',sky=night?'#314971':wet?'#a6cdda':'#ffdf96';
 c.clearRect(0,0,360,300);disc(180,150,144,sky);
 cloud(69,87,night?'#6984a4':white);cloud(289,67,night?'#6984a4':white);
 c.save();c.translate(180,250);c.scale(1,.22);disc(0,0,165,night?'#47717c':'#85c294');c.restore();
 if(id<=2){
  if(night){
   pic('moon',83,109-48*p,107);
   for(j=0;j<5;j++)label('✦',130+j*40,45+(j%2)*26,12+(k=='star'?beat*18:4),white)
  }else sun(270,k=='sun'?135-70*p:78,k=='sun'?30+9*p:26);
  if(k=='cloud'||k=='cloudout')cloud(k=='cloud'?80+189*p:270+108*p,80,white);
  x=166;y=167;
  if(k=='hop'||k=='double')y-=55*(k=='hop'?bounce:beat);
  if(k=='down'||k=='sleep'||k=='close'||k=='dream')y+=24*p;
  if(k=='wake'||k=='up')y+=30*(1-p);
  c.save();c.translate(x,y);if(k=='ears')c.rotate(.16*Math.sin(t*12));
  pic('bunny',0,0,226);
  if(k=='wake'||k=='eyes'||k=='hop'&&t<.35){box(-73,77,146,20,wood);box(-77,62,154,18,'#82c1dc')}
  if((k=='eyes'&&t<.38)||(k=='close'&&t>.32)||k=='sleep'||k=='dream'){
   for(s=-1;s<=1;s+=2){disc(s*18,5,8,white);path(ink,3,[s*18-6,4,s*18,7,s*18+6,4])}
  }
  if(k=='up'||k=='clap'||k=='hug'||k=='wave'||k=='ears'){
   for(s=-1;s<=1;s+=2){
    var ax=76,ay=43;
    if(k=='clap')ax=74-60*beat;
    if(k=='up')ay=38-109*p;
    if(k=='wave'&&s==1){ax+=13*Math.sin(14*t);ay=-19}
    if(k=='ears'){ax=44;ay=38-106*p}
    if(k=='hug')ax=70-49*p;
    path(white,21,[s*29,58,s*ax,ay]);disc(s*ax,ay,15,white);disc(s*ax,ay,8,pink)
   }
  }
  if(k=='tap')for(s=-1;s<=1;s+=2){disc(s*28,87-18*Math.abs(Math.sin(3*t*Math.PI)),18,white);disc(s*28,88-18*Math.abs(Math.sin(3*t*Math.PI)),11,pink)}
  if(k=='hug')pic('heart',0,51,80+40*p);
  c.restore();
  if(k=='dream'||k=='sleep')label('Z z',250,127-48*p,26,white);
  if(night){path('#719bcd',34,[81,255,162,241,268,254]);disc(200,240,5,white)}
  return
 }
 if(k=='rain'||k=='clear'||k=='umbrella'||k=='splash'||k=='puddle'||k=='boots'||k=='sun'){
  if(k=='sun'||k=='clear')sun(201,145-56*p,44);
  if(wet||k=='umbrella'){
   c.save();if(k=='clear')c.globalAlpha=1-p;
   cloud(141,75,ink);cloud(210,78,ink);
   for(j=0;j<16;j++){x=78+j*37%206;y=100+((j*.29+t*2)%1)*126;path(blue,4,[x,y,x-4,y+11])}
   c.restore()
  }
  if(k=='umbrella')pic('umbrella',176,184-24*p,200);
  if(k=='boots'||k=='puddle'||k=='splash'){
   path(blue,20,[87,246,271,246]);
   for(j=0;j<2;j++){x=125+j*61;y=232-(k=='splash'?86*bounce:k=='boots'?50*(1-p):0);boot(x,y)}
   if(k=='splash'&&t>.67)for(j=0;j<8;j++)disc(65+j*33,235-55*Math.sin((t-.67)*9)*(1-j%3*.2),5,blue)
  }return
 }
 if(k=='tree'){tree(222,248);tree(109,239);for(j=0;j<4;j++)disc(194+j*16,113+20*p+j%2*16,8,red);if(id==6)pencil(216,115+45*p);if(id==4)pic('apple',163,216,84);return}
 if(k=='mountain'){pic('mountain',181,175-10*p,269);cloud(72+133*p,97,white);return}
 if(k=='wave'||k=='bye'){person(142,185,0,47+15*Math.sin(t*14));pic(id==8?'dog':'heart',221+50*p,182,121);return}
 if(k=='early'){disc(180,149,87,ink);disc(180,149,80,white);for(j=0;j<12;j++)disc(180+69*Math.cos(j*.524),149+69*Math.sin(j*.524),3,ink);path(red,7,[139,173,180,149,180+61*Math.sin(t*6.28),149-61*Math.cos(t*6.28)]);return}
 if(k=='phone'){box(134,55,92,181,ink);box(140,71,80,141,white);disc(180,224,6,white);box(147,91,63,24,green);box(153,133-13*p,61,24,blue);label('···',182,151-13*p,22,white);return}
 if(k=='home'){house(219,237,red,'HOME');person(72+65*p,204,6*beat,0);return}
 if(k=='book'){book(180,151-12*p,id!=11||t<.32);pic(id==7?'train':'books',271,202,103);return}
 if(k=='train'||id==11){
  path(ink,5,[40,235,319,235]);path(ink,5,[40,251,319,251]);
  if(k=='cross'||k=='walk'){pic('train',252,137,160);person(65+145*p,199,8*beat,0);return}
  if(k=='sign'||k=='stop'){box(173,143,12,92,wood);box(89,82,180,74,green);label('STATION',180,126,30,white);pic('train',61+62*p,204,106);return}
  pic('train',k=='back'?269-169*p:k=='miss'?105+171*p:181,151,244);
  if(k=='miss'||k=='seat')book(94,211-12*p,k=='miss');
  if(k=='miss'){box(58,98,7,95,wood);box(23,75,79,33,green);label('STOP',63,98,18,white)}
  if(k=='seat'){person(96,164,0,12);box(64,190,69,15,red)}
  if(k=='train'&&id==9){person(84,215,0,32+12*beat);person(265,215,0,35)}
  if(k=='train'&&id==7)for(j=0;j<3;j++)disc(187+j*24+p*21,78-13*j-20*p,9+3*j,white);
  return
 }
 if(id==3){
  if(k=='bed'||k=='hide'){box(46,123,249,28,wood);box(48,89,245,36,white);box(52,148,14,96,wood);box(272,148,14,96,wood);disc(94+83*p,226,16,red);if(k=='hide')pic('cat',217-64*p,197,111);return}
  if(k=='shoe'||k=='peek'||k=='out'){
   pic('cat',k=='out'?175+95*p:169,k=='peek'?234-71*p:195-76*p,170);
   box(89,172,113,66,red);disc(222,207,32,red);box(158,194,65,46,red);box(86,232,170,10,white);return
  }
  pic('cat',k=='chase'?76+116*p:103,163-12*beat,180);
  if(k=='search')label('?',227,155-28*p,78,green);else disc(k=='ball'?234:133+146*p,221-19*beat,24,red);return
 }
 if(id==4){
  if(k=='juice'){box(135,98,91,138,'#f69f24');box(135,97,91,18,white);path(green,9,[180,141,181,62-12*p,215,50-12*p]);disc(180,171,26,white);disc(180,171,19,gold);return}
  if(k=='one'){pic('apple',180,156-15*p,230);return}
  path(wood,10,[120,190,122,108,232,108,234,190]);
  for(j=0;j<3;j++)pic('apple',129+51*j,112+j%2*29+43*p,93);
  path(wood,0,[71,169,287,169,263,244,94,244]);for(j=0;j<3;j++)box(98,179+j*22,163,8,gold);return
 }
 if(id==6){
  if(k=='bell'){c.save();c.translate(180,143);c.rotate(.25*Math.sin(15*t));disc(0,52,16,ink);disc(0,-12,47,gold);box(-47,-10,94,60,gold);box(-65,41,130,13,wood);c.restore();return}
  if(k=='write'){box(75,91,197,152,white);path(blue,5,[91,210,91+125*p,210-84*p]);pencil(140+125*p,161-84*p);return}
  person(79,192,0,16);person(275,192,0,16);pencil(k=='lend'?235-116*p:k=='return'?119+116*p:175,155-20*bounce);
  if(k=='ask')label('?',153,94-13*p,41,ink);return
 }
 if(id==7){
  if(k=='straight'){path(ink,7,[46,215,89,89,151,89,181,215]);path(wood,4,[108,90,98+24*beat,163,134+24*beat,163,129,90]);person(81+183*p,209,6*beat,0);return}
  house(240,213,blue,'GYM');house(110,213,red,'LIBRARY');
  x=k=='left'?221-113*p:k=='gym'?240:110; if(k!='left')person(x,224-8*bounce,4*beat,20);path(green,7,[x,35,x,77]);path(green,6,[x-14,62,x,77,x+14,62]);return
 }
 if(id==8){
  if(k=='follow'){house(249,206,red,'HOME');person(115+85*p,205,6*beat,0);pic('dog',48+86*p,198-6*beat,107);return}
  if(k=='meet'||k=='run'){person(257,194,0,32);pic('dog',88+124*p,191-21*beat,144);return}
  pic('dog',169,150+13*p,230);
  if(k=='collar'){disc(169,207,31+7*p,red);label('PEPPER',169,205,13,white);label('555 0123',169,219,11,white)}
  if(k=='water')for(j=0;j<3;j++)disc(236+j*9,199-(j+1)*7*bounce,4,blue);
  if(k=='water'){path(blue,0,[199,205,293,205,276,241,217,241]);path(white,6,[208,207,279,207])}
  return
 }
 if(id==9){box(104,81,152,148,white);box(104,81,152,41,red);label('SUN',180,111,25,white);path(green,10,[139,174,164,194,164+55*p,194-50*p]);return}
 if(id==10){
  if(k=='card'){box(184,84,84,147,ink);box(191,93,70,51,blue);box(47+84*p,132,112,68,red);box(47+84*p,145,112,13,white);return}
  if(k=='cup'||k=='take'){x=155+(k=='take'?76*p:0);path(red,0,[x-51,107,x+51,107,x+38,233,x-38,233]);box(x-57,81+19*p,114,18,ink);disc(x,169,25,white);return}
  if(k=='choice'||k=='iced'){
   pic('coffee',100,154,156);for(j=0;j<3;j++)path(white,4,[77+j*18,103,80+j*18,85-15*p])
  }
  x=k=='choice'||k=='iced'?231:181;pic('coffee',x,152,199);
  if(k=='iced'||k=='choice'){for(j=0;j<3;j++)box(x-37+24*j,44+64*p-j%2*15,20,20,blue)}
  else if(k=='latte'){path(white,7,[145,48,178,110]);box(110,28+12*p,49,41,green);label('OAT',134,55+12*p,16,white)}
  else for(j=0;j<3;j++)cloud(156+j*24,79-30*p,white)
 }
}
window.invalidateStory=function(){lastFrame=""};
window.storyFrame=function(id,k,t){
 if(!c)return;
 var frame=id+'-'+k+'-'+Math.round(t*1000);
 if(lastFrame==frame)return;
 lastFrame=frame;draw(id,k,t)
};
window.storyRate=reduced?0:low?6:12;
})();
