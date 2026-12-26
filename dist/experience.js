/* Store discovery, checkout and assistant experience.
   The demonstration never sends orders, messages, or personal data to a server. */
const CATEGORY_COPY = {
 phones:"آيفون وسامسونج بتشكيلات متعددة",
 power:"شواحن سريعة وباور بانك وقواعد شحن",
 cases:"كفرات مغناطيسية وحماية للصدمات",
 audio:"سماعات لاسلكية وسماعات رأس",
 watch:"ساعات ذكية بتصاميم عملية",
 accessories:"كوابل وإكسسوارات للاستخدام اليومي"
};
function categoryPage(){
 return `<div class="shell page-enter category-page">${breadcrumbs(["الأقسام"])}
 <section class="category-heading"><div><h1>استكشف الأقسام</h1><p>كل ما تحتاجه لجهازك، من الاختيار الأول إلى أدق التفاصيل.</p></div><a class="btn btn-outline" href="#catalog/all">${icon("grid")} جميع المنتجات</a></section>
 <div class="category-showcase">${C.map(c=>{const desc=CATEGORY_COPY[c.id],items=P.filter(p=>p.category===c.id), count=items.length, countText=count===1?"منتج واحد":count===2?"منتجان":count+" منتجات";return `<a class="collection-card collection-${c.id}" href="#catalog/${c.id}" style="--card-order:${C.indexOf(c)}"><div class="collection-info"><div class="collection-title"><div class="collection-icon">${icon(c.icon)}</div><div><h2>${c.name}</h2><p>${desc}</p></div></div><div class="collection-meta"><span class="collection-count">${countText}</span><span class="collection-price">من <bdi>${priceFmt(Math.min(...items.map(p=>p.price)))}</bdi></span></div><span class="collection-cta">استكشف القسم <span>${icon("left")}</span></span></div><div class="collection-art">${tile(c.tile)}${c.id==="phones"?tile(11,"secondary-tile"):c.id==="power"?tile(5,"secondary-tile"):''}</div></a>`}).join("")}</div>
 <section class="category-help"><div class="category-help-icon">${icon("sparkles")}</div><div><h2>غير متأكد من اختيارك؟</h2><p>اسأل مساعد التسوق عن الفروقات، الخيارات والأسعار.</p></div><button class="btn btn-primary" data-action="assistant">ابدأ المحادثة</button></section>
 <section class="section">${sectionHead("عروض تستحق الاكتشاف","منتجات مختارة بأسعار خاصة.","offers")}${grid(P.filter(p=>p.old).sort((a,b)=>(b.old-b.price)/b.old-(a.old-a.price)/a.old).slice(0,4))}</section></div>`;
}
const FAQ_ITEMS=[
 ["كيف أجد منتجاً مناسباً لجهازي؟","ادخل إلى القسم المناسب، ثم اختر الطراز أو السعة أو اللون من صفحة المنتج. ويمكنك استخدام مساعد التسوق لتضييق الخيارات."],
 ["هل الأسعار المعروضة نهائية؟","الأسعار والمخزون في هذه النسخة تجريبية بالدولار الأمريكي، وتُعتمد الأسعار النهائية عند إطلاق المتجر."],
 ["ما خيارات الاستلام؟","يعرض النموذج خيار التوصيل إلى عنوانك مقابل رسوم تجريبية بقيمة 5 دولارات، أو الاستلام من المحل دون رسوم."],
 ["هل يمكنني الدفع عبر الموقع الآن؟","لا. إتمام الطلب وطرق الدفع معروضة لتجربة الاستخدام فقط، ولا يطلب الموقع معلومات بنكية أو يدفع مبالغ حقيقية."],
 ["كيف أستخدم رمز الخصم؟","أضف منتجاتك للسلة ثم ادخل رمز EMAD10 في ملخص الطلب للحصول على خصم تجريبي بنسبة 10%."],
 ["هل يمكن حفظ المنتجات؟","نعم، اضغط رمز القلب بجانب أي منتج ثم افتح المفضلة. تحفظ اختياراتك محلياً على جهازك."]
];
const INFO_PAGES={about:"من نحن",help:"الأسئلة الشائعة",shipping:"التوصيل والاستلام",privacy:"الخصوصية وسياسة الطلب",contact:"تواصل معنا"};
function infoPage(page){
 const title=INFO_PAGES[page]; let content='';
 if(page==="about")content=`<section class="about-hero"><div class="about-copy"><img src="assets/logo.webp" alt="عماد ستور" class="about-logo"><h1>تقنية أفضل.<br><span>تجربة أقرب إليك.</span></h1><p>عماد ستور، وجهتك لاكتشاف الجوالات والإلكترونيات والإكسسوارات التي تناسب أسلوبك. نهدف إلى جعل الاختيار بسيطاً، واضحاً وممتعاً من أول زيارة إلى استلام طلبك.</p><a href="#categories" class="btn btn-primary">اكتشف تشكيلتنا</a></div><div class="about-image"></div></section>
 <section class="section">${sectionHead("ما الذي يميز التجربة؟","") }<div class="value-grid">${[["shield","اختيار واضح","تفاصيل ومواصفات تساعدك على فهم المنتج قبل شرائه."],["grid","تشكيلة متكاملة","من الجوالات إلى الشحن والحماية والإكسسوارات."],["headset","مساعدة في الاختيار","مساعد تسوق يقدم اقتراحات من تشكيلتنا."],["truck","تسوق مريح","تجربة منظمة لاختيار الاستلام والدفع ومراجعة الطلب."]].map(([ic,h,t])=>`<article class="value-card"><div class="collection-icon">${icon(ic)}</div><h3>${h}</h3><p>${t}</p></article>`).join("")}</div></section><section class="info-banner section"><span class="info-icon">${icon("info")}</span><div><h2>تصور عماد ستور القادم</h2><p>هذه نسخة أولية تتيح تجربة شكل المتجر ومسار التسوق. تفاصيل العلامة التجارية والخدمات النهائية تُعتمد عند الإطلاق.</p></div><a href="#contact" class="btn btn-primary">تواصل معنا</a></section>`;
 if(page==="help")content=`<section class="support-heading"><span class="support-icon">${icon("headset")}</span><h1>كيف يمكننا مساعدتك؟</h1><p>إجابات سريعة عن المنتجات والتسوق والطلب.</p></section><div class="faq-layout"><div class="faq-list">${FAQ_ITEMS.map(([q,a])=>`<details><summary>${q}<span>${icon("plus")}</span></summary><p>${a}</p></details>`).join("")}</div><aside class="support-side"><span class="support-icon">${icon("sparkles")}</span><h2>لديك سؤال آخر؟</h2><p>تحدث مع مساعد التسوق لتكتشف المنتجات المناسبة لك.</p><button class="btn btn-primary btn-block" data-action="assistant">اسأل المساعد</button><a href="#contact" class="btn btn-outline btn-block">تواصل معنا</a></aside></div>`;
 if(page==="shipping")content=`<section class="support-heading"><span class="support-icon">${icon("truck")}</span><h1>خيارات التوصيل والاستلام</h1><p>اختر الطريقة التي تناسبك خلال إتمام الطلب التجريبي.</p></section><div class="value-grid shipping-grid"><article class="value-card"><div class="collection-icon">${icon("truck")}</div><h2>التوصيل إلى العنوان</h2><p>حدد المدينة والمنطقة والعنوان خلال الطلب. رسوم التوصيل في النموذج 5 دولارات.</p><span class="policy-price">$5</span></article><article class="value-card"><div class="collection-icon">${icon("box")}</div><h2>الاستلام من المحل</h2><p>اختر الاستلام بنفسك دون إدخال عنوان توصيل. موقع المحل ومواعيده يُعتمدان عند الإطلاق.</p><span class="policy-price">مجاني</span></article></div><div class="policy-block"><h2>ماذا يحدث بعد الطلب؟</h2><p>تظهر لك مراجعة نهائية ثم رقم طلب تجريبي. لا يتم إرسال الطلب فعلياً أو جدولة توصيل حقيقي في هذه النسخة.</p><a class="btn btn-primary" href="#categories">تسوّق المنتجات</a></div>`;
 if(page==="privacy")content=`<section class="support-heading"><span class="support-icon">${icon("shield")}</span><h1>الخصوصية وسياسة الطلب</h1><p>معلومات واضحة عن استخدام هذه النسخة التوضيحية.</p></section><div class="policy-block"><h2>البيانات</h2><p>تُحفظ السلة والمفضلة والمظهر محلياً في متصفحك. بيانات إتمام الطلب والمحادثات التجريبية لا ترسل إلى خادم المتجر؛ استخدم بيانات وهمية في النموذج.</p><h2>الأسعار والدفع</h2><p>جميع الأسعار والصور والمخزون والمواصفات لأغراض العرض. لا تتم معالجة مدفوعات، ولا يعتبر تأكيد الطلب التزاماً بالشراء.</p><h2>الضمان والاسترجاع</h2><p>تُحدد شروط الضمان والاستبدال والاسترجاع الخاصة بالمتجر قبل إطلاق الطلبات الحقيقية. النموذج لا ينشئ طلبات قابلة للتنفيذ.</p></div>`;
 if(page==="contact")content=`<section class="support-heading"><span class="support-icon">${icon("headset")}</span><h1>تواصل معنا</h1><p>نساعدك في اختيار المنتج المناسب وفهم تجربة التسوق.</p></section><div class="contact-layout"><section class="checkout-card contact-form"><h2>أرسل استفساراً</h2><p>نموذج تواصل تجريبي؛ لا تُرسل الرسالة إلى جهة خارجية.</p><form id="contactForm"><div class="fields"><label class="field">الاسم<input name="name" required placeholder="اسم تجريبي" autocomplete="off"></label><label class="field">البريد الإلكتروني<input name="email" type="email" placeholder="demo@example.com" autocomplete="off"></label><label class="field wide">موضوع الاستفسار<select name="topic"><option>الاستفسار عن منتج</option><option>التوصيل والطلب</option><option>استفسار عام</option></select></label><label class="field wide">رسالتك<textarea name="message" required rows="5" placeholder="اكتب استفسارك هنا"></textarea></label></div><button class="btn btn-primary btn-block">إرسال تجريبي</button><p id="contactStatus" role="status" hidden>تمت محاكاة إرسال الاستفسار بنجاح. لم تُرسل أي رسالة فعلية.</p></form></section><aside class="support-side"><span class="support-icon">${icon("sparkles")}</span><h2>جرّب مساعد التسوق</h2><p>اسأل عن الجوالات، الشواحن، الكفرات والأسعار مباشرة.</p><button class="btn btn-primary btn-block" data-action="assistant">فتح المحادثة</button><a href="#help" class="btn btn-outline btn-block">الأسئلة الشائعة</a><p class="contact-note">بيانات التواصل الرسمية وعنوان المحل تُضاف عند اعتماد النسخة النهائية.</p></aside></div>`;
 return `<div class="shell page-enter info-page">${breadcrumbs([title])}${content}</div>`;
}

