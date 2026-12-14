<script setup>
import {ref,onMounted} from 'vue'
import {ArrowLeft,ArrowRight,CalendarDays,Menu,X,Clock3,CheckCircle,Phone,MessageCircle,Mail,ArrowUp,Camera,Send,ZoomIn} from 'lucide-vue-next'
import catalog from './catalog.json'
const sports=[
 ['بدنسازی','','شنبه و دوشنبه، ساعت ۱۸','تمرین با وزنه و یادگیری فرم صحیح حرکات برای افزایش قدرت و حجم عضلات','بزرگسالان'],
 ['بوکس','','یکشنبه و سه‌شنبه، ساعت ۱۷','تمرین تکنیک ضربه، دفاع و جابه‌جایی پاها از سطح پایه تا مسابقه','نوجوانان و بزرگسالان'],
 ['یوگا','','شنبه و چهارشنبه، ساعت ۹','ترکیب حرکات کششی و تمرین تنفس برای تقویت تعادل و انعطاف‌پذیری','بزرگسالان'],
 ['فوتبال','','دوشنبه و پنجشنبه، ساعت ۱۶','بازی گروهی و تمرین پاس، دریبل و شوت در گروه‌های سنی جداگانه','کودکان و نوجوانان'],
 ['تکواندو','مهیار مظفری','زمان تمرین با هماهنگی','برای اطلاعات بیشتر درباره کلاس تکواندو درخواست مشاوره ثبت کنید.','']]
const coaches = [
 {coach:sports[4][1], course:4},
 {coach:'محمود ابراهیمی', course:0},
 {coach:'افشین نادری', course:1},
 {coach:'پگاه فرخیان', course:2},
 {coach:'علی احمدی صفت', course:3}
]
const selectedCoach = ref('')
const track = ref(null)
const activeCoach = ref(0)

