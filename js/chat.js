// Keep this boundary explicit. The CMS also has an inbox which is never indexed.
function publicGuideData() {
  return {
    profile:{name:appData.profile.name,location:appData.profile.location},
    projects:appData.projects.filter(p=>p.name && p.id).map(p=>({
      id:p.id,name:p.name,category:p.category,summary:p.summary,details:p.details,
      stack:Array.isArray(p.stack)?p.stack:[],siteUrl:p.siteUrl,privateRepo:p.privateRepo,
      repo:p.privateRepo?undefined:p.repo
    })),
    posts:feedPosts().map(({id,category,projectId,title,en})=>({id,category,projectId,title,en:{title:en?.title}}))
  }
}
const portfolioChat = (() => {
  const el=id=>document.getElementById(id)
  const panel=el('guide-chat'),launch=el('guide-launch'),messages=el('guide-log'),box=el('guide-input')
  let last=null,preferred=currentLang,uiLanguage='',turns=0
  const word=(uz,en)=>currentLang==='en'?en:uz
  const node=(tag,text,cls)=>{
    const item=document.createElement(tag)
    item.textContent=text
    if(cls)item.className=cls
    return item
  }
  const quick=questions=>{
    const list=el('guide-quick')
    list.replaceChildren()
    for(const q of questions){
      const b=node('button',q)
      b.type='button'
      b.onclick=()=>ask(q)
      list.append(b)
    }
  }
  const home=()=>{
    messages.replaceChildren()
    last=null;turns=0;preferred=currentLang;box.value=''
    const welcome=node('div','','guide-intro')
    welcome.append(node('h3',word('Salom! Nima qidiryapsiz?','Hi! What are you looking for?')),
      node('p',word('Muhammadjon, uning ishlari va hamkorlik haqida so‘rang. O‘zbekcha, inglizcha yoki ruscha yozishingiz mumkin.','Ask about Muhammadjon, his work or a collaboration. I can answer in English, Uzbek or Russian.')))
    const qs=currentLang==='en'?['Who is Muhammadjon?','Which project can read a PDF aloud?','Show ML projects','How can I contact him?']:
      ['Muhammadjon kim?','Qaysi loyiha PDF’ni ovozga o‘giradi?','ML loyihalarini ko‘rsat','Qanday bog‘lanaman?']
    for(const q of qs){
      const b=node('button',q)
      b.type='button';b.onclick=()=>ask(q)
      b.append(node('span','↗'));welcome.append(b)
    }
    messages.append(welcome);quick([]);el('guide-send').disabled=true
  }
  function close(){panel.close()}
  function action(item){
    if(item.href){
      let url
      try{url=new URL(item.href)}catch{return null}
      if(url.protocol!=='https:' && item.href!=='mailto:muhammadjon5183@gmail.com')return null
      const a=node('a',item.label+' ↗')
      a.href=url.href;a.rel='noopener noreferrer';a.target='_blank'
      return a
    }
    const b=node('button',item.label)
    b.type='button'
    b.onclick=()=>{
      close()
      if(item.project)openProjectDetail(item.project)
      if(item.post)openBlogDetail(item.post)
      if(item.route)navigateTo(item.route)
    }
    return b
  }
  function ask(raw){
    const q=raw.trim().slice(0,400)
    if(!q)return
    if(!turns)messages.replaceChildren()
    const res=PortfolioGuide.reply(q,{...publicGuideData(),lang:preferred,last})
    last=res.project;preferred=res.lang;turns++
    const pair=node('div','','guide-turn')
    const answer=node('div',res.text,'guide-answer')
    answer.lang=res.lang
    const actions=node('div','','guide-actions')
    for(const link of res.links){
      const control=action(link)
      if(control)actions.append(control)
    }
    pair.append(node('div',q,'guide-question'),answer,actions)
    messages.append(pair)
    while(messages.children.length>25)messages.firstElementChild.remove()
    quick(res.more);box.value='';el('guide-send').disabled=true
    if(matchMedia('(pointer:fine)').matches)box.focus({preventScroll:true})
    requestAnimationFrame(()=>{messages.scrollTop=pair.offsetTop-messages.offsetTop-10})
  }
  function refresh(){
    launch.hidden=currentRoute==='/admin'
    if(launch.hidden&&panel.open)close()
    if(uiLanguage===currentLang)return
    uiLanguage=currentLang;preferred=currentLang
    el('guide-title').textContent=word('Portfolio yordamchisi','Portfolio guide')
    el('guide-launch-text').textContent=word('Savol bering','Ask me')
    el('guide-privacy').textContent=word('Savollar shu sahifada qoladi','Questions stay on this page')
    box.placeholder=word('Savolingizni yozing…','Ask a question…')
    box.setAttribute('aria-label',box.placeholder)
    for(const [id,uz,en] of [['guide-reset','Suhbatni tozalash','Clear chat'],['guide-close','Yopish','Close'],['guide-send','Yuborish','Send']]){
      el(id).title=word(uz,en);el(id).setAttribute('aria-label',word(uz,en))
    }
    if(!turns)home()
    else quick([])
  }
  function open(query){
    if(currentRoute==='/admin')return
    refresh()
    if(!panel.open)panel.showModal()
    if(query)ask(query)
    if(matchMedia('(pointer:fine)').matches)box.focus({preventScroll:true})
  }
  launch.onclick=()=>open()
  el('guide-reset').onclick=()=>{home();box.focus()}
  el('guide-close').onclick=close
  el('guide-form').onsubmit=e=>{e.preventDefault();ask(box.value)}
  box.oninput=()=>{el('guide-send').disabled=!box.value.trim()}
  panel.addEventListener('click',e=>{if(e.target===panel)close()})
  panel.addEventListener('keydown',e=>e.stopPropagation())
  panel.addEventListener('close',()=>{launch.focus({preventScroll:true})})
  return {open,refresh}
})()