let checkoutStep=1;
let checkoutDraft={name:"",phone:"",city:"",area:"",address:"",notes:"",payment:"cash"};
const stepNames=["الاستلام","الدفع","المراجعة"];
const paymentName=()=>checkoutDraft.payment==="transfer"?"التحويل البنكي (تجريبي)":"الدفع عند الاستلام";
const deliveryName=()=>checkoutDelivery==="pickup"?"الاستلام من المحل":"التوصيل إلى العنوان";
function syncCheckoutDraft(){
 const f=$("#checkoutForm");if(!f)return;
 for(const [k,v] of new FormData(f)) {if(k==="delivery")checkoutDelivery=v;else if(k in checkoutDraft)checkoutDraft[k]=v;}
}
function checkoutSteps(){
 return `<nav class="checkout-steps" aria-label="مراحل إتمام الطلب">${stepNames.map((s,i)=>`<button class="checkout-step ${i+1===checkoutStep?"current":i+1<checkoutStep?"complete":""}" type="button" data-action="checkout-step" data-step="${i+1}" ${i+1>checkoutStep?"disabled":""} ${i+1===checkoutStep?'aria-current="step"':""}><span class="step-index">${i+1<checkoutStep?icon("check"):i+1}</span><span>${s}</span></button>`).join("")}</nav>`;
}
function deliveryFields(){
 return `<div id="deliveryFields" ${checkoutDelivery==="pickup"?"hidden":""}><div class="fields"><label class="field">المدينة<select name="city" ${checkoutDelivery==="delivery"?"required":"disabled"}><option value="">اختر المدينة</option>${["صنعاء","عدن","تعز","إب","أخرى"].map(x=>`<option ${checkoutDraft.city===x?"selected":""}>${x}</option>`).join("")}</select></label><label class="field">المنطقة<input name="area" ${checkoutDelivery==="delivery"?"required":"disabled"} value="${escapeHtml(checkoutDraft.area)}" placeholder="اسم المنطقة" autocomplete="off"></label><label class="field wide">العنوان بالتفصيل<textarea name="address" ${checkoutDelivery==="delivery"?"required":"disabled"} rows="3" placeholder="الشارع، المبنى، أقرب معلم">${escapeHtml(checkoutDraft.address)}</textarea></label></div></div><div class="pickup-note" id="pickupNote" ${checkoutDelivery==="delivery"?"hidden":""}>${icon("info")}<div><b>استلام مجاني من المحل</b><p>يُحدد موقع المحل ووقت الاستلام عند إطلاق المتجر.</p></div></div>`;
}
function checkoutStepContent(){
 if(checkoutStep===1)return `<div class="checkout-step-body"><div class="checkout-section-heading"><span class="form-icon">${icon("truck")}</span><div><h2>كيف تريد استلام طلبك؟</h2><p>اختر طريقة الاستلام الملائمة لك.</p></div></div><div class="shipping-options"><label class="choice-card"><input type="radio" name="delivery" value="delivery" ${checkoutDelivery==="delivery"?"checked":""}><span class="choice-symbol">${icon("truck")}</span><span class="choice-copy"><b>التوصيل إلى العنوان</b><small>توصيل تجريبي</small></span><strong>$5</strong></label><label class="choice-card"><input type="radio" name="delivery" value="pickup" ${checkoutDelivery==="pickup"?"checked":""}><span class="choice-symbol">${icon("box")}</span><span class="choice-copy"><b>الاستلام من المحل</b><small>استلم بنفسك</small></span><strong>مجاني</strong></label></div><div class="checkout-divider"></div><div class="checkout-section-heading"><span class="form-icon">${icon("user")}</span><div><h2>بيانات التواصل</h2><p>استخدم بيانات تجريبية.</p></div></div><div class="fields"><label class="field">الاسم الكامل<input name="name" required value="${escapeHtml(checkoutDraft.name)}" placeholder="الاسم الكامل" autocomplete="off"></label><label class="field">رقم الهاتف<input name="phone" required type="tel" dir="ltr" inputmode="tel" pattern="[0-9]{6,18}" value="${escapeHtml(checkoutDraft.phone)}" placeholder="777000000" autocomplete="off"></label></div>${deliveryFields()}</div>`;
 if(checkoutStep===2)return `<div class="checkout-step-body"><div class="checkout-section-heading"><span class="form-icon">${icon("wallet")}</span><div><h2>طريقة الدفع</h2><p>اختر إحدى طرق الدفع في نموذج العرض.</p></div></div><div class="payment-options"><label class="choice-card"><input type="radio" name="payment" value="cash" ${checkoutDraft.payment==="cash"?"checked":""}><span class="choice-symbol">${icon("wallet")}</span><span class="choice-copy"><b>الدفع عند الاستلام</b><small>دفع نقدي عند استلام الطلب – محاكاة</small></span></label><label class="choice-card"><input type="radio" name="payment" value="transfer" ${checkoutDraft.payment==="transfer"?"checked":""}><span class="choice-symbol">${icon("box")}</span><span class="choice-copy"><b>التحويل البنكي</b><small>تجربة اختيار الطريقة فقط</small></span></label></div><div class="pickup-note">${icon("shield")}<div><b>تجربة آمنة</b><p>لا تُطلب بيانات بطاقة أو حساب بنكي، ولن يُخصم أي مبلغ.</p></div></div><label class="field wide order-note">ملاحظات على الطلب (اختياري)<textarea name="notes" rows="3" placeholder="أضف ملاحظة تجريبية">${escapeHtml(checkoutDraft.notes)}</textarea></label></div>`;
 let address=checkoutDelivery==="delivery"?[checkoutDraft.city,checkoutDraft.area,checkoutDraft.address].filter(Boolean).join("، "):"استلام من المحل";
 return `<div class="checkout-step-body"><div class="checkout-section-heading"><span class="form-icon">${icon("check")}</span><div><h2>راجع تفاصيل طلبك</h2><p>تأكد من المعلومات قبل تأكيد الطلب التجريبي.</p></div></div><article class="review-block"><div class="review-head"><h3>${icon("user")} بيانات التواصل</h3><button type="button" class="text-link" data-action="checkout-step" data-step="1">تعديل</button></div><b>${escapeHtml(checkoutDraft.name)}</b><p dir="auto">${escapeHtml(checkoutDraft.phone)}</p></article><article class="review-block"><div class="review-head"><h3>${icon("truck")} طريقة الاستلام</h3><button type="button" class="text-link" data-action="checkout-step" data-step="1">تعديل</button></div><b>${deliveryName()}</b><p>${escapeHtml(address)}</p></article><article class="review-block"><div class="review-head"><h3>${icon("wallet")} طريقة الدفع</h3><button type="button" class="text-link" data-action="checkout-step" data-step="2">تعديل</button></div><b>${paymentName()}</b>${checkoutDraft.notes?`<p>${escapeHtml(checkoutDraft.notes)}</p>`:""}</article><div class="pickup-note">${icon("info")}<p>عند التأكيد ستظهر نتيجة الطلب التجريبي فقط. لا يتم إرسال الطلب ولا دفع أي مبلغ.</p></div></div>`;
}
function calcCheckout(){const base=subtotal(),discount=checkoutCoupon?Math.round(base*.1*100)/100:0,shipping=!cart.length||checkoutDelivery==="pickup"?0:5;return {base,discount,shipping,total:Math.round((base-discount+shipping)*100)/100}}
function checkoutSummary(){
 const sum=calcCheckout();return `<div class="summary-heading"><div><h2>ملخص الطلب</h2><p>${cartCount()} قطعة في سلتك</p></div><button type="button" data-action="cart" class="text-link">تعديل السلة</button></div><div class="summary-products">${cart.map(c=>{const p=find(c.id);return `<div class="summary-product"><a href="#product/${p.id}" aria-label="${escapeHtml(p.name)}">${tile(p.colors[c.color]?.[2]??p.tile)}<span class="summary-qty">${c.qty}</span></a><div class="summary-product-details"><b>${escapeHtml(p.name)}</b><small>${escapeHtml(p.colors[c.color]?.[0])} · <bdi>${escapeHtml(p.variants[c.variant]?.[0])}</bdi></small><span class="price">${priceFmt(unitPrice(c)*c.qty)}</span></div></div>`}).join("")}</div><div class="coupon-section"><label for="coupon">رمز الخصم</label><div class="code-box"><input id="coupon" aria-label="رمز الخصم" placeholder="EMAD10" dir="ltr" value="${checkoutCoupon?"EMAD10":""}"><button type="button" class="btn btn-small btn-outline" data-action="coupon">تطبيق</button></div><p id="couponStatus" class="coupon-status">${checkoutCoupon?"تم تطبيق خصم 10%":"جرّب الرمز EMAD10"}</p></div><div class="summary-breakdown"><div class="summary-row"><span>المجموع الفرعي</span><b>${priceFmt(sum.base)}</b></div><div class="summary-row"><span>التوصيل</span><b>${sum.shipping?priceFmt(sum.shipping):"مجاني"}</b></div>${sum.discount?`<div class="summary-row discount-row"><span>الخصم</span><b>− ${priceFmt(sum.discount)}</b></div>`:""}<div class="summary-row total"><div><span>الإجمالي</span><small>بالدولار الأمريكي</small></div><span class="price">${priceFmt(sum.total)}</span></div></div><div class="summary-safe">${icon("shield")}<span>طلب تجريبي · لا توجد مدفوعات حقيقية</span></div>`;
}
function checkoutNavigation(){const total=priceFmt(calcCheckout().total);return `<div class="checkout-nav"><div class="checkout-nav-total"><small>الإجمالي</small><strong id="checkoutActionTotal" dir="ltr">${total}</strong></div><div class="checkout-nav-buttons">${checkoutStep>1?`<button type="button" class="btn btn-outline checkout-back" data-action="checkout-step" data-step="${checkoutStep-1}">السابق</button>`:`<a href="#categories" class="btn btn-outline checkout-back">متابعة التسوق</a>`}<button class="btn btn-primary checkout-continue" type="submit">${checkoutStep===1?"متابعة إلى الدفع":checkoutStep===2?"مراجعة الطلب":"تأكيد الطلب التجريبي"}</button></div></div>`;}
function checkout(){
 if(!cart.length)return `<div class="shell"><div class="empty" style="margin:40px 0">${icon("bag")}<h3>سلتك فارغة</h3><p>أضف منتجاً قبل إتمام الطلب.</p><a href="#categories" class="btn btn-primary">استكشف الأقسام</a></div></div>`;
 return `<div class="shell page-enter checkout-page">${breadcrumbs(["إتمام الطلب"])}<div class="checkout-heading"><div><h1>إتمام الطلب</h1><p>أكمل طلبك في ثلاث خطوات بسيطة.</p></div><span class="checkout-secure">${icon("shield")} تجربة طلب آمنة</span></div><div class="checkout-layout"><div class="checkout-flow"><div class="checkout-card checkout-form-card">${checkoutSteps()}<form id="checkoutForm">${checkoutStepContent()}${checkoutNavigation()}</form></div></div><aside class="checkout-card order-summary" id="checkoutSummary">${checkoutSummary()}</aside></div></div>`;
}
function updateCheckoutSummary(){const target=$("#checkoutSummary");if(!target)return;if(!cart.length){$("#main").innerHTML=checkout();return}target.innerHTML=checkoutSummary();const total=$("#checkoutActionTotal");if(total)total.textContent=priceFmt(calcCheckout().total);}
function renderCheckoutStep(next){
 syncCheckoutDraft();checkoutStep=Math.max(1,Math.min(3,next));$("#main").innerHTML=checkout();window.scrollTo({top:0,behavior:"instant"});$("#checkoutForm h2")?.setAttribute("tabindex","-1");$("#checkoutForm h2")?.focus({preventScroll:true});
}
function updateDelivery(){
 syncCheckoutDraft();const pickup=checkoutDelivery==="pickup", fields=$("#deliveryFields");
 if(fields){fields.hidden=pickup;$$("input,select,textarea",fields).forEach(x=>{x.required=!pickup;x.disabled=pickup})}
 if($("#pickupNote"))$("#pickupNote").hidden=!pickup;updateCheckoutSummary();
}
function finishCheckout(){
 syncCheckoutDraft();
 if(checkoutStep<3){renderCheckoutStep(checkoutStep+1);return}
 const sum=calcCheckout();lastOrder={id:"EMAD-DEMO-"+Date.now().toString().slice(-6),total:sum.total,delivery:deliveryName(),payment:paymentName(),items:cartCount()};cart=[];checkoutCoupon=false;checkoutDelivery="delivery";checkoutStep=1;checkoutDraft={name:"",phone:"",city:"",area:"",address:"",notes:"",payment:"cash"};persist();location.hash="success";
}
function success(){return `<div class="shell"><div class="success-page page-enter"><div class="success-check">${icon("check")}</div><h1>تمت محاكاة طلبك بنجاح</h1><p>شكراً لتجربة عماد ستور! لم يُرسل طلب فعلي ولم تتم عملية دفع.</p>${lastOrder?`<div class="success-order"><div><span>رقم الطلب التجريبي</span><bdi>${lastOrder.id}</bdi></div><div><span>عدد القطع</span><b>${lastOrder.items}</b></div><div><span>الاستلام</span><b>${lastOrder.delivery}</b></div><div><span>طريقة الدفع</span><b>${lastOrder.payment}</b></div><div class="success-total"><span>الإجمالي</span><strong dir="ltr">${priceFmt(lastOrder.total)}</strong></div></div>`:""}<a class="btn btn-primary" href="#categories">متابعة التسوق</a><a class="btn btn-outline" href="#home">العودة إلى الرئيسية</a></div></div>`}

