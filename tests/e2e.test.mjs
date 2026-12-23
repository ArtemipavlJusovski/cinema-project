import {test,before,after} from 'node:test';
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {readFile} from 'node:fs/promises';
const base=process.env.TEST_BASE_URL||'http://127.0.0.1:3100';
let browser;
before(async()=>{browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']})});
after(async()=>browser?.close());
async function withPage(run){const context=await browser.newContext({acceptDownloads:true});try{await context.route('**/*',route=>new URL(route.request().url()).origin===base?route.continue():route.abort());const page=await context.newPage();await run(page)}finally{await context.close()}}
const date=new Date(Date.now()+86400000).toISOString().slice(0,10);
const sessionId='1-'+date+'-1200';
test('full ticket flow, PDF, persisted occupied seats, personal tickets',async()=>withPage(async page=>{
 await page.goto(base);await page.getByRole('link',{name:'Выбрать фильм'}).click();await page.getByRole('heading',{name:'Интерстеллар'}).click();await page.getByRole('link',{name:new RegExp(date+' · 12:00')}).click();await page.waitForURL('**/sessions/**');await page.getByRole('heading',{name:'Выбор мест'}).waitFor();
 await page.getByRole('button',{name:'A-1',exact:true}).click();await page.getByRole('button',{name:'A-2',exact:true}).click();await page.getByRole('button',{name:'Продолжить'}).click();await page.getByRole('heading',{name:'Выберите способ оплаты'}).waitFor();
 await page.getByRole('button',{name:'Далее →'}).click();await page.getByRole('alert').getByText('Выберите способ оплаты!').waitFor();
 await page.locator('input[value=card]').check();await page.getByRole('button',{name:'Далее →'}).click();await page.getByRole('heading',{name:'Подтверждение заказа'}).waitFor();await page.getByRole('button',{name:'Забронировать (демо)'}).click();await page.getByRole('heading',{name:'Бронирование подтверждено'}).waitFor();
 const download=page.waitForEvent('download');await page.getByRole('button',{name:'Скачать PDF'}).click();const file=await download;const path=await file.path();assert.ok(path);const data=await readFile(path);assert.equal(data.subarray(0,4).toString(),'%PDF');
 await page.reload();await page.getByRole('heading',{name:'Бронирование подтверждено'}).waitFor();
 await page.goto(base+'/profile');await page.getByRole('heading',{name:'Интерстеллар'}).waitFor();
 await page.goto(base+'/movies/1/sessions/'+encodeURIComponent(sessionId));assert.equal(await page.getByRole('button',{name:'A-1',exact:true}).isDisabled(),true);
}));
for(const method of ['paypal','apple'])test('checkout '+method+' preserves selected seat',async()=>withPage(async page=>{await page.goto(base+'/order/payment?'+new URLSearchParams({sessionId,seats:'B-1'}));await page.locator('input[value='+method+']').check();await page.getByRole('button',{name:'Далее →'}).click();await page.getByRole('heading',{name:'Подтверждение заказа'}).waitFor();assert.equal(new URL(page.url()).searchParams.get('method'),method);assert.match(await page.locator('body').innerText(),/B-1/)}));
test('admin browser login and order visibility',async()=>withPage(async page=>{await page.goto(base+'/admin/orders');await page.getByRole('heading',{name:'Вход в админку'}).waitFor();await page.getByLabel('Пароль администратора').fill(process.env.ADMIN_PASSWORD);await page.getByRole('button',{name:'Войти'}).click();await page.getByRole('heading',{name:'Администрирование KINO'}).waitFor();await page.goto(base+'/admin/orders');await page.getByRole('heading',{name:'Заказы'}).waitFor();assert.match(await page.locator('body').innerText(),/A-1/);await page.getByRole('button',{name:'Выйти'}).click();await page.getByRole('heading',{name:'Вход в админку'}).waitFor();await page.goto(base+'/admin/orders');await page.getByRole('heading',{name:'Вход в админку'}).waitFor()}));
