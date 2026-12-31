import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
export function validate(files,{branch="",changes=[]}={}){
 const errors=[],fail=(p,m)=>errors.push(`${p}: ${m}`),months="january february march april may june july august september october november december".split(" ");
 const validDate=s=>{try{return /^\d{4}-\d{2}-\d{2}$/.test(s)&&new Date(s+"T00:00:00Z").toISOString().slice(0,10)===s}catch{return false}};
 const editionPath=(kind,d)=>`${kind}/${d.slice(0,4)}/${d.slice(5,7)}-${months[Number(d.slice(5,7))-1]}/${d}.md`;
 const clean=t=>t.replace(/^\s*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^\s*\1\s*$/gm,"").replace(/`[^`\n]+`/g,"");
 const slug=s=>s.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu,"").replace(/\s/g,"-");
 const anchors=t=>{const counts=new Map(),result=new Set;for(const m of clean(t).matchAll(/^#{1,6}\s+(.+?)\s*#*\s*$/gm)){const b=slug(m[1]),n=counts.get(b)||0;counts.set(b,n+1);result.add(n?`${b}-${n}`:b)}return result};
 const links=t=>[...clean(t).matchAll(/(?<!!)\[[^\]\n]+\]\(([^)\s]+)\)/g)].map(m=>m[1]);
 const resolve=(p,h)=>{const a=h.startsWith("/")?[]:p.split("/").slice(0,-1);for(const b of h.split("/")){if(!b||b===".")continue;if(b===".."){if(!a.length)return null;a.pop()}else a.push(b)}return a.join("/")};
 const editions={"technology-security":[],astrophysics:[],"humanity-in-progress":[]};
 for(const [p,t] of Object.entries(files)){
  if(encodeURIComponent(t).replace(/%[0-9A-F]{2}/g,"x").length>1048576)fail(p,"exceeds 1 MiB");
  if(!/^#\s+\S/m.test(t))fail(p,"missing H1");
  const c=clean(t);if(/<\/?[a-zA-Z][^>\n]*>/.test(c)||/!\[[^\]]*\]\(/.test(c)||/\]\((?:javascript|data|file):/i.test(c))fail(p,"HTML, images or unsafe link");
  for(const h of links(t)){
   if(/^https?:\/\//i.test(h))continue;
   if(/^[a-z][a-z0-9+.-]*:/i.test(h)||h.startsWith("//")){fail(p,`unsupported link ${h}`);continue}
   const [raw,frag]=h.split("#",2);let target;try{target=raw?resolve(p,decodeURIComponent(raw)):p}catch{fail(p,`invalid link ${h}`);continue}
   if(!target||!(target in files)){fail(p,`missing target ${h}`);continue}if(frag&&!anchors(files[target]).has(frag))fail(p,`missing anchor ${h}`);
  }
  const m=p.match(/^(technology-security|astrophysics|humanity-in-progress)\/(\d{4})\/(\d{2}-[a-z]+)\/(\d{4}-\d{2}-\d{2})\.md$/);
  if(/^(technology-security|astrophysics|humanity-in-progress)\//.test(p)&&!p.endsWith("/README.md")&&!m)fail(p,"invalid archive path");
  if(!m)continue;
  const [,kind,,,d]=m;
  if(!validDate(d)||p!==editionPath(kind,d))fail(p,"date/path mismatch");else editions[kind].push({p,d});
  if(!/^## Source register\s*$/m.test(t)||!links(t).some(l=>/^https:\/\//.test(l)))fail(p,"source register or HTTPS source missing");
  if(/YYYY-MM-DD|example\.org|Editorial status:\*\* Draft/i.test(t))fail(p,"template placeholder");
  if(kind==="technology-security"&&(!/^## Executive summary\s*$/m.test(t)||!/\*\*Research cutoff:\*\*/.test(t)||!/\*\*Edition:\*\*/.test(t)))fail(p,"missing metadata/summary");
  if((kind==="astrophysics"||kind==="humanity-in-progress")&&!/\*\*Week covered:\*\*/.test(t))fail(p,"missing week coverage");
  if(kind==="humanity-in-progress"&&!/\*\*Research cutoff:\*\*/.test(t))fail(p,"missing research cutoff");
  if(d>="2027-01-01"&&!t.split("\n")[0].includes(d))fail(p,"new heading must contain ISO date");
 }
 for(const [kind,items] of Object.entries(editions)){
  const index=files[`${kind}/README.md`];if(!index){fail(kind,"archive index missing");continue}
  const targets=links(index).map(l=>resolve(`${kind}/README.md`,l.split("#")[0]));
  for(const {p} of items)if(targets.filter(x=>x===p).length!==1)fail(p,"archive index must link exactly once");
 }
 const latest=editions["technology-security"].sort((a,b)=>b.d.localeCompare(a.d))[0];
 if(!latest||!files["latest.md"]||!links(files["latest.md"]).includes(latest.p))fail("latest.md","must link to newest daily edition");
 if(/^feature\/digest-\d/.test(branch)){
  const d=branch.slice(15);if(!validDate(d))fail(branch,"invalid branch date");
  else{const expected=new Map([[editionPath("technology-security",d),"A"],["technology-security/README.md","M"],["latest.md","M"]]);for(const [status,p] of changes){if(expected.get(p)!==status)fail(p,`unexpected change (${status})`);expected.delete(p)}for(const p of expected.keys())fail(p,"required change missing");if(latest?.d!==d)fail(branch,"daily edition must be newest")}
 }
 if(/^feature\/humanity-\d/.test(branch)){
  const d=branch.slice("feature/humanity-".length);
  if(!validDate(d))fail(branch,"invalid branch date");
  else{const expected=new Map([[editionPath("humanity-in-progress",d),"A"],["humanity-in-progress/README.md","M"]]);for(const [status,p] of changes){if(expected.get(p)!==status)fail(p,`unexpected weekly change (${status})`);expected.delete(p)}for(const p of expected.keys())fail(p,"required weekly change missing");const latest=editions["humanity-in-progress"].sort((a,b)=>b.d.localeCompare(a.d))[0];if(latest?.d!==d)fail(branch,"weekly edition must be newest")}
 }
 return errors
}

const args=process.argv.slice(2);
if(args[0] === '--check') {
 const [base,branch]=args.slice(1);
 if(base && !/^[a-f0-9]{40}$/.test(base)) throw new Error('Invalid base SHA');
 const list=execFileSync('git',['ls-files','-z'],{encoding:'utf8'}).split('\0').filter(x=>x.endsWith('.md')&&!x.split('/').some(y=>y.startsWith('.')));
 const files=Object.fromEntries(list.map(p=>[p,readFileSync(p,'utf8')]));
 const changes=base?execFileSync('git',['diff','--name-status','--no-renames','-z',base,'HEAD'],{encoding:'utf8'}).split('\0').filter(Boolean):[];
 const pairs=[];for(let i=0;i<changes.length;i+=2)pairs.push([changes[i],changes[i+1]]);
 const errors=validate(files,{branch:branch||'',changes:pairs});
 if(errors.length){console.error(errors.join('\n'));process.exitCode=1;}else console.log('Validated '+list.length+' Markdown documents.');
}