/* Local product assistant prototype: grounded in the demo catalogue, no remote AI or message transmission. */
let assistantOpen=false,assistantMessages=[],assistantTimer=0,assistantTyping=false,assistantReturn=null;
const assistantWelcome="أهلاً بك! أنا مساعد التسوق في عماد ستور. أخبرني عن المنتج الذي تحتاجه أو ميزانيتك وسأقترح عليك خيارات من المتجر.";
const normalizeAr=s=>String(s).toLowerCase().replace(/[أإآ]/g,"ا").replace(/[ىي]/g,"ي").replace(/ة/g,"ه").replace(/[\u064b-\u065f]/g,"").replace(/[٠-٩]/g,d=>"٠١٢٣٤٥٦٧٨٩".indexOf(d)).replace(/[۰-۹]/g,d=>"۰۱۲۳۴۵۶۷۸۹".indexOf(d));
function assistantAnswer(query){
 const q=normalizeAr(query), rules=[
 ["phones",/ايفون|iphone|جوال|هاتف|موبايل|سامسونج|samsung|galaxy|جالكسي/],
 ["power",/شاحن|شحن|باور|طاقة|طاقه|power|charger|bank|واط/],
 ["cases",/كفر|حمايه|غطا|حافظه|case/],
 ["audio",/سماع|صوت|airpods|earbuds|headphone/],
 ["watch",/ساعه|ساعات|watch/],
 ["accessories",/اكسسوار|كيبل|كابل|سلك|cable/]
 ];
 if(/^(مرحبا|هلا|السلام|السلام عليكم|اهلا|هاي)/.test(q)&&q.length<20)return {text:"وعليكم السلام، أهلاً وسهلاً! كيف أقدر أساعدك؟ اسألني عن جوال أو شاحن أو كفر، أو حدد ميزانيتك."};
 if(/خصم|كوبون|كود/.test(q)&&!/منتج|شاحن|جوال|كفر|سماع/.test(q))return {text:"يمكنك تجربة رمز EMAD10 في ملخص الطلب للحصول على خصم 10% من قيمة المنتجات في هذه النسخة التجريبية."};
 if(/توصيل|شحن الطلب|استلام|دفع|تحويل|طلب حقيقي/.test(q)&&!/شاحن|باور بانك|كفر/.test(q))return {text:"يتوفر في النموذج توصيل تجريبي بـ $5 أو استلام مجاني من المحل. الدفع عند الاستلام والتحويل البنكي خيارات محاكاة فقط؛ لن يتم دفع أي مبلغ."};
 if(/ضمان|استرجاع|استبدال/.test(q))return {text:"سيتم اعتماد شروط الضمان والاسترجاع رسمياً عند الإطلاق. بيانات هذه النسخة للعرض فقط."};
 const budgetMatch=q.match(/(?:تحت|اقل من|اقل|حدود|ميزانيتي|ميزانيه|بحدود|حتى|بحد|بحد اقصى|باقل|بـ?)\s*\$?\s*(\d+(?:\.\d+)?)/)||q.match(/(\d+(?:\.\d+)?)\s*(?:دولار|\$)/);
 const budget=budgetMatch?Number(budgetMatch[1]):null,category=rules.find(([,r])=>r.test(q))?.[0];
 let items=P.filter(p=>!category||p.category===category);
 const specific=P.filter(p=>normalizeAr(p.name).includes(q.trim())||normalizeAr(p.en).includes(q.trim()));
 if(specific.length && q.length>3)items=specific;
 if(/ايفون|iphone/.test(q)&&category==="phones")items=items.filter(p=>p.brand==="Apple");
 if(/سامسونج|samsung|galaxy|جالكسي/.test(q)&&category==="phones")items=items.filter(p=>p.brand==="Samsung");
 if(budget!==null)items=items.filter(p=>p.price<=budget);
 if(budget!==null||/رخيص|ارخص|اقل سعر/.test(q))items.sort((a,b)=>a.price-b.price);
 if(items.length&&(category||budget!==null||specific.length||/عروض|افضل|اقترح|منتج|سعر|اسعار/.test(q))){
  const list=items.slice(0,3);return {text:budget!==null?`هذه خيارات من المتجر ضمن ميزانية ${priceFmt(budget)} (الأسعار تجريبية):`:category?`هذه خيارات مناسبة من قسم ${catName(category)}. افتح المنتج للاطلاع على المواصفات والخيارات:`:"هذه بعض اختياراتنا. افتح أي منتج لمعرفة تفاصيله:",products:list.map(p=>p.id)};
 }
 if((category||budget!==null)&&!items.length)return {text:"لم أجد منتجاً يطابق هذه الميزانية والطلب في التشكيلة التجريبية. جرّب ميزانية أخرى أو قسماً مختلفاً."};
 return {text:"يمكنني المساعدة في اختيار المنتجات المعروضة والإجابة عن الاستلام والخصم. جرّب مثلاً: شاحن سريع، كفر آيفون، جوال سامسونج، أو منتجات تحت 50 دولاراً."};
}
function initAssistant(){
 $("#assistantLauncher").innerHTML=icon("sparkles")+'<span>مساعد التسوق</span>';
 $("#assistantLauncher").setAttribute("aria-expanded","false");
 assistantMessages=[{role:"bot",text:assistantWelcome}];
}
function renderAssistantMessages(){
 const body=$("#assistantMessages");if(!body)return;
 body.innerHTML=assistantMessages.map(m=>`<div class="chat-line ${m.role==="user"?"from-user":"from-bot"}">${m.role==="bot"?`<span class="chat-avatar">${icon("sparkles")}</span>`:""}<div class="chat-bubble"><p>${escapeHtml(m.text)}</p>${m.products?`<div class="chat-products">${m.products.map(id=>{let p=find(id);return `<a class="chat-product" href="#product/${p.id}">${tile(p.tile)}<div><b>${escapeHtml(p.name)}</b><span dir="ltr">${priceFmt(p.price)}</span></div>${icon("left")}</a>`}).join("")}</div>`:""}</div></div>`).join("")+(assistantTyping?'<div class="chat-line from-bot"><span class="chat-avatar">'+icon("sparkles")+'</span><div class="chat-bubble typing"><i></i><i></i><i></i></div></div>':"");
 body.scrollTop=body.scrollHeight;
}
function toggleAssistant(force){
 const open=typeof force==="boolean"?force:!assistantOpen;
 if(open){assistantReturn=document.activeElement;closeDrawer(false);assistantOpen=true;$("#assistantPanel").hidden=false;$("#assistantLauncher").setAttribute("aria-expanded","true");$("#assistantPanel").innerHTML=`<div class="assistant-head"><span class="assistant-avatar">${icon("sparkles")}</span><div><h2>مساعد عماد ستور</h2><small>مساعد تسوق · نموذج تفاعلي</small></div><button class="icon-btn" data-action="assistant-close" aria-label="إغلاق المساعد">${icon("close")}</button></div><div class="assistant-messages" id="assistantMessages" aria-live="polite"></div><div class="assistant-suggestions">${["شاحن سريع","جوالات آيفون","منتجات تحت 50 دولار","خيارات التوصيل"].map(t=>`<button data-action="assistant-prompt" data-prompt="${t}">${t}</button>`).join("")}</div><form id="assistantForm" class="assistant-form"><input id="assistantInput" maxlength="300" required autocomplete="off" placeholder="اسأل عن المنتجات..." aria-label="رسالتك"><button type="submit" aria-label="إرسال الرسالة">${icon("send")}</button></form><div class="assistant-note">اقتراحات محلية تجريبية، بدون اتصال بنموذج ذكاء اصطناعي.</div>`;renderAssistantMessages();$("#assistantInput").focus({preventScroll:true})}
 else{assistantOpen=false;$("#assistantPanel").hidden=true;$("#assistantLauncher").setAttribute("aria-expanded","false");if(assistantReturn?.isConnected)assistantReturn.focus({preventScroll:true})}
}
function sendAssistant(query){
 query=query.trim();if(!query||assistantTyping)return;
 assistantMessages.push({role:"user",text:query});assistantTyping=true;renderAssistantMessages();if($("#assistantInput"))$("#assistantInput").value="";
 clearTimeout(assistantTimer);assistantTimer=setTimeout(()=>{assistantMessages.push({role:"bot",...assistantAnswer(query)});assistantTyping=false;renderAssistantMessages()},matchMedia("(prefers-reduced-motion: reduce)").matches?0:340);
}
let routeProgressTimer;
function onExperienceRoute(page){
 document.body.dataset.page=page;
 if(assistantOpen)toggleAssistant(false);
 const progress=$("#routeProgress");progress.classList.remove("running");void progress.offsetWidth;progress.classList.add("running");clearTimeout(routeProgressTimer);routeProgressTimer=setTimeout(()=>progress.classList.remove("running"),380);
 const loader=$("#initialLoader");if(loader&&!loader.hidden){loader.classList.add("loaded");setTimeout(()=>loader.hidden=true,220)}
}
