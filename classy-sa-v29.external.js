/*!
 * CLASSY SA — External Design Studio V29
 * يحمّل الاستوديو من خارج Landing Builder حتى لا يُحتسب كقسم.
 * الصفحة المستهدفة فقط: /products/custom-varsity-jacket-design-your-own
 */
(function(){
  "use strict";

  var TARGET_PATH = "/products/custom-varsity-jacket-design-your-own";
  var currentPath = String(window.location.pathname || "").replace(/\/+$/, "");

  if(currentPath !== TARGET_PATH) return;
  if(window.__CLASSY_SA_EXTERNAL_V29__) return;
  window.__CLASSY_SA_EXTERNAL_V29__ = true;

  var CSS_TEXT = "#csa29,#csa29 *{box-sizing:border-box}\n#csa29{\n  --csa29-bg:#070908;\n  --csa29-surface:#0e1210;\n  --csa29-card:#151a17;\n  --csa29-card-2:#1b211e;\n  --csa29-paper:#f6f2e9;\n  --csa29-gold:#cfa64f;\n  --csa29-gold-2:#f0d288;\n  --csa29-green:#08774a;\n  --csa29-red:#b71f35;\n  --csa29-line:rgba(207,166,79,.26);\n  --csa29-white:#fff;\n  --csa29-muted:#a7afa9;\n  direction:rtl;\n  width:100vw;\n  max-width:100vw;\n  margin-inline:calc(50% - 50vw);\n  padding:46px 12px 72px;\n  overflow:hidden;\n  background:\n    radial-gradient(circle at 91% 0,rgba(8,119,74,.15),transparent 28%),\n    radial-gradient(circle at 0 100%,rgba(183,31,53,.09),transparent 28%),\n    var(--csa29-bg);\n  color:#fff;\n  font-family:Cairo,Tahoma,Arial,sans-serif;\n}\n#csa29 button,#csa29 input,#csa29 select,#csa29 textarea{font:inherit}\n#csa29 button{touch-action:manipulation}\n#csa29 .csa29-wrap{width:min(1180px,100%);margin:auto}\n#csa29 .csa29-hero{text-align:center;margin-bottom:23px}\n#csa29 .csa29-hero small{display:block;color:var(--csa29-gold-2);font-size:12px;font-weight:900;letter-spacing:.14em}\n#csa29 .csa29-hero h1{margin:8px 0;font-size:clamp(35px,5.5vw,64px);line-height:1.06}\n#csa29 .csa29-hero p{max-width:810px;margin:auto;color:var(--csa29-muted);font-size:14px;line-height:1.9}\n#csa29 .csa29-badges{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;margin-top:16px}\n#csa29 .csa29-badge{padding:8px 12px;border:1px solid var(--csa29-line);border-radius:999px;background:rgba(255,255,255,.025);color:#ddd4c0;font-size:11px;font-weight:800}\n#csa29 .csa29-progress{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:16px}\n#csa29 .csa29-progress button{min-height:45px;border:1px solid var(--csa29-line);border-radius:13px;padding:10px 8px;background:rgba(255,255,255,.025);color:#9da59f;font-size:11px;font-weight:800;cursor:pointer}\n#csa29 .csa29-progress button.is-active{border-color:transparent;background:linear-gradient(135deg,#a77627,#e1b95f);color:#090a09;font-weight:900}\n#csa29 .csa29-shell{overflow:hidden;border:1px solid var(--csa29-line);border-radius:24px;background:#0a0d0b;box-shadow:0 30px 85px rgba(0,0,0,.36)}\n#csa29 .csa29-top{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 18px;border-bottom:1px solid var(--csa29-line);background:#0d110f}\n#csa29 .csa29-top strong{color:var(--csa29-gold-2)}\n#csa29 .csa29-side-switch{display:flex;gap:8px}\n#csa29 .csa29-side-switch button,#csa29 .csa29-btn{border:1px solid #343b37;border-radius:11px;padding:10px 14px;background:#171c19;color:#fff;font-weight:900;cursor:pointer}\n#csa29 .csa29-side-switch button.is-active,#csa29 .csa29-btn.is-gold{border-color:transparent;background:linear-gradient(135deg,#a77627,#e1b95f);color:#090a09}\n#csa29 .csa29-btn.is-green{border-color:#14885a;background:#0d6e46;color:#fff}\n#csa29 .csa29-btn.is-danger{border-color:#71303d;background:#35171e;color:#ffdce3}\n#csa29 .csa29-preview{padding:18px;background:radial-gradient(circle at 50% 36%,#1a2821,#070908 67%)}\n#csa29 .csa29-canvas-wrap{width:min(720px,100%);margin:auto;position:relative}\n#csa29 canvas{display:block;width:100%;height:auto;border:1px solid rgba(255,255,255,.08);border-radius:20px;background:#080a09;touch-action:none;user-select:none}\n#csa29 .csa29-preview-note{margin:9px 0 0;text-align:center;color:#929b95;font-size:11px;line-height:1.75}\n#csa29 .csa29-selected-note{display:none;margin-top:9px;padding:9px 11px;border:1px solid rgba(207,166,79,.22);border-radius:11px;background:rgba(207,166,79,.06);color:#e9cf91;font-size:10px;text-align:center}\n#csa29 .csa29-selected-note.is-visible{display:block}\n#csa29 .csa29-content{padding:20px}\n#csa29 .csa29-step{display:none}\n#csa29 .csa29-step.is-active{display:block}\n#csa29 .csa29-step-head{margin-bottom:17px}\n#csa29 .csa29-step-head h2{margin:0;color:var(--csa29-gold-2);font-size:25px}\n#csa29 .csa29-step-head p{margin:6px 0 0;color:var(--csa29-muted);font-size:12px;line-height:1.8}\n#csa29 .csa29-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:14px}\n#csa29 .csa29-card{border:1px solid rgba(255,255,255,.08);border-radius:16px;padding:15px;background:var(--csa29-surface)}\n#csa29 .csa29-card h3{margin:0 0 12px;color:#f2f4f3;font-size:15px}\n#csa29 .csa29-field{margin-bottom:13px}\n#csa29 .csa29-field:last-child{margin-bottom:0}\n#csa29 label{display:block;margin-bottom:7px;color:#e5e8e6;font-size:11px;font-weight:900}\n#csa29 select,#csa29 input,#csa29 textarea{width:100%;border:1px solid #303733;border-radius:11px;padding:11px;outline:none;background:#171c19;color:#fff}\n#csa29 textarea{min-height:92px;resize:vertical}\n#csa29 select:focus,#csa29 input:focus,#csa29 textarea:focus{border-color:var(--csa29-gold);box-shadow:0 0 0 3px rgba(207,166,79,.1)}\n#csa29 .csa29-options{display:flex;flex-wrap:wrap;gap:8px}\n#csa29 .csa29-option{border:1px solid #343b37;border-radius:10px;padding:10px 13px;background:#171c19;color:#fff;font-size:11px;font-weight:800;cursor:pointer}\n#csa29 .csa29-option.is-active{border-color:transparent;background:linear-gradient(135deg,#a77627,#e1b95f);color:#090a09}\n#csa29 .csa29-swatches{display:grid;grid-template-columns:repeat(6,1fr);gap:8px}\n#csa29 .csa29-swatch{min-height:57px;border:1px solid #343b37;border-radius:10px;padding:7px 4px;background:#171c19;color:#fff;font-size:9px;cursor:pointer}\n#csa29 .csa29-swatch i{display:block;width:24px;height:24px;margin:0 auto 4px;border:1px solid rgba(255,255,255,.5);border-radius:50%}\n#csa29 .csa29-swatch.is-active{outline:2px solid var(--csa29-gold);background:#262117}\n#csa29 .csa29-empty-colors{padding:18px;border:1px dashed #424a45;border-radius:12px;color:#979f9a;text-align:center;font-size:11px;line-height:1.7}\n#csa29 .csa29-group-box{display:none;margin-top:12px}\n#csa29 .csa29-group-box.is-visible{display:block}\n#csa29 .csa29-check{display:flex;align-items:flex-start;gap:8px;margin:0 0 10px;color:#e5e7e6;font-size:11px;font-weight:700;line-height:1.7}\n#csa29 .csa29-check input{width:auto;margin-top:3px}\n#csa29 .csa29-price-note{margin-top:10px;padding:11px;border:1px solid rgba(207,166,79,.22);border-radius:12px;background:rgba(207,166,79,.055);color:#d9c596;font-size:11px;line-height:1.8}\n#csa29 .csa29-elements{display:grid;gap:12px}\n#csa29 .csa29-element{border:1px solid rgba(255,255,255,.08);border-radius:15px;padding:14px;background:#111512}\n#csa29 .csa29-element.is-selected{border-color:var(--csa29-gold);box-shadow:0 0 0 3px rgba(207,166,79,.08)}\n#csa29 .csa29-element-head{display:flex;justify-content:space-between;gap:10px;align-items:center;margin-bottom:12px}\n#csa29 .csa29-element-head strong{color:var(--csa29-gold-2);font-size:13px}\n#csa29 .csa29-element-head span{color:#8f9892;font-size:10px}\n#csa29 .csa29-element-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}\n#csa29 .csa29-upload{display:block;width:100%;border:1px dashed #80622e;border-radius:11px;padding:13px;background:#111512;color:var(--csa29-gold-2);text-align:center;font-size:11px;font-weight:900;cursor:pointer}\n#csa29 .csa29-upload input{display:none}\n#csa29 .csa29-upload.is-ready{border-style:solid;border-color:#178456;background:rgba(8,118,74,.11);color:#93e3b9}\n#csa29 .csa29-file-name{display:block;margin-top:5px;color:#9ca49f;font-size:9px;font-weight:400;word-break:break-word}\n#csa29 .csa29-range-row{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:10px}\n#csa29 .csa29-range-row input[type=range]{padding:0;border:0;background:transparent;box-shadow:none}\n#csa29 .csa29-element-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:11px}\n#csa29 .csa29-add-element{width:100%;min-height:48px;margin-top:12px;border:1px dashed var(--csa29-gold);border-radius:12px;background:rgba(207,166,79,.06);color:var(--csa29-gold-2);font-weight:900;cursor:pointer}\n#csa29 .csa29-add-element:disabled{opacity:.45;cursor:not-allowed}\n#csa29 .csa29-review{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}\n#csa29 .csa29-review div{border:1px solid rgba(255,255,255,.07);border-radius:10px;padding:10px;background:#171c19;font-size:10px;line-height:1.7}\n#csa29 .csa29-review b{display:block;margin-bottom:3px;color:var(--csa29-gold-2)}\n#csa29 .csa29-summary-text{margin-top:14px;border:1px solid var(--csa29-line);border-radius:13px;padding:13px;background:#0d100e;color:#ccd2ce;font-size:11px;line-height:1.9;white-space:pre-wrap;word-break:break-word}\n#csa29 .csa29-status{margin-top:12px;border:1px solid #343b37;border-radius:11px;padding:11px;background:#171c19;color:#bbc2bd;font-size:11px;line-height:1.7}\n#csa29 .csa29-status.is-ok{border-color:#168352;color:#8ee0b5}\n#csa29 .csa29-status.is-warning{border-color:#9a742a;color:#f1cf7e}\n#csa29 .csa29-status.is-error{border-color:#833147;color:#ffb4c2}\n#csa29 .csa29-actions{display:grid;grid-template-columns:repeat(4,1fr);gap:9px;margin-top:13px}\n#csa29 .csa29-actions button{min-height:50px}\n#csa29 .csa29-nav{display:flex;justify-content:space-between;gap:10px;padding:0 20px 20px}\n#csa29 .csa29-required-note{margin-top:12px;border:1px solid rgba(207,166,79,.2);border-radius:12px;padding:11px;background:rgba(207,166,79,.055);color:#d8c394;font-size:11px;line-height:1.8}\n#csa29 .csa29-native-box{margin-top:15px;padding:13px;border:1px solid rgba(255,255,255,.08);border-radius:13px;background:#111512;color:#9da59f;font-size:11px;line-height:1.8}\n#csa29 .csa29-native-box strong{color:#fff}\nbody.csa29-ready .product_form_checkout{width:min(760px,calc(100% - 20px))!important;max-width:760px!important;margin:28px auto 42px!important;border:1px solid rgba(207,166,79,.28)!important;border-radius:22px!important;background:#101311!important;color:#fff!important;box-shadow:0 22px 60px rgba(0,0,0,.18)!important;font-family:Cairo,Tahoma,Arial,sans-serif!important}\nbody.csa29-ready .product_form_checkout>svg{display:none!important}\nbody.csa29-ready .product_form_checkout>p,body.csa29-ready .product_form_checkout label,body.csa29-ready .product_form_checkout dt,body.csa29-ready .product_form_checkout dd{color:#fff!important}\nbody.csa29-ready .product_form_checkout input,body.csa29-ready .product_form_checkout textarea{border:1px solid #353b38!important;background:#171b19!important;color:#fff!important;box-shadow:none!important}\nbody.csa29-ready .product_form_checkout input::placeholder,body.csa29-ready .product_form_checkout textarea::placeholder{color:#8f9792!important}\nbody.csa29-ready .product_form_checkout .checkout_btn,body.csa29-ready .product_form_checkout .form_checkout_btn{border:0!important;background:linear-gradient(135deg,#a77627,#e1b95f)!important;color:#090a09!important;font-weight:900!important}\nbody.csa29-ready .csa29-native-highlight{animation:csa29Highlight 1.4s ease}\n@keyframes csa29Highlight{0%{box-shadow:0 0 0 0 rgba(207,166,79,.6)}50%{box-shadow:0 0 0 12px rgba(207,166,79,.12)}100%{box-shadow:0 0 0 0 rgba(207,166,79,0)}}\n@media(max-width:850px){#csa29 .csa29-grid-2{grid-template-columns:1fr}#csa29 .csa29-swatches{grid-template-columns:repeat(4,1fr)}#csa29 .csa29-review{grid-template-columns:1fr 1fr}#csa29 .csa29-element-grid{grid-template-columns:1fr}}\n@media(max-width:600px){#csa29{padding:28px 7px 48px}#csa29 .csa29-progress{grid-template-columns:1fr 1fr}#csa29 .csa29-top{align-items:flex-start;flex-direction:column}#csa29 .csa29-side-switch{width:100%}#csa29 .csa29-side-switch button{flex:1}#csa29 .csa29-content{padding:14px}#csa29 .csa29-swatches{grid-template-columns:repeat(3,1fr)}#csa29 .csa29-review{grid-template-columns:1fr}#csa29 .csa29-actions{grid-template-columns:1fr}#csa29 .csa29-range-row{grid-template-columns:1fr}#csa29 .csa29-nav{padding:0 14px 14px}}\n@media(prefers-reduced-motion:reduce){#csa29 *,#csa29 *::before,#csa29 *::after{scroll-behavior:auto!important;animation-duration:.01ms!important;transition-duration:.01ms!important}}";
  var MARKUP_TEXT = "<div id=\"csa29\" aria-label=\"استوديو تصميم جاكيت Classy SA\">\n  <div class=\"csa29-wrap\">\n    <header class=\"csa29-hero\">\n      <small>CLASSY SA DESIGN STUDIO</small>\n      <h1>صمّم جاكيتك خطوة بخطوة</h1>\n      <p>اختَر الهيكل والألوان، ثم أضف النصوص والصور على معاينة أمامية وخلفية واضحة. تُجمع اختياراتك تلقائيًا داخل ملاحظات الطلب الأصلية.</p>\n      <div class=\"csa29-badges\">\n        <span class=\"csa29-badge\">السعر الأساسي 160 AED</span>\n        <span class=\"csa29-badge\">أول مكانين للتطريز مشمولان</span>\n        <span class=\"csa29-badge\">من المكان الثالث +20 AED</span>\n        <span class=\"csa29-badge\">الشحن الأساسي 45 AED</span>\n      </div>\n    </header>\n\n    <div class=\"csa29-progress\" aria-label=\"خطوات التصميم\">\n      <button type=\"button\" class=\"is-active\" data-csa29-progress=\"0\">1. الهيكل</button>\n      <button type=\"button\" data-csa29-progress=\"1\">2. تصميم الأمام</button>\n      <button type=\"button\" data-csa29-progress=\"2\">3. تصميم الخلف</button>\n      <button type=\"button\" data-csa29-progress=\"3\">4. المراجعة</button>\n    </div>\n\n    <div class=\"csa29-shell\">\n      <div class=\"csa29-top\">\n        <strong id=\"csa29-title\">الخطوة 1: هيكل الجاكيت</strong>\n        <div class=\"csa29-side-switch\">\n          <button type=\"button\" class=\"is-active\" data-csa29-side=\"front\">معاينة الأمام</button>\n          <button type=\"button\" data-csa29-side=\"back\">معاينة الخلف</button>\n        </div>\n      </div>\n\n      <div class=\"csa29-preview\">\n        <div class=\"csa29-canvas-wrap\">\n          <canvas id=\"csa29-canvas\" width=\"800\" height=\"900\"></canvas>\n          <p class=\"csa29-preview-note\">القالب تنظيمي لتحديد المواضع فقط، وليس صورة المنتج النهائي. اسحب العنصر داخل الجاكيت لتعديل موضعه.</p>\n          <div class=\"csa29-selected-note\" id=\"csa29-selected-note\">العنصر المحدد يمكن تحريكه بالسحب أو تعديله من بطاقته.</div>\n        </div>\n      </div>\n\n      <div class=\"csa29-content\">\n        <div class=\"csa29-step is-active\" data-csa29-step=\"0\">\n          <div class=\"csa29-step-head\">\n            <h2>هيكل الجاكيت</h2>\n            <p>المقاس ونوع الجاكيت سيُطبقان على اختيارات Easy Orders الأصلية عند متابعة الطلب، وتظل الاختيارات الأصلية ظاهرة للتأكيد.</p>\n          </div>\n\n          <div class=\"csa29-grid-2\">\n            <div class=\"csa29-card\">\n              <h3>المقاس والخامة</h3>\n              <div class=\"csa29-field\">\n                <label for=\"csa29-size\">المقاس والقَصّة</label>\n                <select id=\"csa29-size\">\n                  <option value=\"\">اختَر المقاس</option>\n                  <option>نسائي - XXS</option><option>نسائي - XS</option><option>نسائي - S</option><option>نسائي - M</option><option>نسائي - L</option><option>نسائي - XL</option><option>نسائي - 2XL</option><option>نسائي - 3XL</option>\n                  <option>رجالي - XXS</option><option>رجالي - XS</option><option>رجالي - S</option><option>رجالي - M</option><option>رجالي - L</option><option>رجالي - XL</option><option>رجالي - 2XL</option><option>رجالي - 3XL</option><option>رجالي - 4XL</option>\n                </select>\n              </div>\n              <div class=\"csa29-field\">\n                <label for=\"csa29-type\">نوع الجاكيت</label>\n                <select id=\"csa29-type\">\n                  <option value=\"\">اختَر نوع الجاكيت</option>\n                  <option>جلد بالكامل</option>\n                  <option>قطن بالكامل</option>\n                  <option>جسم قطن وأكمام جلد</option>\n                  <option>جسم جلد وأكمام قطن</option>\n                </select>\n              </div>\n              <div class=\"csa29-field\">\n                <label>تصميم الأطراف</label>\n                <div class=\"csa29-options\" id=\"csa29-ribs\">\n                  <button type=\"button\" class=\"csa29-option is-active\" data-csa29-rib=\"سادة أسود\">سادة أسود</button>\n                  <button type=\"button\" class=\"csa29-option\" data-csa29-rib=\"أسود بخطين أبيض\">أسود بخطين أبيض</button>\n                </div>\n              </div>\n            </div>\n\n            <div class=\"csa29-card\">\n              <h3>نوع الطلب والكمية</h3>\n              <div class=\"csa29-field\">\n                <label>نوع الطلب</label>\n                <div class=\"csa29-options\" id=\"csa29-order-type\">\n                  <button type=\"button\" class=\"csa29-option is-active\" data-csa29-order=\"طلب فردي\">طلب فردي</button>\n                  <button type=\"button\" class=\"csa29-option\" data-csa29-order=\"طلب مجموعة / مدرسة / دفعة\">طلب مجموعة / مدرسة / دفعة</button>\n                </div>\n              </div>\n              <div class=\"csa29-field\">\n                <label for=\"csa29-qty\">عدد الجاكيتات لنفس التصميم</label>\n                <input id=\"csa29-qty\" type=\"number\" min=\"1\" max=\"50\" value=\"1\" inputmode=\"numeric\">\n              </div>\n              <label class=\"csa29-check\"><input type=\"checkbox\" id=\"csa29-cap\"> إضافة كاب تخرج مخصص +30 AED</label>\n              <div class=\"csa29-group-box\" id=\"csa29-group-box\">\n                <div class=\"csa29-field\"><label for=\"csa29-group-name\">اسم المجموعة أو الدفعة</label><input id=\"csa29-group-name\" placeholder=\"مثال: Class of 2027\"></div>\n                <div class=\"csa29-field\"><label for=\"csa29-size-distribution\">توزيع المقاسات</label><textarea id=\"csa29-size-distribution\" placeholder=\"مثال: 5 مقاس M، 7 مقاس L، 3 مقاس XL\"></textarea></div>\n                <div class=\"csa29-field\"><label for=\"csa29-group-names\">أسماء المجموعة أو ملاحظات الدفعة</label><textarea id=\"csa29-group-names\" placeholder=\"يمكن كتابة الأسماء أو توضيح أنه سيتم إرسال ملف منفصل عبر واتساب\"></textarea></div>\n                <label class=\"csa29-check\"><input type=\"checkbox\" id=\"csa29-internal-print\"> إضافة الطباعة الداخلية للمجموعة +30 AED</label>\n              </div>\n              <div class=\"csa29-price-note\">عند اختلاف التصميم نفسه، أضِف التصميم الحالي للسلة ثم ابدأ طلبًا جديدًا للتصميم الآخر. السعر النهائي وطلبات المجموعات يُؤكدان عبر واتساب.</div>\n            </div>\n          </div>\n\n          <div class=\"csa29-grid-2\" style=\"margin-top:14px\">\n            <div class=\"csa29-card\"><h3>لون جسم الجاكيت</h3><div id=\"csa29-body-colors\"></div></div>\n            <div class=\"csa29-card\"><h3>لون الأكمام</h3><div id=\"csa29-sleeve-colors\"></div></div>\n          </div>\n        </div>\n\n        <div class=\"csa29-step\" data-csa29-step=\"1\">\n          <div class=\"csa29-step-head\">\n            <h2>تصميم الواجهة الأمامية</h2>\n            <p>المواضع المتاحة: الصدر الأيسر، الصدر الأيمن، وأعلى أو أسفل كل كم من الأمام. منتصف الواجهة غير متاح.</p>\n          </div>\n          <div class=\"csa29-elements\" id=\"csa29-front-elements\"></div>\n          <button type=\"button\" class=\"csa29-add-element\" data-csa29-add=\"front\">+ إضافة عنصر إلى الواجهة الأمامية</button>\n        </div>\n\n        <div class=\"csa29-step\" data-csa29-step=\"2\">\n          <div class=\"csa29-step-head\">\n            <h2>تصميم الخلف</h2>\n            <p>المواضع المتاحة: أعلى الظهر، منتصف الظهر، وأسفل الظهر. الأكمام من الخلف غير متاحة.</p>\n          </div>\n          <div class=\"csa29-elements\" id=\"csa29-back-elements\"></div>\n          <button type=\"button\" class=\"csa29-add-element\" data-csa29-add=\"back\">+ إضافة عنصر إلى الخلف</button>\n        </div>\n\n        <div class=\"csa29-step\" data-csa29-step=\"3\">\n          <div class=\"csa29-step-head\">\n            <h2>المراجعة النهائية</h2>\n            <p>راجِع الاختيارات، احفظ معاينة الأمام والخلف، ثم تابع إلى نموذج Easy Orders الأصلي وأرفق الصور الأصلية.</p>\n          </div>\n          <div class=\"csa29-review\" id=\"csa29-review\"></div>\n          <div class=\"csa29-field\" style=\"margin-top:14px\"><label for=\"csa29-notes\">ملاحظات إضافية على توزيع التصميم</label><textarea id=\"csa29-notes\" placeholder=\"أي تفاصيل إضافية غير ظاهرة في الاختيارات السابقة\"></textarea></div>\n          <div class=\"csa29-summary-text\" id=\"csa29-summary\"></div>\n          <div class=\"csa29-actions\">\n            <button type=\"button\" class=\"csa29-btn\" data-csa29-save=\"front\">حفظ معاينة الأمام</button>\n            <button type=\"button\" class=\"csa29-btn\" data-csa29-save=\"back\">حفظ معاينة الخلف</button>\n            <button type=\"button\" class=\"csa29-btn is-green\" data-csa29-whatsapp>إرسال التفاصيل عبر واتساب</button>\n            <button type=\"button\" class=\"csa29-btn is-gold\" data-csa29-continue>متابعة إكمال الطلب</button>\n          </div>\n          <div class=\"csa29-required-note\">بعد حفظ المعاينتين، ارفع الصور الأصلية في خانات الصور الأربع داخل نموذج الشراء. واتساب لا يرفق الصور تلقائيًا؛ أرفق ملفات المعاينة المحفوظة يدويًا مع الرسالة الجاهزة.</div>\n          <div class=\"csa29-status\" id=\"csa29-status\" role=\"status\" aria-live=\"polite\">جارٍ اكتشاف نموذج Easy Orders الأصلي.</div>\n          <div class=\"csa29-native-box\" id=\"csa29-native-box\"><strong>حالة الربط:</strong> جارٍ البحث عن المقاس ونوع الجاكيت وخانة الملاحظات ونموذج الشراء.</div>\n        </div>\n      </div>\n\n      <div class=\"csa29-nav\">\n        <button type=\"button\" class=\"csa29-btn\" id=\"csa29-prev\">السابق</button>\n        <button type=\"button\" class=\"csa29-btn is-gold\" id=\"csa29-next\">التالي</button>\n      </div>\n    </div>\n  </div>\n</div>";

  var mountAttempts = 0;
  var maxMountAttempts = 48;

  function findCheckout(){
    return (
      document.querySelector(".product_form_checkout") ||
      document.querySelector(".checkout_container") ||
      document.querySelector('form input[name="full_name"]')?.closest("form") ||
      document.querySelector('form input[type="tel"]')?.closest("form") ||
      null
    );
  }

  function findInsertAnchor(checkout){
    if(!checkout) return null;

    return (
      checkout.closest(".mx-auto.flex.w-full.max-w-2xl") ||
      checkout.closest('[class*="max-w-2xl"]') ||
      checkout.closest('[class*="max-w-7xl"]') ||
      checkout.closest("main > div") ||
      checkout
    );
  }

  function installStyle(){
    if(document.getElementById("csa29-external-style")) return;

    var style = document.createElement("style");
    style.id = "csa29-external-style";
    style.textContent = CSS_TEXT;
    document.head.appendChild(style);
  }

  function mountStudio(){
    if(document.getElementById("csa29")) return true;

    var checkout = findCheckout();

    if(!checkout){
      mountAttempts += 1;

      if(mountAttempts < maxMountAttempts){
        window.setTimeout(mountStudio, 250);
      }

      return false;
    }

    var anchor = findInsertAnchor(checkout);
    var parent = anchor && anchor.parentNode;

    if(!anchor || !parent){
      mountAttempts += 1;

      if(mountAttempts < maxMountAttempts){
        window.setTimeout(mountStudio, 250);
      }

      return false;
    }

    installStyle();

    var host = document.createElement("div");
    host.id = "csa29-external-mount";
    host.setAttribute("data-classy-sa-external", "v29");
    host.innerHTML = MARKUP_TEXT;

    parent.insertBefore(host, anchor);

    (function(){
  "use strict";
  var root=document.getElementById("csa29");
  if(!root||root.dataset.csa29Ready==="1")return;
  root.dataset.csa29Ready="1";

  var isBuilder=/\/landing-builder(?:\/|\?|$)/i.test(location.pathname)||
    !!document.querySelector('[data-rbd-droppable-id="sections"], [data-rbd-drag-handle-draggable-id]');

  if(!isBuilder){
    document.body.classList.add("csa29-ready");
  }

  var $=function(selector,scope){return (scope||root).querySelector(selector)};
  var $$=function(selector,scope){return Array.prototype.slice.call((scope||root).querySelectorAll(selector))};
  var wait=function(ms){return new Promise(function(resolve){setTimeout(resolve,ms)})};
  var canvas=$("#csa29-canvas");
  var ctx=canvas.getContext("2d");
  var status=$("#csa29-status");
  var nativeBox=$("#csa29-native-box");
  var selectedNote=$("#csa29-selected-note");

  var cottonColors=[
    ["Dark Gray — رمادي غامق","#4b5056"],["Maroon — عنابي","#6b1727"],["Pink — وردي","#e6a0ba"],["Dark Green — أخضر غامق","#155941"],["Purple — بنفسجي","#6d4b8b"],["Sky Blue — أزرق سماوي","#77bce0"],["Off White — أوف وايت","#eee8da"],["Orange — برتقالي","#ef7d2e"],["Sand Beige — بيج رملي","#cdbb9a"],["Steel Gray — رمادي ستيل","#7d8993"],["White — أبيض","#ffffff"],["Royal Blue — أزرق ملكي","#2856a6"],["Dark Navy Blue — كحلي غامق","#111d36"],["Black — أسود","#111111"],["Gray — رمادي","#9ba1a6"],["Red — أحمر","#c42e45"],["Navy Blue — كحلي","#273450"]
  ];
  var leatherColors=[
    ["أخضر غامق","#163f31"],["رمادي فاتح","#b3b5b7"],["رمادي غامق","#4d4f52"],["أسود","#111111"],["كحلي","#1c2940"]
  ];
  var zones={
    front:[
      ["الصدر الأيسر",490,300],["الصدر الأيمن",310,300],["أعلى الكم الأيسر",650,300],["أسفل الكم الأيسر",665,510],["أعلى الكم الأيمن",150,300],["أسفل الكم الأيمن",135,510]
    ],
    back:[["أعلى الظهر",400,285],["منتصف الظهر",400,450],["أسفل الظهر",400,625]]
  };
  var zoneBoxes={
    front:[
      ["الصدر الأيسر",430,235,130,135],["الصدر الأيمن",240,235,130,135],["أعلى الكم الأيسر",590,225,135,150],["أسفل الكم الأيسر",610,445,130,150],["أعلى الكم الأيمن",75,225,135,150],["أسفل الكم الأيمن",60,445,130,150]
    ],
    back:[["أعلى الظهر",255,220,290,120],["منتصف الظهر",245,365,310,165],["أسفل الظهر",260,565,280,115]]
  };

  var state={
    step:0,side:"front",size:"",type:"",rib:"سادة أسود",bodyColor:"",bodyHex:"#7b182b",sleeveColor:"",sleeveHex:"#185a43",orderType:"طلب فردي",qty:1,cap:false,internalPrint:false,groupName:"",sizeDistribution:"",groupNames:"",notes:"",selected:-1,elements:[]
  };
  var drag={active:false,index:-1,dx:0,dy:0};
  var native={sizeButton:null,typeButton:null,note:null,form:null,fileInputs:[],quantity:null};

  function norm(value){return String(value||"").trim().toLowerCase().replace(/[\u064B-\u065F\u0670]/g,"").replace(/[أإآ]/g,"ا").replace(/ى/g,"ي").replace(/ة/g,"ه").replace(/ؤ/g,"و").replace(/ئ/g,"ي").replace(/[\s\-_–—]+/g,"")}
  function esc(value){return String(value||"").replace(/[&<>\"']/g,function(ch){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;"}[ch]})}
  function setStatus(text,type){status.textContent=text;status.className="csa29-status"+(type?" is-"+type:"")}
  function materialParts(){
    var type=state.type;
    if(type==="جلد بالكامل")return{body:"leather",sleeve:"leather"};
    if(type==="قطن بالكامل")return{body:"cotton",sleeve:"cotton"};
    if(type==="جسم قطن وأكمام جلد")return{body:"cotton",sleeve:"leather"};
    if(type==="جسم جلد وأكمام قطن")return{body:"leather",sleeve:"cotton"};
    return{body:"",sleeve:""};
  }
  function getColorList(part){var material=materialParts()[part];return material==="cotton"?cottonColors:material==="leather"?leatherColors:[]}
  function renderColors(part){
    var target=part==="body"?$("#csa29-body-colors"):$("#csa29-sleeve-colors");
    var list=getColorList(part);
    if(!list.length){target.innerHTML='<div class="csa29-empty-colors">اختَر نوع الجاكيت أولًا لعرض ألوان الخامة المناسبة.</div>';return}
    var selected=part==="body"?state.bodyColor:state.sleeveColor;
    target.innerHTML='<div class="csa29-swatches">'+list.map(function(item){return'<button type="button" class="csa29-swatch '+(selected===item[0]?"is-active":"")+'" data-csa29-color-part="'+part+'" data-csa29-color-name="'+esc(item[0])+'" data-csa29-color-hex="'+item[1]+'"><i style="background:'+item[1]+'"></i>'+esc(item[0])+'</button>'}).join("")+'</div>';
  }
  function resetInvalidColors(){
    var bodyList=getColorList("body").map(function(x){return x[0]});
    var sleeveList=getColorList("sleeve").map(function(x){return x[0]});
    if(bodyList.indexOf(state.bodyColor)===-1){state.bodyColor=""}
    if(sleeveList.indexOf(state.sleeveColor)===-1){state.sleeveColor=""}
  }
  function addElement(side){
    if(state.elements.length>=4){setStatus("الحد الأقصى 4 عناصر نصية أو صور داخل التصميم.","warning");return}
    var zone=zones[side][0];
    state.elements.push({id:Date.now()+Math.random(),side:side,kind:"text",zone:zone[0],text:"",image:null,fileName:"",units:1,scale:1,rotation:0,opacity:1,color:"#ffffff",x:zone[1],y:zone[2],manual:false});
    state.selected=state.elements.length-1;
    renderElements();draw();scheduleSummary();
  }
  function zoneOptions(side,current){return zones[side].map(function(z){return'<option '+(z[0]===current?"selected":"")+'>'+esc(z[0])+'</option>'}).join("")}
  function elementCard(el,index){
    var imageReady=el.image?"is-ready":"";
    var inputBlock=el.kind==="text"?'<div class="csa29-field"><label>النص</label><input data-csa29-el-text="'+index+'" value="'+esc(el.text)+'" placeholder="مثال: RH أو Class of 2027"></div><div class="csa29-field"><label>لون النص</label><select data-csa29-el-color="'+index+'"><option value="#ffffff" '+(el.color==="#ffffff"?"selected":"")+'>أبيض</option><option value="#f0d288" '+(el.color==="#f0d288"?"selected":"")+'>ذهبي</option><option value="#111111" '+(el.color==="#111111"?"selected":"")+'>أسود</option><option value="#ce1126" '+(el.color==="#ce1126"?"selected":"")+'>أحمر</option><option value="#007a49" '+(el.color==="#007a49"?"selected":"")+'>أخضر</option></select></div>':el.kind==="image"?'<div class="csa29-field"><label class="csa29-upload '+imageReady+'">'+(el.image?"استبدال الصورة":"رفع صورة كرتونية أو باتش")+'<input type="file" accept="image/png,image/jpeg,image/webp" data-csa29-el-file="'+index+'"><span class="csa29-file-name">'+esc(el.fileName||"PNG / JPG / WebP — بحد أقصى 8 MB")+'</span></label></div>':'<div class="csa29-empty-colors">هذا العنصر مضبوط على «لا شيء» ولن يظهر في المعاينة أو الحساب.</div>';
    return '<article class="csa29-element '+(state.selected===index?"is-selected":"")+'" data-csa29-el-card="'+index+'"><div class="csa29-element-head"><strong>العنصر '+(index+1)+'</strong><span>'+esc(el.side==="front"?"الواجهة الأمامية":"الخلف")+'</span></div><div class="csa29-element-grid"><div class="csa29-field"><label>نوع العنصر</label><select data-csa29-el-kind="'+index+'"><option value="none" '+(el.kind==="none"?"selected":"")+'>لا شيء</option><option value="text" '+(el.kind==="text"?"selected":"")+'>نص</option><option value="image" '+(el.kind==="image"?"selected":"")+'>صورة / باتش</option></select></div><div class="csa29-field"><label>المكان</label><select data-csa29-el-zone="'+index+'">'+zoneOptions(el.side,el.zone)+'</select></div>'+inputBlock+'<div class="csa29-field"><label>وحدات التطريز التقديرية</label><select data-csa29-el-units="'+index+'"><option value="1" '+(el.units===1?"selected":"")+'>وحدة واحدة</option><option value="2" '+(el.units===2?"selected":"")+'>وحدتان — تصميم كبير أو مفصل</option></select></div></div><div class="csa29-range-row"><div><label>الحجم <span>'+Math.round(el.scale*100)+'%</span></label><input type="range" min="40" max="180" value="'+Math.round(el.scale*100)+'" data-csa29-el-scale="'+index+'"></div><div><label>الدوران <span>'+Math.round(el.rotation)+'°</span></label><input type="range" min="-45" max="45" value="'+Math.round(el.rotation)+'" data-csa29-el-rotation="'+index+'"></div><div><label>الشفافية <span>'+Math.round(el.opacity*100)+'%</span></label><input type="range" min="25" max="100" value="'+Math.round(el.opacity*100)+'" data-csa29-el-opacity="'+index+'"></div></div><div class="csa29-element-actions"><button type="button" class="csa29-btn" data-csa29-select="'+index+'">تحديد على المعاينة</button><button type="button" class="csa29-btn is-danger" data-csa29-remove="'+index+'">حذف العنصر</button></div></article>';
  }
  function renderElements(){
    $("#csa29-front-elements").innerHTML=state.elements.map(function(el,i){return el.side==="front"?elementCard(el,i):""}).join("")||'<div class="csa29-empty-colors">لم تتم إضافة عناصر إلى الواجهة الأمامية بعد.</div>';
    $("#csa29-back-elements").innerHTML=state.elements.map(function(el,i){return el.side==="back"?elementCard(el,i):""}).join("")||'<div class="csa29-empty-colors">لم تتم إضافة عناصر إلى الخلف بعد.</div>';
    $$('[data-csa29-add]').forEach(function(btn){btn.disabled=state.elements.length>=4});
    selectedNote.classList.toggle("is-visible",state.selected>=0);
  }
  function setZone(el,name){var z=zones[el.side].filter(function(item){return item[0]===name})[0]||zones[el.side][0];el.zone=z[0];el.x=z[1];el.y=z[2];el.manual=false}
  function roundedRect(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
  function drawRib(x,y,w,h){ctx.fillStyle="#111";roundedRect(x,y,w,h,8);ctx.fill();if(state.rib==="أسود بخطين أبيض"){ctx.strokeStyle="#f4f4f4";ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x+8,y+h*.35);ctx.lineTo(x+w-8,y+h*.35);ctx.moveTo(x+8,y+h*.65);ctx.lineTo(x+w-8,y+h*.65);ctx.stroke()}}
  function drawJacket(guides){
    var body=state.bodyHex||"#731a2c",sleeve=state.sleeveHex||"#185a43";
    var bg=ctx.createRadialGradient(400,420,60,400,420,520);bg.addColorStop(0,"#1a2821");bg.addColorStop(1,"#070908");ctx.fillStyle=bg;ctx.fillRect(0,0,800,900);
    ctx.save();ctx.shadowColor="rgba(0,0,0,.55)";ctx.shadowBlur=28;ctx.shadowOffsetY=18;
    ctx.fillStyle=sleeve;ctx.beginPath();ctx.moveTo(275,215);ctx.lineTo(188,235);ctx.lineTo(72,620);ctx.lineTo(183,652);ctx.lineTo(298,390);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(525,215);ctx.lineTo(612,235);ctx.lineTo(728,620);ctx.lineTo(617,652);ctx.lineTo(502,390);ctx.closePath();ctx.fill();
    ctx.fillStyle=body;ctx.beginPath();ctx.moveTo(285,195);ctx.quadraticCurveTo(400,165,515,195);ctx.lineTo(560,720);ctx.quadraticCurveTo(400,760,240,720);ctx.closePath();ctx.fill();ctx.restore();
    ctx.fillStyle="#101010";ctx.beginPath();ctx.moveTo(335,180);ctx.quadraticCurveTo(400,235,465,180);ctx.lineTo(438,130);ctx.quadraticCurveTo(400,105,362,130);ctx.closePath();ctx.fill();
    if(state.rib==="أسود بخطين أبيض"){ctx.strokeStyle="#f5f5f5";ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(352,143);ctx.quadraticCurveTo(400,180,448,143);ctx.stroke();ctx.beginPath();ctx.moveTo(360,156);ctx.quadraticCurveTo(400,188,440,156);ctx.stroke()}
    drawRib(234,706,332,45);drawRib(74,608,105,44);drawRib(621,608,105,44);
    if(state.side==="front"){ctx.strokeStyle="rgba(255,255,255,.75)";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(400,205);ctx.lineTo(400,715);ctx.stroke();for(var y=255;y<675;y+=82){ctx.fillStyle="#e6e7e6";ctx.beginPath();ctx.arc(400,y,7,0,Math.PI*2);ctx.fill()}}
    else{ctx.strokeStyle="rgba(255,255,255,.13)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(290,250);ctx.quadraticCurveTo(400,205,510,250);ctx.stroke()}
    ctx.fillStyle="rgba(255,255,255,.75)";ctx.font="700 18px Cairo,Arial";ctx.textAlign="left";ctx.fillText(state.side==="front"?"الواجهة الأمامية":"الخلف",28,42);
    ctx.fillStyle="rgba(255,255,255,.48)";ctx.font="600 13px Cairo,Arial";ctx.fillText("قالب تنظيمي — ليس صورة المنتج النهائي",28,68);
    if(guides){ctx.save();ctx.setLineDash([8,8]);ctx.lineWidth=2;zoneBoxes[state.side].forEach(function(z){ctx.strokeStyle="rgba(207,166,79,.48)";ctx.strokeRect(z[1],z[2],z[3],z[4]);ctx.fillStyle="rgba(240,210,136,.72)";ctx.font="600 11px Cairo,Arial";ctx.textAlign="center";ctx.fillText(z[0],z[1]+z[3]/2,z[2]+14)});ctx.restore()}
  }
  function elementBounds(el){
    if(el.kind==="text"){var size=48*el.scale;ctx.font="800 "+size+"px Cairo,Arial";var width=Math.min(300,Math.max(70,ctx.measureText(el.text||"نص").width));return{x:el.x-width/2,y:el.y-size/1.2,w:width,h:size*1.25}}
    if(el.kind==="image"&&el.image){var ratio=el.image.width/el.image.height||1;var w=160*el.scale,h=w/ratio;if(h>190*el.scale){h=190*el.scale;w=h*ratio}return{x:el.x-w/2,y:el.y-h/2,w:w,h:h}}
    return{x:el.x-45,y:el.y-25,w:90,h:50}
  }
  function drawElement(el,index){
    if(el.side!==state.side||el.kind==="none")return;
    ctx.save();ctx.globalAlpha=el.opacity;ctx.translate(el.x,el.y);ctx.rotate(el.rotation*Math.PI/180);
    if(el.kind==="text"){var size=48*el.scale;ctx.font="800 "+size+"px Cairo,Arial";ctx.textAlign="center";ctx.textBaseline="middle";ctx.lineWidth=Math.max(2,size*.06);ctx.strokeStyle=el.color==="#111111"?"rgba(255,255,255,.75)":"rgba(0,0,0,.55)";ctx.strokeText(el.text||"نص",0,0,300);ctx.fillStyle=el.color;ctx.fillText(el.text||"نص",0,0,300)}
    else if(el.kind==="image"&&el.image){var b=elementBounds(el);ctx.drawImage(el.image,-b.w/2,-b.h/2,b.w,b.h)}
    else if(el.kind==="image"){ctx.strokeStyle="#d0a64d";ctx.setLineDash([6,5]);ctx.strokeRect(-65,-45,130,90);ctx.fillStyle="#d9c28e";ctx.font="700 13px Cairo,Arial";ctx.textAlign="center";ctx.fillText("ارفع الصورة",0,4)}
    ctx.restore();
    if(state.selected===index){var b2=elementBounds(el);ctx.save();ctx.strokeStyle="#f0d288";ctx.lineWidth=3;ctx.setLineDash([7,5]);ctx.strokeRect(b2.x-7,b2.y-7,b2.w+14,b2.h+14);ctx.restore()}
  }
  function draw(guides){drawJacket(guides!==false);state.elements.forEach(drawElement)}
  function canvasPoint(event){var rect=canvas.getBoundingClientRect();return{x:(event.clientX-rect.left)*canvas.width/rect.width,y:(event.clientY-rect.top)*canvas.height/rect.height}}
  function hitTest(point){for(var i=state.elements.length-1;i>=0;i--){var el=state.elements[i];if(el.side!==state.side||el.kind==="none")continue;var b=elementBounds(el);if(point.x>=b.x-12&&point.x<=b.x+b.w+12&&point.y>=b.y-12&&point.y<=b.y+b.h+12)return i}return-1}
  canvas.addEventListener("pointerdown",function(event){var p=canvasPoint(event),index=hitTest(p);if(index<0)return;state.selected=index;drag.active=true;drag.index=index;drag.dx=p.x-state.elements[index].x;drag.dy=p.y-state.elements[index].y;canvas.setPointerCapture(event.pointerId);renderElements();draw()});
  canvas.addEventListener("pointermove",function(event){if(!drag.active)return;var p=canvasPoint(event),el=state.elements[drag.index];el.x=Math.max(55,Math.min(745,p.x-drag.dx));el.y=Math.max(100,Math.min(760,p.y-drag.dy));el.manual=true;draw()});
  function stopDrag(){if(drag.active){drag.active=false;scheduleSummary()}}
  canvas.addEventListener("pointerup",stopDrag);canvas.addEventListener("pointercancel",stopDrag);

  function setStep(step){state.step=Math.max(0,Math.min(3,step));$$('[data-csa29-step]').forEach(function(el){el.classList.toggle("is-active",Number(el.dataset.csa29Step)===state.step)});$$('[data-csa29-progress]').forEach(function(el){el.classList.toggle("is-active",Number(el.dataset.csa29Progress)===state.step)});var titles=["الخطوة 1: هيكل الجاكيت","الخطوة 2: تصميم الواجهة الأمامية","الخطوة 3: تصميم الخلف","الخطوة 4: المراجعة النهائية"];$("#csa29-title").textContent=titles[state.step];if(state.step===1)setSide("front");if(state.step===2)setSide("back");$("#csa29-prev").style.visibility=state.step===0?"hidden":"visible";$("#csa29-next").style.display=state.step===3?"none":"inline-block";if(state.step===3)renderReview();root.scrollIntoView({behavior:"smooth",block:"start"})}
  function setSide(side){state.side=side;$$('[data-csa29-side]').forEach(function(btn){btn.classList.toggle("is-active",btn.dataset.csa29Side===side)});draw()}
  function stickerUnits(){return state.elements.reduce(function(sum,el){return sum+(el.kind!=="none"?Number(el.units||1):0)},0)}
  function buildSummary(){
    var active=state.elements.filter(function(el){return el.kind!=="none"});var units=stickerUnits(),extra=Math.max(0,units-2);var lines=["ملخص تصميم Classy SA","المقاس: "+(state.size||"لم يُحدد"),"نوع الجاكيت: "+(state.type||"لم يُحدد"),"لون الجسم: "+(state.bodyColor||"لم يُحدد"),"لون الأكمام: "+(state.sleeveColor||"لم يُحدد"),"الأطراف: "+state.rib,"نوع الطلب: "+state.orderType,"عدد الجاكيتات لنفس التصميم: "+state.qty];
    if(state.orderType!=="طلب فردي"){lines.push("اسم المجموعة/الدفعة: "+(state.groupName||"غير مكتوب"));lines.push("توزيع المقاسات: "+(state.sizeDistribution||"غير مكتوب"));lines.push("أسماء/ملاحظات المجموعة: "+(state.groupNames||"غير مكتوب"));lines.push("الطباعة الداخلية: "+(state.internalPrint?"نعم +30 AED":"لا"))}
    lines.push("كاب التخرج: "+(state.cap?"نعم +30 AED":"لا"));lines.push("إجمالي وحدات التطريز التقديرية: "+units);lines.push("الوحدات الإضافية بعد أول وحدتين: "+extra+(extra?" × 20 AED":""));
    active.forEach(function(el,i){lines.push("العنصر "+(i+1)+": "+(el.side==="front"?"أمام":"خلف")+" | "+(el.kind==="text"?"نص: "+(el.text||"غير مكتوب"):"صورة: "+(el.fileName||"لم تُرفع"))+" | المكان: "+el.zone+" | وحدات: "+el.units+(el.manual?" | تم تعديل الموضع بالسحب":""))});
    if(!active.length)lines.push("عناصر التصميم: لا شيء");
    lines.push("ملاحظات إضافية: "+(state.notes||"لا توجد"));lines.push("تنبيه: المعاينة تنظيمية، ويجب رفع الصور الأصلية في نموذج Easy Orders وإرسال المعاينتين عبر واتساب.");lines.push("الشحن الأساسي: 45 AED — التكلفة النهائية تؤكد عبر واتساب.");return lines.join("\n")
  }
  function renderReview(){
    var units=stickerUnits(),extra=Math.max(0,units-2),active=state.elements.filter(function(el){return el.kind!=="none"});
    $("#csa29-review").innerHTML='<div><b>الهيكل</b>'+(esc(state.size||"لم يحدد"))+'<br>'+esc(state.type||"لم يحدد")+'</div><div><b>الألوان</b>الجسم: '+esc(state.bodyColor||"لم يحدد")+'<br>الأكمام: '+esc(state.sleeveColor||"لم يحدد")+'</div><div><b>الطلب</b>'+esc(state.orderType)+'<br>الكمية: '+state.qty+'</div><div><b>عناصر التصميم</b>'+active.length+' من 4 عناصر<br>'+units+' وحدة تطريز تقديرية</div><div><b>الإضافات</b>'+(extra?extra+' × 20 AED':'لا توجد وحدات إضافية')+'<br>'+(state.cap?'كاب +30 AED':'بدون كاب')+'</div><div><b>الطباعة الداخلية</b>'+(state.internalPrint?'مضافة +30 AED':'غير مضافة')+'<br>السعر الأساسي: '+(160*state.qty)+' AED قبل الإضافات والشحن</div>';
    $("#csa29-summary").textContent=buildSummary();scheduleSummary();
  }
  var summaryTimer=null;
  function scheduleSummary(){clearTimeout(summaryTimer);summaryTimer=setTimeout(function(){var field=findDetailsField();if(field)setNativeValue(field,buildSummary())},160)}
  function setNativeValue(element,value){
    if(!element)return false;
    value=String(value==null?"":value);
    if(element.value===value)return true;
    var proto=element.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;
    var descriptor=Object.getOwnPropertyDescriptor(proto,"value");
    if(descriptor&&descriptor.set)descriptor.set.call(element,value);else element.value=value;
    ["input","change","blur"].forEach(function(name){
      element.dispatchEvent(new Event(name,{bubbles:true}));
    });
    return true
  }
  function outside(selector){return Array.prototype.slice.call(document.querySelectorAll(selector)).filter(function(el){return !root.contains(el)})}
  function findDetailsField(){
    var candidates=outside([
      'textarea[name="note"]',
      'input[name="note"]',
      'textarea[name="sa_national_address"]',
      'input[name="sa_national_address"]',
      'textarea[placeholder*="تفاصيل توزيع التصميم"]',
      'input[placeholder*="تفاصيل توزيع التصميم"]',
      'textarea[placeholder*="ملاحظات زيادة"]',
      'input[placeholder*="ملاحظات زيادة"]'
    ].join(','));
    native.note=candidates[0]||null;
    return native.note
  }
  function findNativeButton(kind){
    var wanted=kind==="size"?"المقاس":"نوعالجاكيت";
    var buttons=outside('button[aria-haspopup="listbox"],button[aria-haspopup="true"],button[id^="headlessui-listbox-button"]');

    for(var i=0;i<buttons.length;i++){
      var button=buttons[i];
      var node=button;
      var combined=norm(button.textContent);
      for(var depth=0;node&&depth<6;depth++,node=node.parentElement){
        combined+=norm(node.textContent);
        if(combined.indexOf(wanted)!==-1)return button;
      }
    }

    var headings=outside("h1,h2,h3,h4,label,span,p");
    for(var h=0;h<headings.length;h++){
      if(norm(headings[h].textContent).indexOf(wanted)===-1)continue;
      var parent=headings[h];
      for(var d=0;parent&&d<7;d++,parent=parent.parentElement){
        var match=parent.querySelector&&parent.querySelector('button[aria-haspopup="listbox"],button[aria-haspopup="true"],button[id^="headlessui-listbox-button"]');
        if(match&&!root.contains(match))return match;
      }
    }
    return null
  }
  async function applyListbox(kind,value){
    if(!value)return false;var button=findNativeButton(kind);if(!button)return false;if(norm(button.textContent).indexOf(norm(value))!==-1)return true;button.click();var option=null;
    for(var attempt=0;attempt<24&&!option;attempt++){await wait(55);var options=outside('[role="option"],[id^="headlessui-listbox-option"]');option=options.filter(function(el){var t=norm(el.textContent);return t===norm(value)||t.indexOf(norm(value))!==-1})[0]||null}
    if(!option)return false;option.click();await wait(160);button=findNativeButton(kind)||button;return norm(button.textContent).indexOf(norm(value))!==-1
  }
  function findForm(){native.form=outside(".product_form_checkout,form").filter(function(el){return el.matches(".product_form_checkout")||el.querySelector('input[name="full_name"],input[type="tel"],button.checkout_btn,button[type="submit"]')})[0]||null;return native.form}
  function findFiles(){var form=findForm();native.fileInputs=form?Array.prototype.slice.call(form.querySelectorAll('input[type="file"]')):outside('input[type="file"]');return native.fileInputs}
  function findQuantity(){
    var form=findForm()||document;
    var input=Array.prototype.slice.call(form.querySelectorAll('input[type="number"],input[name="quantity"]')).filter(function(el){return !root.contains(el)})[0];
    if(input){native.quantity={type:"input",input:input};return native.quantity}

    var containers=Array.prototype.slice.call(form.querySelectorAll('.quantity_container,.in-product-quantity-counter')).filter(function(el){return !root.contains(el)});
    for(var i=0;i<containers.length;i++){
      var buttons=Array.prototype.slice.call(containers[i].querySelectorAll('button'));
      if(buttons.length<2)continue;
      var numberNode=Array.prototype.slice.call(containers[i].querySelectorAll('p,span')).filter(function(el){return /^\d+$/.test(el.textContent.trim())})[0];
      if(numberNode){
        native.quantity={type:"buttons",plus:buttons[0],minus:buttons[1],number:numberNode};
        return native.quantity
      }
    }
    return null
  }
  async function applyQuantity(qty){var control=findQuantity();if(!control)return false;if(control.type==="input"){setNativeValue(control.input,String(qty));return Number(control.input.value)===Number(qty)}var current=Number(control.number&&control.number.textContent.trim());if(!Number.isFinite(current))return false;var guard=0;while(current!==qty&&guard<55){guard++;var c=findQuantity();if(!c||c.type!=="buttons")break;(current<qty?c.plus:c.minus).click();await wait(45);current=Number(c.number&&c.number.textContent.trim())}return current===qty}
  function discoverNative(){
    if(isBuilder)return false;
    native.sizeButton=findNativeButton("size");
    native.typeButton=findNativeButton("type");
    native.note=findDetailsField();
    native.form=findForm();
    findFiles();
    findQuantity();

    var parts=[
      "المقاس: "+(native.sizeButton?"تم العثور عليه":"غير موجود بعد"),
      "نوع الجاكيت: "+(native.typeButton?"تم العثور عليه":"غير موجود بعد"),
      "تفاصيل التصميم: "+(native.note?"تم العثور على الحقل":"غير موجودة"),
      "نموذج الشراء: "+(native.form?"موجود":"غير موجود بعد")
    ];
    var html="<strong>حالة الربط:</strong> "+parts.join(" — ");
    if(nativeBox.innerHTML!==html)nativeBox.innerHTML=html;
    if(native.note)scheduleSummary();
    return !!(native.form&&native.note)
  }
  function highlight(element){if(!element)return;element.classList.remove("csa29-native-highlight");void element.offsetWidth;element.classList.add("csa29-native-highlight")}
  function scrollToElement(element){if(!element)return false;var top=window.pageYOffset+element.getBoundingClientRect().top-24;window.scrollTo({top:Math.max(0,top),behavior:"smooth"});highlight(element);return true}
  async function continueOrder(){
    if(isBuilder){
      setStatus("هذه معاينة داخل Landing Builder. احفظي الصفحة واختبري الربط من رابط المنتج المنشور.","warning");
      return
    }
    state.size=$("#csa29-size").value;state.type=$("#csa29-type").value;state.notes=$("#csa29-notes").value.trim();state.qty=Math.max(1,Math.min(50,Number($("#csa29-qty").value)||1));
    if(!state.size||!state.type){setStatus("اختَر المقاس ونوع الجاكيت قبل متابعة الطلب.","error");setStep(0);return}
    if(!state.bodyColor||!state.sleeveColor){setStatus("اختَر لون الجسم ولون الأكمام قبل متابعة الطلب.","error");setStep(0);return}
    var invalid=state.elements.filter(function(el){return el.kind==="text"&&!el.text.trim()||el.kind==="image"&&!el.image});if(invalid.length){setStatus("أكمل النص أو الصورة لكل عنصر مضاف، أو اختر «لا شيء».","error");return}
    discoverNative();var field=findDetailsField();if(!field){setStatus("لم يتم العثور على خانة «تفاصيل توزيع التصميم». تأكدي من وجود textarea باسم note أو حقل sa_national_address داخل نموذج الشراء.","error");return}
    setNativeValue(field,buildSummary());setStatus("جاري تطبيق المقاس ونوع الجاكيت والكمية على نموذج Easy Orders...","warning");
    var results=await Promise.all([applyListbox("size",state.size),applyListbox("type",state.type)]);var qtyOk=await applyQuantity(state.qty);setNativeValue(field,buildSummary());var form=findForm();var images=state.elements.filter(function(el){return el.kind==="image"}).length;var nativeFiles=findFiles().filter(function(input){return input.files&&input.files.length}).length;
    if(form){scrollToElement(form);var message=(results[0]&&results[1]?"تم تطبيق المقاس ونوع الجاكيت.":"تم حفظ ملخص التصميم، لكن راجع المقاس ونوع الجاكيت الأصليين يدويًا.")+(qtyOk?" تم تطبيق الكمية.":" راجع عداد الكمية الأصلي.")+(images>nativeFiles?" ارفع الصور الأصلية في خانات الصور الأربع.":"");setStatus(message,results[0]&&results[1]?"ok":"warning")}
    else setStatus("تم حفظ الملخص، لكن لم يتم العثور على نموذج الشراء الأصلي أسفل الاستوديو.","error")
  }
  function savePreview(side){var oldSide=state.side,oldSelected=state.selected;state.side=side;state.selected=-1;draw(false);canvas.toBlob(function(blob){if(!blob){setStatus("تعذر حفظ المعاينة في هذا المتصفح.","error");return}var url=URL.createObjectURL(blob),link=document.createElement("a");link.href=url;link.download="Classy-SA-"+(side==="front"?"front":"back")+"-preview.png";document.body.appendChild(link);link.click();link.remove();setTimeout(function(){URL.revokeObjectURL(url)},1200);setStatus("تم حفظ معاينة "+(side==="front"?"الأمام":"الخلف")+". أرفقها عبر واتساب بعد إكمال التصميم.","ok")},"image/png");state.side=oldSide;state.selected=oldSelected;draw()}
  function openWhatsapp(){state.notes=$("#csa29-notes").value.trim();var message="مرحبًا Classy SA، أرسل تفاصيل تصميم الجاكيت للتأكيد:\n\n"+buildSummary()+"\n\nسأرفق صورة معاينة الأمام والخلف في الرسالة التالية.";window.open("https://wa.me/971504335484?text="+encodeURIComponent(message),"_blank","noopener")}

  root.addEventListener("click",function(event){
    var progress=event.target.closest("[data-csa29-progress]");if(progress){setStep(Number(progress.dataset.csa29Progress));return}
    var side=event.target.closest("[data-csa29-side]");if(side){setSide(side.dataset.csa29Side);return}
    var rib=event.target.closest("[data-csa29-rib]");if(rib){state.rib=rib.dataset.csa29Rib;$$('[data-csa29-rib]').forEach(function(b){b.classList.toggle("is-active",b===rib)});draw();scheduleSummary();return}
    var order=event.target.closest("[data-csa29-order]");if(order){state.orderType=order.dataset.csa29Order;$$('[data-csa29-order]').forEach(function(b){b.classList.toggle("is-active",b===order)});var group=state.orderType!=="طلب فردي";$("#csa29-group-box").classList.toggle("is-visible",group);if(!group){state.internalPrint=false;$("#csa29-internal-print").checked=false}scheduleSummary();return}
    var color=event.target.closest("[data-csa29-color-part]");if(color){var part=color.dataset.csa29ColorPart;if(part==="body"){state.bodyColor=color.dataset.csa29ColorName;state.bodyHex=color.dataset.csa29ColorHex}else{state.sleeveColor=color.dataset.csa29ColorName;state.sleeveHex=color.dataset.csa29ColorHex}renderColors(part);draw();scheduleSummary();return}
    var add=event.target.closest("[data-csa29-add]");if(add){addElement(add.dataset.csa29Add);return}
    var select=event.target.closest("[data-csa29-select]");if(select){state.selected=Number(select.dataset.csa29Select);state.side=state.elements[state.selected].side;renderElements();setSide(state.side);return}
    var remove=event.target.closest("[data-csa29-remove]");if(remove){var index=Number(remove.dataset.csa29Remove);state.elements.splice(index,1);state.selected=-1;renderElements();draw();scheduleSummary();return}
    var save=event.target.closest("[data-csa29-save]");if(save){savePreview(save.dataset.csa29Save);return}
    if(event.target.closest("[data-csa29-whatsapp]")){openWhatsapp();return}
    if(event.target.closest("[data-csa29-continue]")){continueOrder();return}
  });

  root.addEventListener("change",function(event){
    var el=event.target;
    if(el.id==="csa29-size"){state.size=el.value;scheduleSummary();return}
    if(el.id==="csa29-type"){state.type=el.value;resetInvalidColors();renderColors("body");renderColors("sleeve");draw();scheduleSummary();return}
    if(el.id==="csa29-qty"){state.qty=Math.max(1,Math.min(50,Number(el.value)||1));el.value=state.qty;scheduleSummary();return}
    if(el.id==="csa29-cap"){state.cap=el.checked;scheduleSummary();return}
    if(el.id==="csa29-internal-print"){state.internalPrint=el.checked;scheduleSummary();return}
    var kind=el.dataset.csa29ElKind;if(kind!==undefined){var i=Number(kind);state.elements[i].kind=el.value;if(el.value==="none"){state.elements[i].text="";state.elements[i].image=null;state.elements[i].fileName=""}renderElements();draw();scheduleSummary();return}
    var zone=el.dataset.csa29ElZone;if(zone!==undefined){var iz=Number(zone);setZone(state.elements[iz],el.value);draw();scheduleSummary();return}
    var units=el.dataset.csa29ElUnits;if(units!==undefined){state.elements[Number(units)].units=Number(el.value)||1;renderElements();draw();scheduleSummary();return}
    var colorIndex=el.dataset.csa29ElColor;if(colorIndex!==undefined){state.elements[Number(colorIndex)].color=el.value;draw();scheduleSummary();return}
    var fileIndex=el.dataset.csa29ElFile;if(fileIndex!==undefined&&el.files&&el.files[0]){var file=el.files[0],index=Number(fileIndex);if(file.size>8*1024*1024){setStatus("حجم الصورة أكبر من 8 MB.","error");el.value="";return}var reader=new FileReader();reader.onload=function(){var image=new Image();image.onload=function(){state.elements[index].image=image;state.elements[index].fileName=file.name;state.elements[index].kind="image";state.selected=index;renderElements();draw();scheduleSummary();setStatus("تمت إضافة الصورة إلى المعاينة. ارفع الملف الأصلي مرة أخرى في نموذج Easy Orders.","ok")};image.src=reader.result};reader.readAsDataURL(file);return}
  });

  root.addEventListener("input",function(event){
    var el=event.target;
    if(el.id==="csa29-group-name"){state.groupName=el.value.trim();scheduleSummary();return}
    if(el.id==="csa29-size-distribution"){state.sizeDistribution=el.value.trim();scheduleSummary();return}
    if(el.id==="csa29-group-names"){state.groupNames=el.value.trim();scheduleSummary();return}
    if(el.id==="csa29-notes"){state.notes=el.value.trim();$("#csa29-summary").textContent=buildSummary();scheduleSummary();return}
    var textIndex=el.dataset.csa29ElText;if(textIndex!==undefined){state.elements[Number(textIndex)].text=el.value;draw();scheduleSummary();return}
    var scaleIndex=el.dataset.csa29ElScale;if(scaleIndex!==undefined){state.elements[Number(scaleIndex)].scale=Number(el.value)/100;draw();return}
    var rotationIndex=el.dataset.csa29ElRotation;if(rotationIndex!==undefined){state.elements[Number(rotationIndex)].rotation=Number(el.value);draw();return}
    var opacityIndex=el.dataset.csa29ElOpacity;if(opacityIndex!==undefined){state.elements[Number(opacityIndex)].opacity=Number(el.value)/100;draw();return}
  });

  $("#csa29-prev").addEventListener("click",function(){setStep(state.step-1)});
  $("#csa29-next").addEventListener("click",function(){setStep(state.step+1)});

  renderColors("body");renderColors("sleeve");renderElements();draw();setStep(0);

  if(isBuilder){
    setStatus("وضع المعاينة: الاستوديو يعمل بصريًا هنا. الربط مع Easy Orders يبدأ فقط في صفحة المنتج المنشورة.","warning");
    nativeBox.innerHTML="<strong>حالة الربط:</strong> وضع معاينة Landing Builder — لا يتم لمس أدوات المحرر.";
  }else{
    var attempts=0;
    (function retryNative(){
      attempts++;
      if(discoverNative()||attempts>=18)return;
      setTimeout(retryNative,500);
    })();
    window.addEventListener("pageshow",function(){setTimeout(discoverNative,250)});
  }
})();

    return true;
  }

  if(document.readyState === "loading"){
    document.addEventListener("DOMContentLoaded", mountStudio, {once:true});
  }else{
    mountStudio();
  }

  window.addEventListener("pageshow", function(){
    if(!document.getElementById("csa29")){
      mountAttempts = 0;
      window.setTimeout(mountStudio, 120);
    }
  });
})();
