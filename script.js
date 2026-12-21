const d=portfolio,l=d.labels,$=s=>document.querySelector(s);
const paths={
 report:'M5 3h10l4 4v14H5zM14 3v6h5M9 17v-3m3 3v-6m3 6v-2',terminal:'M4 5l7 7-7 7M13 19h8',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0',moon:'M21 14A9.5 9.5 0 0 1 10 3a9.5 9.5 0 1 0 11 11Z',
 Resume:'M12 2v13m-5-5 5 5 5-5M4 16v5h16v-5',Email:'M2 5h20v14H2zM2 6l10 7 10-7',
 LinkedIn:'M3 3h18v18H3zM7 11v6m0-10v.2m4 10V11m0 3a3 3 0 0 1 6 0v3',
 GitHub:'M9 22v-4c-4 1-4-2-6-2m12 6v-4c0-1-.3-1.7-1-2 3.5-.4 7-1.5 7-7 0-1.4-.5-2.6-1.5-3.6.4-1.2.4-2.4 0-3.4-1.6 0-3 .7-4.2 1.5a15 15 0 0 0-6.6 0C7 2.5 6 2 4.5 2c-.5 1-.5 2.2 0 3.4A5 5 0 0 0 3 9c0 5.5 3.5 6.6 7 7-.7.4-1 1-1 2',
 git:'M6 3v12m3 3a3 3 0 1 1-6 0 3 3 0 1 1 6 0M21 6a3 3 0 1 1-6 0 3 3 0 1 1 6 0M18 9q0 6-9 8',
 box:'M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
 test:'M12 2l9 4v6q-1 7-9 10-8-3-9-10V6zM8 12l3 3 5-6',
 kube:'M12 2l8 4 2 9-6 7H8l-6-7 2-9zM18 12a6 6 0 1 1-12 0 6 6 0 1 1 12 0M12 5v7l-5 5m5-5 5 5M5 9l7 3 7-3',
 pulse:'M2 12h5l3-9 4 18 3-9h5',cloud:'M7 19a5 5 0 1 1-1-10 7 7 0 0 1 14 2 4 4 0 0 1-2 8Z',
 db:'M3 6a9 4 0 1 0 18 0 9 4 0 1 0-18 0v12a9 4 0 0 0 18 0V6M3 12a9 4 0 0 0 18 0',
 book:'M12 6Q8 3 2 5v14q6-2 10 1 4-3 10-1V5q-6-2-10 1v14',
 menu:'M3 6h18M3 12h18M3 18h18',pause:'M8 5v14m8-14v14',play:'M6 4l13 8-13 8z',arrow:'M5 19 19 5M6 5h13v13',pin:'M12 22Q4 14 4 9a8 8 0 0 1 16 0q0 5-8 13M15 9a3 3 0 1 1-6 0 3 3 0 0 1 6 0'
};
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+paths[k]+'"/></svg>';
const link=(name,url,svg='arrow')=>url?'<a href="'+url+'" '+(url.startsWith('http')?'target="_blank" rel="noopener"':name==='Resume'?'download':'')+'>'+icon(svg)+name+'</a>':'<small>'+name+' · '+l.pending+'</small>';
const links=Object.entries(d.links).map(([k,v])=>link(k,v,k)).join('');
$('header').innerHTML='<div class="wrap"><a class="logo" href="#home">'+icon('terminal')+d.initials+'</a><nav id="nav">'+Object.entries(d.nav).map(([k,v])=>'<a href="#'+k+'">'+v+'</a>').join('')+'</nav><button id="theme"></button><button id="menu" aria-label="'+l.menu+'" aria-controls="nav" aria-expanded="false">'+icon('menu')+'</button></div>';
function theme(){const dark=root.dataset.theme==='dark';$('#theme').innerHTML=icon(dark?'sun':'moon');$('#theme').setAttribute('aria-label',dark?l.light:l.dark)}
theme();$('#theme').onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';theme();try{localStorage.setItem('vg-theme',root.dataset.theme)}catch{}};
function menu(open){$('#nav').classList.toggle('open',open);$('#menu').setAttribute('aria-expanded',open)}
$('#menu').onclick=()=>menu(!$('#nav').classList.contains('open'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))menu(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}});
// Project a smooth height field into a terminal-sized wireframe.
function terrain(){
 const point=(i,j)=>{
 const u=i/64,v=j/24,x=u*650-45+v*48,
 peak=(a,b,w,h)=>Math.exp(-Math.pow((u-a)/w,2)-Math.pow((v-b)/h,2));
 const y=94+v*75-91*peak(.71,.37,.13,.34)-57*peak(.46,.58,.18,.35)-32*peak(.12,.45,.12,.32)-35*peak(.95,.65,.1,.35)+6*Math.sin(u*22+v*5);
 return x.toFixed(1)+','+y.toFixed(1)};
 let rows='';
 for(let j=0;j<24;j++){
 let line='',cross='';
 for(let i=0;i<=64;i++){line+=(i?'L':'M')+point(i,j);cross+='M'+point(i,j)+'L'+point(i,j+1)}
 rows+='<path d="'+line+'V180H-50Z"/><path fill="none" d="'+cross+'"/>'}
 return '<svg class="terrain" viewBox="0 0 560 164" preserveAspectRatio="none" aria-hidden="true">'+rows+'</svg>'
}
const t=d.terminal, exp=d.experience;
const heading=i=>'<h2><small>0'+(i+1)+'</small>'+d.titles[i]+'</h2>';
const paragraph=(title,value)=>'<div class="entry"><b>'+title+'</b><p>'+(value||'<small>'+l.pending+'</small>')+'</p></div>';
const chips=items=>'<div class="chips">'+items.map(x=>'<span>'+x+'</span>').join('')+'</div>';
function project(p){
 const txt=d.projectLabels;
 return `<article>
 <div class="project-top">${icon(p.icon)}<small>${p.duration||''}</small></div>
 <h3>${p.name}</h3><p>${p.subtitle}</p>
 ${chips(p.stack)}
 ${paragraph(l.fields[0],p.problem)}
 ${diagram(p.flow)}
 ${paragraph(l.fields[1],p.decisions)}
 ${paragraph(l.fields[2],p.result)}
 <details><summary>${txt.expand}</summary>
 ${p.details.map(([title,body])=>paragraph(title,body)).join('')}
 <aside>${paragraph(txt.example,p.example)}</aside></details>
 <div class="bottom">${p.private?'<small>'+icon('GitHub')+txt.private+'</small>':link(l.repo,p.repo,'GitHub')}</div>
 </article>`;
}
function diagram(flow){return '<div class="diagram" aria-label="'+l.diagram+'">'+flow.map(node=>Array.isArray(node)?'<span class="fork">'+node.map(x=>'<span>'+x+'</span>').join('')+'</span>':'<span>'+node+'</span>').join('<i aria-hidden="true"></i>')+'</div>'}
$('main').innerHTML=`
<section id="home"><div class="wrap hero"><div><div class="status"><i></i>${d.status}</div>
<h1>${d.name}<em>.</em></h1><h3>${d.role}</h3><p>${d.intro}</p>
<div class="links">${links}</div>
<div class="meta">${icon('pin')}${d.location}<i></i>${d.years}</div></div>
<div class="terminal"><div class="bar"><i></i><i></i><i></i><span>${t.title}</span>${icon('terminal')}</div>
<div class="shell"><div><em>❯</em> <span id="type">${t.command}</span></div><div>${t.answer}</div><div class="cmd"><em>❯</em> ${t.second}</div>
${t.lines.map(([k,v])=>'<div><em>'+k+':</em> '+v+'</div>').join('')}<div class="cmd"><em>❯</em> <i></i></div></div>${terrain()}</div></div></section>
<section id="pipeline" class="wrap"><div class="row">${heading(0)}<button id="motion"></button></div><p class="hint">${d.pipelineNote}</p>
<div class="panel"><div class="stages">${d.stages.map(([n,k],i)=>'<button aria-controls="detail" aria-pressed="'+(i===0)+'"><span>'+icon(k)+'</span>'+n+'</button>').join('<i aria-hidden="true"></i>')}</div><div id="detail" aria-live="polite"></div><div class="foundation">${icon("cloud")}<div><b>${d.infrastructure[0]}</b><p>${d.infrastructure[1]}</p></div></div></div></section>
<section id="skills" class="wrap">${heading(1)}<div class="skills">${d.skills.map(([n,k,s])=>'<article>'+icon(k)+'<h3>'+n+'</h3><p>'+s+'</p></article>').join('')}</div></section>
<section id="projects" class="wrap">${heading(2)}<div class="cards">${d.projects.map(project).join('')}</div></section>
<section id="incidents" class="wrap">${heading(3)}${d.cases.map(([n,...fields],i)=>'<details '+(i?'':'open')+'><summary>'+n+'</summary><div class="cases">'+fields.map((f,j)=>paragraph(l.caseFields[j],f)).join('')+'</div></details>').join('')}</section>
<section id="experience" class="wrap">
 ${heading(4)}
 <div class="job">
  <div class="job-head">
   <div><h3>${exp.company}</h3><small>${exp.dates}</small></div>
   <div><h4>${exp.role}</h4><p>${exp.area}</p></div>
  </div>
  <ul class="responsibilities">
   ${exp.responsibilities.map(([symbol,title,description])=>`<li><span aria-hidden="true">${icon(symbol)}</span><div><h4>${title}</h4><p>${description}</p></div></li>`).join('')}
  </ul>
 </div>
 <p class="edu">${icon('book')}${d.education}</p>
</section>
<section class="wrap">${heading(5)}<div class="cards">${d.credentials.map(([k,n,s,u],i)=>'<article><small>'+k+'</small><h3>'+n+'</h3><p>'+s+'</p><div class="bottom">'+link(i?l.paper:l.verify,u)+'</div></article>').join('')}</div></section>
<section class="wrap" id="contact"><h2>${d.titles[6]}</h2><p>${d.contact}</p><div class="links">${links}</div></section>`;
$('footer').innerHTML='<div class="wrap row">'+d.name+'<a href="#home">'+l.top+' ↑</a></div>';
const buttons=[...document.querySelectorAll('.stages button')];
function select(i){
 buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 const [,,title,tag,body,work,checks,stack]=d.stages[i];
 $('#detail').innerHTML=`<div class="stage-head"><small>0${i+1} / ${tag}</small><h3>${title}</h3><p>${body}</p>${chips(stack)}</div>
 <div class="stage-notes">${paragraph(d.stageLabels[0],work)}${paragraph(d.stageLabels[1],checks)}</div>`;
}
buttons.forEach((b,i)=>b.onclick=()=>{
 select(i);
 if(matchMedia('(max-width:539px)').matches)$('#detail').scrollIntoView({block:'start'});
});select(0);
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let paused=false;
function motion(){
 const stop=paused||reduce.matches;root.classList.toggle('paused',stop);
 $('#motion').innerHTML=icon(stop?'play':'pause');$('#motion').setAttribute('aria-label',stop?l.play:l.pause);
}
$('#motion').onclick=()=>{paused=!paused;motion()};reduce.addEventListener('change',motion);motion();
if('IntersectionObserver' in window){
 const observer=new IntersectionObserver(items=>items.forEach(item=>{if(item.isIntersecting){item.target.classList.add('seen');observer.unobserve(item.target)}}));
 document.querySelectorAll('main section:not(#home),.responsibilities li').forEach(s=>observer.observe(s));
}
const anchors=[...document.querySelectorAll('nav a')];
function highlight(){
 const current=anchors.filter(a=>$(a.hash).getBoundingClientRect().top<=112).pop();
 const last=window.scrollY+innerHeight>=document.documentElement.scrollHeight-2;
 anchors.forEach(a=>{const selected=last?a.hash==='#contact':a===current;a.classList.toggle('active',selected);if(selected)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
addEventListener('scroll',highlight,{passive:true});highlight();