function galleryStops() {
 const rail = track.value
 const limit = rail.scrollWidth - rail.clientWidth
 const stops = Array.from(rail.children, panel =>
   Math.min(limit, Math.max(0, rail.clientWidth - panel.offsetLeft - panel.offsetWidth)))
 return [...new Set(stops)]
}
function moveCoach(step) {
 const stops = galleryStops()
 const next = (activeCoach.value + step + stops.length) % stops.length
 track.value.scrollTo({ left: -stops[next],
   behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })
}
const stopCount = ref(coaches.length)
function syncCoach() {
 const stops = galleryStops()
 stopCount.value = stops.length
 const distances = stops.map(left => Math.abs(left + track.value.scrollLeft))
 activeCoach.value = distances.indexOf(Math.min(...distances))
}
const photos = [
 {src:'/about-group.png', alt:'تمرین گروهی ورزشکاران در سالن'},
 {src:'/about-weights.png', alt:'ردیف دمبل‌ها در سالن بدنسازی'}
]
const audience = ref(0)
const paths = [
 ['شروع ورزش','از اولین بازی گروهی کودکان تا اولین جلسه تمرین بزرگسالان، با هم رشته‌ای پیدا می‌کنیم که از تمرینش لذت ببری.'],
 ['تناسب اندام','برای افزایش قدرت، انعطاف بیشتر یا برگشتن به ورزش، از هدفت و زمانی که برای تمرین داری بگو تا کلاس مناسب را پیدا کنیم.'],
 ['آمادگی مسابقه','رشته‌ات را انتخاب کرده‌ای و مسابقه در پیش داری؟ از سابقه تمرین و زمان مسابقه‌ات بگو تا برای انتخاب دوره راهنمایی‌ات کنیم.']
]
const viewer = ref(null)
const photoIndex = ref(0)
function viewPhoto(i) {
 photoIndex.value=i
 viewer.value.showModal()
}
const links={home:'تایتان',sports:'رشته‌های ورزشی',coaches:'مربیان',about:'درباره ما',contact:'تماس با ما'}
const offset=ref(0),menu=ref(false),dialog=ref(),mode=ref(''),id=ref(0),name=ref(''),phone=ref(''),busy=ref(false),error=ref(false)
const scheduleOpen=ref(false)
const sessions=[{course:0,day:'شنبه',start:'۱۸:۰۰',end:'۱۹:۰۰'},{course:1,day:'یکشنبه',start:'۱۷:۰۰',end:'۱۸:۰۰'}]
function open(type,i=-1,coach=''){
 selectedCoach.value=coach
 scheduleOpen.value=false;menu.value=false;mode.value=type;id.value=i;error.value=false
 if(!dialog.value.open)dialog.value.showModal()
}
async function submit(){
 busy.value=true;error.value=false
 try{
 const number=phone.value.replace(/[۰-۹٠-٩]/g,d=>d.charCodeAt(0)%16)
 const r=await fetch('/api/request',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name:name.value.trim(),phone:number,type:mode.value,course:sports[id.value]?.[0]||'انتخاب رشته'})})
 if(r.status!==201)throw Error()
 mode.value='درخواست شما ثبت شد';phone.value=name.value=''
 }catch{error.value=true}finally{busy.value=false}
}
onMounted(()=>{
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)e.target.classList.add('seen')}))
 document.querySelectorAll('section,footer,.signature').forEach(el=>observer.observe(el))
 const resize = new ResizeObserver(syncCoach)
 resize.observe(track.value)
})
</script>
<template>
<main id="home" @keydown.esc="scheduleOpen=false;menu=false" @click="scheduleOpen=false">
 <img class="photo" src="/gym.jpg" alt="">
 <header class="flex items-center justify-between">
 <a href="#home" class="brand flex items-center gap-2"><span><img src="/logo.png" alt=""></span><strong dir="ltr">TITAN<small>ACADEMY</small></strong></a>
 <nav :class="{shown:menu}"><a v-for="(label,key) in links" :href="'#'+key" @click="menu=false">{{label}}</a></nav>
 <div class="actions flex items-center gap-3">
 <button class="lg:hidden" aria-label="منو" @click="menu=!menu"><component :is="menu?X:Menu"/></button>
 <div class="compact"><button class="calendar" aria-label="برنامه تمرین تایتان" aria-controls="sessions" :aria-expanded="scheduleOpen" @click.stop="menu=false;scheduleOpen=!scheduleOpen"><CalendarDays :size="21"/></button>
 <button @click="open('پیش‌ثبت‌نام')"><span>ثبت‌نام</span></button></div></div>
 </header>
 <aside v-if="scheduleOpen" id="sessions" class="schedule" @click.stop>
   <div class="flex items-center gap-2"><CalendarDays :size="18"/> برنامه تمرین تایتان</div>
   <button v-for="s in sessions" @click="open('معرفی دوره',s.course)">
    <strong class="flex justify-between">{{s.day}}<span>{{sports[s.course][0]}}</span></strong>
    <div class="flex items-center justify-between mt-2">
     <span><small>شروع</small>{{s.start}}</span>
     <b class="flex items-center gap-1"><Clock3 :size="13"/>۱ ساعت</b>
     <span><small>پایان</small>{{s.end}}</span>
    </div>
   </button>
 </aside>
 <article>
 <small dir="ltr">UNLEASH YOUR POWER</small>
 <h1>آکادمی ورزشی <em>تایتان</em></h1>
 <p><bdi dir="ltr">TITAN ACADEMY</bdi>، یک آکادمی ورزشی چندرشته‌ای با رویکردی حرفه‌ای، مدرن و توسعه‌پذیر می‌باشد.</p>
 </article>
 <button class="members" @click="open('پیش‌ثبت‌نام')"><span>عضویت در <strong>تایتان</strong><br>به جمع ما بپیوندید</span><span class="flex" aria-hidden="true"><i v-for="n in 4"></i></span></button>
