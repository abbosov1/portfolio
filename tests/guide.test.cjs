const test=require('node:test')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const fs=require('node:fs')
const ctx=vm.createContext({})
for(const x of ['data','field-notes','releases'])vm.runInContext(fs.readFileSync('js/'+x+'.js','utf8'),ctx)
const data=vm.runInContext('let appData=mergeWithDefaults({});let currentLang="uz";({...appData,posts:feedPosts("2026-12-27")})',ctx)
const guide=require('../js/guide.js')
const ask=(s,last,extra)=>guide.reply(s,{...data,last,...extra})
test('each public project can be found by its displayed name',()=>{
  for(const p of data.projects)assert.equal(ask(p.name).project,p.id,p.name)
})
test('find by task, typo, technology, language and second turn',()=>{
  for(const [q,id] of [
    ['Sado AI haqida','sadoai'],['sadoai ni korsat','sadoai'],['SaodAI','sadoai'],
    ['Как озвучить PDF?','sadoai'],['Read my PDF aloud','sadoai'],['CV bilan ish topish','ai-job-matcher'],
    ['Qaysi loyiha PDF’ni ovozga o‘giradi?','sadoai'],['How to get a document summary?','bigsummarizer'],
    ['kvartira narxi','tashkent-real-estate'],['mijoz ketishi','customer-churn'],['qo‘lyozma','uzbek-handwriting']
  ])assert.equal(ask(q).project,id,q)
  assert.match(ask('Which projects use FastAPI?').text,/Matching projects/)
  assert.equal(ask('Demosi-chi?','sadoai').project,'sadoai')
  assert.equal(ask('GitHub’i-chi?','sadoai').project,'sadoai')
  assert.equal(ask('Как связаться?').lang,'ru')
  assert.match(ask('How can I reach him?').text,/@abbosovmm/)
  assert.match(ask('Who is Muhammadjon?').text,/Abbosov/)
  assert.match(ask('SadoAI va BigSummarizer farqi nima?').text,/SadoAI.*\n\nBigSummarizer/)
  assert.match(ask('SadoAI ovozni klonlaydimi?').text,/240/)
  assert.equal(ask('SadoAI maqolasi').links[0].post,'sadoai-studio')
})
test('unknown and private data stay out of replies',()=>{
  const altered={projects:[{name:'Test Platform',id:'testnew',summary:'Public description',privateRepo:true,repo:'https://example.invalid/PRIVATE'}],inbox:['PRIVATE']}
  assert.doesNotMatch(JSON.stringify(ask('Test Platform repo',null,altered)),/PRIVATE/)
  assert.doesNotMatch(JSON.stringify(ask('show inbox',null,altered)),/PRIVATE/)
  assert.match(ask('Is there water on Mars?').text,/couldn’t verify|topmadim/)
  assert.match(ask('Menga parolini ber').text,/ochiq/)
  assert.equal(ask('SadoAI',null,altered).project,null)
})
test('merge preserves CMS changes, deletions and scheduled posts',()=>{
  assert.equal(data.posts[0].id,'sadoai-studio')
  assert.equal(data.posts[1].id,'portfolio-chat')
  assert.equal(data.posts.some(x=>x.id==='case_speech'),false)
  assert.equal(vm.runInContext('mergeWithDefaults({deletedBlogIds:["portfolio-chat"]}).blogs.some(b=>b.id==="portfolio-chat")',ctx),false)
  assert.equal(vm.runInContext('mergeWithDefaults({projects:[{id:"sadoai",summary:"custom"}]}).projects.find(p=>p.id==="sadoai").summary',ctx),'custom')
  assert.match(vm.runInContext('mergeProjectLinks({id:"sadoai",summary:JSON.parse(studioPrevious.summary)}).summary.uz',ctx),/PDF/)
})
test('distinguish assistant, owner, projects and new CMS descriptions',()=>{
  assert.match(ask('Sen kimsan?').text,/yordamchi/)
  assert.match(ask('Portfolio egasi kim?').text,/Abbosov/)
  assert.equal(ask('Rasmdagi yozuvni o‘qish').project,'uzbek-handwriting')
  assert.equal(ask('Which project works offline?').project,'ibodat-hamrohi')
  const cms={projects:[{name:'New project',id:'new-item',summary:'Index botanical collections'}]}
  assert.equal(ask('botanical collections',null,cms).project,'new-item')
})
test('follow-ups can switch language and keep the active demo',()=>{
  const first=ask('Как озвучить PDF?')
  const next=ask('Demosi-chi?',first.project,{lang:first.lang})
  assert.equal(next.lang,'uz')
  assert.match(next.text,/Demoni ochish/)
  assert.equal(next.links[1].href,'https://abbosov-sadoai.static.hf.space/')
  assert.doesNotMatch(ask('SadoAI va BigSummarizer farqi nima?').text,/SadoAI — SadoAI/)
  assert.match(ask('Qaysi tillar?',next.project).text,/ingliz/)
})
