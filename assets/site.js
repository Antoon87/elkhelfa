// ===== عدّل هنا =====
  const WHATSAPP_NUMBER = "201285609419";
  const FACEBOOK_URL   = "https://www.facebook.com/profile.php?id=61587529509388";
  const YOUTUBE_URL    = "https://www.youtube.com/@antoonadel9102";
  // ====================
  const wa = "https://wa.me/" + WHATSAPP_NUMBER;
  const $ = id => document.getElementById(id);
  if($("yr")) $("yr").textContent = new Date().getFullYear();
  for (const id of ["fbLink","fbDirect","fbFollow"]) if($(id)) $(id).href = FACEBOOK_URL;
  if($("ytLink")) $("ytLink").href = YOUTUBE_URL;
  if($("fbFeed")) $("fbFeed").src = "https://www.facebook.com/plugins/page.php?href=" + encodeURIComponent(FACEBOOK_URL) + "&tabs=&width=500&height=130&small_header=false&adapt_container_width=true&hide_cover=false&show_facepile=false&locale=ar_AR";
  for (const id of ["waLink","waDirect"]) if($(id)) $(id).href = wa;


  // ================= الفيديوهات =================
  // أضف كل فيديو هنا: { title: "العنوان", url: "اللينك" }
  // يقبل لينكات YouTube و Facebook و Instagram و TikTok، أو ملف داخل فولدر videos مثل "videos/lecture1.mp4"
  const VIDEOS = [
    { title: "سمات مرحلة الطفولة المتأخرة", url: "https://www.youtube.com/watch?v=cpebz-css50" },
    { title: "احذر أن تستخدم هذا الأسلوب مع أطفالك", url: "https://www.youtube.com/watch?v=XgTPHmVHKFk" },
    { title: "ما هو التحرش الجنسي؟", url: "https://www.youtube.com/watch?v=W2TYOJd4yQU" },
    { title: "أعراض التحرش الجنسي: الخوف والقلق وأعراض أخرى", url: "https://www.youtube.com/watch?v=Unc9uJa8PMc" },
    { title: "سبونج بوب مش تمام", url: "https://www.youtube.com/watch?v=2Cimz2p60jI" },
    { title: "مذاكرة ليلة الامتحان", url: "https://www.youtube.com/watch?v=AisVy8Y3YVI" },
    { title: "الثانوية العامة: حلم أم كابوس؟", url: "https://www.youtube.com/watch?v=zSXbHDFOP0g" },
    { title: "ما الفرق بين الانتماء والتعصب؟", url: "https://www.youtube.com/watch?v=snRCJhUvZ7w" },
  ];

  // ================= المكتبة =================
  // kind: "محاضرة مكتوبة" أو "استبيان"
  // online: لينك الاستبيان لو بيتحل أونلاين (اختياري)
  const PRODUCTS = [
    { title: "الأم ليست آلة", kind: "محاضرة مكتوبة", for: "للأمهات",
      desc: "لقاء عن إنهاك الأمهات: لماذا ينفد صبر الأم، وكيف ينعكس ذلك على الأبناء، وكيف تستعيد طاقتها دون شعور بالذنب.",
      summary: ["علامات «البطارية الفارغة»: العصبية السريعة، والبكاء دون سبب، والنوم الذي لا يريح.",
                "الأبناء مرآة أمهم: التوتر ينتقل إليهم قبل الكلام، والطفل يحتاج «أمًّا جيدة بما يكفي» لا أمًّا كاملة (وينيكوت).",
                "أربعة مصادر لإعادة الشحن: الروح، والجسد، والناس، وما تحبينه، مع التحذير من «الشواحن المزيفة».",
                "خطوة عملية للأسبوع: ربع ساعة لكِ كل يوم."] },
    { title: "مين قالك إنك كده؟", kind: "محاضرة مكتوبة", for: "للشباب والخريجين",
      desc: "كيف تتكوّن صورتنا عن أنفسنا، ولماذا تكون مشوّهة أحيانًا، وأدوات عملية لتصحيحها.",
      summary: ["صورتي عن نفسي ناقصة بطبيعتها: نافذة جوهاري، والفجوة بين الذات الحقيقية والمثالية عند كارل روجرز.",
                "أربع مرايا مشروخة تشكّل الصورة: نظرة الناس، والحب المشروط، والمعتقدات القديمة، والمقارنة.",
                "تمرين «حقيقة أم تفسير؟» للتمييز بين ما حدث وما نقوله عن أنفسنا.",
                "أدوات للتغيير: التعاطف مع الذات، ومحاكمة الفكرة، وعقلية النمو، وبناء الثقة بالنجاحات الصغيرة."] },
    { title: "إكرام الأب والأم", kind: "ورشة عمل", for: "للمربّين والشباب",
      desc: "ورشة تفاعلية عن معنى احترام الوالدين، والفرق بين الإكرام والطاعة العمياء وقبول الأذى.",
      summary: ["«محكمة الأسباب»: لماذا نحترم آباءنا فعلًا؟ ولماذا لا تصلح بعض الأسباب أساسًا؟",
                "الإكرام يعني أن تعطي للشخص وزنًا في حياتك، لا أن توافقه في كل شيء.",
                "بين الذوبان في الأهل والقطع العاطفي معهم (موراي بوين) يوجد طريق ثالث.",
                "يمكنك أن تضع حدودًا لأبيك، دون أن تنزع عنه كرامته."] },
    { title: "البداية الجديدة: سيزيف أم بطرس؟", kind: "محاضرة مكتوبة", for: "للشباب",
      desc: "لماذا تفشل أغلب البدايات الجديدة؟ محاضرة تبني فكرة التغيير خطوة بخطوة عبر معضلات فلسفية من الحياة اليومية.",
      summary: ["البداية ليست هي التغيير، والتغيير بناء لا لحظة.",
                "سفينة ثيسيوس: كيف أنمو دون أن أفقد نفسي؟",
                "الماضي: أرميه، أم أخبّئه، أم أشفيه؟",
                "الإرادة أم العادة؟ والناس من حولي: هل يدعمون نموّي أم يعطّلونه؟"] },
    { title: "سمات المراحل العمرية", kind: "ورشة عمل", for: "للمعلمين والمربّين وأولياء الأمور",
      desc: "كيف نفهم الطفل في ضوء مرحلته العمرية، من الحضانة حتى الشباب، ونكيّف أسلوبنا معه.",
      summary: ["النمو العقلي في كل مرحلة كما وصفه جان بياجيه.",
                "النمو النفسي والاجتماعي وأزمات كل مرحلة عند إريك إريكسون.",
                "احتياجات كل سن وانعكاسها على طريقة التعليم والتعامل.",
                "ورشة: الموقف نفسه (طفل يكذب مثلًا) كيف نفهمه ونتعامل معه في كل مرحلة؟"] },
    { title: "تعديل السلوك", kind: "ورشة عمل", for: "للمعلمين والمربّين وأولياء الأمور",
      desc: "التعامل مع السلوك الصعب بخطة واضحة بدل ردود الأفعال.",
      summary: ["السلوك مُتعلَّم، ولذلك يمكن تعديله.",
                "التعزيز والإطفاء، وحدود العقاب (سكنر)، والتعلّم بالملاحظة (باندورا): المربّي قدوة.",
                "الفرق بين السلوك المزعج والمشكلة السلوكية ومؤشر الخطر، ومتى نلجأ لمتخصص.",
                "ورشة: تحليل المواقف بنموذج ABC، وتصميم خطة لطفل يعطّل الفصل."] },
    { title: "الحدود وحماية الأطفال", kind: "ورشة عمل", for: "للمعلمين والمربّين",
      desc: "كيف يضع المربّي حدودًا صحية تحميه وتحمي الأطفال، دون أن يفقد قربه منهم.",
      summary: ["معنى الحدود وأنواعها: جسدية، وعاطفية، وزمنية، ورقمية.",
                "حدود المربّي مع الطفل: الرسائل الخاصة، واللمس، والأسرار، والمواعيد.",
                "مبادئ حماية الأطفال (Safeguarding) داخل المؤسسات التعليمية.",
                "ورشة: مواقف «هل هذا حدّ أم لا؟»، وتدريب على قول «لا» دون شعور بالذنب."] },
    { title: "الصدمات عند الأطفال", kind: "ورشة عمل", for: "للمعلمين والمربّين",
      desc: "كيف نتعرّف على الطفل المتألم ونسانده بأمان، ومتى نحيله إلى متخصص.",
      summary: ["ما الصدمة، وأنواعها: الفقد، والحوادث، والتنمّر، والطلاق، والإساءة.",
                "علامات الصدمة حسب السن.",
                "دور المربّي: أن يوفّر الأمان ويستمع، دون ضغط على الطفل ليتكلم ودون تحقيق.",
                "المربّي ليس معالجًا: متى نحيل الحالة وكيف، ورعاية المربّي لنفسه."] },
    { title: "كيف تكتشف نفسك والآخرين", kind: "ورشة عمل", for: "للمربّين والشباب",
      desc: "أن تعرف نفسك بصدق، وتقرأ الاحتياج الذي يكمن وراء سلوك الآخرين.",
      summary: ["نافذة جوهاري: ما أعرفه عن نفسي، وما يراه الناس ولا أراه.",
                "أنماط الشخصية ببساطة، مع التحذير من تصنيف الناس.",
                "قراءة الاحتياج الكامن وراء السلوك.",
                "تمرين «خط الحياة»: أهم المحطات التي شكّلتك."] },
    { title: "الشخصية السوية", kind: "ورشة عمل", for: "للمربّين والشباب",
      desc: "ما معالم النضج النفسي؟ وكيف نراها في أنفسنا وفي أبنائنا؟",
      summary: ["معايير السواء، وأنه لا يوجد إنسان كامل.",
                "سمات الشخصية السوية: تقبّل الذات، والعلاقات الصحية، وتحمّل الإحباط، والمرونة (ماسلو وروجرز).",
                "علامات تستدعي الانتباه.",
                "ورشة: تقييم ذاتي مبسّط."] },
    { title: "الإصغاء الفعّال", kind: "ورشة عمل", for: "للمربّين وأولياء الأمور",
      desc: "كيف تسمع الطفل أو الشاب فعلًا، فيشعر بالأمان ويتكلم.",
      summary: ["الفرق بين التعامل مع المجموعة والتعامل مع كل فرد على حدة.",
                "مراحل العلاقة: تعارف، ثم ثقة، ثم إرشاد.",
                "التعاطف والتقبّل غير المشروط عند كارل روجرز، والسرية وحدودها.",
                "تمرين: «استمع ثلاث دقائق دون أن تنصح»."] },
    { title: "اكتشف فرصتك في سوق العمل", kind: "محاضرة مكتوبة", for: "للشباب والخريجين",
      desc: "ما لا يقوله لك أحد عن أول خطوة في سوق العمل: السيرة الذاتية، والمقابلة، واختيار الفرصة.",
      summary: ["السيرة الذاتية إعلان عنك، ومسؤول التوظيف يشتري ولا يقرأ.",
                "المقابلة ليست امتحانًا، بل تفاوض بين طرفين.",
                "ثلاث علامات للنصب في إعلانات التوظيف.",
                "أول وظيفة ليست آخر وظيفة، والمهارات القابلة للنقل هي ما يبقى معك."] },
  ];

  function videoEmbed(url){
    let m;
    if((m=url.match(/(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/)))
      return `<div class="vframe${/shorts/.test(url)?' tall':''}"><iframe src="https://www.youtube-nocookie.com/embed/${m[1]}" loading="lazy" allowfullscreen title="فيديو"></iframe></div>`;
    if(/facebook\.com|fb\.watch/.test(url))
      return `<div class="vframe"><iframe src="https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(url)}&show_text=false" loading="lazy" allowfullscreen title="فيديو"></iframe></div>`;
    if((m=url.match(/tiktok\.com\/.*video\/(\d+)/)))
      return `<div class="vframe tall"><iframe src="https://www.tiktok.com/embed/v2/${m[1]}" loading="lazy" allowfullscreen title="فيديو"></iframe></div>`;
    if((m=url.match(/instagram\.com\/(?:reel|p)\/([\w-]+)/)))
      return `<div class="vframe tall"><iframe src="https://www.instagram.com/p/${m[1]}/embed" loading="lazy" title="فيديو"></iframe></div>`;
    if(/\.(mp4|webm|mov)$/i.test(url))
      return `<div class="vframe"><video src="${url}" controls preload="metadata"></video></div>`;
    return `<a class="vlink" href="${url}" target="_blank" rel="noopener">شاهد الفيديو</a>`;
  }
  const esc = t => String(t||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
  function showSection(id,on){
    if($(id)) $(id).hidden=!on;
    document.querySelectorAll(`[data-sec="${id}"]`).forEach(a=>a.parentElement.hidden=!on);
  }
  showSection("videos",VIDEOS.length>0);
  if($("vgrid")) $("vgrid").innerHTML = VIDEOS.map(v=>`<article class="vcard">${videoEmbed(v.url)}<h3>${esc(v.title)}</h3></article>`).join("");

  showSection("store",PRODUCTS.length>0);
  function renderProducts(kind){
    if(!$("pgrid")) return;
    $("pgrid").innerHTML = PRODUCTS.filter(p=>!kind||p.kind===kind).map(p=>{
      const msg = encodeURIComponent(`أريد الحصول على النسخة الكاملة: ${p.title} (${p.kind}) - من موقع الخلفة واللي بيخلفوها`);
      return `<article class="prod"><img class="pico" src="img/i-${p.kind==='ورشة عمل'?'puzzle':'book'}.webp" alt="" width="270" height="270" loading="lazy"><span class="kind">${esc(p.kind)}${p.for?" · "+esc(p.for):""}</span><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
        ${p.summary?`<details><summary>اقرأ الملخص مجانًا</summary><ul>${p.summary.map(x=>`<li>${esc(x)}</li>`).join("")}</ul></details>`:""}
        <div class="acts"><a class="btn btn-sun" href="${wa}?text=${msg}" target="_blank" rel="noopener">اطلب النسخة الكاملة</a>
        ${p.online?`<a class="btn btn-soft" href="${esc(p.online)}" target="_blank" rel="noopener">حلّ الاستبيان أونلاين</a>`:""}</div></article>`;
    }).join("");
  }
  const kinds=[...new Set(PRODUCTS.map(p=>p.kind))];
  if(kinds.length>1 && $("filters")){
    const f=document.getElementById("filters");
    f.innerHTML=["الكل",...kinds].map((k,i)=>`<button class="tab" aria-pressed="${i===0}" data-k="${i?esc(k):""}">${esc(k)}</button>`).join("");
    f.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
      f.querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));renderProducts(b.dataset.k);});
  }
  renderProducts("");

  // التبويبات
  const tabs=[...document.querySelectorAll('[role=tab]')];
  function select(t){
    tabs.forEach(x=>{const on=x===t;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;document.getElementById(x.getAttribute('aria-controls')).hidden=!on;});
    t.focus();
  }
  tabs.forEach((t,i)=>{
    t.addEventListener('click',()=>select(t));
    t.addEventListener('keydown',e=>{
      if(e.key==='ArrowLeft') select(tabs[(i+1)%tabs.length]);
      if(e.key==='ArrowRight') select(tabs[(i-1+tabs.length)%tabs.length]);
    });
  });

  // زر العرض المجاني يختار الشكل في الفورم
  const fq=new URLSearchParams(location.search).get('format'); if(fq && $('format')) $('format').value=fq;

  if($("bookingForm")) $("bookingForm").addEventListener("submit", e => {
    e.preventDefault();
    const v = id => document.getElementById(id).value.trim();
    const lines = [
      "طلب حجز - الخلفة واللي بيخلفوها",
      "الاسم: " + v("name"),
      v("org") && "المؤسسة: " + v("org"),
      "نوع الجهة: " + v("type"),
      "الشكل المطلوب: " + v("format"),
      v("city") && "المنطقة: " + v("city"),
      v("count") && "عدد الحضور: " + v("count"),
      v("notes") && "ملاحظات: " + v("notes")
    ].filter(Boolean);
    window.open(wa + "?text=" + encodeURIComponent(lines.join("\n")), "_blank");
  });

  // ===== كروت المواضيع 3D =====
  (function(){
    const stage=document.getElementById('tStage'); if(!stage) return;
    const cards=[...stage.children], n=cards.length, dots=document.getElementById('tDots');
    let cur=0;
    cards.forEach(()=>dots.appendChild(document.createElement('i')));
    function render(){
      const w=window.innerWidth<700?150:250;
      cards.forEach((c,i)=>{
        let d=i-cur; if(d>n/2) d-=n; if(d<-n/2) d+=n;
        const a=Math.abs(d);
        // RTL: التالي يظهر على الشمال
        c.style.transform=`translateX(${-d*w}px) translateZ(${-a*140}px) rotateY(${d*-18}deg) scale(${a?0.86:1})`;
        c.style.opacity=a>2?0:(a?0.55:1);
        c.style.zIndex=10-a;
        c.style.pointerEvents=a>2?'none':'auto';
        c.classList.toggle('on',a===0);
        c.setAttribute('aria-hidden',a?'true':'false');
        c.querySelector('a').tabIndex=a?-1:0;
      });
      [...dots.children].forEach((d,i)=>d.classList.toggle('on',i===cur));
    }
    const go=k=>{cur=(k+n)%n;render();};
    document.getElementById('tNext').onclick=()=>go(cur+1);
    document.getElementById('tPrev').onclick=()=>go(cur-1);
    cards.forEach((c,i)=>c.addEventListener('click',e=>{if(i!==cur){e.preventDefault();go(i);}}));
    let x0=null; stage.addEventListener('touchstart',e=>x0=e.touches[0].clientX,{passive:true});
    stage.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));x0=null;});
    window.addEventListener('resize',render); render();
  })();
