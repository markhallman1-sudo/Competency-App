const fs=require('fs'),vm=require('vm'),assert=require('assert'),crypto=require('crypto');
const elements=new Map();const el=k=>{if(!elements.has(k))elements.set(k,{value:'',checked:false,dataset:{},textContent:'',innerHTML:'',handlers:{},addEventListener(e,f){this.handlers[e]=f},querySelectorAll(){return []}});return elements.get(k)};
const context={queueMicrotask,console,crypto,Date,URL,Blob,Uint8Array,structuredClone,setTimeout,atob,alert:()=>{},confirm:()=>true,document:{querySelector:el,querySelectorAll:()=>[]},window:{addEventListener:()=>{}},indexedDB:{},FileReader:function(){}};vm.createContext(context);
const html=fs.readFileSync(__dirname+'/index.html','utf8');new Function(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
vm.runInContext(html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/init\(\);\s*$/,''),context);
(async()=>{await vm.runInContext(`(async()=>{
const check=(x,t)=>{if(!x)throw Error(t)};
// Fresh browser: five scoped lessons, no activated task until the user chooses it.
check(migrateJanuary(),'Fresh migration');check(januarySkills().length===5,'Five January lessons');check(state.skills.length===5,'Fresh scope');check(state.active===null,'No forced activation');
check(!migrateJanuary(),'Migration is idempotent');
const urls=januarySkills().slice(0,4).map(s=>s.resources[0].url);
check(JSON.stringify(urls)===JSON.stringify(['https://www.youtube.com/watch?v=eQYVnOWlIZI','https://www.youtube.com/watch?v=yUp3t-SbxIo','https://www.youtube.com/watch?v=EApyOMMZZFQ','https://www.youtube.com/watch?v=jnDeQZJiLjc']),'Exact supplied video URLs');
// Upgrade an old browser/backup: preserve active skill, attached PDF, notes, and dates.
const januaryState=structuredClone(state);
const old={...structuredClone(state),skills:structuredClone(seedSkills),active:seedSkills[0].id,journal:'Keep journal',weeks:{}};delete old.january;
old.skills[0].notes='Keep my notes';old.skills[0].resources=[{name:'lesson.pdf',url:'data:application/pdf;base64,JVBERi0='}];old.skills[0].attempts=[{date:'2026-12-31',level:'Basic',notes:'Keep evidence'}];
state=old;validate(state);migrateJanuary();migrateJanuary();
check(state.skills.length===8,'No duplicate January lessons');check(state.active===seedSkills[0].id,'Keep earlier active skill');check(state.skills[0].notes==='Keep my notes','Keep notes');check(state.skills[0].resources[0].name==='lesson.pdf','Keep attachments');check(state.journal==='Keep journal','Keep notebook');
state.weeks={};week();check(state.active===seedSkills[0].id,'Week changes preserve active skill');validate(JSON.parse(JSON.stringify(state)));
// Live handlers: activation, note edits and completion still work.
state=januaryState;selected=januarySkills()[0].id;bind();document.querySelector('#activate').handlers.click();check(state.active===selected,'Activate bowline');
document.querySelector('#skillNotes').handlers.input({target:{value:'Bowline practice notes'}});check(active().notes==='Bowline practice notes','Skill note edit');
const done=active();done.level='Basic';done.checked=[0,1,2,3];document.querySelector('#attempt').value='Tied and checked from memory with reference afterward.';document.querySelector('#complete').handlers.click();
check(state.active===null&&done.status==='completed'&&done.attempts.length===1,'Complete with history');check(nextJanuary().id==='jan27-truckers','Suggest next without activating');
selected=null;for(const f of [januaryHome,januaryLibrary,broaderLibrary,weekly,physical,skills,completed,notes])check(typeof f()==='string','View rendering');for(const k of ['kit','systems','adventures'])records(k);
selected='jan27-rv12v';check(!detail().includes('Watch your selected video'),'RV does not show another video');selected='jan27-bowline';check(detail().includes('eQYVnOWlIZI'),'Bowline resource rendered');
check(safeUrl('javascript:alert(1)')==='#','Unsafe URL rejected');check(esc('<script>')==='&lt;script&gt;','Escaping');validate(JSON.parse(JSON.stringify(state)));
let rejected=false;try{validate({...state,january:{}})}catch{rejected=true}check(rejected,'Malformed January backup rejected');
// Real save queue behavior against a lightweight asynchronous IndexedDB transaction double.
await saveChain.catch(()=>{});let writes=[];db={transaction(){const tx={objectStore(){return {put(copy){writes.push(structuredClone(copy));queueMicrotask(()=>tx.oncomplete())}}}};return tx}};
state.january.notes='first';const a=save();state.january.notes='second';const b=save();check(await a,'First save succeeds');check(await b,'Second save succeeds');check(pending===0,'No pending saves');check(writes[1].january.notes==='second','Newest save wins');
console.log('PASS: migration and old backups preserve notes/PDF/history/active skill; five January lessons; four exact videos; skill completion and next suggestion; weekly carryover; all views; backup validation; queued saves; escaping.');
})()`,context);})().catch(e=>{console.error(e);process.exit(1)});
