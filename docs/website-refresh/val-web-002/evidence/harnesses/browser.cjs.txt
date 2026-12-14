const {chromium}=require('C:/Dev/shunter/node_modules/@playwright/test');const fs=require('fs');const assert=require('assert/strict');
const out='docs/website-refresh/val-web-002/evidence';
(async()=>{const browser=await chromium.launch({headless:true,executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe'});const result={method:'Candidate local server mapped to production hostname; every Google collection intercepted; all enquiry responses mocked; no production page requests',hits:[],steps:[],forms:[],errors:[],consoleErrors:[],failed:[]};let stage='initial';
try{const c=await browser.newContext();const p=await c.newPage();let formMode='success';const posts=[];const receipts=new Map();
await c.route('**/*',async route=>{const req=route.request(),u=new URL(req.url());
if(u.hostname.endsWith('google-analytics.com')){for(const line of(req.postData()||'').split('\n')){const q=new URLSearchParams(u.search);for(const[k,v]of new URLSearchParams(line))q.set(k,v);result.hits.push({stage,parameters:Object.fromEntries(q)});}return route.fulfill({status:204});}
if(u.hostname==='www.googletagmanager.com')return route.continue();
if(u.hostname==='valeron.com.au'||u.hostname==='127.0.0.1'){
 if(u.pathname==='/api/contact'){const data=req.postDataJSON();posts.push({stage,key:data.submissionKey});if(formMode==='network')return route.abort();if(formMode==='failure')return route.fulfill({status:503,json:{ok:false,error:'Synthetic failure'}});if(formMode==='malformed')return route.fulfill({status:200,json:{ok:true}});if(data.website)return route.fulfill({json:{ok:true,accepted:false}});if(!receipts.has(data.submissionKey))receipts.set(data.submissionKey,'receipt-'+receipts.size+'-12345678');await new Promise(r=>setTimeout(r,150));return route.fulfill({json:{ok:true,accepted:true,receipt:receipts.get(data.submissionKey)}});}
 const response=await route.fetch({url:'http://127.0.0.1:3100'+u.pathname+u.search});return route.fulfill({response});}
return route.abort();});
p.on('pageerror',e=>result.errors.push(e.message));p.on('console',m=>{if(m.type()==='error')result.consoleErrors.push(m.text())});p.on('requestfailed',r=>result.failed.push({stage,url:r.url(),error:r.failure()?.errorText}));
const settle=async()=>{await p.waitForTimeout(6500);result.steps.push({stage,url:p.url(),events:result.hits.filter(x=>x.stage===stage).map(x=>({name:x.parameters.en,location:x.parameters.dl,referrer:x.parameters.dr})),canonical:await p.locator('link[rel=canonical]').getAttribute('href')});};
await p.goto('https://valeron.com.au/?utm_source=linkedin&utm_medium=dm&utm_campaign=shunter_assets&utm_content=assets_overview_v1&name=ForbiddenName&phone=0412345678&email=forbidden%40example.test#ForbiddenHash',{referer:'https://www.google.com/search?q=ForbiddenReferrer',waitUntil:'networkidle'});await settle();
stage='client-navigation';await p.locator('nav[aria-label="Primary navigation"]').getByRole('link',{name:/Shunter/}).click();await p.waitForURL('**/shunter');await settle();
stage='back';await p.goBack();await settle();stage='forward';await p.goForward();await settle();
stage='unsafe-history';await p.evaluate(()=>history.pushState({},'','/shunter?phone=0412345678&name=ForbiddenHistory'));await settle();
stage='unsafe-hash';await p.evaluate(()=>location.hash='ForbiddenHash');await settle();
stage='product-cta';await p.goto('https://valeron.com.au/',{waitUntil:'networkidle'});await p.locator('main').getByRole('link',{name:'Explore Shunter',exact:true}).first().click();await p.waitForURL('**/shunter');await settle();
stage='demo-cta';await p.locator('header').getByRole('link',{name:'Book a demo',exact:true}).first().click();await p.waitForURL('**/book-demo');await settle();
for(const width of[1440,390]){
await p.setViewportSize({width,height:width===1440?1000:844});
for(const mode of['success','failure','network','honeypot','double','malformed','retry']){
 stage=`form-${width}-${mode}`;formMode=mode==='retry'?'failure':mode;
 await p.goto('https://valeron.com.au/book-demo?interest=mining-workforce-management&name=ForbiddenQuery',{waitUntil:'networkidle'});
 await p.locator('#name').fill('ForbiddenFormName');await p.locator('#email').fill('forbidden@example.test');await p.locator('#phone').fill('0412345678');await p.locator('#message').fill('ForbiddenMessage');
 if(mode==='honeypot')await p.locator('#website').evaluate(e=>e.value='bot');
 const firstPost=posts.length,firstHit=result.hits.length;
 if(mode==='double')await p.locator('form').evaluate(f=>{for(let i=0;i<8;i++)f.dispatchEvent(new Event('submit',{bubbles:true,cancelable:true}))});else await p.locator('button[type=submit]').click();
 await p.waitForTimeout(500);
 if(mode==='retry'){formMode='success';await p.locator('button[type=submit]').click();await p.waitForTimeout(500);}
 await p.waitForTimeout(6000);
 const events=result.hits.slice(firstHit);const lead=events.filter(x=>x.parameters.en==='generate_lead');
 const row={width,mode,posts:posts.slice(firstPost),leadCount:lead.length,formStartCount:events.filter(x=>x.parameters.en==='form_start').length,feedback:await p.locator('form [aria-live]').innerText(),overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth)};result.forms.push(row);
 assert.equal(lead.length,['success','double','retry'].includes(mode)?1:0,JSON.stringify(row));if(mode==='double')assert.equal(row.posts.length,1);if(mode==='retry')assert.equal(row.posts[0].key,row.posts[1].key);assert.equal(row.overflow,false);
 if(mode==='success')await p.screenshot({path:`${out}/enquiry-${width}.png`,fullPage:false});
}
}
stage='invalid';await p.goto('https://valeron.com.au/contact',{waitUntil:'networkidle'});const before=posts.length;await p.locator('button[type=submit]').click();assert.equal(posts.length,before);result.invalidBlocked=true;
stage='local-isolation';await p.goto('http://127.0.0.1:3100/contact',{waitUntil:'networkidle'});result.localIsolation=await p.evaluate(()=>({scripts:[...document.scripts].filter(x=>x.src.includes('googletagmanager')).length,ready:!!window.valeronAnalyticsReady}));assert.equal(result.localIsolation.scripts,0);
const prohibited=/Forbidden|0412345678|forbidden%40|forbidden@example/i;assert.ok(!prohibited.test(JSON.stringify(result.hits)),'Prohibited value in analytics payload');
for(const s of ['initial','client-navigation','back','forward'])assert.equal(result.hits.filter(x=>x.stage===s&&x.parameters.en==='page_view').length,1,s);
assert.equal(result.hits.filter(x=>x.stage==='demo-cta'&&x.parameters.en==='demo_cta_click').length,1);
assert.equal(result.hits.filter(x=>x.stage==='product-cta'&&x.parameters.en==='product_cta_click').length,1);
result.assertionsPassed=true;
}finally{fs.writeFileSync(out+'/browser-results.json',JSON.stringify(result,null,2));await browser.close();}console.log(JSON.stringify({steps:result.steps,forms:result.forms,errors:result.errors,assertionsPassed:result.assertionsPassed},null,2));})().catch(e=>{console.error(e);process.exitCode=1});
