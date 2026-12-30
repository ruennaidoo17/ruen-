// Builds the store edition from ../index.html: original cars, no network, native hooks. --debug keeps the test hooks
import fs from 'node:fs';import path from 'node:path';import{fileURLToPath}from'node:url';import{build}from'esbuild';
const dir=path.dirname(fileURLToPath(import.meta.url)),at=(...p)=>path.join(dir,...p),debug=process.argv.includes('--debug');
const TITLE='Quarter Past Midnight',KEY='quarter-past-midnight-1',read=p=>fs.readFileSync(at(p),'utf8');
let html=read('../index.html');
const swap=(s,a,b,n=1)=>{const k=s.split(a).length-1;if(k!==n)throw Error(`expected ${n} of "${a.slice(0,70)}", found ${k}: the game changed, update build.mjs`);return s.split(a).join(b)};
const span=(s,a,b,x)=>{const i=s.indexOf(a),j=s.indexOf(b,i);if(i<0||j<0)throw Error(`missing "${i<0?a:b}"`);return s.slice(0,i)+x+s.slice(j)};
const m=html.match(/<script type="module">([\s\S]*?)<\/script>/);let js=m[1];
js=span(js,'const CARS={',' // Rivals only',read('src/cars.js'));
js=span(js,'const ART={','const artCache',read('src/art.js')+'\n');
// Internal names change too, so nothing in the app refers to a real model
for(const[a,b]of Object.entries({fiesta:'pip',sentra:'cinder',s40:'halden',z370:'rook',supra:'kaigan',r34:'raijin',rx7:'hane'}))js=js.replace(new RegExp(`(?<![\\w$])${a}(?![\\w$])`,'g'),b);
for(const[a,b]of[["'Honda Civic SiR 1992',kind:'1.6 VTEC hatch'","'Kite 16',kind:'Light hatch'"],["'Nissan Silvia S14'","'Sable GT'"],["'Mitsubishi Lancer Evo VI'","'Moray RS'"],["'Chevrolet Camaro SS 1969',kind:'6.5 big-block V8'","'Ironmark 390',kind:'Big-block muscle'"],["'Lamborghini Gallardo 2004'","'Halcyon X'"],
 ["name:'Shuto Expressway'","name:'Ring Road C1'"],["name:'Shinjuku Neon'","name:'Neon Ward'"],["name:'Rainbow Bridge'","name:'Bayside Bridge'"],
 ["[o,'#ff5a1c',1.15],[w,'#ffe6c8',1]","[o,'#1fb8a8',1.1],[w,'#e6fff8',.9]"],["'T5   21:40'","'21:40'"],
 ["const KEY='wet-asphalt-1'",`const KEY='${KEY}'`],["localStorage.setItem(KEY,JSON.stringify(save))","const v=JSON.stringify(save);localStorage.setItem(KEY,v);window.qpmSave?.(v)"],["localStorage.removeItem(KEY)","localStorage.removeItem(KEY);window.qpmErase?.()"],
 ["const snd=n=>{if(!ac)return;","const snd=n=>{window.qpmFeel?.(n);if(!ac)return;"],["safari||save.route?","false?"],["Progress is saved in this browser.","Progress is saved on this device."]])js=swap(js,a,b);
js=span(js,'   // Seated figure used for','for(const y of[404,446,488])','   ');
if(!debug)js=js.replace(/window\.__wa=\{.*\};\n/,'').replace('if(!window.__noDraw)','');
fs.writeFileSync(at('src/game.gen.js'),js);
const out=at('www');fs.rmSync(out,{recursive:true,force:true});fs.mkdirSync(out);
await build({entryPoints:{app:at('src/app.js'),style:at('src/app.css')},outdir:out,bundle:true,format:'esm',minify:true,target:'safari16.4',loader:{'.woff2':'file','.woff':'file'},assetNames:'fonts/[name]',legalComments:'none'});
html=html.replace(m[0],'<script type="module" src="app.js"></script>').replace(/<script type="importmap">.*?<\/script>\n/,'').replace(/<link rel="stylesheet"[^>]*>/,'<link rel="stylesheet" href="style.css">').replace(/<meta name="claude:search"[^>]*>\n/,'').replaceAll('Slow and Curious',TITLE).replace('It needs WebGL and access to cdn.jsdelivr.net.','Please restart the app.');
fs.writeFileSync(at('www/index.html'),html);
// Stop if a real brand or an outside address would ship
const code=fs.readFileSync(at('www/app.js'),'utf8'),bad=/\b(ford|fiesta|nissan|sentra|silvia|skyline|gt-?r|370z|volvo|s40|toyota|supra|mazda|rx-?7|honda|civic|vtec|mitsubishi|lancer|chevrolet|camaro|lamborghini|gallardo|2jz|rb26|sr20|fast and furious|slow and curious)\b/i;
for(const[n,s]of[['app.js',code],['index.html',html]]){const k=s.match(bad);if(k)throw Error(`${n} still says "${k[0]}": ...${s.slice(Math.max(0,k.index-60),k.index+60)}...`)}
if(/<(script|link)[^>]+https?:/.test(html))throw Error('index.html loads something from the network');
console.log(`built ${debug?'test':'release'} edition, ${(code.length/1e6).toFixed(2)} MB of script`);
