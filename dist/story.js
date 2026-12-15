// Each cue is a pure function of the current audio position. No independent animation clock.
(function(){
var canvas=document.getElementById('stage'),c=canvas.getContext('2d'),pics={},lastFrame='',timer;
var green='#227763',ink='#244552',gold='#ffbf36',red='#ef714a',blue='#5ba7d8',white='#fff9e8',wood='#ac6a3c',pink='#ffb896';
var low=/Android [2-7](?:\.|\b)/.test(navigator.userAgent)||navigator.hardwareConcurrency<=2||navigator.deviceMemory<=2;
var reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
// Preserve the 360 × 300 cue space. Extend the scenery into the margins.
var scene=document.getElementById('scene'),bg=scene.getContext('2d'),theme='',resize=true,topY,leftX;
var places={
 night:[2,48,85],room:[3,14,15,20,24,25,30,32,40,42,57,63,74,82,91],
 books:[6,36,67,77,78,86,90,94,96,98,100],
 cafe:[10,17,27,50,53,59,71,75,79,83,93,101],
 station:[11,18,28,55,61,72,73,80,84,87,89,92],
 sea:[19,29,46,76,99],rain:[5]
};
var byLesson={};
for(var place in places)for(var m=0;m<places[place].length;m++)byLesson[places[place][m]]=place;
function locationFor(id,key,n){
 if(id>=102)return key.split(':')[1];
 if(id==0&&n<=4)return 'morning';
 if(key=='train')return 'station';
 if(key=='rain'||key=='umbrella')return 'rain';
 if(key=='sun'||key=='clear')return 'park';
 if(id==7&&key=='book')return 'books';
 if(key.indexOf('flag:')==0)return 'travel';
 return byLesson[id]||'park'
}
function fit(){
 var w=canvas.clientWidth,h=canvas.clientHeight;
 if(!w||!h)return false;
 var ratio=Math.min(1,(low?420:900)/Math.max(w,h));
 scene.width=canvas.width=Math.round(w*ratio);scene.height=canvas.height=Math.round(h*ratio);
 var s=Math.min(canvas.width/360,canvas.height/300);
 leftX=180-canvas.width/(2*s);topY=150-canvas.height/(2*s);
 c.setTransform(s,0,0,s,-leftX*s,-topY*s);bg.setTransform(s,0,0,s,-leftX*s,-topY*s);
 resize=false;theme='';return true
}
function oval(x,y,w,h,color){
 c.save();c.translate(x,y);c.scale(w,h);disc(0,0,1,color);c.restore()
}
function scenery(name){
 var x,y,j,night=name=='night',wet=name=='rain',sea=name=='sea',shop=name=='cafe';
 var sky=c.createLinearGradient(0,topY,0,197);
 sky.addColorStop(0,night?'#16254f':wet?'#6486ab':'#78d4ee');
 sky.addColorStop(1,night?'#857cb0':wet?'#deedf2':'#fff0bc');
 box(-900,-900,2200,2000,sky);
 if(night){
  for(j=0;j<70;j++)disc(j*149%620-132,topY+(j*37%283)/283*(165-topY),j%3*.5+.5,white)
 }else{
  cloud(37,topY+56,wet?'#91abbd':white);cloud(330,topY+105,wet?'#91abbd':white)
 }
 if(name=='travel'){
  for(j=0;j<4;j++)cloud(51+j*92,242+j%2*31,white);
  path(white,8,[23,51,180,23,337,51,337,252,180,273,23,252,23,51]);
  box(25,51,310,200,'#e3f6fa');return
 }
 for(j=-2;j<=5;j++)oval(103*j,218,130,105-j%3*17,night?'#495381':wet?'#6f9da1':'#86c9ac');
 if(sea){
  box(-900,147,2200,200,'#46b6c8');
  for(j=0;j<23;j++)path('#96e1da',3,[j*83%420-31,154+j*17%79,j*83%420-10,154+j*17%79]);
  oval(180,465,670,232,'#ffdfa4');box(-900,300,2200,900,'#ffdfa4');return
 }
 oval(210,382,670,220,night?'#294b62':wet?'#80af9c':'#a8d67d');
 box(-900,296,2200,800,night?'#294b62':wet?'#80af9c':'#a8d67d');
 if(name=='station'){
  for(j=-2;j<10;j++){x=j*49;y=56+j%3*18;box(x,y,46,133,'#9cbac5');for(var l=0;l<4;l++)box(x+6,y+9+l*22,32,12,'#d9e9e3')}
  box(-900,172,2200,950,'#b6cace');box(-900,165,2200,10,gold);
  box(-900,-900,2200,913,ink);box(-900,13,2200,7,'#547989');
  for(x=-90;x<500;x+=120)path('#839fae',2,[x,176,x*2-180,400]);return
 }
 if(shop||name=='books'||name=='room'||name=='morning'){
  var wall=shop?'#ffdca2':name=='books'?'#d6e8d2':'#ffdfad';
  box(-900,-900,963,1100,wall);box(297,-900,900,1100,wall);box(63,-900,234,914,wall);
  box(48,13,16,182,white);box(296,13,16,182,white);box(48,8,264,10,white);
  box(48,174,264,26,wall);box(39,169,282,10,white);
  box(-900,196,2200,980,'#e7ad76');box(-900,188,2200,9,wood);
  for(y=224;y<540;y+=42)box(-900,y,2200,2,'#d89862');
  if(shop){
   for(j=-6;j<18;j++){x=j*36;var color=j%2?red:white;box(x,-900,36,934,color);disc(x+18,34,18,color)}
   box(-900,210,2200,80,'#ffcc83');box(-900,285,2200,13,wood)
  }else if(name=='books'){
   box(-900,-900,2200,1090,'#886142');
   for(y=-102;y<190;y+=52){
    for(j=-10;j<35;j++)box(j*16,y+6+j%4*3,14,40-j%4*3,['#54887d','#f8cd79','#d58561','#9ab6cf','#f5e7ca'][(j+10)%5]);
    box(-900,y+46,2200,6,'#ca9263')
   }
   box(61,28,238,156,wood);box(67,34,226,144,'#e7efda')
  }else{
   for(j=0;j<2;j++){x=j?330:30;oval(x,27,66,92,'#43988a');oval(x,173,36,67,'#62b8a4');box(x-24,104,48,9,gold)}
   oval(180,264,164,44,'#cf7947');oval(180,261,157,39,'#ffca77')
  }
  return
 }
 if(!night){
  for(j=-1;j<12;j++){x=j*36;path('#f8edd1',9,[x,162,x,192])}
  box(-900,171,2200,7,'#f8edd1');
  tree(1,210);tree(359,211)
 }
 oval(170,435,495,224,night?'#1d4057':wet?'#6eaa8d':'#83c472');
 for(j=0;j<46;j++){
  x=j*157%500-70;y=226+j*37%160;
  if(y<280&&x>60&&x<300)continue;
  path(night?'#47707b':'#519d65',3,[x-4,y-7,x,y,x+5,y-10]);
  if(j%2)disc(x+5,y-11,3,j%3?gold:white)
 }
 if(wet){oval(180,248,144,23,'#9bd5e6');oval(180,246,104,15,'#7abed3')}
}
window.addEventListener('resize',function(){
 clearTimeout(timer);timer=setTimeout(function(){resize=true;lastFrame='';window.syncStory()},120)
});
var recent=[];
function sprite(key,url){
 var img=pics[key],at=recent.indexOf(key);
 if(at>=0)recent.splice(at,1);
 recent.push(key);
 if(recent.length>(low?12:32))delete pics[recent.shift()];
 if(!img){
  img=pics[key]=new Image();
  img.onload=function(){if(pics[key]===img){lastFrame='';window.syncStory()}};
  img.src=url
 }
 return img
}
function disc(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function box(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function path(col,w,points){
 c.beginPath();c.moveTo(points[0],points[1]);
 for(var j=2;j<points.length;j+=2)c.lineTo(points[j],points[j+1]);
 if(w){c.strokeStyle=col;c.lineCap='round';c.lineJoin='round';c.lineWidth=w;c.stroke()}else{c.fillStyle=col;c.fill()}
}
function label(s,x,y,size,col){c.fillStyle=col||ink;c.textAlign='center';c.font='bold '+size+'px Arial,sans-serif';c.fillText(s,x,y)}
function pic(name,x,y,h){
 var img=sprite(name,'assets/'+name+'.png');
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
 if(name=='dino'){
  // Nina, the long-necked bus passenger.
  path(green,0,[-50,-4,-22,9,-10,26,-29,21,-41,13]);
  for(j=0;j<3;j++)path(gold,0,[-30+j*10,3,-26+j*10,-10,-19+j*10,1]);
  path(green,17,[8,16,16,1,18,-26]);
  oval(-6,15,29,21,green);
  for(j=-1;j<=1;j+=2){
   path(green,12,[-6+16*j,23,-6+16*j,40,-2+16*j,40]);
   disc(-8+j*10,10,4,'#91d694')
  }
  oval(25,-29,20,14,green);oval(35,-25,15,10,green);
  disc(21,-33,6,white);disc(23,-33,3,ink);disc(44,-27,1.5,ink);
  path(white,2,[30,-24,34,-21,40,-21])
 }else if(name=='robot'){
  path(ink,4,[0,-28,0,-42]);disc(0,-44,6,red);
  for(j=-1;j<=1;j+=2){
   box(j*32-5,-17,10,18,gold);disc(j*19,34,11,ink);disc(j*19,34,5,blue)
  }
  box(-30,-32,60,59,green);box(-26,-28,52,51,'#93ded4');box(-23,-22,46,24,ink);
  disc(-11,-11,5,white);disc(11,-11,5,white);path(ink,3,[-7,9,0,13,7,9]);
  box(-33,21,66,8,gold)
 }else if(name=='mic'){
  path(ink,7,[-22,39,22,39,0,39,0,15]);
  path(green,5,[-27,-11,-27,2,-18,14,0,19,18,14,27,2,27,-11]);
  disc(0,-30,18,ink);box(-18,-30,36,22,ink);disc(0,-8,18,ink);
  for(j=-31;j<-9;j+=7)path('#b2e5dd',3,[-10,j,10,j]);
  disc(0,-2,3,red)
 }else if(name=='table'){
  box(-40,-4,9,43,wood);box(30,-4,9,43,wood);box(-49,-17,98,17,wood);box(-48,-20,96,7,'#e5ad69')
 }else if(name=='pillow'){
  box(-40,-26,80,52,white);
  for(j=0;j<4;j++)disc(j%2?37:-37,j<2?-22:22,8,white);
  path('#d8e6fc',5,[-34,18,29,18,34,8])
 }else if(name=='blanket'){
  c.scale(.47,.65);blanket(0,0,194,89,.43,1,0,0)
 }else if(name=='towel'||name=='napkin'){
  var col=name=='towel'?blue:white;
  box(-36,-41,72,82,col);
  if(name=='napkin')path('#bddcd8',0,[-36,-41,36,41,-36,41]);
  else for(j=-30;j<=30;j+=12){box(j,41,3,7,col);}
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
  var img=sprite(key,'library/icons/'+name+'.png');
  if(img.naturalWidth)c.drawImage(img,-50,-50,100,100)
 }
 c.restore()
}
// Sample the two hems of a single cloth. Folds, stitching and tassels follow
// the same wave, with separately anchored corners for picking it up.
function blanket(x,y,w,h,air,phase,left,right){
 var front=[],back=[],j,u,fold,tilt,sag;
 for(j=0;j<=24;j++){
  u=j/24;
  fold=Math.sin(7*u-phase)*air;
  tilt=(u-.5)*air*18;
  sag=left*Math.pow(1-u,3)+right*Math.pow(u,3);
  var mid=y+fold*21+tilt-sag+2*Math.sin(13*u+phase);
  back.push(x+(u-.5)*w*.83,mid-h*.48+6*air*Math.sin(6*u-phase+.8));
  front.push(x+(u-.5)*w,mid+h*.52+4*fold)
 }
 function band(a,b,color){
  var pts=[],i;
  for(i=0;i<front.length;i+=2)pts.push(back[i]+a*(front[i]-back[i]),back[i+1]+a*(front[i+1]-back[i+1]));
  for(i=front.length-2;i>=0;i-=2)pts.push(back[i]+b*(front[i]-back[i]),back[i+1]+b*(front[i+1]-back[i+1]));
  path(color,0,pts)
 }
 band(0,1.06,'#a63350');band(0,1,'#e94961');
 band(.06,.13,'#fff2cc');band(.82,.91,'#fff2cc');band(.74,.77,'#ffb384');
 for(j=0;j<=48;j+=2){
  var fx=front[j],fy=front[j+1],dx=(j/48-.5)*9-air*6;
  path(j%4?white:'#ffb384',2.7,[fx,fy,fx+dx,fy+8+2*Math.sin(j+phase)]);
  if(j%8==4){
   var cx=(fx+back[j])/2,cy=(fy+back[j+1])/2-2;
   for(var petal=0;petal<5;petal++)disc(cx+5*Math.cos(petal*1.257),cy+4*Math.sin(petal*1.257),3.7,white);
   disc(cx,cy,3,gold)
  }
 }
}
function picnic(n,p,t){
 var air=n==2?p:n>=3&&n<=5?1:n==6?1-p:0;
 var x=n==2?180-44*p:n>=3&&n<=5?136+84*(n-3+p)/3:n==6?220-60*p:n>=7&&n<=8?160:180;
 var y=236-161*air,phase=(n+t)*6.283;
 var width=n==1?74+153*p:n==6?191:n>=7&&n<=8?191:227-air*36;
 var l=n==7?p:n==8?1:n==9?1-p:0,r=n==8?p:n==9?1-p:0;
 var bx=n==3?89+35*p:n==4?124-35*p:89,sx=n==5?273-136*Math.sin(p*Math.PI):273;
 oval(x,247,105-34*air,19-9*air,'#609f61');
 if(n>=2&&n<=5||n==10){
  for(var j=0;j<3;j++){
   var wx=-65+((t*390+j*123)%415),wy=38+j*46;
   path('#f8ffff',2.8,[wx,wy,wx+33,wy+4,wx+54,wy,wx+59,wy-7,wx+55,wy-11,wx+48,wy-10])
  }
 }
 if(n==4||n==5)icon('chair',182,197,99);
 if(n==6||n==7)icon('pillow',304,236,72);
 if(n==0){
  icon('basket',176,206,86);icon('apple',165,167-9*p,43);icon('banana',201,172,42)
 }
 if(n==0){icon('bunny',86,191,100);return}
 if(n==1||n==6||n>=7&&n<=8){
  if(n!=6)icon('sheep',n==1?210+65*p:276,182-19*r,82);
  if(n==7||n==8)icon('bunny',59,191-30*l,87)
 }
 if(n==9)x=160+20*p;
 blanket(x,y,width,55+21*air,air,air?phase:0,l*73,r*73);
 if(n>=2&&n<=5||n>=9){
  icon('bunny',bx,193-(n==3?45*Math.sin(t*Math.PI):0),91);
  icon('sheep',sx,191-(n==5?13*Math.abs(Math.sin(t*12.566)):0),88)
 }
 if(n==11){icon('basket',180,210,79);icon('apple',163,179,32);icon('banana',195,173,36)}
}
function vignette(id,n,p,t){
 var x,y,j,bounce=Math.sin(p*Math.PI);
 if(id==32){
  box(186,29,127,209,wood);box(193,36,113,202,'#f8be79');disc(210,144,6,gold);
  if(n<2){
   icon('cat',100+32*n,182-7*bounce,118);
   for(j=0;j<3;j++)path(red,5,[164,94+j*15,144-12*bounce,84+j*24])
  }else{
   icon('dog',246-(n==4?33*p:0),171,114);
   if(n>=4)icon('cat',95-(n==4?25*p:0),177,104);
   if(n>=5)icon('ball',n==5?179-55*p:115+64*p, n==5?206-30*p-97*bounce:226-26*bounce,56);
   if(n>=8)icon('train',180+65*p,198-72*p,74);
   box(130,194,100,64,'#bd753e');box(170,194,20,64,'#ffdb90');
   var lift=n<4?0:n==4?39*p:39;
   path('#925031',9,[127,194-lift,179,194,231,194-lift])
  }
  return true
 }
 if(id==34){
  if(n==2||n==8||n==9||n==0)icon('sheep',n==2?180+87*p:n==8?271-93*p:197,193-24*bounce,90);
  if(n!=3&&n!=6&&n!=10)icon('pig',72+39*p,198,93);
  tree(270,254);
  if(n==3||n==4)icon('sock',198,209,70);
  if(n==6||n==7)icon('coat',212,185,91);
  if(n==1)label(Math.min(5,1+Math.floor(5*t)),108,116,36);
  if(n==10)icon('sheep',155,201,91);
  return true
 }
 if(id==38){picnic(n,p,t);return true}
 if(id==36){
  box(103,51,184,181,white);
  if(n==9||n==10){
   icon(n==9?'bowl':'frog',115,164-32*bounce,110);
   icon(n==9?'pan':'dog',245,188-38*Math.abs(Math.sin(t*6.28)),103)
  }else{
   icon(n>=4&&n<=5||n==8?'dog':'frog',71,203,89);
   if(n>0&&n<5)icon('bowl',186,n==3?138-74*bounce+61*p:133,100);
   if(n==2||n==3)oval(186,128,35,10,blue);
   if(n>=5&&n<=8){
    icon('pan',184+(n==8?8*Math.sin(18*t):0),143,119);
    if(n>=7)disc(163,163,24,gold)
   }
   if(n<3||n==6||n==11){
    x=121+86*p;y=143-26*bounce;path(wood,8,[x,y,x+41,y-50]);disc(x,y,9,n==6?gold:blue)
   }
  }
  return true
 }
 if(id==40){
  c.strokeStyle=white;c.lineWidth=9;c.strokeRect(35,29,290,175);
  icon('dog',71,231,76);icon('sheep',290,231,75);
  if(n>=2){
   var shadow=n<=4||n==6||n==7||n>=9;
   c.save();c.beginPath();c.rect(40,33,280,165);c.clip();
   icon(n<=5?'lemon':n<=8?'strawberry':'sheep',n==2?99+153*p:180,n==6?87:114,n==4?131-48*p:113);
   if(shadow){c.globalCompositeOperation='source-atop';box(40,33,280,165,ink)}
   c.globalCompositeOperation='destination-over';box(40,33,280,165,white);
   c.restore()
  }else box(40,33,280,165,white);
  return true
 }
 if(id==42){
  box(116,142,164,76,green);box(106,182,184,42,'#57a88b');
  icon('dog',n==5?57+87*p:73,203,92);
  if(n<4||n>=9)icon('cow',n==10?266-113*p:266,192,97);
  if(n>=2&&n<=3||n==8||n==9){
   y=n==3?91+100*p:n==8?188-100*p:88;
   icon('boat',180,y,97);path(red,6,[180,y+28,180,y-28]);
   for(j=-1;j<=1;j+=2)oval(180+j*11,y-27,12,7,red);
   if(n==3||n==8)box(116,142,143,76,green)
  }
  if(n>=4&&n<8){path(red,5,[85,248,210,242,261,213]);if(n<=5)icon('doll',260,201,89)}
  if(n>=9)for(j=0;j<25;j++)box(j*53%335,12+j*37%91+p*41,5,9,j%2?red:gold);
  return true
 }
 if(id==44){
  box(53,52,256,168,ink);box(60,59,242,154,'#daefdb');
  if(n>0)icon('sheep',n<5?140:n==5?140-38*p:102,147-(n==8?32*bounce:0),83);
  if(n>=2)icon('scarf',184,153,67);
  if(n>=4)icon('bag',255,148,66);
  icon('bird',162,237,n<6?89:n==6?89-36*Math.floor(3*p)/3:53);
  if(n==9&&t>.3&&t<.55)box(60,59,242,154,white);
  return true
 }
 if(id==46){
  box(0,217,360,500,'#46b6c8');
  oval(-85,277,218,130,'#90c870');oval(455,277,226,130,'#90c870');
  if(n>=1)icon('lid',316,167,59);
  if(n>=2)icon('cup',37,223,57);
  if(n>=4){
   c.save();c.translate(83,226);c.rotate(n==4?-.9:n==5?-.9*(1-p):0);
   box(0,0,194,17,wood);box(0,0,194,5,'#ffc884');c.restore()
  }
  var step=Math.abs(Math.sin(4*Math.PI*t))*9;
  icon('duck',n<6?95:n==6?95+185*p:280,191-(n==6?step:0),68);
  icon('pig',n<8?54:n==8?54+174*p:228,n<8?140:n==8?140+53*p-step:193,61);
  return true
 }
 if(id==48){
  pic('moon',262,62,89);icon('chick',108,206,116);
  path('#709bcc',37,[48,246,118,227,194,249]);
  if(n==0||n==11)label('Z z',151,136-37*p,27,white);
  if(n==1||n>=6&&n<=9)icon('bird',263,178,91);
  if(n==1)book(261,222,true);
  if(n==2||n==3||n==10)icon('brush',123,91-12*bounce,80);
  if(n==4||n==5||n==10)icon('clock',n==10?232:80+185*p,103,76);
  if(n==7||n==9){
   for(j=0;j<18;j++){x=j*37%323;y=(j*71+t*180)%125;path(blue,3,[x,y,x-4,y+12])}
   icon('ball',78+172*p,258-29*bounce,41)
  }
  return true
 }
 if(id==50){
  box(126,120,112,10,wood);box(126,210,112,10,wood);
  icon('dog',282,176,85);
  if(n>=1)icon('pineapple',n<10?180:n==10?180-87*p:93,n<10?86:n==10?86+121*p:207,67);
  if(n>=2)icon('banana',180,174,69);
  if(n>=3)icon('pig',n==3?25+44*p:69,182,81);
  if(n==5||n==7||n==8)for(j=0;j<(n==7?3:2);j++){
   x=(n==8?57:245)+j*29;disc(x,244,12,gold);disc(x,244,4,wood)
  }
  return true
 }
 return false
}
// Surface remains horizontal as liquid rises. Steam and ice use the audio cue clock.
function drink(x,y,scale,kind,t,fill){
 c.save();c.translate(x,y);c.scale(scale,scale);
 var color=kind=='juice'?'#ff9814':kind=='water'?'#57bee3':'#aa5d31',j;
 oval(0,7,58,10,'rgba(61,37,29,.18)');
 path('#fffbea',0,[-53,-114,53,-114,39,0,-39,0]);
 var h=94*fill,w=35+h*.12;
 path(color,0,[-w,-h,w,-h,35,-5,-35,-5]);
 oval(0,-h,w,7,kind=='juice'?'#ffcd43':kind=='water'?'#aeecff':'#edb67e');
 if(kind=='iced'){
  for(j=0;j<3;j++){
   c.save();c.translate(-25+24*j,-h-4+Math.sin(6.28*t+j)*4);c.rotate(.37*j+t*.2);
   box(-10,-10,20,20,'#c1eeff');box(-7,-7,12,4,white);c.restore()
  }
 }else if(kind=='hot'){
  for(j=-1;j<=1;j++){
   var pts=[];
   for(var z=0;z<9;z++)pts.push(21*j+4*Math.sin(z*.71-6.28*t+j),-118-5*z);
   path(white,4,pts)
  }
 }else if(kind=='juice'){
  path(green,6,[12,-52,25,-147,53,-153]);
  disc(-16,-49,18,white);disc(-16,-49,15,gold);
  for(j=0;j<6;j++)path(white,2,[-16,-49,-16+14*Math.cos(j*1.047),-49+14*Math.sin(j*1.047)])
 }
 path('#cee1dc',4,[-53,-114,53,-114]);path('#fff4dd',4,[-37,-87,-32,-25]);c.restore()
}
// All poses use normalized cue time, including after a seek or image load.
function ease(t){
 t=Math.max(0,Math.min(1,t));return t*t*(3-2*t)
}
function rays(x,y,p){
 if(p<=0)return;
 for(var j=-1;j<=1;j++){
  var a=j*.68,dx=Math.sin(a),dy=-Math.cos(a),r=7+10*p;
  path(ink,3,[x+dx*r,y+dy*r,x+dx*(r+12*p),y+dy*(r+12*p)])
 }
}
function speaker(x,y,active,side,t){
 c.save();c.translate(x,y);c.scale(side,1);
 var shirt=side==1?green:'#875090',hair=side==1?'#54312b':'#382932',skin=side==1?'#ffc493':'#bd7850';
 var gesture=Math.sin(Math.PI*t),nod=active?Math.sin(13*t)*gesture:Math.sin(Math.PI*ease((t-.48)*3));
 oval(0,39,30,5,'rgba(34,49,52,.2)');
 path(ink,10,[-13,34,-9,6,9,6,12,34]);
 path(shirt,13,[-21,8,-15,-14,12,-14,23,0]);
 box(-17,-22,34,38,shirt);path(gold,3,[-15,7,15,7]);
 c.save();c.translate(0,-20);c.rotate(.09*nod);c.translate(0,20+3*nod);
 disc(0,-43,23,hair);disc(3,-39,20,skin);
 if(side==-1)disc(-14,-63,12,hair);
 path(hair,0,[-19,-50,-3,-64,19,-56,0,-51,-13,-41]);
 var blink=Math.abs(t-(active ? .34 : .68))<.035;
 for(var j=2;j<=15;j+=13){
  if(blink)path(ink,2,[j-2,-41,j+2,-41]);
  else{disc(j,-41,3.6,white);disc(j+1,-41,2.2,ink)}
  var brow=-46-(active?2*gesture:nod);
  path(hair,1.6,[j-3,brow,j,brow-1,j+2,brow])
 }
 if(active)oval(10,-31,4,1+3*Math.abs(Math.sin(t*18)),ink);
 else path(ink,2,[6,-31,10,-29,15,-32]);
 c.restore();
 var hand=active?-8-19*gesture+4*nod:9;
 path(shirt,10,[22,1,31,hand]);disc(31,hand,6,skin);
 if(active)path(skin,4,[33,hand,40,hand-4]);
 c.restore()
}
// The face sprites use 72-unit coordinates. Keep paws and feet independent
// of head motion so a character can point, blink, walk and settle.
var faces={
 dog:['#d99e82',10,-4,green],cat:['#ffcc4d',12,4,'#356590'],
 pig:['#f4abba',22,-2,'#735491'],bunny:['#99aab5',10,13,red],
 frog:['#77b255',21,-21,'#316979']
};
function puppet(name,t,act,beat,walk){
 var head=sprite('library/'+name,'library/icons/'+name+'.png');
 if(!head.naturalWidth)return;
 var face=faces[name],fur=face[0],shirt=face[3],sleep=act=='sleep';
 var reach=sleep?0:beat,step=walk?Math.sin(4*Math.PI*t):0;
 for(var j=-1;j<=1;j+=2){
  oval(j*(14+5*step),45-7*Math.max(0,j*step),11,7,fur);
  var x=j*(31+(j>0?16*reach:0)),y=26-(j>0?27*reach:6*beat);
  path(shirt,12,[j*15,8,j*27,16,x,y]);disc(x,y,8,fur)
 }
 oval(0,18,23,25,shirt);box(-21,27,42,6,gold);
 c.save();c.translate(3*beat,-22+3*beat-4*Math.abs(step));c.rotate(sleep? .22:.13*beat);
 c.drawImage(head,-40,-40,80,80);
 c.scale(80/72,80/72);
 for(j=-1;j<=1;j+=2){
  var ex=face[1]*j,ey=face[2];
  oval(ex,ey,6,7,fur);
  if(sleep||Math.abs(t-.38)<.035)path(ink,2,[ex-4,ey,ex,ey+2,ex+4,ey]);
  else{
   disc(ex,ey,5.6,white);
   disc(ex+1.7,ey+(act=='high'?-2:act=='low'?2:0),3.6,ink);
   disc(ex+2.6,ey-1,1,white)
  }
 }
 c.restore()
}
// A spread for narrated books. The page turns over the illustration.
function spread(name,t,beat,cue){
 oval(180,242,158,11,'rgba(36,69,82,.18)');
 box(24,66,312,173,green);box(31,62,298,168,'#ead4a4');
 box(34,57,292,166,white);box(177,57,6,166,'#e9dcb8');
 path(red,0,[58,57,76,57,76,99,67,91,58,99]);
 for(var j=0;j<6;j++){
  var y=117+j*15;
  path(j?blue:green,5,[56,y,152-(j*23+cue*7)%34,y])
 }
 icon(name,254,142-6*beat,115);
 if(t<.42){
  var angle=Math.PI*ease(t/.42),x=180+144*Math.cos(angle),lift=24*Math.sin(angle);
  path(x>180?'#f8edcd':'#fff4da',0,[180,57,x,57-lift,x,223-lift,180,223]);
  path('#dfc896',2,[x,57-lift,x,223-lift])
 }
}
function roll(name,x,y,z,t){
 oval(x,y+z*.41,z*.46,z*.055,'rgba(36,69,82,.2)');
 icon(name,x,y,z);
 if(name=='train'||name=='bus'||name=='car'){
  for(var j=-1;j<=1;j+=2){
   var ax=x+j*z*.265,ay=y+z*.305;
   disc(ax,ay,z*.089,ink);disc(ax,ay,z*.05,white);
   path(ink,2,[ax,ay,ax+z*.05*Math.sin(t*12),ay+z*.05*Math.cos(t*12)])
  }
 }
}
// Overhead view keeps the direction of the nozzle and the turn visible together.
function balloonRace(id,n,t){
 var p=ease(t),x=180,y=111,turn=0,nozzle=0,air=0,inflate=1,j,k;
 var body=true,balloon=true,mark=false;
 if(id==526){
  body=n<2||n==7;balloon=n>=2;
  if(n==1||n==3)label('?',244,116,34);
  if(n<5)inflate=n==4?.34+.66*p:.34;
  if(n==5||n==6){
   air=1;
   var flight=(n-5+t)/2;
   inflate=1-.73*flight;x=128+153*flight;
   path(green,5,[x+36,y,x+54,y,x+46,y-8]);path(green,5,[x+54,y,x+46,y+8])
  }
 }else if(id==527){
  nozzle=-.7*(n==7?1-p:1);
  if(n<4){
   var u=n<2?0:n==2?t:1;
   x=97+(n==0?0:n==1?55*p:55)+84*Math.sin(u*1.15);
   y=143-84*(1-Math.cos(u*1.15));turn=-1.15*u;
   air=n==1||n==2;
   icon('chair',258,48,59);
   if(n==3){x-=6*Math.sin(t*Math.PI);rays(244,71,1-p)}
  }
  if(n==4||n==5){
   mark=true;
   label(n==4?'?':'OK',270,120,25,n==4?ink:green)
  }
  if(n>=6)air=1
 }else{
  // Keep the front bumper just short of the line until the last push.
  var start=[112,112,112,128,207,233,242,270];
  var travel=n==2?ease((t-.76)*4.2):n==4?1-(1-t)*(1-t):n==3?t:p;
  x=start[n]+(n<7?start[n+1]-start[n]:0)*travel;
  y=124;
  air=n==1||n==2&&t>.76||n>=3&&n<7;
  inflate=1-.66*(x-112)/158;
  for(j=0;j<14;j++)for(k=0;k<2;k++)box(284+k*9,56+j*9,9,9,(j+k)%2?ink:'#ddd6ba');
  label(n==2?['3','2','1','GO!'][Math.min(3,Math.floor(t*4))]:n>=6?'FINISH!':'FINISH',n==2?180:281,46,20,green);
  if(n>=6)for(j=0;j<16;j++)box(48+j*12,41+(j*47+82*t)%136,5,8,[gold,green,red,blue][j%4])
 }
 c.save();c.translate(x,y);c.rotate(turn);
 if(body){
  for(j=-1;j<=1;j+=2)for(k=-1;k<=1;k+=2){
   if(mark)disc(j*24,k*26,15+2*Math.sin(9*t),n==4?gold:green);
   box(j*24-10,k*26-6,20,12,ink)
  }
  box(-39,-22,78,44,'#df8824');box(-36,-19,72,38,gold);
  box(24,-16,7,32,ink);
  for(j=-1;j<=1;j+=2)disc(35,j*13,4,white)
 }
 if(balloon){
  if(id==526&&n==7)c.translate(-66*(1-p),-53*(1-p));
  c.rotate(nozzle);
  var tail=-32*inflate-10;
  if(air){
   var end=tail-34-6*t;
   path(blue,4,[tail-5,0,end,0,end+7,-7]);path(blue,4,[end,0,end+7,7]);
   for(j=-1;j<=1;j+=2)path(blue,3,[tail-6,j*6,tail-19-9*Math.sin(10*t),j*11])
  }
  path('#c34140',0,[tail,-6,tail+15,0,tail,6]);
  oval(0,0,32*inflate,22*inflate,'#e34c48');
  oval(9*inflate,-10*inflate,11*inflate,4*inflate,'#ffb7a0')
 }
 c.restore()
}
function radioMystery(id,n,t){
 var p=ease(t),j,h;
 if(id==531||id==530&&n>=5){
  // Lower the bottle clear of the stream. The whistle follows its mouth.
  var away=id==530?0:n==2?p:n==3?1:n==4?1-p:0;
  var mouth=83+48*away,on=id==530&&n==5?p:1;
  box(42,36,123,105,ink);box(48,42,111,93,'#bde6ef');
  box(99,42,8,93,white);box(48,83,111,8,white);
  path(ink,10,[102,110,102,173,75,173,129,173]);
  disc(102,83,44,ink);disc(102,83,39,white);
  c.save();c.translate(102,83);c.rotate(10*t*on);
  for(j=0;j<3;j++){oval(0,-20,11,16,green);c.rotate(Math.PI*2/3)}
  c.restore();disc(102,83,10,gold);
  if(id==531||n>=6){
   path(green,0,[224,mouth,244,mouth,244,mouth+15,257,mouth+25,257,mouth+57,211,mouth+57,211,mouth+25,224,mouth+15]);
   box(216,mouth+27,36,25,'#ace2d3');box(221,mouth+30,5,17,white);
   box(220,mouth-2,28,6,green);oval(234,mouth,10,3,ink);
   if(away<.2&&id==531&&n>=1){
    var top=44+5*Math.sin(t*12);
    disc(237,top+16,6,red);path(red,4,[242,top+16,242,top,253,top+5]);
    rays(216,65,.8)
   }
   if(id==531&&n==3)label('Quiet',234,55,20);
   if(id==531&&n>=6)label(n==6?'Cut?':'ON AIR',297,57,15,red)
  }
  for(j=-1;j<=1;j++){
   var front=155+on*(142+13*Math.sin(11*t+j)),y=71+j*7;
   path(blue,3,[154,y,front,y,front-7,y-4])
  }
  return
 }
 var outside=id==529?n>=5:n<2;
 var whistle=id==529?n<2:n==3;
 var clock=id==529?n==3||n==7:n==0||n==4;
 var bird=id==529?n==2:n==1;
 // Compare the same recorder in the two locations.
 box(44,74,138,91,ink);box(53,85,120,46,'#d8eee2');
 for(j=0;j<17;j++){
  h=(whistle?18:6)*(.35+.65*Math.abs(Math.sin(12*t-j*1.2)));
  path(whistle?'#c34140':green,4,[57+7*j,108-h,57+7*j,108+h])
 }
 disc(65,147,8,red);path(white,0,[92,139,92,155,105,147]);
 for(j=0;j<4;j++)box(131+10*j,141,4,12,white);
 label(outside?'Outside':'Library',112,60,21);
 if(clock){
  disc(257,108,43,ink);disc(257,108,37,white);
  for(j=0;j<12;j++)disc(257+31*Math.sin(j*Math.PI/6),108-31*Math.cos(j*Math.PI/6),2,ink);
  path(ink,5,[257,108,257,83]);disc(257,108,5,red);
  label('12:00',257,177,20)
 }else{
  icon(bird?'bird':outside?'tree':'book',254,115-4*Math.sin(t*Math.PI),94);
  if(id==529&&(bird||n==5))label('?',300,76,30);
  if(whistle){
   rays(189,86,.85+.15*Math.sin(12*t));
   var note=38+5*Math.sin(t*12);
   disc(237,note+16,6,red);path(red,4,[242,note+16,242,note,253,note+5])
  }
 }
}
function schoolStory(id,n,t,role){
 box(14,12,332,192,ink);box(20,18,320,180,white);
 if(id<=528)balloonRace(id,n,t);
 else radioMystery(id,n,t);
 speaker(66,251,role==2,1,t);speaker(294,251,role==1,-1,t);
 var x=role==2?127:233;
 disc(x,237,18,green);
 for(var j=-1;j<=1;j++)disc(x+j*9,237-3*Math.sin(16*t-j),2.6,white)
}
// Reuse the current backdrop and cached sprites. Only the foreground changes.
function lab(parts,t,id,cue){
 if(id>=526&&id<=531)return schoolStory(id,cue,t,+parts[5]);
 var a=parts[2],b=parts[3],act=parts[4],role=+parts[5];
 var p=t*t*(3-2*t),hop=Math.sin(t*Math.PI),sx=94,sy=163,x=263,y=163,size=108,z=108;
 var first=Math.sin(Math.min(1,t*2)*Math.PI),second=Math.sin(Math.max(0,2*t-1)*Math.PI);
 var place=parts[1],cards=parts[7]=='cards',story=id>=536;
 var drawing=act=='grow'&&place=='books'&&!cards&&!story;
 var bookPop=act=='pop'&&place=='books';
 var beat=cue%2?first+.4*second:.4*first+second;
 if(act=='talk'){
  var onLeft=id>=526?role==2:role==1;
  speaker(62,208,onLeft,1,t);speaker(298,208,!onLeft,-1,t);
  var pos=onLeft?62:298;
  path(green,0,[pos-8,118,pos+6,118,pos+3,129]);
  disc(pos,104,19,green);
  for(var dot=-1;dot<=1;dot++)disc(pos+dot*9,104-3*Math.sin(16*t-dot),2.7,white);
  oval(180,225,65,9,'rgba(0,0,0,.12)');
  if(a=='robot')icon(a,157+46*p,155-3*hop,116);
  else{
   icon(a,180,155-6*hop,120);
   if(a=='mic')for(var j=-1;j<=1;j+=2)for(var h=0;h<3;h++){
    var x0=180+j*(43+9*h),dy=4+11*Math.abs(Math.sin(t*10+h));
    path(green,4,[x0,134-dy,x0,134+dy])
   }
  }
  if(parts[6]){box(96,37,168,38,ink);label(parts[6],180,62,16,white)}
  return
 }
 if(act=='clue'||act=='ask'||act=='check'){
  var color=act=='check'?green:act=='ask'?'#ab512c':ink;
  box(41,48,278,200,color);box(47,54,266,188,white);
  var reveal=ease(t*3);
  c.save();c.translate(132,149-8*hop);c.rotate(-.09*first);
  icon(a,0,0,127);c.restore();
  disc(248,145,42+3*hop,color);
  if(act=='check'){
   var short=Math.min(1,3*reveal),long=Math.max(0,(3*reveal-1)/2);
   path(white,8,[227,143,227+15*short,143+15*short]);
   if(long)path(white,8,[242,158,242+29*long,158-29*long]);
   rays(248,100,second)
  }else{
   c.save();c.translate(248,145);
   if(act=='ask')c.rotate(.18*(first-second));
   label(act=='ask'?'?':parts[6]||'…',0,14,40+7*first,white);c.restore()
  }
  if(parts[7])label(parts[7],180,227,17,color);
  return
 }
 if(b=='blanket'&&/^(rug|cover|hidden|wag|reveal)$/.test(act)){
  // The rug folds up around the puppet. Keep a wagging tail visible as a clue.
  var cover=act=='rug'?0:act=='cover'?p:act=='reveal'?1-p:1;
  var wiggle=Math.sin((act=='wag'?24:8)*t);
  var lift=act=='reveal'?40*hop:0;
  oval(182,227,120,10,'rgba(36,69,82,.18)');
  path('#9a5940',13,[226,197,264,195,281,179,292+12*wiggle,163-11*wiggle]);
  disc(292+12*wiggle,163-11*wiggle,7,white);
  c.save();c.translate(177,152+7*cover-lift);
  puppet(a,t,act,beat,false);c.restore();
  blanket(175,211-58*cover,210,34+104*cover,.14+.14*hop,6*t,2,2);
  return
 }
 if(story&&a=='book'&&b!=a&&act=='side'){
  spread(b,t,beat,cue);return
 }
 var walk=act=='move'||act=='bag'||(cards&&act=='near');
 var solo=story&&a==b&&(act=='arrive'||act=='side');
 if(solo){
  sx=act=='arrive'?86+94*p:180;
  size=145;z=0;walk=act=='arrive'
 }
 if(act=='tap'){
  sy-=28*first;y-=28*second;
  rays(sx,sy-54,first);rays(x,y-54,second)
 }
 if(act=='bye'){sy-=20*first;x+=157*Math.max(0,2*p-1)}
 if(act=='one'){
  if(cards){size+=18*hop;z-=24*p;rays(sx,sy-size/2,hop)}
  else{y=226;sx+=45*p;rays(x,y-54,hop)}
 }
 if(act=='up'){sy-=72*p;y+=65*p}
 if(act=='move')sx+=49*hop;
 if(act=='big'||act=='grow'&&!drawing){var factor=act=='big'?1:p;size+=49*factor;z-=54*factor}
 if(act=='low')y=226;
 if(act=='high')y=155-83*p;
 if(act=='side'||act=='two'){
  sy-=9*first;y-=9*second;
  if(!cards&&!solo)sx+=15*beat
 }
 if(cards&&act=='near')sx+=65*p;
 else if(act=='near'||act=='arrive')x-=65*p;
 if(act=='drive')x=306-147*p;
 if(act=='roll'){
  icon('basket',277,193,124);
  x=275-109*p;y=159-77*hop+66*p;z=68
 }
 if(act=='shake'){sy+=13*first*Math.sin(38*t);y+=13*second*Math.sin(38*t)}
 if(act=='jump'){
  var flight=Math.max(0,1-Math.pow((t-.5)/.38,2));
  sy+=7*Math.sin(t*Math.PI*3)-55*flight
 }
 if(act=='fall'||act=='drift'){y=65+161*p;x+=24*Math.sin(6.28*t)}
 if(act=='spin'){
  sx=180+72*Math.sin(6.28*t);sy=207+18*Math.cos(6.28*t);x=180;y=76
 }
 if(act=='appear'){z*=ease((t-.44)*5);y-=16*second}
 if(act=='gone')z*=1-Math.min(1,1.9*p);
 if(act=='hide'){if(parts[7]=='cards')size=0;else z=0}
 if(act=='bag'){sx+=62*p;x=sx+88;y=169-6*hop;z=76}
 if(act=='box'||act=='pop'){
  x=234;y=act=='pop'?189-84*p-25*hop:180;z=80;
  if(bookPop)book(x,217,true);
  if(act=='pop')rays(x,y-42,second)
 }
 if(act=='frame'||act=='small'||act=='paper'||drawing){
  box(178,62,162,175,wood);box(185,69,148,161,white);x=259;
  z=drawing?66+47*p:act=='small'?66:act=='paper'?0:113
 }
 if(act=='bed'||act=='sleep'){
  box(43,202,275,24,wood);box(38,190,284,19,white);
  if(act=='sleep'){
   sy+=11;label('Z',122+10*p,87-30*p,23,white);label('z',147+14*p,65-25*p,16,white)
  }
 }
 if(act=='shadow'||act=='shade')oval(x,228,act=='shade'?37+47*p:56,14,ink);
 if(act=='wobble')sx+=38*first;
 if(act=='wobble'||act=='edge'){x=act=='edge'?281:241;box(179,218,108,12,wood);box(226,227,11,35,wood)}
 if(act=='snap')x+=37*p;
 if(act=='share'){x-=52*p;z=92}
 if(size>1&&act!='bed'&&act!='sleep'&&act!='up'){
  var floorY=(act=='spin'?sy:163)+size*.52;
  oval(sx,floorY,size*.42-Math.max(0,163-sy)*.22,6,'rgba(36,69,82,.18)')
 }
 if(size>1){
  c.save();c.translate(sx,sy);if(act=='bow')c.rotate(hop*.62);
  if(!cards&&faces[a]){
   c.scale(size/108,size/108);puppet(a,t,act,beat,walk)
  }else{
   if(act=='side'&&!cards)c.rotate((cue%2?-.11:.11)*beat);
   if(act=='sleep')c.rotate(.25*p);
   icon(a,0,0,size)
  }
  c.restore()
 }else label('?',sx,181,60,green);
 if(act=='sleep'){
  box(36,184,124,35,'#5278aa');
  path('#a2d4e8',8,[37,184,158,184]);
  for(var star=53;star<=148;star+=28)disc(star,201,4,gold)
 }
 if(act=='two'){icon(b,x,105-9*second,76);icon(b,x,205-9*second,76);return}
 if(act=='camera'||act=='snap'){
  box(119,158,56,36,ink);box(128,152,18,8,ink);
  disc(147,176,14,white);disc(147,176,10,blue);disc(144,173,3,white)
 }
 if(act=='share'){
  for(var half=-1;half<=1;half+=2){
   c.save();c.translate(x+half*12*p,y);c.beginPath();c.rect(half<0?-46:0,-46,46,92);c.clip();
   icon(b,0,0,z);c.restore()
  }
  return
 }
 if(z>1){
  c.save();c.translate(x,y);
  if(act=='spin'||act=='roll')c.rotate((act=='roll'?-1:1)*6.28*p);
  if(act=='fall'||act=='drift')c.rotate(.27*Math.sin(6.28*t));
  if(act=='side'&&!cards)c.rotate(-.12*second);
  if(act=='wobble'||act=='edge')c.rotate(.32*Math.sin(t*15));
  if(act=='drive'||act=='arrive')roll(b,0,0,z,t);
  else{
   if(act=='small'||drawing){c.beginPath();c.rect(-z/2,-z/2,z*ease(t*1.6),z);c.clip()}
   icon(b,0,0,z)
  }
  c.restore()
 }
 if(act=='small'||drawing){
  c.save();c.translate(x+z*(ease(t*1.6)-.5),y+18*Math.sin(18*t));c.scale(.41,.41);
  pencil(49,-49);c.restore()
 }
 if(act=='bag')icon('bag',x,y+43,85);
 if(act=='box'||act=='pop'&&!bookPop){
  box(x-58,188,116,63,wood);box(x-8,188,16,63,gold);box(x-61,188,122,9,'#da9352')
 }
 if(act=='snap'&&t>.43&&t<.6)disc(147,176,24,white);
 if(act=='roll'&&t<.22)icon('basket',277,193,124)
}
function activity(id,key,t,cue){
 var a=key.split(':'),kind=a[0],first=a[1],r=+a[2],n=+a[3],second=a[4];
 var p=Math.min(t*1.55,1);p=p*p*(3-2*p);
 var hop=Math.sin(t*Math.PI),y=145;
 if(kind=='play'&&vignette(id,cue,p,t))return;
 if(kind=='flag'){
  icon(first,180,120-7*hop,148);
  var city=a[3];label(city,180,227,Math.min(26,238/city.length*1.7));return
 }
 if(kind=='talk'){
  if(id==72){
   box(102,18,156,43,ink);
   var num=cue<6||cue==14||cue==18?'':cue==6||cue==15?' 6':' 9';
   label('Platform'+num,180,46,21,white);
   roll(first,147+53*p,147,110,p)
  }else if(id==73){
   box(88,180,184,27,ink);
   for(var slot=0;slot<8;slot++)box(90+slot*22+16*p,184,6,19,'#95b2bd');
   var bagX=124+110*p;
   if(cue>=2){box(142,19,76,33,ink);label('Belt 3',180,42,17,white)}
   path(ink,5,[bagX-10,113,bagX-10,90,bagX+10,90,bagX+10,113]);
   box(bagX-31,108,62,63,green);box(bagX-25,116,50,42,'#58ba82');
   disc(bagX-20,175,6,ink);disc(bagX+20,175,6,ink);
   if(cue==5||cue==6)path(wood,4,[bagX+29,116,bagX+45-14*p,144,bagX+29,160])
  }else icon(first,180,139-6*hop,118);
  if(r==1||r==2){
   speaker(65,200,r==1,1,t);speaker(294,200,r==2,-1,t);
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
   if(/^(bus|car|train)$/.test(first)&&n<=3)roll(first,x,y,z,p);else icon(first,x,y,z);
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

function draw(id,k,t,cue){
 if(id>=102){lab(k.split(':'),t,id,cue);return}
 if(id>=12){activity(id,k,t,cue);return}
 var u=Math.min(1,t*1.4),p=u*u*(3-2*u),bounce=Math.sin(t*Math.PI),beat=Math.abs(Math.sin(t*2*Math.PI)),j,x,y,s;
 var night=id==2,wet=k=='rain'||k=='clear';
 if(id<=2){
  if(night){
   pic('moon',83,109-48*p,107);
   for(j=0;j<5;j++)label('✦',130+j*40,45+(j%2)*26,12+(k=='star'?beat*18:4),white)
  }else sun(270,k=='sun'?135-70*p:78,k=='sun'?30+9*p:26);
  if(k=='cloud'||k=='cloudout')cloud(k=='cloud'?80+189*p:270+108*p,80,white);
  x=166;y=167;
  if(id==0&&cue<=4){
   var jump=cue==4?p:0;
   x=148+114*jump;y=141+32*jump;
   box(28,206,185,29,wood);box(28,192,185,23,white);
   box(28,232,13,22,wood);box(200,232,13,22,wood)
  }
  if(k=='hop'||k=='double')y-=55*(k=='hop'?bounce:beat);
  if(k=='down'||k=='sleep'||k=='close'||k=='dream')y+=24*p;
  if(k=='wake'||k=='up')y+=30*(1-p);
  c.save();
  var inBed=id==0&&(cue<4||cue==4&&t<.22);
  if(inBed){c.beginPath();c.rect(0,-90,360,307);c.clip()}
  c.translate(x,y);if(k=='ears')c.rotate(.16*Math.sin(t*12));
  pic('bunny',0,0,226);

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
  if(inBed){
   box(29,188,183,36,'#6cacc4');box(29,188,183,8,'#a4ddec');
   for(j=0;j<5;j++)label('✦',47+36*j,216,16,white)
  }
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
  if(k=='juice'){drink(cue==9?100+146*p:180,235,1.12,'juice',t,cue==3?.3+.7*p:1);return}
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
  if(k=='meet'||k=='run'){person(257,194,0,32);oval(88+131*p,246,41-8*beat,7,'#619a60');c.save();c.translate(88+131*p,191-(k=='run'?53*bounce:13*beat));c.rotate(-.15*Math.sin(t*12));pic('dog',0,0,144);c.restore();return}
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
   drink(94,235,.93,'hot',t,1);drink(257,235-(k=='iced'?17*p:0),1,'iced',t,1);
   if(k=='iced')path(green,5,[245,72,256,83,277,57])
  }else if(k=='latte'){
   drink(182,243,1,'latte',t,.43+.57*p);
   if(t<.76)path(white,7,[145,85,177,202-54*p]);
   c.save();c.translate(124,77);c.rotate(.62*Math.sin(t*Math.PI));box(-29,-24,59,51,green);label('OAT',0,6,16,white);c.restore()
  }else drink(180,243,1.1,'hot',t,1)

 }
}
function clearStage(){
 c.save();c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,canvas.width,canvas.height);c.restore()
}
window.invalidateStory=function(){if(window.theater)window.theater.hide();lastFrame='';if(c)clearStage()};
window.storyFrame=function(id,k,t,cue){
 if(!c||!bg||resize&&!fit())return;
 // Avoid repeated draws for still cards and repeated media clock ticks.
 if(reduced)t=.76;
 else if(id>=102&&/^(hide|big|low|frame|paper|bed|camera|box|shadow)$/.test(k.split(':')[4]))t=.76;
 if(window.theater&&window.theater.frame(id,cue,t))return;
 var frame=id+'-'+cue+'-'+k+'-'+Math.round(t*1000);
 if(lastFrame==frame)return;
 var name=locationFor(id,k,cue);
 if(theme!==name){
  var fg=c;c=bg;scenery(name);c=fg;theme=name
 }
 lastFrame=frame;clearStage();draw(id,k,t,cue)
};
window.storyRate=reduced?0:low?6:12;
})();
