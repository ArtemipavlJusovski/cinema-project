import {test, before, after} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3100';
let browser;
before(async()=>{browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})});
after(async()=>{await browser?.close()});
async function withPage(run){const context=await browser.newContext();try{await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());const page=await context.newPage(); await run(page)}finally{await context.close()}}
const payment='/order/payment?'+new URLSearchParams({movie:'Film & Co',date:'2027-01-02',time:'19:30',seats:'1-2,1-3',total:'20'});
test('home links to real movie catalogue',async()=>withPage(async page=>{await page.goto(base); await page.getByRole('link',{name:'Выбрать фильм'}).click();await page.waitForURL('**/movies');await page.getByRole('heading',{name:'Интерстеллар'}).waitFor();assert.equal(await page.getByRole('heading',{name:'Начало',exact:true}).count(),1);assert.equal(await page.getByRole('heading',{name:'Джокер',exact:true}).count(),1)}));
test('payment requires a selected method',async()=>withPage(async page=>{await page.goto(base+payment); let message; page.once('dialog',async alert=>{message=alert.message();await alert.accept()});await page.getByRole('button',{name:'Далее →'}).click();assert.equal(message,'Выберите способ оплаты!');assert.equal(new URL(page.url()).pathname,'/order/payment')}));
for(const method of ['card','paypal','apple']) test(`payment ${method} leads to confirmation and preserves order`,async()=>withPage(async page=>{await page.goto(base+payment);await page.locator(`input[value=${method}]`).check();await page.getByRole('button',{name:'Далее →'}).click();await page.waitForURL('**/order/confirm?*');await page.getByRole('heading',{name:'Подтверждение заказа'}).waitFor();const p=new URL(page.url()).searchParams;assert.equal(p.get('movie'),'Film & Co');assert.equal(p.get('seats'),'1-2,1-3');assert.equal(p.get('total'),'20');assert.equal(p.get('method'),method);assert.match(await page.locator('body').innerText(),/Film & Co/)}));