</main>
<section id="sports">
<div class="flex items-end justify-between"><div><small>دوره‌های تایتان</small><h2>رشته‌های ورزشی</h2></div>
<div class="flex gap-2"><button aria-label="رشته قبلی" @click="offset=(offset+3)%4"><ArrowRight/></button><button aria-label="رشته بعدی" @click="offset=(offset+1)%4"><ArrowLeft/></button></div></div>
<div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8" :key="offset">
<button class="card" v-for="i in [0,1,2,3].map(x=>(x+offset)%4)" @click="open('معرفی دوره',i)"><img :src="'/'+i+'.jpg'" alt=""><strong>{{sports[i][0]}}</strong></button>
</div></section>
<section id="coaches" aria-labelledby="coach-title">
 <div class="roster-head">
  <h2 id="coach-title">مربیان آکادمی</h2>
  <div class="rail-controls">
   <button aria-label="مربی قبلی" @click="moveCoach(-1)"><ArrowRight :size="19"/></button>
   <button aria-label="مربی بعدی" @click="moveCoach(1)"><ArrowLeft :size="19"/></button>
  </div>
  <div class="roster-mark" dir="ltr" aria-hidden="true"><i></i><i></i><i></i> COACHES</div>
 </div>
 <div class="coach-track" ref="track" @scroll.passive="syncCoach">
  <button v-for="({coach,course},i) in coaches" :key="coach" aria-haspopup="dialog"
   class="coach-tile" :style="{'--index':i}" @click="open('معرفی دوره',course,coach)">
   <img :src="'/discipline-'+i+'.jpg'" alt="" width="344" height="887" loading="lazy">
   <span class="coach-number" aria-hidden="true" dir="ltr">0{{i+1}}</span>
   
   <span class="coach-info">
    <span>مربی {{sports[course][0]}}</span>
    <strong>{{coach}}</strong>
    <span class="coach-action">معرفی دوره <ArrowLeft :size="16"/></span>
   </span>
  </button>
 </div>
 <div class="track-meter" aria-hidden="true"><i :style="{width:100/stopCount+'%',transform:'translateX('+ -100*activeCoach +'%)'}"></i></div>
</section>
<section id="about" aria-labelledby="about-title">
 <div class="about-art">
  <div class="outline-titan" dir="ltr" aria-hidden="true">TITAN</div>
  <button v-for="(photo,i) in photos" :key="photo.src" class="about-photo"
    :aria-label="'بزرگ‌نمایی تصویر ' + photo.alt" @click="viewPhoto(i)">
   <img :src="photo.src" :alt="photo.alt" loading="lazy">
   <span><ZoomIn :size="20"/></span>
  </button>
  <div class="seal" aria-hidden="true" dir="ltr">
   <svg viewBox="0 0 120 120">
    <defs><path id="orbit" d="M60,60 m-46,0 a46,46 0 1,1 92,0 a46,46 0 1,1 -92,0"/></defs>
    <text><textPath href="#orbit" textLength="288">TITAN ACADEMY • UNLEASH YOUR POWER • </textPath></text>
   </svg>
   <div><img src="/logo.png" alt=""></div>
  </div>
 </div>
 <div class="about-copy">
  <h3>اینجا آکادمی ورزشی تایتان است.</h3>
  <h2 id="about-title">ورزش، بخشی از<br><em>زندگی هر روز تو</em></h2>
  <div class="goal-options" role="group" aria-label="هدف از تمرین">
   <button v-for="([label],i) in paths" :key="label" :aria-pressed="audience===i" @click="audience=i">{{label}}</button>
  </div>
  <div class="goal-description" aria-live="polite"><p :key="audience">{{paths[audience][1]}}</p></div>
  <button class="gold" @click="open('مشاوره رایگان')"><MessageCircle :size="20"/>مشاوره رایگان</button>
 </div>
 <div class="sports-band" aria-hidden="true" dir="ltr">
  <div v-for="copy in 2" :key="copy">
   <template v-for="label in ['TITAN ACADEMY','تکواندو','بدنسازی','بوکس','یوگا','فوتبال','UNLEASH YOUR POWER']" :key="label">
    <i></i><b :dir="/[A-Z]/.test(label)?'ltr':'rtl'">{{label}}</b>
   </template>
  </div>
 </div>
</section>
<dialog class="photo-viewer" ref="viewer" @click.self="viewer.close()" :aria-label="photos[photoIndex].alt">
 <button autofocus aria-label="بستن تصویر" @click="viewer.close()"><X/></button>
 <img :src="photos[photoIndex].src" :alt="photos[photoIndex].alt" loading="lazy">
