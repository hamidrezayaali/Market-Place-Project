import {randomUUID} from 'node:crypto';
export const groups=[
 ['دیجیتال','⌘','گوشی اقتصادی|لپ‌تاپ سبک|هدفون بی‌سیم|کیبورد مکانیکی|ماوس ارگونومیک|شارژر رومیزی|پاوربانک|ساعت هوشمند|اسپیکر قابل‌حمل|پایهٔ موبایل'],
 ['خانه و آشپزخانه','⌂','قهوه‌ساز روگازی|کتری استیل|بشقاب سرامیکی|ترازو آشپزخانه|جاظرفی بامبو|ظرف ادویه|تختهٔ سرو|آبکش استیل|پلوپز|آسیاب دستی'],
 ['پوشاک','♧','تی‌شرت پنبه‌ای|پیراهن لینن|شلوار جین|کفش پیاده‌روی|کلاه لبه‌دار|جوراب ورزشی|کمربند چرمی|شال نخی|کیف دوشی|بادگیر سبک'],
 ['ورزش و سفر','⚑','کولهٔ سفر|قمقمهٔ ورزشی|زیرانداز یوگا|طناب ورزشی|دمبل سبک|توپ فوتبال|چادر دونفره|چراغ کمپ|چوب کوهنوردی|کیسهٔ خواب'],
 ['کتاب و فرهنگ','▤','دفتر خط‌دار|کتاب آشپزی|کتاب شعر|کتاب عکس|کتاب سفر|دفتر طراحی|خودنویس|نشانک فلزی|پازل هنری|دفتر برنامه‌ریزی'],
 ['کودک و بازی','☆','پازل چوبی|بازی فکری|عروسک پارچه‌ای|مداد رنگی|ماشین اسباب‌بازی|بلوک ساختنی|توپ پارچه‌ای|کیف کودک|کتاب تصویری|تختهٔ نقاشی'],
 ['دکوراسیون','◈','آباژور رومیزی|گلدان شیشه‌ای|شمع معطر|قاب عکس|رومیزی بافتنی|ساعت دیواری|سبد حصیری|آینهٔ دکوراتیو|کوسن پنبه‌ای|چراغ مطالعه'],
 ['ابزار و باغبانی','⚒','پیچ‌گوشتی دستی|آچار قابل تنظیم|متر نواری|انبردست|قیچی باغبانی|آبپاش|بیلچهٔ گلدان|دستکش باغبانی|بذر ریحان|گلدان سفالی'],
 ['دست‌ساز','✦','ماگ دست‌ساز|کیف دست‌دوز|جاکلیدی چوبی|دفتر دست‌ساز|بشقاب نقاشی‌شده|جاعودی سفالی|شمع دست‌ریخت|پادری بافتنی|جعبهٔ چوبی'],
 ['اکسسوری','◇','دستبند مهره‌ای|کیف کارت|سنجاق سینه|گوشوارهٔ چوبی|بند ساعت|انگشتر نقره|عینک آفتابی']
];
const names=['مدار','خانهٔ روشن','نخ و رنگ','کوله','برگ کاغذ','اتاق بازی','چهارچوب','جوانه'];
const cities=['تهران','کرج','اصفهان','شیراز','مشهد','تبریز','رشت','اهواز'];
const places=['پارک لاله، تهران','پارک چمران، کرج','میدان نقش جهان، اصفهان','باغ ارم، شیراز','پارک ملت، مشهد','ائل‌گلی، تبریز','میدان شهرداری، رشت','پارک ساحلی کارون، اهواز'];
export function migrate(d){
 d.stories??=[];d.chats??={};d.notifications??=[];d.comments??=[];
 if(d.pixora===2)return;
 const now=Date.now();
 for(let j=0;j<8;j++){const sid=`demo-shop-${j}`,uid=`demo-owner-${j}`;
 if(!d.users.some(u=>u.id===uid))d.users.push({id:uid,phone:`0901000000${j}`,name:names[j],role:'user',credit:0});
 if(!d.shops.some(s=>s.id===sid))d.shops.push({id:sid,owner:uid,name:names[j],type:j===6?'person':'shop',city:cities[j],phone:`0210000010${j}`,showPhone:true,publicLocation:true,demo:true,address:places[j],hours:'۱۰ تا ۱۸',bio:'ویترین نمونه برای بررسی امکانات PIXORA.',shipping:true,pickup:true,shippingCost:39000,shippingDays:'۲ تا ۴ روز',sections:[]});}
 for(const s of d.shops.filter(s=>['sabz','rang'].includes(s.id)))Object.assign(s,{demo:true,publicLocation:true,address:'پارک لاله، تهران'});
 groups.forEach(([category,,titles],j)=>{if(!d.categories.includes(category))d.categories.push(category);titles.split('|').forEach((title,k)=>{const id=`px-${j}-${k}`;if(!d.products.some(p=>p.id===id))d.products.push({id,shop:`demo-shop-${j%8}`,title,category,price:65000+(j+1)*15000+k*k*(j+2)*13700,stock:4+(j*7+k*3)%28,image:`/art/catalog/${j}-${k}.svg`,description:`${title} از ویترین ${names[j%8]}. این کالا برای آزمون جست‌وجو، سبد خرید و سفارش نمونه است.`,prep:'آمادهٔ تحویل',shipping:true,pickup:true,status:'live',condition:k%5===0?'used':'new'});});});
 [0,1,2,3,4,5,6,7].forEach(j=>d.stories.push({id:`demo-story-${j}`,shop:`demo-shop-${j}`,product:`px-${j}-0`,image:`/art/catalog/${j}-0.svg`,caption:`تازه‌های ${names[j]}`,at:now,until:null,demo:true}));
 d.pixora=2;
}
const ident=()=>randomUUID();
const clip=(s,n=1000)=>String(s??'').trim().slice(0,n);
const access=(d,u,o)=>u&&o&&(o.buyer===u.id||d.shops.find(s=>s.id===o.shop)?.owner===u.id);
const chatFor=(d,o)=>d.chats[o.id]??={messages:[],sent:0,open:false,reads:{}};
export const activeStory=(d,s)=> (s.demo||s.until>Date.now())&&(!s.product||d.products.some(p=>p.id===s.product&&p.status==='live'));
export function extras(d,u,shop){
 const notifications=u?d.notifications.filter(x=>x.user===u.id).slice(-120).reverse().map(({user,...x})=>x):[];
 return {stories:d.stories.filter(s=>activeStory(d,s)||s.shop===shop?.id).map(s=>({...s,active:activeStory(d,s)})),notifications,
 chatIndex:u?d.orders.filter(o=>access(d,u,o)).map(o=>{const c=d.chats[o.id];return {id:o.id,last:c?.messages.at(-1)?.at||o.at,unread:c?.messages.filter(m=>m.by!==u.id&&m.seq>(c.reads[u.id]||0)).length||0};}):[]};
}
export function notify(d,user,kind,title,url){if(!user)return;d.notifications.push({id:ident(),user,kind,title,url,at:Date.now(),read:false});if(d.notifications.length>5000)d.notifications.splice(0,250)}
export function shopMeta(b,s,must){
 if(b.logo!==undefined){must(validRef(b.logo)||b.logo==='','لوگوی نامعتبر.');s.logo=b.logo}
 if(b.type!==undefined)s.type=b.type==='person'?'person':'shop';
 if(b.publicLocation!==undefined)s.publicLocation=!!b.publicLocation;
 if(b.lat!==undefined||b.lng!==undefined){const lat=clip(b.lat,24),lng=clip(b.lng,24);must((!lat&&!lng)||(lat&&lng&&Number.isFinite(+lat)&&Number.isFinite(+lng)&&Math.abs(+lat)<=90&&Math.abs(+lng)<=180),'عرض و طول جغرافیایی معتبر وارد کنید.');s.lat=lat;s.lng=lng}
}
const validRef=s=>typeof s==='string'&&/^\/api\/media\/[a-f0-9-]{36}$/.test(s);
export function productMeta(b,p,must){
 if(b.images!==undefined){must(Array.isArray(b.images)&&b.images.length<=6&&b.images.every(validRef),'حداکثر ۶ تصویر مجاز است.');p.images=b.images;if(b.images.length)p.image=b.images[0];else if(validRef(p.image))p.image=''}
 if(b.condition!==undefined)p.condition=b.condition==='used'?'used':'new';
}
export function detailData(d,u,path,must){
 const parts=path.split('/');const id=parts.at(-1);
 if(parts[2]==='comments'){must(d.products.some(p=>p.id===id&&p.status==='live'),'محصول یافت نشد.',404);return {items:d.comments.filter(c=>c.product===id&&!c.hidden).slice(-150).reverse().map(c=>({id:c.id,body:c.body,at:c.at,name:d.users.find(x=>x.id===c.user)?.name||'کاربر',mine:c.user===u?.id,canHide:c.user===u?.id||u?.role==='admin',like:Object.values(c.votes).filter(x=>x===1).length,dislike:Object.values(c.votes).filter(x=>x===-1).length,vote:c.votes[u?.id]||0}))}}
 if(parts[2]==='chat'){const o=d.orders.find(x=>x.id===id);must(access(d,u,o),'گفت‌وگو یافت نشد.',404);const c=chatFor(d,o);return {open:c.open,sent:c.sent,seller:o.buyer!==u.id,messages:c.messages.map(m=>({...m,mine:m.by===u.id,by:undefined,seen:Object.entries(c.reads).some(([by,seq])=>by!==m.by&&seq>=m.seq)})),products:o.lines.map(l=>l.title)}}
}
export function actionExtra(d,u,shop,b,must){
 const a=b.action;
 if(a==='profileSave'){const name=clip(b.name,60);must(name,'نام را وارد کنید.');u.name=name;return {}}
 if(a==='storyCreate'){must(shop,'ابتدا فروشگاه بسازید.');const product=b.product||null;must(!product||d.products.some(p=>p.id===product&&p.shop===shop.id&&p.status==='live'),'محصول منتشرشدهٔ خودت را انتخاب کن.');must(validRef(b.image),'عکس استوری لازم است.');must(d.stories.filter(s=>s.shop===shop.id&&activeStory(d,s)&&!s.demo).length<30,'سقف استوری‌های فعال پر شده است.');const at=Date.now();d.stories.push({id:ident(),shop:shop.id,image:b.image,caption:clip(b.caption,240),product,at,until:at+86400000});return {}}
 if(a==='storyRemove'){const s=d.stories.find(s=>s.id===b.id&&s.shop===shop?.id);must(s,'استوری یافت نشد.',404);d.stories=d.stories.filter(x=>x!==s);return {}}
 if(a==='commentCreate'){must(d.products.some(p=>p.id===b.id&&p.status==='live'),'محصول یافت نشد.',404);const body=clip(b.body);must(body,'نظر خالی است.');must(d.comments.filter(c=>c.user===u.id&&c.at>Date.now()-60000).length<10,'کمی صبر کنید.',429);d.comments.push({id:ident(),product:b.id,user:u.id,body,at:Date.now(),votes:{}});return {}}
 if(a==='commentVote'||a==='commentRemove'){const c=d.comments.find(c=>c.id===b.id&&!c.hidden);must(c&&d.products.some(p=>p.id===c.product&&p.status==='live'),'نظر یافت نشد.',404);if(a==='commentRemove'){must(c.user===u.id||u.role==='admin','دسترسی ندارید.',403);c.hidden=true}else{must([-1,1].includes(b.vote),'رأی نامعتبر.');if(c.votes[u.id]===b.vote)delete c.votes[u.id];else c.votes[u.id]=b.vote}return {}}
 if(a==='notificationRead'){for(const x of d.notifications)if(x.user===u.id&&(!b.id||x.id===b.id))x.read=true;return {}}
 if(a.startsWith('chat')){const o=d.orders.find(o=>o.id===b.id);must(access(d,u,o),'گفت‌وگو یافت نشد.',404);const seller=o.buyer!==u.id, c=chatFor(d,o), other=seller?o.buyer:d.shops.find(s=>s.id===o.shop)?.owner;
 if(a==='chatRead'){c.reads[u.id]=c.sent;for(const x of d.notifications)if(x.user===u.id&&x.url===`#chat/${o.id}`)x.read=true;return {}}
 if(a==='chatUnlock'){must(seller&&c.sent>=10,'فقط فروشنده بعد از ۱۰ پیام می‌تواند گفت‌وگو را باز کند.',403);must(!c.open,'گفت‌وگو باز است.');c.open=true;notify(d,other,'chat','فروشنده گفت‌وگو را باز کرد',`#chat/${o.id}`);return {}}
 if(a==='chatSend'){must(c.open||c.sent<10,'گفت‌وگو قفل است؛ منتظر تأیید فروشنده بمانید.',409);const body=clip(b.body,2000), image=b.image||'';must(!image||validRef(image),'تصویر معتبر نیست.');must(body||image,'پیام خالی است.');must(!b.reply||c.messages.some(m=>m.id===b.reply),'پیام مرجع یافت نشد.');c.messages.push({id:ident(),seq:++c.sent,by:u.id,text:body,image,reply:b.reply||null,at:Date.now()});c.reads[u.id]=c.sent;notify(d,other,'chat','پیام تازه دربارهٔ سفارش',`#chat/${o.id}`);return {}}
 if(a==='chatEdit'||a==='chatDelete'){const m=c.messages.find(m=>m.id===b.message&&m.by===u.id&&!m.deleted);must(m,'پیام یافت نشد.',404);if(a==='chatDelete'){m.deleted=true;m.text='';m.image=''}else {const body=clip(b.body,2000);must(body||m.image,'متن لازم است.');m.text=body;m.edited=Date.now()}return {}}
 }
}
