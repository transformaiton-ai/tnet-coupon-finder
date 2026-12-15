from pathlib import Path
from playwright.sync_api import sync_playwright
import json
folder=Path(__file__).resolve().parent
app=folder.parent/'app/index.html'
with sync_playwright() as p:
 b=p.chromium.launch(channel='chrome',headless=True)
 page=b.new_page(viewport={'width':1344,'height':900})
 errs=[]
 page.on('pageerror',lambda e:errs.append(str(e)))
 page.on('console',lambda e:print(e.text[:180]) if e.type=='error' else None)
 page.set_default_timeout(7000)
 page.goto(app.as_uri())
 click=lambda v: page.locator('#'+v).click()
 read=lambda v: page.locator('#'+v).inner_text()
 fill=lambda v,t: page.fill('#'+v,t)
 screen=lambda v:None
 screen('tour')
 print(errs)
 assert page.evaluate("""Engine.source('<rss><channel><item><title>Puppy food $41.20 free shipping</title><link>https://example.org/food</link></item></channel></rss>',{url:'https://example.org/feed'})[0].total""")==4120
 assert page.evaluate("""Engine.source('<feed xmlns="http://www.w3.org/2005/Atom"><entry><title>Bag $17.95</title><link href="https://example.org/bag"/></entry></feed>',{url:'https://example.org/feed'})[0].skip""")=='Shipping unknown'
 assert '15.00' in read('saving')
 for k in range(5):
  click('task')
  if k==3:click('close')
  click('next')
 print('tour ok')
 assert 'first monitor' in read('empty')
 click('practice');screen('overview')
 click('play');page.wait_for_timeout(450);screen('burst')
 click('review');screen('cart');click('done')
 fill('ask','Set target to $49');page.press('#ask','Enter');click('approve');assert 'Hold off' in read('saving')
 fill('ask','Why?');page.press('#ask','Enter');screen('alo')
 click('practice')
 page.locator('[data-p="3"]').click();click('sampleReceipt');screen('receipt');click('add0');click('entry button');click('entry button')
 assert 'Harbor' in read('prod')
 click('offerAdd');fill('shop','Paw Pantry');fill('cost','59.99');fill('discount','10');fill('coupon','BAG10');click('entry button')
 assert '$15.00'==read('saving')
 page.reload();assert '$15.00'==read('saving')
 click('review');click('bought');click('entry button')
 assert '$15.00' in read('custom')
 click('undo0');click('approve')
 page.locator('[data-p="0"]').click()
 click('pause');click('remove');click('approve')
 assert 'first monitor' in read('empty')
 print('saved state, ALO confirmation, manual compare, receipt and ledger OK')
 page.evaluate("""window.desktop={read:async u=>({body:JSON.stringify([{title:'Puppy Food 30 lb',url:'https://example.org/food',currency:'USD',price:39.95,shipping:0}])}),ping:()=>window.pings++,size:()=>{}};window.pings=0""")
 page.reload()
 page.evaluate("""Object.assign(window,{pings:0});db.sites=[];save();""")
 page.add_init_script("""window.desktop={read:async u=>u.includes('bad')?{error:'No connection'}:{body:JSON.stringify([{title:'Puppy Food 30 lb',url:'https://example.org/food',currency:'USD',price:39.95,shipping:0}])},ping:()=>window.pings++,size:()=>{}};window.pings=0""")
 page.reload();click('add');fill('name','Puppy Food');fill('variant','30 lb');click('entry button');fill('prior','54.95');fill('limit','45');click('entry button')
 page.locator('[data-p="2"]').click()
 for host in ['good','bad']:
  click('newSite');fill('feedName',host);fill('url','https://'+host+'.example.org/rss');click('entry button');page.wait_for_timeout(200)
 assert 'No connection' in read('custom')
 click('scan');assert page.evaluate('pings')==1
 page.locator('[data-p="0"]').click();assert '$15.00' in read('saving')
 page.locator('[data-p="1"]').click();click('like0');click('hide0')
 click('pin');click('unpin')
 click('tour');click('skip');click('practice');page.locator('[data-p="2"]').click();screen('sources')
 assert not errs,errs
 print('custom feeds, failed sources, duplicate suppression, recommendations, replay, widget OK')
 b.close()
