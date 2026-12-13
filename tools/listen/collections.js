// Export a single MP3 per age group for a car or phone without a browser.
// Copy MPEG audio frames directly, preserving the original encoding.
const fs=require('fs'),path=require('path'),vm=require('vm'),{execFileSync}=require('child_process');
const env={};
for(const script of ['catalog','studio','family'])
 vm.runInNewContext(fs.readFileSync('dist/'+script+'.js','utf8'),env);
const folder=process.argv[2];
fs.mkdirSync(folder,{recursive:true});
for(const [g,list] of env.collections.entries()){
 const age=['0-3','4-6','7-12','13-15'][g];
 const recorded=list.filter(k=>!env.textOnly[k]);
 const inputs=recorded.map(k=>'file file:'+path.resolve('dist/listen/'+(k<536?k:env.catalog[k][1])+'.mp3').replace(/ /g,'\\ ')).join('\n');
 const output=path.join(folder,'momoEn-'+age+'.mp3');
 const manifest=output+'.ffconcat';
 fs.writeFileSync(manifest,inputs+'\n');
 execFileSync('ffmpeg',['-v','error','-y','-protocol_whitelist','pipe,file','-f','concat','-safe','0','-i',manifest,'-c:a','copy',
  '-metadata','title=小耳朵英语 · '+age+' 岁精选','-metadata','artist=momoEn',output]);
 fs.unlinkSync(manifest);
 const duration=Number(execFileSync('ffprobe',['-v','error','-show_entries','format=duration','-of','csv=p=0',output]));
 if(Math.abs(duration-recorded.reduce((a,k)=>a+env.storySeconds(k),0))>4)throw Error(output+' duration '+duration);
 console.log(age,recorded.length,duration);
}