</dialog>
<template v-for="(label,key) in {products:'فروشگاه',events:'رویدادها'}">
<section v-if="catalog[key].length"><h2>{{label}}</h2><a class="row" v-for="item in catalog[key]" :href="item.url"><strong>{{item.title}}</strong>{{item.description}}</a></section>
</template>
<footer id="contact" aria-labelledby="contact-title">
 <div class="contact-head">
  <h2 id="contact-title">تماس با <em>تایتان</em></h2>
  <a class="to-top" href="#home">بازگشت به بالا <span><ArrowUp :size="20"/></span></a>
 </div>
 <address class="contact-grid">
  <div class="phones">
   <h3><Phone :size="19"/>شماره‌های تماس</h3>
   <a dir="ltr" href="tel:+981332133000">۰۱۳۳۲۱۳۳۰۰۰</a>
   <a dir="ltr" href="tel:+981332114500">۰۱۳۳۲۱۱۴۵۰۰</a>
   <a dir="ltr" href="tel:+989111363721">۰۹۱۱۱۳۶۳۷۲۱</a>
  </div>
  <div class="socials">
   <h3>شبکه‌های اجتماعی</h3>
   <a href="https://wa.me/989120803521" target="_blank" rel="noopener noreferrer"><MessageCircle/>واتس‌اپ <bdi dir="ltr">۰۹۱۲۰۸۰۳۵۲۱</bdi></a>
   <a href="https://t.me/titanacademyclub" target="_blank" rel="noopener noreferrer"><Send/>تلگرام <bdi dir="ltr">@titanacademyclub</bdi></a>
   <a href="https://www.instagram.com/titanacademyclub/" target="_blank" rel="noopener noreferrer"><Camera/>اینستاگرام <bdi dir="ltr">@titanacademyclub</bdi></a>
  </div>
  <div class="email">
   <h3><Mail :size="19"/>ایمیل</h3>
   <a dir="ltr" href="mailto:www.titantraningacademy@gmail.com">www.titantraningacademy@gmail.com</a>
  </div>
 </address>
 <div class="signature" dir="ltr">
  <img src="/logo.png" width="100" alt="نشان تایتان">
  <div>
   <svg viewBox="0 0 1060 97" role="img" aria-label="Titan Academy">
    <defs>
     <linearGradient id="metal">
      <stop stop-color="#b58c28"/><stop offset=".48" stop-color="#f6db86"/><stop offset="1" stop-color="#c59a32"/>
     </linearGradient>
     <linearGradient id="gleam">
      <stop stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/>
     </linearGradient>
     <clipPath id="wordmark"><text x="0" y="88" textLength="1060" lengthAdjust="spacingAndGlyphs">TITAN ACADEMY</text></clipPath>
    </defs>
    <g clip-path="url(#wordmark)">
     <rect width="1060" height="97" fill="url(#metal)"/>
     <rect class="gleam" width="180" height="97" fill="url(#gleam)"/>
    </g>
   </svg>
   <p>UNLEASH YOUR POWER</p>
  </div>
 </div>
 <div class="site-credit">
  <a href="https://aotcompany.ir/" target="_blank" rel="noopener noreferrer">طراحی و توسعه توسط آینده سازان اورنگ تتیس</a>
 </div>
</footer>
<dialog ref="dialog" @click.self="!busy&&dialog.close()" @cancel="busy&&$event.preventDefault()">
<div class="p-7"><button aria-label="بستن" :disabled="busy" @click="dialog.close()"><X/></button>
<h3>{{mode==='معرفی دوره'?sports[id][0]:mode}}</h3>
<div v-if="mode==='معرفی دوره'" class="grid gap-4 leading-8"><p>{{sports[id][3]}}</p>
 <p v-if="selectedCoach">مربی {{selectedCoach}}</p>
 <p v-if="sports[id][4]">{{sports[id][4]}}</p>
 <p>{{selectedCoach ? 'زمان تمرین با هماهنگی' : sports[id][2]}}</p>
 <button class="gold" @click="open('پیش‌ثبت‌نام',id)">پیش‌ثبت‌نام <ArrowLeft/></button></div>
<CheckCircle v-else-if="mode.includes('ثبت شد')" class="mx-auto text-green-700" :size="48"/>
<form v-else class="grid gap-4" @submit.prevent="submit">
<label>نام و نام خانوادگی<input v-model="name" required minlength="2" maxlength="80"></label>
<label>شماره همراه<input v-model.trim="phone" type="tel" dir="ltr" placeholder="09123456789" required pattern="[0۰٠][9۹٩][0-9۰-۹٠-٩]{9}"></label>
<label>رشته ورزشی<select v-model="id"><option :value="-1">نیاز به راهنمایی دارم</option><option v-for="(s,i) in sports" :value="i">{{s[0]}}</option></select></label>
<p class="text-sm">با ثبت درخواست، با تماس آکادمی برای هماهنگی موافقت می‌کنم.</p>
<p v-if="error" role="alert">ثبت نشد. اطلاعات و اتصال را بررسی کنید.</p>
<button :disabled="busy" class="gold">{{busy?'در حال ثبت…':'ثبت درخواست'}}</button></form></div></dialog>
</template>

