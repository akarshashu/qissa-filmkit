(function(root){
const pad=(n,w=2)=>String(n).padStart(w,'0');
function parseTime(s){const m=String(s).trim().match(/^(\d{2,}):([0-5]\d):([0-5]\d)[,.](\d{3})$/);if(!m)throw Error('Use HH:MM:SS,mmm timestamps.');return (+m[1]*3600 + +m[2]*60 + +m[3])*1000 + +m[4]}
function formatTime(n){return pad(Math.floor(n/3600000))+':'+pad(Math.floor(n/60000)%60)+':'+pad(Math.floor(n/1000)%60)+','+pad(n%1000,3)}
function parseSrt(raw){const normalized=raw.replace(/^\uFEFF/,'').replace(/\r\n?/g,'\n').trim();if(!normalized)return [];return normalized.split(/\n\s*\n/).map((block,i)=>{let lines=block.split('\n');if(/^\d+\s*$/.test(lines[0]))lines.shift();let m=lines.shift()?.match(/^(.+?)\s*-->\s*(\S+)\s*$/);if(!m)throw Error('Invalid timing in cue '+(i+1));const a=parseTime(m[1]),b=parseTime(m[2]);if(b<=a)throw Error('End must follow start in cue '+(i+1));return {start:formatTime(a),end:formatTime(b),text:lines.join('\n')}})}
function makeSrt(rows){return rows.map((r,i)=>{const a=parseTime(r.start),b=parseTime(r.end);if(b<=a)throw Error('End must follow start in cue '+(i+1));return (i+1)+'\n'+formatTime(a)+' --> '+formatTime(b)+'\n'+r.text}).join('\n\n')+'\n'}
function csv(rows,fields){const quote=v=>{let x=String(v??'');if(/^[\s]*[=+\-@]/.test(x))x="'"+x;return '"'+x.replace(/"/g,'""')+'"'};return [fields.map(f=>quote(f.label)).join(','),...rows.map(r=>fields.map(f=>quote(r[f.key])).join(','))].join('\r\n')}
function budget(rows){return rows.reduce((a,r)=>({planned:a.planned+(Number(r.estimated)||0),actual:a.actual+(Number(r.actual)||0)}),{planned:0,actual:0})}
const api={parseTime,formatTime,parseSrt,makeSrt,csv,budget};if(typeof module!=='undefined')module.exports=api;else root.FilmKit=api;
})(globalThis);
