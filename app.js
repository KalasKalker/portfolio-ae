const $=s=>document.querySelector(s),main=$('main'),menu=$('nav'),toggle=$('aside button')
function expand(on){menu.classList.toggle('open',on);toggle.setAttribute('aria-expanded',on);toggle.textContent=on?'Close':'Menu'}
toggle.onclick=()=>expand(!menu.classList.contains('open'))
menu.onclick=()=>expand(false)
$('#toplink').onclick=e=>{e.preventDefault();window.scrollTo(0,0)}
function link(parent,href,label){let a=document.createElement('a');a.href=href;a.textContent=label;parent.append(a);return a}
const src=x=>'./'+x.replace(/^\//,'')
function picture(parent,path,alt,caption=false){
 let a=link(parent,caption?caption:src(path),''),img=document.createElement('img')
 img.src=src(path);img.alt=alt;img.loading='lazy';a.append(img)
 if(caption)a.append(alt)
}
fetch('portfolio.json').then(r=>r.json()).then(d=>{
for(const key of ['first','last','role'])if(d[key])$('#'+key).textContent=d[key]
$('small').textContent=d.tagline||''
const social=$('footer div')
for(const [label,url,icon] of [['Behance',d.behance,'Bē'],['LinkedIn',d.linkedin,'in'],['Email',d.email&&'mailto:'+d.email,'']]){
 if(!url||!(/^(https:|mailto:)/.test(url)))continue
 const a=link(social,url,icon);a.setAttribute('aria-label',label)
 if(!icon)a.innerHTML='<svg viewBox="0 0 24 18" aria-hidden="true"><path d="M0 0h24L12 9zM0 3l12 9 12-9v15H0z"/></svg>'
}
const pages=new Map()
for(const p of d.projects||[]){
 if(p.hidden||!p.cover)continue
 const base='#project-'+encodeURIComponent(p.title.toLowerCase().trim().replace(/[^\p{L}\p{N}]+/gu,'-'))
 let h=base,n=2;while(pages.has(h))h=base+'-'+n++
 pages.set(h,p);link($('#list'),h,p.title)
}
function show(){
 const h=location.hash||'#works',p=pages.get(h)
 main.replaceChildren();main.className='boards';window.scrollTo(0,0)
 for(const a of menu.querySelectorAll('a'))if(a.hash===h)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')
 document.title=(p?.title||({'#about':'About Me','#contact':'Contact'}[h])||'Works')+' | Ahmet Erdoğan'
 if(p){let boards=(p.boards||[]).filter(b=>b.image);if(!boards.length)boards=[{image:p.cover}]
 boards.forEach((b,i)=>picture(main,b.image,b.alt||p.title+' · '+(i+1)));return}
 if(h==='#about'&&d.about){picture(main,d.about,'About Ahmet Erdoğan, experience, education and certifications');return}
 if(h==='#contact'){
 main.append($('template').content.cloneNode(true));let f=$('form')
 f.onsubmit=e=>{e.preventDefault();const v=new FormData(f),enc=encodeURIComponent
 location.href='mailto:'+(d.email||'')+'?subject='+enc('Portfolio enquiry from '+v.get('name'))+'&body='+enc([v.get('message'),v.get('name'),v.get('email')].join('\n\n'))}
 if(d.email)link(f,'mailto:'+d.email,d.email);else $('form button').textContent='Open email draft'
 return}
 main.className='grid';for(const [hash,item] of pages)picture(main,item.cover,item.title,hash)
}
onhashchange=show;show()
}).catch(()=>main.textContent='Portfolio unavailable. Please refresh.')


