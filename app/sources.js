'use strict';
const feeds=[
 {name:'DealNews · Latest',url:'https://www.dealnews.com/?rss=1&sort=time'},
 {name:'DealNews · Staff picks',url:'https://www.dealnews.com/f1682/Staff-Pick/?rss=1',paused:true},
 {name:'9to5Toys',url:'https://9to5toys.com/feed/'},
 {name:'CheapShark · PC games',url:'https://www.cheapshark.com/api/1.0/deals?onSale=1&pageSize=60',kind:'games'},
 {name:'Hip2Save',url:'https://hip2save.com/feed/'},
 {name:'The Freebie Guy',url:'https://thefreebieguy.com/feed/',paused:true},
 {name:'Krazy Coupon Lady',url:'https://thekrazycouponlady.com/feed',paused:true},
 {name:'I Heart Kroger',url:'https://www.iheartkroger.com/feed/',paused:true},
 {name:'Totally Target',url:'https://www.totallytarget.com/feed/',paused:true},
 {name:'Living Rich With Coupons',url:'https://www.livingrichwithcoupons.com/feed',paused:true},
 {name:'Frequent Miler',url:'https://frequentmiler.com/feed/',paused:true},
 {name:'Doctor of Credit',url:'https://www.doctorofcredit.com/feed/',paused:true}
];
const groups={
'Coupons & rewards':'slickdeals.net dealnews.com rakuten.com retailmenot.com couponfollow.com coupons.com savings.com bradsdeals.com dealcatcher.com offers.com couponcabin.com joinhoney.com capitaloneshopping.com simplycodes.com dealhack.com couponchief.com goodshop.com topcashback.com befrugal.com dealspotr.com couponbirds.com groupon.com couponcause.com dontpayfull.com mysavings.com smartsource.com ibotta.com fetch.com checkout51.com shopkick.com swagbucks.com redflagdeals.com',
'Groceries':'flipp.com kroger.com ralphs.com albertsons.com vons.com safeway.com sprouts.com staterbros.com publix.com foodlion.com meijer.com aldi.us lidl.com wholefoodsmarket.com instacart.com costco.com samsclub.com bjs.com target.com walmart.com walgreens.com cvs.com dollargeneral.com familydollar.com giantfood.com heb.com wegmans.com',
'Electronics & games':'bestbuy.com microcenter.com newegg.com bhphotovideo.com dell.com hp.com lenovo.com samsung.com apple.com adorama.com techbargains.com tomshardware.com playstation.com xbox.com nintendo.com store.steampowered.com isthereanydeal.com gog.com epicgames.com humblebundle.com fanatical.com dekudeals.com keepa.com camelcamelcamel.com',
'Pets':'chewy.com petsmart.com petco.com petfood.express petsuppliesplus.com purina.com bluebuffalo.com hillspet.com chewy.com/deals',
'Home & shopping':'amazon.com homedepot.com lowes.com wayfair.com acehardware.com ikea.com macys.com kohls.com nordstromrack.com oldnavy.gap.com gap.com nike.com adidas.com rei.com sephora.com ulta.com victoriassecret.com staples.com officedepot.com woot.com meh.com overstock.com',
'Local & used':'ebay.com facebook.com/marketplace craigslist.org offerup.com mercari.com poshmark.com nextdoor.com swappa.com backmarket.com reverb.com',
'Travel & dining':'travelzoo.com kayak.com google.com/travel/flights hotels.com expedia.com priceline.com southwest.com hotwire.com restaurant.com opentable.com dominos.com papajohns.com pizzahut.com mcdonalds.com tacobell.com starbucks.com'
};
const directory=Object.entries(groups).flatMap(([category,hosts])=>hosts.split(' ').map(host=>({category,host,url:'https://'+host})));
