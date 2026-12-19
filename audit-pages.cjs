const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const sitemap=fs.readFileSync('sitemap.xml','utf8')
const urls=Array.from(sitemap.matchAll(/<loc>(.*?)<\/loc>/g),m=>m[1])
const base=urls[0],seen=new Set(),titles=new Set()
function check(url){
const name=url.slice(base.length)+'index.html'
const html=fs.readFileSync(name,'utf8')
const footer=html.match(/<footer>[\s\S]*?<\/footer>/)?.[0]
assert(footer && !/↗|Serene Vacations/i.test(footer),name)
assert.equal((footer.match(/class="social"/g)||[]).length,4,name)
assert(!html.includes('badgeArt')&&!html.includes('serenevacation.com/reviews'),name)
for(const [,image] of html.matchAll(/(<img [^>]*class="scenePhoto"[^>]*>)/g)){
  assert(/loading="lazy"/.test(image)&&/alt="[^"]+"/.test(image),name)
  assert(/src="(?:\.\.?\/)+public\/[^"]+\.(jpg|webp)"/.test(image),name)
}
if(['airport-transfers/index.html','private-chauffeur/index.html'].includes(name)){
  assert(html.includes('data-vehicle="car"')&&html.includes('data-vehicle="van"'),name)
}
if(name==='hotels/index.html')assert.equal((html.match(/class="scenePhoto"/g)||[]).length,10)
assert.ok(html.includes('<link rel="canonical" href="'+url+'"'),name)
assert.ok(html.includes('property="og:image"')&&html.includes('application/ld+json'),name)
const title=html.match(/<title>(.*?)<\/title>/)[1]
assert(!titles.has(title),title)
titles.add(title)
assert((html.match(/<h1[ >]/g)||[]).length===1,name)
assert(!/postcard|login-2|register-2|>undefined<|\[object Object\]/i.test(html),name)
if(url!==base)assert(!html.includes('public/flagship.png'),name)
for(const [,raw] of html.matchAll(/(?:src|href)="([^"]+)"/g)){
const u=new URL(raw,url).href.split('#')[0]
if(!u.startsWith(base))continue
let file=u.slice(base.length)
if(!file||file.endsWith('/'))file+='index.html'
assert(fs.existsSync(file),name+' links to '+file)
seen.add(file)
}
}
urls.forEach(check)
console.log(titles.size,'unique pre-rendered documents.',seen.size,'local link targets.')
for(const name of ['login-2','register-2'])assert(!fs.existsSync(name))
for(const route of ['about-us','our-teams','contact-us-page','faqs','trip',...fs.readdirSync('trip').filter(x=>x!=='index.html').map(x=>'trip/'+x)]){
const h=fs.readFileSync(route+'/index.html','utf8')
const target=h.match(/url=([^"]+)/)[1]
assert(fs.existsSync(path.join(route,target,'index.html')),route)
}
const reviews=require('./reviews.json')
assert.equal(reviews.filter(x=>x.rating===null).length,4)
assert.equal(reviews.filter(x=>x.rating===5).length,10)
console.log('Legacy aliases and rating counts OK')
