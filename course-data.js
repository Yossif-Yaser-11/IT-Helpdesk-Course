// بيانات كورس IT Help Desk التفاعلي الكامل (16 محورًا - 88 درسًا - 48 تحديًا)
window.IT_COURSE_DATA = {
  "courseTitle": "أكاديمية IT Help Desk",
  "courseSubtitle": "المسار التفاعلي الشامل من الصفر حتى الاحتراف — 16 محورًا • 88 درسًا عمليًا • محاكي CMD وتذاكر دعم فني",
  "totalModules": 16,
  "totalLessons": 88,
  "totalChallenges": 48,
  "modules": [
    {
      "id": "mod-1",
      "number": 1,
      "title": "المقدمة والمهام الإدارية",
      "subtitle": "خريطة المجال، مهام الدعم الفني، سياسة الـ IT، وتراخيص البرمجيات",
      "icon": "🎧",
      "color": "#FFE066",
      "lab": {
        "title": "مختبر تذكرة الترحيب الأولى",
        "prompt": "ابدأ يومك الأول كمهندس IT Help Desk! جرّب كتابة الأمر whoami أو hostname للتعرف على جهاز العمل واسم المستخدم الحالي.",
        "quickCmds": [
          "whoami",
          "hostname",
          "winver",
          "help"
        ],
        "targetCmds": [
          "whoami",
          "hostname",
          "winver"
        ]
      },
      "lessons": [
        {
          "id": "sec1",
          "num": 1,
          "title": "1. خريطة الكورس الشاملة",
          "enTitle": "IT Help Desk Crash Course",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-clipboard-list\"></i> المسؤوليات الأساسية</h3>\n<ul>\n<li><strong>الوصف الوظيفي:</strong> دور مهندس الدعم الفني.</li>\n<li><strong>سياسة IT:</strong> قواعد استخدام التكنولوجيا بالمؤسسة.</li>\n<li><strong>رخص البرمجيات:</strong> حقوق الشراء والاستخدام.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-virus\"></i> أنظمة التشغيل والأمان</h3>\n<ul>\n<li>أنواع أنظمة التشغيل (<span class=\"en-term\">OS Types</span>).</li>\n<li><strong>جدار الحماية:</strong> تأمين حركة الشبكة.</li>\n<li><strong>مكافحة الفيروسات:</strong> أنواع الفيروسات والحماية منها.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-desktop\"></i> الهاردوير والتخزين</h3>\n<ul>\n<li>الفرق بين الكمبيوتر ومحطة العمل (<span class=\"en-term\">Workstation</span>).</li>\n<li>إدارة الأقراص (<span class=\"en-term\">Disk Types &amp; Volumes</span>).</li>\n<li>التعريفات (<span class=\"en-term\">Drivers</span>) والملحقات (طابعات وماسحات).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> الشبكات والبنية التحتية</h3>\n<ul>\n<li>بناء الشبكات، الكابلات، وأجهزة الشبكة.</li>\n<li>عناوين <span class=\"en-term\">IP Address</span>.</li>\n<li>بيئات الشبكة (<span class=\"en-term\">Domain vs Workgroup</span>) والصلاحيات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-cog\"></i> بيئة المستخدم والصيانة</h3>\n<ul>\n<li>ملفات المستخدمين (<span class=\"en-term\">User Profiles</span>) وإعداد البريد.</li>\n<li>إجراءات النسخ الاحتياطي (<span class=\"en-term\">Backup</span>).</li>\n<li>طرق تثبيت الويندوز وحل مشكلاته (<span class=\"en-term\">Troubleshooting</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "1. خريطة الكورس الشاملة IT Help Desk Crash Course نظرة عامة المسؤوليات الأساسية الوصف الوظيفي: دور مهندس الدعم الفني. سياسة IT: قواعد استخدام التكنولوجيا بالمؤسسة. رخص البرمجيات: حقوق الشراء والاستخدام. أنظمة التشغيل والأمان أنواع أنظمة التشغيل ( OS Types ). جدار الحماية: تأمين حركة الشبكة. مكافحة الفيروسات: أنواع الفيروسات والحماية منها. الهاردوير والتخزين الفرق بين الكمبيوتر ومحطة العمل ( Workstation ). إدارة الأقراص ( Disk Types & Volumes ). التعريفات ( Drivers ) والملحقات (طابعات وماسحات). الشبكات والبنية التحتية بناء الشبكات، الكابلات، وأجهزة الشبكة. عناوين IP Address . بيئات الشبكة ( Domain vs Workgroup ) والصلاحيات. بيئة المستخدم والصيانة ملفات المستخدمين ( User Profiles ) وإعداد البريد. إجراءات النسخ الاحتياطي ( Backup ). طرق تثبيت الويندوز وحل مشكلاته ( Troubleshooting )."
        },
        {
          "id": "sec2",
          "num": 2,
          "title": "2. مهام وظيفة الدعم الفني",
          "enTitle": "IT Help Desk Job Description",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-check\"></i> المبدأ الأول: خدمة المستخدمين</h3>\n<ul>\n<li><strong>تعريف المستخدم (<span class=\"en-term\">User</span>):</strong> أي موظف لديه جهاز كمبيوتر بالشركة.</li>\n<li>صيانة أنظمة التشغيل (ويندوز أو لينكس).</li>\n<li>دعم برامج الأعمال (أوفيس، أوتوكاد، فوتوشوب).</li>\n<li>ضمان استمرارية برامج العمل وعدم تعطلها.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-file-signature\"></i> المبدأ الثاني: توثيق وتقارير العمل</h3>\n<ul>\n<li>توثيق كل الأعمال والمشاكل التي يتم حلها.</li>\n<li>استخدام نظام تذاكر (<span class=\"en-term\">Ticket System</span>) حتى لو كان يدوياً.</li>\n<li>إعداد تقرير شهري لتحديد المشاكل المحلولة لكل موظف.</li>\n<li><strong>الهدف:</strong> البرهنة وإثبات الأداء والكفاءة عند المساءلة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-wifi\"></i> إدارة الشبكات والاتصال</h3>\n<ul>\n<li>توفير واستقرار خدمة الإنترنت.</li>\n<li>تأمين الوصول إلى الملفات المشتركة (<span class=\"en-term\">Shared Files</span>).</li>\n<li>الاهتمام بالاتصال بالطابعات والقدرة على الطباعة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-screwdriver-wrench\"></i> خطوات حل المشاكل <span class=\"en-term\">Troubleshooting</span></h3>\n<ul>\n<li><strong>الخطوة الأولى (<span class=\"en-term\">Diagnosis</span>):</strong> تحليل وتشخيص المشكلة.</li>\n<li><strong>الخطوة الثانية:</strong> اتخاذ قرار الحل المناسب.</li>\n<li><strong>الخطوة الثالثة (<span class=\"en-term\">Reporting</span>):</strong> إعداد التقرير وتوثيق الحل.</li>\n</ul>\n</div>\n</div>",
          "searchText": "2. مهام وظيفة الدعم الفني IT Help Desk Job Description المهام اليومية المبدأ الأول: خدمة المستخدمين تعريف المستخدم ( User ): أي موظف لديه جهاز كمبيوتر بالشركة. صيانة أنظمة التشغيل (ويندوز أو لينكس). دعم برامج الأعمال (أوفيس، أوتوكاد، فوتوشوب). ضمان استمرارية برامج العمل وعدم تعطلها. المبدأ الثاني: توثيق وتقارير العمل توثيق كل الأعمال والمشاكل التي يتم حلها. استخدام نظام تذاكر ( Ticket System ) حتى لو كان يدوياً. إعداد تقرير شهري لتحديد المشاكل المحلولة لكل موظف. الهدف: البرهنة وإثبات الأداء والكفاءة عند المساءلة. إدارة الشبكات والاتصال توفير واستقرار خدمة الإنترنت. تأمين الوصول إلى الملفات المشتركة ( Shared Files ). الاهتمام بالاتصال بالطابعات والقدرة على الطباعة. خطوات حل المشاكل Troubleshooting الخطوة الأولى ( Diagnosis ): تحليل وتشخيص المشكلة. الخطوة الثانية: اتخاذ قرار الحل المناسب. الخطوة الثالثة ( Reporting ): إعداد التقرير وتوثيق الحل."
        },
        {
          "id": "sec3",
          "num": 3,
          "title": "3. سياسة تكنولوجيا المعلومات",
          "enTitle": "IT Policy",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-book\"></i> مفهوم وتطبيق السياسة</h3>\n<ul>\n<li><strong>التعريف:</strong> تنظيم استخدام موارد تكنولوجيا المعلومات داخل المؤسسة.</li>\n<li><strong>الدلالة:</strong> مؤشر على احترافية الشركة وسيرها في الطريق الصحيح.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-print\"></i> الأجهزة والموارد المشمولة</h3>\n<ul>\n<li>أجهزة الكمبيوتر والخوادم (<span class=\"en-term\">Servers</span>).</li>\n<li>شبكة الإنترنت الداخلية والخارجية.</li>\n<li>الطابعات (<span class=\"en-term\">Printers</span>) وملحقاتها.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-ban\"></i> بنود وقواعد السياسة</h3>\n<ul>\n<li>حظر استخدام منصات التواصل الاجتماعي (مثل فيسبوك) أثناء العمل.</li>\n<li>منع تخزين البيانات الشخصية على أجهزة الشركة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "3. سياسة تكنولوجيا المعلومات IT Policy الحوكمة والأمان مفهوم وتطبيق السياسة التعريف: تنظيم استخدام موارد تكنولوجيا المعلومات داخل المؤسسة. الدلالة: مؤشر على احترافية الشركة وسيرها في الطريق الصحيح. الأجهزة والموارد المشمولة أجهزة الكمبيوتر والخوادم ( Servers ). شبكة الإنترنت الداخلية والخارجية. الطابعات ( Printers ) وملحقاتها. بنود وقواعد السياسة حظر استخدام منصات التواصل الاجتماعي (مثل فيسبوك) أثناء العمل. منع تخزين البيانات الشخصية على أجهزة الشركة."
        },
        {
          "id": "sec4",
          "num": 4,
          "title": "4. رخص استخدام البرمجيات",
          "enTitle": "Software Licenses",
          "html": "<div class=\"sub-box\" style=\"margin-bottom: 16px;\">\n<h3><i class=\"fa-solid fa-tags\"></i> طبيعة الاستخدام</h3>\n<ul>\n<li><strong>الاستخدام التجاري (<span class=\"en-term\">Commercial</span>):</strong> للشركات والمؤسسات الربحية.</li>\n<li><strong>الاستخدام الشخصي (<span class=\"en-term\">Personal</span>):</strong> يكون مجانياً تماماً (<span class=\"en-term\">For Free</span>) في كثير من البرامج.</li>\n</ul>\n</div>\n<div class=\"table-wrap\"><table>\n<thead>\n<tr>\n<th>نوع الرخصة</th>\n<th>النطاق والخصائص</th>\n<th>ملاحظات ومثال</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>الرخص المجانية (<span class=\"en-term\">Free</span>)</strong></td>\n<td>مخصصة للاستخدام الشخصي فقط.</td>\n<td>غير مسموح باستخدامها تجارياً داخل الشركات.</td>\n</tr>\n<tr>\n<td><strong>رخص <span class=\"en-term\">OEM</span></strong></td>\n<td><strong>فريدة (<span class=\"en-term\">Unique</span>):</strong> مرتبطة بجهاز كمبيوتر واحد فقط (اللوحة الأم).</td>\n<td>إعادة التعيين تتطلب الاتصال بالدعم الفني عند تغيير الجهاز.</td>\n</tr>\n<tr>\n<td><strong>رخص <span class=\"en-term\">Open</span></strong></td>\n<td>تعمل على عدة أجهزة حسب عدد النسخ المشتراة.</td>\n<td>تعتمد على <strong>سيريال واحد</strong> لتفعيل عدة أجهزة معاً.</td>\n</tr>\n<tr>\n<td><strong>مفتوحة المصدر (<span class=\"en-term\">Open Source</span>)</strong></td>\n<td>مجانية ومتاحة للتعديل والتطوير للجميع.</td>\n<td>المثال الأبرز: نظام التشغيل لينكس (<span class=\"en-term\">Linux</span>).</td>\n</tr>\n</tbody>\n</table></div>",
          "searchText": "4. رخص استخدام البرمجيات Software Licenses التراخيص طبيعة الاستخدام الاستخدام التجاري ( Commercial ): للشركات والمؤسسات الربحية. الاستخدام الشخصي ( Personal ): يكون مجانياً تماماً ( For Free ) في كثير من البرامج. نوع الرخصة النطاق والخصائص ملاحظات ومثال الرخص المجانية ( Free ) مخصصة للاستخدام الشخصي فقط. غير مسموح باستخدامها تجارياً داخل الشركات. رخص OEM فريدة ( Unique ): مرتبطة بجهاز كمبيوتر واحد فقط (اللوحة الأم). إعادة التعيين تتطلب الاتصال بالدعم الفني عند تغيير الجهاز. رخص Open تعمل على عدة أجهزة حسب عدد النسخ المشتراة. تعتمد على سيريال واحد لتفعيل عدة أجهزة معاً. مفتوحة المصدر ( Open Source ) مجانية ومتاحة للتعديل والتطوير للجميع. المثال الأبرز: نظام التشغيل لينكس ( Linux )."
        }
      ],
      "challenges": [
        {
          "id": "m1_c1",
          "type": "mcq",
          "xp": 30,
          "question": "تذكرة دعم #101: موظف جديد يسأل عن القواعد المسموح بها لاستخدام أجهزة الشركة والبريد الإلكتروني والإنترنت. ما الوثيقة الرسمية التي تحكم ذلك؟",
          "options": [
            "سياسة تكنولوجيا المعلومات (IT Policy)",
            "جدول جرد الأصول (Inventory Sheet)",
            "ملف تعريف المستخدم (User Profile)",
            "سجل النظام (Registry)"
          ],
          "answer": 0,
          "explanation": "سياسة تكنولوجيا المعلومات (IT Policy) هي الوثيقة الرسمية التي تحدد قواعد الاستخدام الآمن للأجهزة والشبكة والبيانات داخل الشركة."
        },
        {
          "id": "m1_c2",
          "type": "tf",
          "xp": 25,
          "question": "تثبيت برامج مقرصنة (غير مرخصة) على أجهزة الشركة مقبول إذا كان يوفّر الميزانية ولا يؤثر على الأمان.",
          "answer": false,
          "explanation": "خطأ! البرمجيات غير المرخصة تعرّض الشركة لمخاطر أمنية كبيرة (فيروسات وثغرات) ومساءلة قانونية، ويجب الالتزام بتراخيص البرمجيات الرسمية."
        },
        {
          "id": "m1_c3",
          "type": "mcq",
          "xp": 35,
          "question": "أي من المهام التالية تقع في صميم الوصف الوظيفي لمهندس IT Help Desk؟",
          "options": [
            "استقبال بلاغات الأعطال وتشخيص وحل مشاكل الأجهزة والشبكة والمستخدمين",
            "إعداد القوائم المالية والضرائب للشركة",
            "تصميم الإعلانات التجارية فقط",
            "توظيف مديري الأقسام الإدارية"
          ],
          "answer": 0,
          "explanation": "مهمة مهندس IT Help Desk الأساسية هي الدعم الفني للمستخدمين، وحل أعطال الهاردوير والسوفتوير والشبكات، وتوثيق البلاغات."
        }
      ]
    },
    {
      "id": "mod-2",
      "number": 2,
      "title": "الأنظمة والحماية والأجهزة",
      "subtitle": "أنظمة التشغيل، جدار الحماية، مضاد الفيروسات، والخوادم",
      "icon": "🛡️",
      "color": "#A3E4D7",
      "lab": {
        "title": "فحص معلومات نظام التشغيل",
        "prompt": "تحقق من تفاصيل نظام التشغيل والمواصفات الأساسية للجهاز باستخدام الأمر systeminfo أو winver.",
        "quickCmds": [
          "systeminfo",
          "winver",
          "control"
        ],
        "targetCmds": [
          "systeminfo",
          "winver"
        ]
      },
      "lessons": [
        {
          "id": "sec5",
          "num": 5,
          "title": "5. أنظمة التشغيل",
          "enTitle": "Operating Systems (OS)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gears\"></i> وظائف نظام التشغيل</h3>\n<ul>\n<li>استعراض وتصفح مكونات الكمبيوتر.</li>\n<li>عرض وإدارة واستخدام البيانات والملفات.</li>\n<li>تنزيل وتشغيل البرمجيات والتطبيقات (<span class=\"en-term\">Software</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-mobile-screen\"></i> أبرز أمثلة أنظمة التشغيل</h3>\n<ul>\n<li><strong>للحواسيب:</strong> ويندوز (<span class=\"en-term\">Windows</span>)، لينكس (<span class=\"en-term\">Linux</span>).</li>\n<li><strong>للهواتف الذكية:</strong> آي أو إس (<span class=\"en-term\">iOS</span>)، أندرويد (<span class=\"en-term\">Android</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "5. أنظمة التشغيل Operating Systems (OS) الأساسيات وظائف نظام التشغيل استعراض وتصفح مكونات الكمبيوتر. عرض وإدارة واستخدام البيانات والملفات. تنزيل وتشغيل البرمجيات والتطبيقات ( Software ). أبرز أمثلة أنظمة التشغيل للحواسيب: ويندوز ( Windows )، لينكس ( Linux ). للهواتف الذكية: آي أو إس ( iOS )، أندرويد ( Android )."
        },
        {
          "id": "sec6",
          "num": 6,
          "title": "6. الفرق بين جدار الحماية ومضاد الفيروسات",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-fire-flame-curved\"></i> جدار الحماية <span class=\"en-term\">Firewall</span></h3>\n<ul>\n<li><strong>التشبيه:</strong> بمثابة باب وشباك مغلق للمنزل لمنع دخول اللصوص.</li>\n<li><strong>المهام:</strong> حماية الشبكة من الهجمات الخارجية، والتحكم في دخول وخروج البيانات من وإلى الإنترنت.</li>\n<li><strong>الأنواع:</strong> متوفر كبرنامج (<span class=\"en-term\">Software</span>) أو كجهاز مستقل (<span class=\"en-term\">Hardware</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bug-slash\"></i> مضاد الفيروسات <span class=\"en-term\">Antivirus</span></h3>\n<ul>\n<li><strong>التشبيه:</strong> نظافة المنزل الداخلية والهواء والأدوية للحفاظ على الصحة.</li>\n<li><strong>المهام:</strong> فحص البرمجيات والملفات للتأكد من خلوها من البرمجيات الخبيثة.</li>\n<li><strong>التهديدات التي يصدها:</strong> البرمجيات الخبيثة (<span class=\"en-term\">Malware</span>)، الفيروسات المتسللة (<span class=\"en-term\">Worms</span>)، برامج التجسس (<span class=\"en-term\">Spyware</span>).</li>\n</ul>\n</div>\n</div>\n<div class=\"alert alert-info\">\n<i class=\"fa-solid fa-circle-info\"></i> <strong>التكامل والأهمية:</strong> أحدهما لا يغني عن الآخر؛ وجود الاثنين معاً ضروري لتأمين أي شركة.\n            </div>",
          "searchText": "6. الفرق بين جدار الحماية ومضاد الفيروسات أمن المعلومات جدار الحماية Firewall التشبيه: بمثابة باب وشباك مغلق للمنزل لمنع دخول اللصوص. المهام: حماية الشبكة من الهجمات الخارجية، والتحكم في دخول وخروج البيانات من وإلى الإنترنت. الأنواع: متوفر كبرنامج ( Software ) أو كجهاز مستقل ( Hardware ). مضاد الفيروسات Antivirus التشبيه: نظافة المنزل الداخلية والهواء والأدوية للحفاظ على الصحة. المهام: فحص البرمجيات والملفات للتأكد من خلوها من البرمجيات الخبيثة. التهديدات التي يصدها: البرمجيات الخبيثة ( Malware )، الفيروسات المتسللة ( Worms )، برامج التجسس ( Spyware ). التكامل والأهمية: أحدهما لا يغني عن الآخر؛ وجود الاثنين معاً ضروري لتأمين أي شركة."
        },
        {
          "id": "sec7",
          "num": 7,
          "title": "7. أنظمة الحوسبة والخوادم",
          "enTitle": "",
          "html": "<div class=\"table-wrap\"><table>\n<thead>\n<tr>\n<th>وجه المقارنة</th>\n<th>الكمبيوتر الشخصي (PC)</th>\n<th>محطة العمل (Workstation)</th>\n<th>السيرفر (Server)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>الشكل والمكان</strong></td>\n<td>لاب توب أو كمبيوتر مكتبي تقليدي.</td>\n<td>حجم أكبر قليلاً من الكمبيوتر العادي.</td>\n<td>يتواجد في غرفة مجهزة (<span class=\"en-term\">Data Center</span>).</td>\n</tr>\n<tr>\n<td><strong>القدرات والمكونات</strong></td>\n<td>إمكانيات محدودة بحد معين للاستخدام اليومي.</td>\n<td>يستوعب رامات أكثر وكروت شاشة أقوى.</td>\n<td>مواصفات فائقة لخدمة الشبكة بالكامل.</td>\n</tr>\n<tr>\n<td><strong>طبيعة العمل</strong></td>\n<td>مهام مكتبية وتصفح.</td>\n<td>مهام هندسية وتصميمات أصعب وأقوى.</td>\n<td>تشغيل مستمر <strong>24 ساعة</strong> دون توقف.</td>\n</tr>\n<tr>\n<td><strong>نظام التشغيل</strong></td>\n<td>أنظمة عادية (مثل Windows 10/11).</td>\n<td>أنظمة احترافية (مثل Windows Pro).</td>\n<td>نظام تشغيل خاص بالسيرفرات (<span class=\"en-term\">Windows Server / Linux</span>).</td>\n</tr>\n</tbody>\n</table></div>",
          "searchText": "7. أنظمة الحوسبة والخوادم البنية التحتية وجه المقارنة الكمبيوتر الشخصي (PC) محطة العمل (Workstation) السيرفر (Server) الشكل والمكان لاب توب أو كمبيوتر مكتبي تقليدي. حجم أكبر قليلاً من الكمبيوتر العادي. يتواجد في غرفة مجهزة ( Data Center ). القدرات والمكونات إمكانيات محدودة بحد معين للاستخدام اليومي. يستوعب رامات أكثر وكروت شاشة أقوى. مواصفات فائقة لخدمة الشبكة بالكامل. طبيعة العمل مهام مكتبية وتصفح. مهام هندسية وتصميمات أصعب وأقوى. تشغيل مستمر 24 ساعة دون توقف. نظام التشغيل أنظمة عادية (مثل Windows 10/11). أنظمة احترافية (مثل Windows Pro). نظام تشغيل خاص بالسيرفرات ( Windows Server / Linux )."
        }
      ],
      "challenges": [
        {
          "id": "m2_c1",
          "type": "mcq",
          "xp": 30,
          "question": "ما الفرق الجوهري بين جدار الحماية (Firewall) ومضاد الفيروسات (Antivirus)؟",
          "options": [
            "الـ Firewall يراقب ويتحكم في حركة الشبكة الداخلة والخارجة، بينما الـ Antivirus يفحص الملفات والبرامج لاكتشاف البرمجيات الخبيثة وإزالتها",
            "كلاهما يؤدي نفس الوظيفة تمامًا دون أي فرق",
            "الـ Firewall خاص بالطابعات فقط",
            "الـ Antivirus يمنع انقطاع الكهرباء عن السيرفر"
          ],
          "answer": 0,
          "explanation": "جدار الحماية يعمل كبوابة أمان للشبكة (Traffic Filtering)، بينما مضاد الفيروسات يفحص الملفات والعمليات داخل النظام."
        },
        {
          "id": "m2_c2",
          "type": "tf",
          "xp": 25,
          "question": "الخادم (Server) هو جهاز ذو مواصفات عالية ومصمم للعمل المستمر لتقديم خدمات وموارد لبقية أجهزة الشبكة.",
          "answer": true,
          "explanation": "صحيح! الخوادم تقدم خدمات مركزية مثل مشاركة الملفات، الدومين، البريد الإلكتروني، وقواعد البيانات لأجهزة العملاء (Clients)."
        },
        {
          "id": "m2_c3",
          "type": "cmd",
          "xp": 35,
          "question": "اكتب الاختصار الإنجليزي لنظام التشغيل (مكوّن من حرفين):",
          "placeholder": "مثال: OS",
          "accepted": [
            "os",
            "operating system"
          ],
          "explanation": "OS هو الاختصار القياسي لـ Operating System (نظام التشغيل) مثل Windows وLinux وmacOS."
        }
      ]
    },
    {
      "id": "mod-3",
      "number": 3,
      "title": "البايوس والإقلاع (BIOS & Boot)",
      "subtitle": "البايوس، مقارنة BIOS وUEFI، إعدادات SATA، الإقلاع، وتحديث البايوس",
      "icon": "⚙️",
      "color": "#FFD6A5",
      "lab": {
        "title": "مختبر التحقق من الإقلاع والنظام",
        "prompt": "قبل تحديث البايوس أو تغيير ترتيب الإقلاع، افحص طراز الجهاز وإصدار النظام عبر systeminfo أو msconfig.",
        "quickCmds": [
          "systeminfo",
          "msconfig",
          "help"
        ],
        "targetCmds": [
          "systeminfo",
          "msconfig"
        ]
      },
      "lessons": [
        {
          "id": "sec8",
          "num": 8,
          "title": "8. نظام البايوس",
          "enTitle": "BIOS",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-book-open\"></i> المعنى والتعريف</h3>\n<ul>\n<li><strong>الاسم الكامل:</strong> <span class=\"en-term\">Basic Input Output System</span>.</li>\n<li><strong>النوع:</strong> سوفت وير صغير مدمج يبدأ العمل فور تشغيل الجهاز.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-memory\"></i> المكونات الفيزيائية</h3>\n<ul>\n<li>مثبت على اللوحة الأم (<span class=\"en-term\">Motherboard</span>).</li>\n<li>عبارة عن رقاقة صغيرة (<span class=\"en-term\">Chipset</span>).</li>\n<li>يحتوي على الفيرم وير الخاص بالبايوس (<span class=\"en-term\">BIOS Firmware</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bolt\"></i> المهام والوظائف</h3>\n<ul>\n<li>التعرف على الهاردوير المتصل باللوحة الأم.</li>\n<li>التأكد من توافق الهاردوير ليعمل معاً بكفاءة.</li>\n<li>اكتشاف مشاكل الأجهزة والإبلاغ عنها (عبر صفارات أو رسائل).</li>\n</ul>\n</div>\n</div>",
          "searchText": "8. نظام البايوس BIOS الهاردوير المعنى والتعريف الاسم الكامل: Basic Input Output System . النوع: سوفت وير صغير مدمج يبدأ العمل فور تشغيل الجهاز. المكونات الفيزيائية مثبت على اللوحة الأم ( Motherboard ). عبارة عن رقاقة صغيرة ( Chipset ). يحتوي على الفيرم وير الخاص بالبايوس ( BIOS Firmware ). المهام والوظائف التعرف على الهاردوير المتصل باللوحة الأم. التأكد من توافق الهاردوير ليعمل معاً بكفاءة. اكتشاف مشاكل الأجهزة والإبلاغ عنها (عبر صفارات أو رسائل)."
        },
        {
          "id": "sec9",
          "num": 9,
          "title": "9. مقارنة البايوس واليوفي",
          "enTitle": "Legacy BIOS vs UEFI",
          "html": "<div class=\"table-wrap\"><table>\n<thead>\n<tr>\n<th>المعيار</th>\n<th>البايوس التقليدي (<span class=\"en-term\">Legacy BIOS</span>)</th>\n<th>النظام الحديث (<span class=\"en-term\">UEFI</span>)</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>الحداثة والتوافق</strong></td>\n<td>النظام القديم، مخصص للأجهزة القديمة.</td>\n<td>تحديث للبايوس، فيرم وير معدل يناسب الهاردوير الحديث واللوحات الجديدة.</td>\n</tr>\n<tr>\n<td><strong>أنماط تقسيم الهارد</strong></td>\n<td>مرتبط ارتباط كامل بنمط <strong>MBR</strong>.</td>\n<td>مرتبط ارتباط كامل بنمط <strong>GPT</strong>.</td>\n</tr>\n<tr>\n<td><strong>دعم الهاردوير المتطور</strong></td>\n<td>محدود ولا يدعم السعات الضخمة بسهولة.</td>\n<td>يدعم أحجام الهارد ديسك الحديثة الكبيرة وكروت الفيجا الحديثة.</td>\n</tr>\n</tbody>\n</table></div>",
          "searchText": "9. مقارنة البايوس واليوفي Legacy BIOS vs UEFI إقلاع النظام المعيار البايوس التقليدي ( Legacy BIOS ) النظام الحديث ( UEFI ) الحداثة والتوافق النظام القديم، مخصص للأجهزة القديمة. تحديث للبايوس، فيرم وير معدل يناسب الهاردوير الحديث واللوحات الجديدة. أنماط تقسيم الهارد مرتبط ارتباط كامل بنمط MBR . مرتبط ارتباط كامل بنمط GPT . دعم الهاردوير المتطور محدود ولا يدعم السعات الضخمة بسهولة. يدعم أحجام الهارد ديسك الحديثة الكبيرة وكروت الفيجا الحديثة."
        },
        {
          "id": "sec10",
          "num": 10,
          "title": "10. إعدادات الساتا مود",
          "enTitle": "SATA Mode",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-clock-rotate-left\"></i> وضع <span class=\"en-term\">IDE</span> (القديم)</h3>\n<ul>\n<li><strong>الإقلاع:</strong> يتبع البايوس القديم (<span class=\"en-term\">Legacy BIOS</span>).</li>\n<li><strong>التوافق:</strong> الهاردات القديمة ذات كابل الداتا العريض (<span class=\"en-term\">IDE</span>).</li>\n<li><strong>النظام:</strong> مخصص لأنظمة قديمة مثل ويندوز إكس بي (<span class=\"en-term\">Windows XP</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-check\"></i> وضع <span class=\"en-term\">AHCI</span> (الموصى به)</h3>\n<ul>\n<li><strong>الحالة:</strong> الوضع القياسي والموصى به لكل أنظمة التشغيل الحديثة.</li>\n<li><strong>الأنظمة:</strong> من ويندوز 7 حتى ويندوز 10 و 11.</li>\n<li><strong>ملاحظة:</strong> يجب التأكد من تفعيله <strong>قبل</strong> تثبيت الويندوز.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-layer-group\"></i> وضع <span class=\"en-term\">RAID</span> (للسيرفرات)</h3>\n<ul>\n<li><strong>الاستخدام:</strong> السيرفرات ومحطات العمل (<span class=\"en-term\">Workstations</span>).</li>\n<li><strong>الوظيفة:</strong> دمج أكثر من هارد لعمل نسخة متطابقة (<span class=\"en-term\">Mirror</span>) أو زيادة السرعة.</li>\n</ul>\n</div>\n</div>\n<div class=\"alert alert-danger\">\n<i class=\"fa-solid fa-triangle-exclamation\"></i> <strong>تحذير مشاكل تغيير الساتا مود:</strong><br/>\n                • تغيير الوضع من إعدادات البايوس <strong>بعد</strong> تثبيت الويندوز يؤدي لظهور الشاشة الزرقاء (<span class=\"en-term\">Blue Screen</span>).<br/>\n                • <strong>الحل:</strong> إما تعديل قيم الريجستري (<span class=\"en-term\">Registry</span>) وهو حل غير منصوح به، أو <strong>إعادة الإعدادات لما كانت عليه</strong> عند حدوث المشكلة.\n            </div>",
          "searchText": "10. إعدادات الساتا مود SATA Mode وحدات التخزين وضع IDE (القديم) الإقلاع: يتبع البايوس القديم ( Legacy BIOS ). التوافق: الهاردات القديمة ذات كابل الداتا العريض ( IDE ). النظام: مخصص لأنظمة قديمة مثل ويندوز إكس بي ( Windows XP ). وضع AHCI (الموصى به) الحالة: الوضع القياسي والموصى به لكل أنظمة التشغيل الحديثة. الأنظمة: من ويندوز 7 حتى ويندوز 10 و 11. ملاحظة: يجب التأكد من تفعيله قبل تثبيت الويندوز. وضع RAID (للسيرفرات) الاستخدام: السيرفرات ومحطات العمل ( Workstations ). الوظيفة: دمج أكثر من هارد لعمل نسخة متطابقة ( Mirror ) أو زيادة السرعة. تحذير مشاكل تغيير الساتا مود: • تغيير الوضع من إعدادات البايوس بعد تثبيت الويندوز يؤدي لظهور الشاشة الزرقاء ( Blue Screen ). • الحل: إما تعديل قيم الريجستري ( Registry ) وهو حل غير منصوح به، أو إعادة الإعدادات لما كانت عليه عند حدوث المشكلة."
        },
        {
          "id": "sec11",
          "num": 11,
          "title": "11. أنظمة الإقلاع وتوافق الهارد",
          "enTitle": "Boot Modes",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-rocket\"></i> وضع الإقلاع <span class=\"en-term\">Boot Mode</span></h3>\n<ul>\n<li><strong>التعريف:</strong> اختيار نوع الإقلاع بين <span class=\"en-term\">Legacy BIOS</span> و <span class=\"en-term\">UEFI</span>.</li>\n<li><strong>الهدف:</strong> دعم الأجهزة والهاردات القديمة للعمل على الأنظمة الحديثة.</li>\n<li><strong>التحويل بين الأنظمة:</strong> إمكانية الرجوع للعمل بنظام <span class=\"en-term\">Legacy BIOS</span> في بعض اللوحات الأم.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-compact-disc\"></i> أنواع وضع الإقلاع والتقسيمات</h3>\n<ul>\n<li><strong>نظام <span class=\"en-term\">Legacy BIOS</span> القديم:</strong> يتوافق مع تقسيم <span class=\"en-term\">MBR Partition</span> والهاردات وأنظمة التشغيل التقليدية.</li>\n<li><strong>نظام <span class=\"en-term\">UEFI</span> الحديث:</strong> يتوافق مع تقسيم <span class=\"en-term\">GPT Partition</span>، وفي اللوحات الجديدة تم إلغاء دعم <span class=\"en-term\">Legacy</span> والاعتماد كلياً على <span class=\"en-term\">UEFI</span> و <span class=\"en-term\">GPT</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-toolbox\"></i> التطبيقات العملية</h3>\n<ul>\n<li>فهم طريقة تثبيت ويندوز على نظام <span class=\"en-term\">UEFI</span> وإدارة أقراصه.</li>\n<li>فهم طريقة تثبيت ويندوز على نظام <span class=\"en-term\">BIOS</span> وإدارة أقراصه.</li>\n</ul>\n</div>\n</div>",
          "searchText": "11. أنظمة الإقلاع وتوافق الهارد Boot Modes إقلاع النظام وضع الإقلاع Boot Mode التعريف: اختيار نوع الإقلاع بين Legacy BIOS و UEFI . الهدف: دعم الأجهزة والهاردات القديمة للعمل على الأنظمة الحديثة. التحويل بين الأنظمة: إمكانية الرجوع للعمل بنظام Legacy BIOS في بعض اللوحات الأم. أنواع وضع الإقلاع والتقسيمات نظام Legacy BIOS القديم: يتوافق مع تقسيم MBR Partition والهاردات وأنظمة التشغيل التقليدية. نظام UEFI الحديث: يتوافق مع تقسيم GPT Partition ، وفي اللوحات الجديدة تم إلغاء دعم Legacy والاعتماد كلياً على UEFI و GPT . التطبيقات العملية فهم طريقة تثبيت ويندوز على نظام UEFI وإدارة أقراصه. فهم طريقة تثبيت ويندوز على نظام BIOS وإدارة أقراصه."
        },
        {
          "id": "sec12",
          "num": 12,
          "title": "12. إعدادات متحكم اليو إس بي في البايوس",
          "enTitle": "USB Controller",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug-circle-bolt\"></i> متحكم اليو إس بي الرئيسي</h3>\n<ul>\n<li><strong>تفعيل منظمة البيانات (<span class=\"en-term\">USB Controller</span>):</strong> الخيار الأساسي لتشغيل المنافذ.</li>\n<li><strong>وظيفة المتحكم:</strong> تنظيم بيانات مخارج اليو إس بي بالكامل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-keyboard\"></i> دعم أجهزة الإدخال</h3>\n<ul>\n<li><strong><span class=\"en-term\">USB Mouse Support</span>:</strong> تفعيل الماوس داخل البايوس.</li>\n<li><strong><span class=\"en-term\">USB Keyboard Support</span>:</strong> تفعيل الكيبورد داخل البايوس.</li>\n<li><strong>أنواع الأجهزة:</strong> يدعم الأجهزة السلكية أو اللاسلكية (وايرلس).</li>\n<li><strong>مفاتيح الاختصار:</strong> تفعيل أزرار الدخول مثل <span class=\"en-term\">F2</span> أو <span class=\"en-term\">F8</span> أو <span class=\"en-term\">F12</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-floppy-disk\"></i> الليجاسي والتخزين</h3>\n<ul>\n<li><strong><span class=\"en-term\">USB Storage Detect</span>:</strong> استشعار الفلاشة كهارد ديسك للتعرف عليها.</li>\n<li><strong>الإقلاع من الفلاشة:</strong> يجب تشغيل اختيار الليجاسي (<span class=\"en-term\">Legacy USB Support</span>) للاستجابة للإقلاع.</li>\n</ul>\n</div>\n</div>",
          "searchText": "12. إعدادات متحكم اليو إس بي في البايوس USB Controller إعدادات البايوس متحكم اليو إس بي الرئيسي تفعيل منظمة البيانات ( USB Controller ): الخيار الأساسي لتشغيل المنافذ. وظيفة المتحكم: تنظيم بيانات مخارج اليو إس بي بالكامل. دعم أجهزة الإدخال USB Mouse Support : تفعيل الماوس داخل البايوس. USB Keyboard Support : تفعيل الكيبورد داخل البايوس. أنواع الأجهزة: يدعم الأجهزة السلكية أو اللاسلكية (وايرلس). مفاتيح الاختصار: تفعيل أزرار الدخول مثل F2 أو F8 أو F12 . الليجاسي والتخزين USB Storage Detect : استشعار الفلاشة كهارد ديسك للتعرف عليها. الإقلاع من الفلاشة: يجب تشغيل اختيار الليجاسي ( Legacy USB Support ) للاستجابة للإقلاع."
        },
        {
          "id": "sec13",
          "num": 13,
          "title": "13. تحديث البايوس",
          "enTitle": "BIOS Update",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-industry\"></i> مفهوم المورد والمصنع <span class=\"en-term\">Vendor</span></h3>\n<ul>\n<li><strong>المورد الأساسي:</strong> الشركة المصنعة للجهاز أو اللوحة الأم (مثل شركة <span class=\"en-term\">Dell</span>).</li>\n<li><strong>صفحة الدعم:</strong> تخصص الشركات صفحة دعم لكل موديل كمبيوتر على موقعها الرسمي.</li>\n<li><strong>رقم الخدمة (<span class=\"en-term\">Service Tag</span>):</strong> كود تعريفي فريد للجهاز للوصول لتحديثاته الدقيقة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bullseye\"></i> أهمية ودواعي التحديث</h3>\n<ul>\n<li><strong>أهمية نسبية:</strong> مهم في حالات معينة وغير ضروري إذا كان الجهاز يعمل باستقرار.</li>\n<li>حل المشاكل والأخطاء البرمجية (<span class=\"en-term\">Bugs</span>) في البايوس.</li>\n<li>دعم هاردوير جديد والتوافق معه.</li>\n<li>تشغيل خصائص جديدة مضافة للبايوس.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-terminal\"></i> واجهات وبيئة التشغيل</h3>\n<ul>\n<li><strong>أنواع الواجهات:</strong> يتم التحديث عبر واجهة <span class=\"en-term\">BIOS</span> أو <span class=\"en-term\">UEFI</span>.</li>\n<li><strong>أنظمة التشغيل المستخدمة:</strong> يمكن تنفيذ التحديث من داخل نظام <span class=\"en-term\">Windows</span> أو عبر نظام <span class=\"en-term\">DOS</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "13. تحديث البايوس BIOS Update صيانة متقدمة مفهوم المورد والمصنع Vendor المورد الأساسي: الشركة المصنعة للجهاز أو اللوحة الأم (مثل شركة Dell ). صفحة الدعم: تخصص الشركات صفحة دعم لكل موديل كمبيوتر على موقعها الرسمي. رقم الخدمة ( Service Tag ): كود تعريفي فريد للجهاز للوصول لتحديثاته الدقيقة. أهمية ودواعي التحديث أهمية نسبية: مهم في حالات معينة وغير ضروري إذا كان الجهاز يعمل باستقرار. حل المشاكل والأخطاء البرمجية ( Bugs ) في البايوس. دعم هاردوير جديد والتوافق معه. تشغيل خصائص جديدة مضافة للبايوس. واجهات وبيئة التشغيل أنواع الواجهات: يتم التحديث عبر واجهة BIOS أو UEFI . أنظمة التشغيل المستخدمة: يمكن تنفيذ التحديث من داخل نظام Windows أو عبر نظام DOS ."
        }
      ],
      "challenges": [
        {
          "id": "m3_c1",
          "type": "mcq",
          "xp": 30,
          "question": "ما الميزة الأبرز لنظام UEFI مقارنةً بنظام BIOS التقليدي (Legacy)؟",
          "options": [
            "يدعم أقراصًا أكبر من 2 تيرابايت، واجهة رسومية بالماوس، وإقلاع أسرع مع ميزة Secure Boot",
            "لا يدعم أقراص SSD نهائيًا",
            "يعمل بدون لوحة أم (Motherboard)",
            "يمنع تثبيت ويندوز 10 و 11"
          ],
          "answer": 0,
          "explanation": "نظام UEFI هو الجيل الحديث الذي يتجاوز قيود BIOS التقليدي ويدعم تقسيم GPT والأقراص الكبيرة وSecure Boot."
        },
        {
          "id": "m3_c2",
          "type": "tf",
          "xp": 25,
          "question": "انقطاع الكهرباء أثناء عملية تحديث البايوس (BIOS Update) أمر عادي ولا يسبب أي ضرر للوحة الأم.",
          "answer": false,
          "explanation": "خطأ خطير! انقطاع الكهرباء أثناء تحديث البايوس قد يتلف الشريحة ويعطّل اللوحة الأم تمامًا؛ لذا يجب التأكد من شحن البطارية أو وجود UPS."
        },
        {
          "id": "m3_c3",
          "type": "cmd",
          "xp": 35,
          "question": "ما اسم الوضع القياسي الحديث والمفضّل في إعدادات SATA Mode بالبايوس لأقراص SATA/SSD؟ (أربعة حروف)",
          "placeholder": "اكتب الاسم هنا...",
          "accepted": [
            "ahci"
          ],
          "explanation": "وضع AHCI (Advanced Host Controller Interface) هو الوضع القياسي الحديث الذي يفعّل أفضل أداء ومزايا لأقراص SATA وSSD."
        }
      ]
    },
    {
      "id": "mod-4",
      "number": 4,
      "title": "إدارة الأقراص (Disk Management)",
      "subtitle": "إدارة الأقراص، MBR وGPT، تقليص وتوسيع الأقسام، وأنظمة الملفات",
      "icon": "💾",
      "color": "#C7CEEA",
      "lab": {
        "title": "مختبر فتح أداة إدارة الأقراص",
        "prompt": "وصلتك تذكرة لإضافة هارد جديد وتقسيمه. اكتب الأمر السريع لفتح أداة Disk Management في ويندوز.",
        "quickCmds": [
          "diskmgmt.msc",
          "chkdsk",
          "help"
        ],
        "targetCmds": [
          "diskmgmt.msc"
        ]
      },
      "lessons": [
        {
          "id": "sec14",
          "num": 14,
          "title": "14. أساسيات إدارة الأقراص والتخزين",
          "enTitle": "Disk Management",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-database\"></i> أنواع الأقراص الصلبة</h3>\n<ul>\n<li><strong><span class=\"en-term\">HDD</span>:</strong> القرص الصلب الميكانيكي.</li>\n<li><strong><span class=\"en-term\">SSD</span>:</strong> القرص الصلب الفلاشي السريع.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-table-columns\"></i> أنظمة التقسيم وأنماط الإقلاع</h3>\n<ul>\n<li><strong>أنظمة التقسيم:</strong> <span class=\"en-term\">MBR</span> (التقليدي) و <span class=\"en-term\">GPT</span> (الحديث).</li>\n<li><strong>أنماط الإقلاع:</strong> <span class=\"en-term\">BIOS</span> (التقليدي) و <span class=\"en-term\">UEFI</span> (الحديث).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-tree\"></i> الأقسام وأنظمة الملفات</h3>\n<ul>\n<li><strong>الأقسام:</strong> القسم الأساسي (<span class=\"en-term\">Primary Partition</span>)، القسم الممتد (<span class=\"en-term\">Extended Partition</span>)، والمساحة غير المخصصة (<span class=\"en-term\">Unallocated Space</span>).</li>\n<li><strong>أنظمة الملفات:</strong> <span class=\"en-term\">NTFS</span> (الحديث) و <span class=\"en-term\">FAT32</span> (القديم).</li>\n</ul>\n</div>\n</div>",
          "searchText": "14. أساسيات إدارة الأقراص والتخزين Disk Management إدارة الأقراص (1) أنواع الأقراص الصلبة HDD : القرص الصلب الميكانيكي. SSD : القرص الصلب الفلاشي السريع. أنظمة التقسيم وأنماط الإقلاع أنظمة التقسيم: MBR (التقليدي) و GPT (الحديث). أنماط الإقلاع: BIOS (التقليدي) و UEFI (الحديث). الأقسام وأنظمة الملفات الأقسام: القسم الأساسي ( Primary Partition )، القسم الممتد ( Extended Partition )، والمساحة غير المخصصة ( Unallocated Space ). أنظمة الملفات: NTFS (الحديث) و FAT32 (القديم)."
        },
        {
          "id": "sec15",
          "num": 15,
          "title": "15. مكونات الهارد وأنواع البارتيشنات",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-compass\"></i> طريقة الوصول ومكونات الهارد</h3>\n<ul>\n<li><strong>طريقة الوصول:</strong> كليك يمين على <span class=\"en-term\">This PC</span> ← اختيار <span class=\"en-term\">Manage</span> ← الدخول إلى <span class=\"en-term\">Disk Management</span>.</li>\n<li><strong>حجم الهارد:</strong> يقاس بالجيجابايت (<span class=\"en-term\">GB = 1024 MB</span>)، والمساحة الافتراضية للهارد الفيرتوال غالباً 60 جيجابايت.</li>\n<li><strong>القطاعات (<span class=\"en-term\">Sectors</span>):</strong> مربعات صغيرة تتخزن عليها الداتا، والسيكتور الأول في الهارد هو موقع ملفات البوت.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-tags\"></i> خصائص الهارد والأقراص</h3>\n<ul>\n<li><strong>نوع البارتيشن ستايل (<span class=\"en-term\">Partition Style</span>):</strong> مثل <span class=\"en-term\">GPT</span>.</li>\n<li><strong>أنواع الأقراص:</strong> الديسك البسيط (<span class=\"en-term\">Simple Disk</span> القابل لتثبيت الويندوز) والديسك الديناميكي (<span class=\"en-term\">Dynamic Disk</span> المخصص للسيرفرات).</li>\n<li><strong>حروف الأقراص (<span class=\"en-term\">Drive Letters</span>):</strong> مؤشر للوصول للداتا مثل <span class=\"en-term\">C</span>، ويمكن إخفاء أو تغيير الحرف عبر <span class=\"en-term\">Change Drive Letter</span> (خاصة للسي دي روم).</li>\n</ul>\n</div>\n</div>\n<div class=\"sub-box\" style=\"margin-top: 16px;\">\n<h3><i class=\"fa-solid fa-layer-group\"></i> أنواع البارتيشنات الأساسية في النظام</h3>\n<ul>\n<li><strong>بارتيشن الريكفري (<span class=\"en-term\">Recovery</span>):</strong> مساحته في ويندوز 10 حوالي 500 ميجابايت، وفي ويندوز 7 يسمى <span class=\"en-term\">System Reserved</span> ومساحته 100 ميجابايت.</li>\n<li><strong>بارتيشن النظام (<span class=\"en-term\">EFI System Partition</span>):</strong> المسؤول عن ملفات البوت الخاصة بنظام التشغيل في وضع الإقلاع <span class=\"en-term\">UEFI</span>.</li>\n<li><strong>بارتيشن السي (<span class=\"en-term\">C Drive</span>):</strong> مخصص لتثبيت نظام التشغيل، نوع ملفاته <span class=\"en-term\">NTFS</span>، ومن خصائصه أنه <span class=\"en-term\">Primary Partition</span> و <span class=\"en-term\">Boot</span> و <span class=\"en-term\">Page File</span>.</li>\n</ul>\n</div>",
          "searchText": "15. مكونات الهارد وأنواع البارتيشنات إدارة الأقراص (2) طريقة الوصول ومكونات الهارد طريقة الوصول: كليك يمين على This PC ← اختيار Manage ← الدخول إلى Disk Management . حجم الهارد: يقاس بالجيجابايت ( GB = 1024 MB )، والمساحة الافتراضية للهارد الفيرتوال غالباً 60 جيجابايت. القطاعات ( Sectors ): مربعات صغيرة تتخزن عليها الداتا، والسيكتور الأول في الهارد هو موقع ملفات البوت. خصائص الهارد والأقراص نوع البارتيشن ستايل ( Partition Style ): مثل GPT . أنواع الأقراص: الديسك البسيط ( Simple Disk القابل لتثبيت الويندوز) والديسك الديناميكي ( Dynamic Disk المخصص للسيرفرات). حروف الأقراص ( Drive Letters ): مؤشر للوصول للداتا مثل C ، ويمكن إخفاء أو تغيير الحرف عبر Change Drive Letter (خاصة للسي دي روم). أنواع البارتيشنات الأساسية في النظام بارتيشن الريكفري ( Recovery ): مساحته في ويندوز 10 حوالي 500 ميجابايت، وفي ويندوز 7 يسمى System Reserved ومساحته 100 ميجابايت. بارتيشن النظام ( EFI System Partition ): المسؤول عن ملفات البوت الخاصة بنظام التشغيل في وضع الإقلاع UEFI . بارتيشن السي ( C Drive ): مخصص لتثبيت نظام التشغيل، نوع ملفاته NTFS ، ومن خصائصه أنه Primary Partition و Boot و Page File ."
        },
        {
          "id": "sec16",
          "num": 16,
          "title": "16. تقليص وتوسيع وإنشاء الأقسام",
          "enTitle": "Shrink & Extend",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-compress\"></i> تقسيم وتقليص المساحات</h3>\n<ul>\n<li><strong>تقليص بارتيشن سي (<span class=\"en-term\">Shrink</span>):</strong> القياس بالميجابايت (1GB = 1024MB). مثلاً لتفريغ 25 جيجا نكتب <span class=\"en-term\">25500</span> فتنتج مساحة غير مخصصة (<span class=\"en-term\">Unallocated Space</span>).</li>\n<li><strong>تكبير مساحة سي (<span class=\"en-term\">Extend</span>):</strong> يتم عبر دمج المساحة الفارغة المجاورة باستخدام أمر <span class=\"en-term\">Extend Volume</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-plus\"></i> إنشاء الأقراص الجديدة <span class=\"en-term\">New Partition</span></h3>\n<ul>\n<li><strong>الخطوات:</strong> تحديد مساحة البارتيشن الجديد واختيار الحرف المناسب مثل <span class=\"en-term\">D</span> أو <span class=\"en-term\">E</span> أو <span class=\"en-term\">F</span> أو <span class=\"en-term\">G</span>.</li>\n<li><strong>إعدادات التهيئة (<span class=\"en-term\">Formatting</span>):</strong> ترك نوع الملفات <span class=\"en-term\">NTFS Default</span>، واختيار <span class=\"en-term\">Perform Quick Format</span>، وتجنب تفعيل ضغط الملفات لتفادي بطء الأداء.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-star\"></i> خصائص البارتيشن الأساسي <span class=\"en-term\">Primary</span></h3>\n<ul>\n<li><strong>تثبيت النظام:</strong> يكون جاهزاً لتنزيل الويندوز، ولا يقلع أي نظام تشغيل إلا من خلاله.</li>\n<li><strong>ملفات الإقلاع (<span class=\"en-term\">Boot Files</span>):</strong> ترتبط بحرف البارتيشن، وتغيير الحرف يؤثر على عمل الويندوز.</li>\n</ul>\n</div>\n</div>",
          "searchText": "16. تقليص وتوسيع وإنشاء الأقسام Shrink & Extend إدارة الأقراص (3) تقسيم وتقليص المساحات تقليص بارتيشن سي ( Shrink ): القياس بالميجابايت (1GB = 1024MB). مثلاً لتفريغ 25 جيجا نكتب 25500 فتنتج مساحة غير مخصصة ( Unallocated Space ). تكبير مساحة سي ( Extend ): يتم عبر دمج المساحة الفارغة المجاورة باستخدام أمر Extend Volume . إنشاء الأقراص الجديدة New Partition الخطوات: تحديد مساحة البارتيشن الجديد واختيار الحرف المناسب مثل D أو E أو F أو G . إعدادات التهيئة ( Formatting ): ترك نوع الملفات NTFS Default ، واختيار Perform Quick Format ، وتجنب تفعيل ضغط الملفات لتفادي بطء الأداء. خصائص البارتيشن الأساسي Primary تثبيت النظام: يكون جاهزاً لتنزيل الويندوز، ولا يقلع أي نظام تشغيل إلا من خلاله. ملفات الإقلاع ( Boot Files ): ترتبط بحرف البارتيشن، وتغيير الحرف يؤثر على عمل الويندوز."
        },
        {
          "id": "sec17",
          "num": 17,
          "title": "17. إضافة هارد جديد وأقسام نظام",
          "enTitle": "MBR",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plus-square\"></i> إضافة هارد ديسك جديد</h3>\n<ul>\n<li><strong>خطوات الإضافة:</strong> عبر <span class=\"en-term\">VMware Settings</span> يتم إضافة هارد جديد.</li>\n<li><strong>حالة القرص:</strong> يظهر في البداية بحالة <span class=\"en-term\">Disk Offline</span> بعد التوصيل.</li>\n<li><strong>تهيئة القرص:</strong> يجب عمل <span class=\"en-term\">Initialize Disk</span> لتهيئته للاستخدام.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-code-branch\"></i> أنماط التقسيم <span class=\"en-term\">Partition Styles</span></h3>\n<ul>\n<li><strong>نظام <span class=\"en-term\">MBR</span>:</strong> يستخدم كديسك ثانوي (<span class=\"en-term\">Slave Disk</span>) لتخزين البيانات والكمبيوتر لا يقلع منه في الأنظمة الحديثة.</li>\n<li><strong>نظام <span class=\"en-term\">GPT</span>:</strong> يتيح الإقلاع من الهارد الأول عبر تقنية <span class=\"en-term\">UEFI</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-cubes\"></i> أنواع التقسيمات في نظام <span class=\"en-term\">MBR</span></h3>\n<ul>\n<li><strong>التقسيم الأساسي (<span class=\"en-term\">Primary Partition</span>):</strong> يُنشأ تلقائياً عند أول تقسيم، وهو إلزامي لتثبيت نظام التشغيل، والحد الأقصى له هو <strong>أول ثلاثة تقسيمات</strong>.</li>\n<li><strong>التقسيم الممتد والمنطقي (<span class=\"en-term\">Extended &amp; Logical</span>):</strong> يظهر الممتد بلون <strong>أخضر</strong> ليحتوي بداخله على التقسيمات المنطقية (<span class=\"en-term\">Logical</span>)، ولا يمكن تثبيت نظام تشغيل عليه بأي حال.</li>\n</ul>\n</div>\n</div>",
          "searchText": "17. إضافة هارد جديد وأقسام نظام MBR إدارة الأقراص (4) إضافة هارد ديسك جديد خطوات الإضافة: عبر VMware Settings يتم إضافة هارد جديد. حالة القرص: يظهر في البداية بحالة Disk Offline بعد التوصيل. تهيئة القرص: يجب عمل Initialize Disk لتهيئته للاستخدام. أنماط التقسيم Partition Styles نظام MBR : يستخدم كديسك ثانوي ( Slave Disk ) لتخزين البيانات والكمبيوتر لا يقلع منه في الأنظمة الحديثة. نظام GPT : يتيح الإقلاع من الهارد الأول عبر تقنية UEFI . أنواع التقسيمات في نظام MBR التقسيم الأساسي ( Primary Partition ): يُنشأ تلقائياً عند أول تقسيم، وهو إلزامي لتثبيت نظام التشغيل، والحد الأقصى له هو أول ثلاثة تقسيمات . التقسيم الممتد والمنطقي ( Extended & Logical ): يظهر الممتد بلون أخضر ليحتوي بداخله على التقسيمات المنطقية ( Logical )، ولا يمكن تثبيت نظام تشغيل عليه بأي حال."
        },
        {
          "id": "sec18",
          "num": 18,
          "title": "18. البارتيشن النشط وبرامج الطرف الثالث",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-flag-checkered\"></i> البارتيشن النشط <span class=\"en-term\">Active Partition</span></h3>\n<ul>\n<li><strong>التعريف:</strong> بارتيشن مخصص لاحتواء فايلات البوت (<span class=\"en-term\">Boot Files</span>).</li>\n<li><strong>العدد المسموح:</strong> بارتيشن <strong>واحد فقط</strong> على الهارد.</li>\n<li><strong>بارتيشن الريكفري:</strong> هو الذي يكون البارتيشن النشط غالباً.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-triangle-exclamation\"></i> استخدام برامج الطرف الثالث</h3>\n<ul>\n<li><strong>المخاطرة:</strong> تغيير البارتيشن النشط باستخدام برنامج تقسيم خارجي.</li>\n<li><strong>المشكلة:</strong> عدم إيجاد <span class=\"en-term\">UEFI</span> للبارتيشن الأول النشط.</li>\n<li><strong>نتيجة الخطأ:</strong> انهيار وتعطل النظام مباشرة (<span class=\"en-term\">Crash</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-compact-disc\"></i> أنظمة الإقلاع الحديثة</h3>\n<ul>\n<li><strong>النظام الحديث:</strong> يعتمد على بوت <span class=\"en-term\">UEFI</span> للإقلاع والتشغيل.</li>\n<li><strong>فلاشة التثبيت:</strong> يجب إنشاء فلاشة تثبيت <span class=\"en-term\">USB</span> متوافقة لتثبيت الويندوز.</li>\n</ul>\n</div>\n</div>",
          "searchText": "18. البارتيشن النشط وبرامج الطرف الثالث إدارة الأقراص (5) البارتيشن النشط Active Partition التعريف: بارتيشن مخصص لاحتواء فايلات البوت ( Boot Files ). العدد المسموح: بارتيشن واحد فقط على الهارد. بارتيشن الريكفري: هو الذي يكون البارتيشن النشط غالباً. استخدام برامج الطرف الثالث المخاطرة: تغيير البارتيشن النشط باستخدام برنامج تقسيم خارجي. المشكلة: عدم إيجاد UEFI للبارتيشن الأول النشط. نتيجة الخطأ: انهيار وتعطل النظام مباشرة ( Crash ). أنظمة الإقلاع الحديثة النظام الحديث: يعتمد على بوت UEFI للإقلاع والتشغيل. فلاشة التثبيت: يجب إنشاء فلاشة تثبيت USB متوافقة لتثبيت الويندوز."
        },
        {
          "id": "sec19",
          "num": 19,
          "title": "19. مقارنة أنظمة الملفات ووحدات التخزين",
          "enTitle": "",
          "html": "<div class=\"table-wrap\"><table>\n<thead>\n<tr>\n<th>المقارنة</th>\n<th>الخيار الأول</th>\n<th>الخيار الثاني</th>\n</tr>\n</thead>\n<tbody>\n<tr>\n<td><strong>أنظمة الملفات (<span class=\"en-term\">File Systems</span>)</strong></td>\n<td><strong>نظام <span class=\"en-term\">NTFS</span>:</strong> مستوى أمان أعلى، يدعم الهاردات ذات المساحات الكبيرة، وأسرع في الأداء.</td>\n<td><strong>نظام <span class=\"en-term\">FAT32</span>:</strong> مستوى أمان أقل بكثير، ومناسب للفلاشات والمساحات الصغيرة.</td>\n</tr>\n<tr>\n<td><strong>وحدات التخزين (<span class=\"en-term\">Storage</span>)</strong></td>\n<td><strong>هارد <span class=\"en-term\">HDD</span>:</strong> حجم البي سي العادي (3.5 إنش)، يعتمد في عمله على هيد وأسطوانة وموتور وإبرة للقراءة.</td>\n<td><strong>هارد <span class=\"en-term\">SSD</span>:</strong> أسرع <strong>10 مرات</strong> في القراءة والكتابة، ومثالي لعمليات المونتاج والرندر والكتابة المتكررة.</td>\n</tr>\n</tbody>\n</table></div>\n<div class=\"sub-box\" style=\"margin-top: 16px;\">\n<h3><i class=\"fa-solid fa-list-check\"></i> ملخص تقسيمات الهارد ديسك</h3>\n<ul>\n<li><strong>جداول التقسيم:</strong> <span class=\"en-term\">MBR</span> و <span class=\"en-term\">GPT</span>.</li>\n<li><strong>البارتيشن المحجوز (<span class=\"en-term\">Reserved Partition</span>):</strong> مساحة محجوزة لملفات النظام.</li>\n<li><strong>أنواع البارتيشنات:</strong> البارتيشن الأساسي (<span class=\"en-term\">Primary Partition</span>)، البارتيشن الممتد (<span class=\"en-term\">Extended Partition</span> ذو الإطار الأخضر للوجيكال)، والبارتيشن الوهمي أو الفرعي (<span class=\"en-term\">Logical Partition</span>).</li>\n<li><strong>المساحة غير المتاحة (<span class=\"en-term\">Unallocated Space</span>):</strong> المساحة الفارغة غير المهيأة بعد.</li>\n</ul>\n</div>",
          "searchText": "19. مقارنة أنظمة الملفات ووحدات التخزين إدارة الأقراص (6) المقارنة الخيار الأول الخيار الثاني أنظمة الملفات ( File Systems ) نظام NTFS : مستوى أمان أعلى، يدعم الهاردات ذات المساحات الكبيرة، وأسرع في الأداء. نظام FAT32 : مستوى أمان أقل بكثير، ومناسب للفلاشات والمساحات الصغيرة. وحدات التخزين ( Storage ) هارد HDD : حجم البي سي العادي (3.5 إنش)، يعتمد في عمله على هيد وأسطوانة وموتور وإبرة للقراءة. هارد SSD : أسرع 10 مرات في القراءة والكتابة، ومثالي لعمليات المونتاج والرندر والكتابة المتكررة. ملخص تقسيمات الهارد ديسك جداول التقسيم: MBR و GPT . البارتيشن المحجوز ( Reserved Partition ): مساحة محجوزة لملفات النظام. أنواع البارتيشنات: البارتيشن الأساسي ( Primary Partition )، البارتيشن الممتد ( Extended Partition ذو الإطار الأخضر للوجيكال)، والبارتيشن الوهمي أو الفرعي ( Logical Partition ). المساحة غير المتاحة ( Unallocated Space ): المساحة الفارغة غير المهيأة بعد."
        }
      ],
      "challenges": [
        {
          "id": "m4_c1",
          "type": "cmd",
          "xp": 35,
          "question": "ما الأمر الذي يُكتب في نافذة Run أو CMD لفتح أداة إدارة الأقراص (Disk Management) مباشرة؟",
          "placeholder": "مثال: ...msc",
          "accepted": [
            "diskmgmt.msc"
          ],
          "explanation": "الأمر diskmgmt.msc يفتح أداة إدارة الأقراص مباشرة لتهيئة الأقراص وتقليص وتوسيع وتغيير حروف الأقسام."
        },
        {
          "id": "m4_c2",
          "type": "mcq",
          "xp": 30,
          "question": "لديك هارد جديد مساحته 4 تيرابايت وتريد استغلال كامل مساحته مع نظام UEFI. أي نمط تقسيم يجب اختياره؟",
          "options": [
            "GPT",
            "MBR",
            "FAT16",
            "BIOS Legacy"
          ],
          "answer": 0,
          "explanation": "نمط MBR يقتصر على 2 تيرابايت و4 أقسام أساسية فقط، بينما GPT يدعم المساحات الضخمة وعددًا كبيرًا جدًا من الأقسام ويتكامل مع UEFI."
        },
        {
          "id": "m4_c3",
          "type": "mcq",
          "xp": 30,
          "question": "ما نظام الملفات الافتراضي والأساسي لتثبيت نظام ويندوز الحديث والذي يدعم الأمان والملفات الأكبر من 4 جيجابايت؟",
          "options": [
            "NTFS",
            "FAT32",
            "EXT2",
            "CDFS"
          ],
          "answer": 0,
          "explanation": "نظام NTFS يدعم صلاحيات الأمان والتشفير والملفات الكبيرة جدًا، بعكس FAT32 المحدود بـ 4GB للملف الواحد."
        }
      ]
    },
    {
      "id": "mod-5",
      "number": 5,
      "title": "التعريفات (Drivers)",
      "subtitle": "تعريفات الهاردوير، Device Manager، تحميل التعريفات، والنسخ الاحتياطي",
      "icon": "🔌",
      "color": "#FFB5E8",
      "lab": {
        "title": "مختبر فحص التعريفات",
        "prompt": "الصوت لا يعمل على جهاز موظف بعد تثبيت ويندوز. افتح مدير الأجهزة بالأمر المناسب لفحص التعريفات الناقصة.",
        "quickCmds": [
          "devmgmt.msc",
          "systeminfo",
          "control"
        ],
        "targetCmds": [
          "devmgmt.msc"
        ]
      },
      "lessons": [
        {
          "id": "sec20",
          "num": 20,
          "title": "20. أساسيات تعريفات الهاردوير",
          "enTitle": "Drivers",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-microchip\"></i> مكونات اللوحة الأم <span class=\"en-term\">Motherboard</span></h3>\n<ul>\n<li><strong>المعالج (<span class=\"en-term\">Processor</span>):</strong> معالجة البيانات.</li>\n<li><strong>رقاقة الصوت (<span class=\"en-term\">Audio Chipset</span>):</strong> إخراج وإدخال الصوت.</li>\n<li><strong>كارت الشبكة (<span class=\"en-term\">LAN Chipset</span>):</strong> الاتصال السلكي.</li>\n<li><strong>كارت الشاشة (<span class=\"en-term\">VGA Chipset</span>):</strong> معالجة الرسوميات.</li>\n<li><strong>اللاسلكي:</strong> <span class=\"en-term\">Wi-Fi &amp; Bluetooth</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-brands fa-windows\"></i> دور البايوس وتعريفات الويندوز التلقائية</h3>\n<ul>\n<li><strong>دور البايوس (<span class=\"en-term\">BIOS</span>):</strong> التعرف المبدئي على قطع الهاردوير وإخبار نظام التشغيل بالمكونات المتاحة.</li>\n<li><strong>تعريفات الويندوز (<span class=\"en-term\">Pre-installed Drivers</span>):</strong> تعتمد على قاعدة بيانات مايكروسوفت وتوفر تعريفات الصوت الأساسية (<span class=\"en-term\">Sound Drivers</span>)، وتعريف الشاشة القياسي (<span class=\"en-term\">Standard VGA</span>)، والتعرف التلقائي على الرام والمعالج.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gauge-high\"></i> أهمية الدرايفر ومشاكل التعريفات الخاطئة</h3>\n<ul>\n<li><strong>دور الدرايفر (<span class=\"en-term\">Driver</span>):</strong> إرسال الخصائص والوظائف لنظام التشغيل وإظهار الكفاءة الحقيقية للقطعة (مثل كارت شاشة 1 جيجابايت).</li>\n<li><strong>مشاكل التعريفات الخاطئة:</strong> تؤدي إلى تأثير سلبي على نظام التشغيل (<span class=\"en-term\">OS</span>) وانخفاض أداء قطع الهاردوير (<span class=\"en-term\">Hardware Performance</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "20. أساسيات تعريفات الهاردوير Drivers التعريفات (1) مكونات اللوحة الأم Motherboard المعالج ( Processor ): معالجة البيانات. رقاقة الصوت ( Audio Chipset ): إخراج وإدخال الصوت. كارت الشبكة ( LAN Chipset ): الاتصال السلكي. كارت الشاشة ( VGA Chipset ): معالجة الرسوميات. اللاسلكي: Wi-Fi & Bluetooth . دور البايوس وتعريفات الويندوز التلقائية دور البايوس ( BIOS ): التعرف المبدئي على قطع الهاردوير وإخبار نظام التشغيل بالمكونات المتاحة. تعريفات الويندوز ( Pre-installed Drivers ): تعتمد على قاعدة بيانات مايكروسوفت وتوفر تعريفات الصوت الأساسية ( Sound Drivers )، وتعريف الشاشة القياسي ( Standard VGA )، والتعرف التلقائي على الرام والمعالج. أهمية الدرايفر ومشاكل التعريفات الخاطئة دور الدرايفر ( Driver ): إرسال الخصائص والوظائف لنظام التشغيل وإظهار الكفاءة الحقيقية للقطعة (مثل كارت شاشة 1 جيجابايت). مشاكل التعريفات الخاطئة: تؤدي إلى تأثير سلبي على نظام التشغيل ( OS ) وانخفاض أداء قطع الهاردوير ( Hardware Performance )."
        },
        {
          "id": "sec21",
          "num": 21,
          "title": "21. إدارة التعريفات والبحث عنها",
          "enTitle": "Device Manager",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ul\"></i> الكونسول الأساسي: ديفايس مانجر <span class=\"en-term\">Device Manager</span></h3>\n<ul>\n<li><strong>اسم الكمبيوتر (<span class=\"en-term\">Computer Name</span>) والمعالج (<span class=\"en-term\">Processor</span>).</strong></li>\n<li><strong>الصوت (<span class=\"en-term\">Audio</span>):</strong> الميكروفون ومكبر الصوت، بالإضافة للبطارية والبلوتوث.</li>\n<li><strong>التخزين والشاشة:</strong> <span class=\"en-term\">Storage Controller</span> وكارت الشاشة <span class=\"en-term\">Display Adapter</span> ومشغل الأقراص <span class=\"en-term\">DVD</span>.</li>\n<li><strong>المنافذ والشرائح:</strong> منافذ <span class=\"en-term\">USB</span>، الشرائح الإلكترونية <span class=\"en-term\">Intel Chips &amp; IT Channels</span>، وأجهزة الإدخال (الكيبورد والماوس والشاشة).</li>\n<li><strong>محولات الشبكة (<span class=\"en-term\">Network Adapters</span>):</strong> كارت اللان (<span class=\"en-term\">LAN Cable</span>)، كارت الواي فاي (<span class=\"en-term\">Wireless</span>)، وكارت البلوتوث، والأجهزة المحمولة وقارئ الكروت (<span class=\"en-term\">Portable Devices &amp; Card Reader</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-magnifying-glass-plus\"></i> البحث عن التعريفات حسب نوع الجهاز</h3>\n<ul>\n<li><strong>أجهزة الديسك توب المجمعة:</strong> المصدر هو موقع الشركة المصنعة للماذر بورد، والبيانات المطلوبة هي موديل الماذر بورد (<span class=\"en-term\">Motherboard Model</span>) وإصدار البوردة (<span class=\"en-term\">Revision/Version</span>)، مع إمكانية استخدام سيديهات التعريفات كبديل.</li>\n<li><strong>الأجهزة البراند والمجمعة مسبقاً (ديل ولينوفو):</strong> المصدر هو موقع الشركة المصنعة للجهاز؛ لـ Dell نستخدم السيرفس تاج (<span class=\"en-term\">Service Tag</span>)، وللشركات الأخرى السيريال نمبر (<span class=\"en-term\">Serial Number</span>)، ويمكن الحصول عليها من جسم الجهاز أو من <span class=\"en-term\">BIOS</span>.</li>\n</ul>\n</div>\n</div>\n<div class=\"alert alert-warning\">\n<i class=\"fa-solid fa-circle-exclamation\"></i> <strong>اعتبارات هامة قبل التثبيت:</strong><br/>\n                • التحقق المسبق من دعم التعريفات قبل تثبيت الويندوز، ومطابقة إصدار الويندوز (7 أو 8 أو 10) ومعماريته (<span class=\"en-term\">64-bit</span> أو <span class=\"en-term\">32-bit</span>).<br/>\n                • تجنب تثبيت تعريفات الشركات المصنعة للقطع المنفردة على أجهزة اللابتوب البراند، والالتزام بموقع الفندور الرسمي للجهاز.\n            </div>",
          "searchText": "21. إدارة التعريفات والبحث عنها Device Manager التعريفات (2) الكونسول الأساسي: ديفايس مانجر Device Manager اسم الكمبيوتر ( Computer Name ) والمعالج ( Processor ). الصوت ( Audio ): الميكروفون ومكبر الصوت، بالإضافة للبطارية والبلوتوث. التخزين والشاشة: Storage Controller وكارت الشاشة Display Adapter ومشغل الأقراص DVD . المنافذ والشرائح: منافذ USB ، الشرائح الإلكترونية Intel Chips & IT Channels ، وأجهزة الإدخال (الكيبورد والماوس والشاشة). محولات الشبكة ( Network Adapters ): كارت اللان ( LAN Cable )، كارت الواي فاي ( Wireless )، وكارت البلوتوث، والأجهزة المحمولة وقارئ الكروت ( Portable Devices & Card Reader ). البحث عن التعريفات حسب نوع الجهاز أجهزة الديسك توب المجمعة: المصدر هو موقع الشركة المصنعة للماذر بورد، والبيانات المطلوبة هي موديل الماذر بورد ( Motherboard Model ) وإصدار البوردة ( Revision/Version )، مع إمكانية استخدام سيديهات التعريفات كبديل. الأجهزة البراند والمجمعة مسبقاً (ديل ولينوفو): المصدر هو موقع الشركة المصنعة للجهاز؛ لـ Dell نستخدم السيرفس تاج ( Service Tag )، وللشركات الأخرى السيريال نمبر ( Serial Number )، ويمكن الحصول عليها من جسم الجهاز أو من BIOS . اعتبارات هامة قبل التثبيت: • التحقق المسبق من دعم التعريفات قبل تثبيت الويندوز، ومطابقة إصدار الويندوز (7 أو 8 أو 10) ومعماريته ( 64-bit أو 32-bit ). • تجنب تثبيت تعريفات الشركات المصنعة للقطع المنفردة على أجهزة اللابتوب البراند، والالتزام بموقع الفندور الرسمي للجهاز."
        },
        {
          "id": "sec22",
          "num": 22,
          "title": "22. تحميل وتثبيت التعريفات والبايوس",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-globe\"></i> موقع الشركة المصنعة وتحديد الجهاز</h3>\n<ul>\n<li><strong>الموقع الرسمي:</strong> الالتزام بموقع الفندور الأصلي وتجنب أي مواقع خارجية لحماية الضمان وعدم ضياع حقوق الصيانة.</li>\n<li><strong>تحديد الجهاز بدقة:</strong> مثل موديل جهاز لاتيتيود 6410، ومطابقة نسخة النظام (مثل ويندوز 7 نواة 32 أو 64 بت).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-open\"></i> تصنيفات التعريفات وتثبيتها</h3>\n<ul>\n<li><strong>التصنيفات:</strong> التعريفات الأساسية مثل الصوت (<span class=\"en-term\">Audio</span>) وكروت الشبكة (<span class=\"en-term\">Network</span>)، وبرامج الأمان مثل أمن البيانات وبصمة الإصبع، وأدوات الفلاش والتحديثات.</li>\n<li><strong>التثبيت:</strong> التمييز بين التطبيقات العادية والتعريفات، واتباع خطوات التثبيت باستخدام ملفات التنفيذ العادية بنظام (<span class=\"en-term\">Next</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-triangle-exclamation\"></i> تحديث البايوس <span class=\"en-term\">BIOS</span> ومخاطره</h3>\n<ul>\n<li><strong>قاعدة تاريخ الإصدار:</strong> البايوس الأحدث ينزل فوق القديم.</li>\n<li><strong>دواعي التحديث:</strong> حل مشاكل الهاردوير كتعرف الهارد أو البروسيسور.</li>\n<li><strong>مخاطر التحديث:</strong> انقطاع الكهرباء أو الجهاز أثناء التحديث يتطلب صيانة البوردة وإبدال أي سي البايوس.</li>\n</ul>\n</div>\n</div>",
          "searchText": "22. تحميل وتثبيت التعريفات والبايوس التعريفات (3) موقع الشركة المصنعة وتحديد الجهاز الموقع الرسمي: الالتزام بموقع الفندور الأصلي وتجنب أي مواقع خارجية لحماية الضمان وعدم ضياع حقوق الصيانة. تحديد الجهاز بدقة: مثل موديل جهاز لاتيتيود 6410، ومطابقة نسخة النظام (مثل ويندوز 7 نواة 32 أو 64 بت). تصنيفات التعريفات وتثبيتها التصنيفات: التعريفات الأساسية مثل الصوت ( Audio ) وكروت الشبكة ( Network )، وبرامج الأمان مثل أمن البيانات وبصمة الإصبع، وأدوات الفلاش والتحديثات. التثبيت: التمييز بين التطبيقات العادية والتعريفات، واتباع خطوات التثبيت باستخدام ملفات التنفيذ العادية بنظام ( Next ). تحديث البايوس BIOS ومخاطره قاعدة تاريخ الإصدار: البايوس الأحدث ينزل فوق القديم. دواعي التحديث: حل مشاكل الهاردوير كتعرف الهارد أو البروسيسور. مخاطر التحديث: انقطاع الكهرباء أو الجهاز أثناء التحديث يتطلب صيانة البوردة وإبدال أي سي البايوس."
        },
        {
          "id": "sec23",
          "num": 23,
          "title": "23. طرق تثبيت التعريفات والنسخ الاحتياطي",
          "enTitle": "ISO",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-check\"></i> شروط وتجهيزات التثبيت</h3>\n<ul>\n<li>توفر صلاحيات المشرف (<span class=\"en-term\">Administrator</span>).</li>\n<li>تحديد نظام التشغيل المناسب.</li>\n<li>معرفة موديل اللوحة الأم (<span class=\"en-term\">Motherboard</span>) أو الكروت، أو رقم موديل الأجهزة البراند (<span class=\"en-term\">Dell</span> أو <span class=\"en-term\">Lenovo</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-wand-magic-sparkles\"></i> طرق تثبيت التعريفات</h3>\n<ul>\n<li><strong>التثبيت العادي كبرنامج (<span class=\"en-term\">Setup</span>):</strong> تشغيل ملف التثبيت المباشر.</li>\n<li><strong>التثبيت عبر إدارة الأجهزة (<span class=\"en-term\">Device Manager</span>):</strong> ويشمل البحث التلقائي عبر الإنترنت (<span class=\"en-term\">Search automatically</span>)، أو التثبيت اليدوي باختيار المجلد المحلي (<span class=\"en-term\">Browse</span>)، أو استخدام خيار القرص (<span class=\"en-term\">Have Disk</span>) لملفات <span class=\"en-term\">INF</span> أو <span class=\"en-term\">INI</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-box-archive\"></i> إنشاء النسخ الاحتياطية والأيزو</h3>\n<ul>\n<li><strong>الاحتفاظ بالتعريفات:</strong> الاحتفاظ بملفات التعريفات الأصلية وتجنب عمل باك اب للتعريف المثبت.</li>\n<li><strong>ملفات الأيزو (<span class=\"en-term\">ISO</span>):</strong> استخدام برنامج لإنشاء وعمل <span class=\"en-term\">Mount ISO</span> لملفات الأيزو.</li>\n<li><strong>مميزات ملفات الأيزو:</strong> توفير حماية أفضل ضد الفيروسات وسهولة التنظيم.</li>\n</ul>\n</div>\n</div>",
          "searchText": "23. طرق تثبيت التعريفات والنسخ الاحتياطي ISO التعريفات (4) شروط وتجهيزات التثبيت توفر صلاحيات المشرف ( Administrator ). تحديد نظام التشغيل المناسب. معرفة موديل اللوحة الأم ( Motherboard ) أو الكروت، أو رقم موديل الأجهزة البراند ( Dell أو Lenovo ). طرق تثبيت التعريفات التثبيت العادي كبرنامج ( Setup ): تشغيل ملف التثبيت المباشر. التثبيت عبر إدارة الأجهزة ( Device Manager ): ويشمل البحث التلقائي عبر الإنترنت ( Search automatically )، أو التثبيت اليدوي باختيار المجلد المحلي ( Browse )، أو استخدام خيار القرص ( Have Disk ) لملفات INF أو INI . إنشاء النسخ الاحتياطية والأيزو الاحتفاظ بالتعريفات: الاحتفاظ بملفات التعريفات الأصلية وتجنب عمل باك اب للتعريف المثبت. ملفات الأيزو ( ISO ): استخدام برنامج لإنشاء وعمل Mount ISO لملفات الأيزو. مميزات ملفات الأيزو: توفير حماية أفضل ضد الفيروسات وسهولة التنظيم."
        }
      ],
      "challenges": [
        {
          "id": "m5_c1",
          "type": "cmd",
          "xp": 35,
          "question": "اكتب الأمر السريع لفتح مدير الأجهزة (Device Manager) في ويندوز:",
          "placeholder": "مثال: ...msc",
          "accepted": [
            "devmgmt.msc"
          ],
          "explanation": "الأمر devmgmt.msc يفتح Device Manager حيث تظهر الأجهزة غير المعرّفة بعلامة تعجب صفراء."
        },
        {
          "id": "m5_c2",
          "type": "mcq",
          "xp": 30,
          "question": "ما المصدر الأكثر أمانًا وموثوقية لتحميل تعريفات جهاز لابتوب أو كمبيوتر مكتبي في بيئة العمل؟",
          "options": [
            "الموقع الرسمي للشركة المصنّعة باستخدام الموديل أو الرقم التسلسلي (Serial / Service Tag)",
            "أي رابط عشوائي من منتديات غير معروفة",
            "حذف نظام التشغيل بالكامل",
            "نسخ تعريفات طابعة لاسلكية مكان كارت الشاشة"
          ],
          "answer": 0,
          "explanation": "الموقع الرسمي للشركة المصنّعة يضمن حصولك على التعريف المتوافق والآمن بدون برامج إعلانية أو فيروسات."
        },
        {
          "id": "m5_c3",
          "type": "tf",
          "xp": 25,
          "question": "ظهور علامة تعجب صفراء بجانب جهاز داخل Device Manager يشير غالبًا إلى مشكلة في التعريف أو أن التعريف غير مثبّت.",
          "answer": true,
          "explanation": "صحيح! العلامة الصفراء تنبه مهندس الدعم الفني لوجود تعارض أو نقص في تعريف قطعة الهاردوير."
        }
      ]
    },
    {
      "id": "mod-6",
      "number": 6,
      "title": "ملفات المستخدمين (User Profiles)",
      "subtitle": "ملفات المستخدمين (User Profiles)، النسخ الاحتياطي، واستكشاف الأعطال",
      "icon": "👤",
      "color": "#B5EAD7",
      "lab": {
        "title": "مختبر فحص حساب المستخدم",
        "prompt": "تحقق من اسم المستخدم الحالي وافتح خصائص النظام (sysdm.cpl) التي تحتوي على إعدادات User Profiles.",
        "quickCmds": [
          "whoami",
          "sysdm.cpl",
          "control"
        ],
        "targetCmds": [
          "whoami",
          "sysdm.cpl"
        ]
      },
      "lessons": [
        {
          "id": "sec24",
          "num": 24,
          "title": "24. مفهوم وخصائص ملف المستخدم",
          "enTitle": "User Profile",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user\"></i> مفهوم ملف المستخدم</h3>\n<ul>\n<li><strong>تعريف الأكونت:</strong> حساب مستقل لكل مستخدم على الحاسوب.</li>\n<li><strong>أمثلة على المستخدمين:</strong> منتصر، أحمد، حسين (كل موظف له بيئته الخاصة).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-closed\"></i> خصائص الحسابات الشخصية</h3>\n<ul>\n<li><strong>اختلاف المستندات (<span class=\"en-term\">Documents</span>):</strong> محتويات مجلد المستندات تختلف وتنفصل بين المستخدمين.</li>\n<li><strong>اختلاف سطح المكتب (<span class=\"en-term\">Desktop</span>):</strong> محتويات وأيقونات سطح المكتب تختلف من مستخدم لآخر.</li>\n</ul>\n</div>\n</div>",
          "searchText": "24. مفهوم وخصائص ملف المستخدم User Profile ملفات المستخدمين (1) مفهوم ملف المستخدم تعريف الأكونت: حساب مستقل لكل مستخدم على الحاسوب. أمثلة على المستخدمين: منتصر، أحمد، حسين (كل موظف له بيئته الخاصة). خصائص الحسابات الشخصية اختلاف المستندات ( Documents ): محتويات مجلد المستندات تختلف وتنفصل بين المستخدمين. اختلاف سطح المكتب ( Desktop ): محتويات وأيقونات سطح المكتب تختلف من مستخدم لآخر."
        },
        {
          "id": "sec25",
          "num": 25,
          "title": "25. ملف تعريف المستخدم في ويندوز 10",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-users\"></i> موقع المجلدات وأنواع المستخدمين</h3>\n<ul>\n<li><strong>المسار:</strong> <span class=\"en-term\">C:\\Users</span> ويحتوي على ملفات تعريف المستخدمين ومجلد عام <span class=\"en-term\">Public</span>.</li>\n<li><strong>المستخدم العادي:</strong> يتطلب كلمة مرور لتسجيل الدخول، وصلاحية الحفظ مقتصرة على مجلداته الخاصة فقط.</li>\n<li><strong>المستخدم العام (<span class=\"en-term\">Public</span>):</strong> يحتوي مجلدات فارغة غالباً لخدمة البرامج المشتركة.</li>\n<li><strong>مدير النظام (<span class=\"en-term\">Administrator</span>):</strong> يملك صلاحية الحفظ داخل أي مجلد خاص بالمستخدمين.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-open\"></i> مكونات مجلد المستخدم</h3>\n<ul>\n<li><strong>سطح المكتب (<span class=\"en-term\">Desktop</span>):</strong> حفظ اختصارات البرامج وإنشاء ملفات ومجلدات جديدة مباشرة.</li>\n<li><strong>المستندات (<span class=\"en-term\">Documents</span>):</strong> حفظ الأوراق والملفات النصية.</li>\n<li><strong>التنزيلات (<span class=\"en-term\">Downloads</span>):</strong> استقبال الملفات المحملة افتراضياً.</li>\n<li><strong>المفضلة (<span class=\"en-term\">Favorites</span>):</strong> حفظ العناصر والمواقع المفضلة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-cloud\"></i> الوسائط والتخزين السحابي والبيانات الخارجية</h3>\n<ul>\n<li><strong>الوسائط:</strong> الموسيقى (<span class=\"en-term\">Music</span>) لبيانات مشغلات الوسائط، الصور (<span class=\"en-term\">Pictures</span>) لمخرجات السكانر، والفيديوهات (<span class=\"en-term\">Videos</span>).</li>\n<li><strong>التخزين السحابي (<span class=\"en-term\">OneDrive</span>):</strong> التخزين السحابي لمايكروسوفت.</li>\n<li><strong>بيانات ومصادر خارجية:</strong> مجلد جهات الاتصال (<span class=\"en-term\">Contacts</span>) الذي ينشأ عبر برامج مثل أوتلوك (<span class=\"en-term\">Outlook</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "25. ملف تعريف المستخدم في ويندوز 10 ملفات المستخدمين (2) موقع المجلدات وأنواع المستخدمين المسار: C:\\Users ويحتوي على ملفات تعريف المستخدمين ومجلد عام Public . المستخدم العادي: يتطلب كلمة مرور لتسجيل الدخول، وصلاحية الحفظ مقتصرة على مجلداته الخاصة فقط. المستخدم العام ( Public ): يحتوي مجلدات فارغة غالباً لخدمة البرامج المشتركة. مدير النظام ( Administrator ): يملك صلاحية الحفظ داخل أي مجلد خاص بالمستخدمين. مكونات مجلد المستخدم سطح المكتب ( Desktop ): حفظ اختصارات البرامج وإنشاء ملفات ومجلدات جديدة مباشرة. المستندات ( Documents ): حفظ الأوراق والملفات النصية. التنزيلات ( Downloads ): استقبال الملفات المحملة افتراضياً. المفضلة ( Favorites ): حفظ العناصر والمواقع المفضلة. الوسائط والتخزين السحابي والبيانات الخارجية الوسائط: الموسيقى ( Music ) لبيانات مشغلات الوسائط، الصور ( Pictures ) لمخرجات السكانر، والفيديوهات ( Videos ). التخزين السحابي ( OneDrive ): التخزين السحابي لمايكروسوفت. بيانات ومصادر خارجية: مجلد جهات الاتصال ( Contacts ) الذي ينشأ عبر برامج مثل أوتلوك ( Outlook )."
        },
        {
          "id": "sec26",
          "num": 26,
          "title": "26. إدارة مستخدمي ويندوز والبروفايل والنسخ الاحتياطي",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-shield\"></i> حسابات المستخدمين وصلاحياتهم</h3>\n<ul>\n<li><strong>المدير الأساسي (<span class=\"en-term\">Administrator</span>):</strong> حالته الافتراضية معطل (<span class=\"en-term\">Disabled</span>)، لتفعيله نزيل علامة التعطيل من الخصائص، ويملك تحكم كامل في الجهاز والملفات.</li>\n<li><strong>حساب الضيف (<span class=\"en-term\">Guest</span>):</strong> حالته الافتراضية معطل (<span class=\"en-term\">Disabled</span>).</li>\n<li><strong>المستخدم العادي (<span class=\"en-term\">Standard User</span>):</strong> ينتمي لجروب <span class=\"en-term\">Users</span>، صلاحياته مقيدة بدون إدارة، ولا يمكنه تثبيت برامج أو تعريفات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-pen\"></i> إنشاء المستخدمين وتعديل الصلاحيات</h3>\n<ul>\n<li><strong>خطوات الإنشاء:</strong> كليك يمين على <span class=\"en-term\">This PC</span> ← <span class=\"en-term\">Manage</span> ← <span class=\"en-term\">Local Users and Groups</span> ← <span class=\"en-term\">Users</span>، ويفضل كتابة الاسم بحرف أول كبير (<span class=\"en-term\">Capital</span>).</li>\n<li><strong>تعديل الصلاحيات:</strong> كليك يمين على المستخدم ← <span class=\"en-term\">Properties</span> ← تبويب <span class=\"en-term\">Member Of</span> ← إضافة لجروب <span class=\"en-term\">Administrators</span> عبر <span class=\"en-term\">Check Names</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-lock\"></i> بروفايل المستخدم وخصوصية البيانات</h3>\n<ul>\n<li><strong>مكونات البروفايل:</strong> مجلد داخل بارتيشن <span class=\"en-term\">C</span> تحت <span class=\"en-term\">Users</span> يضم مجلدات شخصية (<span class=\"en-term\">Music, Desktop, Documents</span>) وملفات ومجلدات البريد الخاصة بـ <span class=\"en-term\">Outlook</span>.</li>\n<li><strong>خصوصية البيانات:</strong> لكل مستخدم بروفايل منفصل، والمستخدم العادي لا يرى بروفايل غيره، بينما مدير الجهاز يرى بيانات كل المستخدمين.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-copy\"></i> النسخ الاحتياطي <span class=\"en-term\">Backup</span></h3>\n<ul>\n<li><strong>خطوات النسخ:</strong> الدخول من المسار الصحيح (<span class=\"en-term\">C:\\Users</span>) وليس من الاختصارات، نسخ مجلد المستخدم بالكامل وحفظه في بارتيشن آخر أو هارد خارجي.</li>\n<li><strong>عناصر أساسية للنسخ:</strong> مجلدات المستخدم وملفاته الشخصية، بالإضافة إلى ملفات إعدادات البريد <span class=\"en-term\">Outlook</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "26. إدارة مستخدمي ويندوز والبروفايل والنسخ الاحتياطي ملفات المستخدمين (3) حسابات المستخدمين وصلاحياتهم المدير الأساسي ( Administrator ): حالته الافتراضية معطل ( Disabled )، لتفعيله نزيل علامة التعطيل من الخصائص، ويملك تحكم كامل في الجهاز والملفات. حساب الضيف ( Guest ): حالته الافتراضية معطل ( Disabled ). المستخدم العادي ( Standard User ): ينتمي لجروب Users ، صلاحياته مقيدة بدون إدارة، ولا يمكنه تثبيت برامج أو تعريفات. إنشاء المستخدمين وتعديل الصلاحيات خطوات الإنشاء: كليك يمين على This PC ← Manage ← Local Users and Groups ← Users ، ويفضل كتابة الاسم بحرف أول كبير ( Capital ). تعديل الصلاحيات: كليك يمين على المستخدم ← Properties ← تبويب Member Of ← إضافة لجروب Administrators عبر Check Names . بروفايل المستخدم وخصوصية البيانات مكونات البروفايل: مجلد داخل بارتيشن C تحت Users يضم مجلدات شخصية ( Music, Desktop, Documents ) وملفات ومجلدات البريد الخاصة بـ Outlook . خصوصية البيانات: لكل مستخدم بروفايل منفصل، والمستخدم العادي لا يرى بروفايل غيره، بينما مدير الجهاز يرى بيانات كل المستخدمين. النسخ الاحتياطي Backup خطوات النسخ: الدخول من المسار الصحيح ( C:\\Users ) وليس من الاختصارات، نسخ مجلد المستخدم بالكامل وحفظه في بارتيشن آخر أو هارد خارجي. عناصر أساسية للنسخ: مجلدات المستخدم وملفاته الشخصية، بالإضافة إلى ملفات إعدادات البريد Outlook ."
        },
        {
          "id": "sec27",
          "num": 27,
          "title": "27. استكشاف الأخطاء وإدارة بروفايلات المستخدمين",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-screwdriver-wrench\"></i> استكشاف أخطاء تثبيت البرامج</h3>\n<ul>\n<li><strong>أسباب الأخطاء:</strong> حدوث مشاكل في بروفايل اليوزر القديم مثل التلف (<span class=\"en-term\">Corrupted Profile</span>) أو الملفات المرفقة.</li>\n<li><strong>خطوات الحل:</strong> إنشاء بروفايل جديد بصلاحيات جديدة وإعادة تثبيت البرنامج عليه.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-magnifying-glass\"></i> فحص وعرض بروفايلات المستخدمين</h3>\n<ul>\n<li><strong>مسار الوصول:</strong> <span class=\"en-term\">My PC</span> ← <span class=\"en-term\">Properties</span> ← <span class=\"en-term\">System Protection</span> ← <span class=\"en-term\">Advanced</span> ← <span class=\"en-term\">User Profiles</span>.</li>\n<li><strong>معلومات البروفايل:</strong> يعرض اسم الكمبيوتر، حالة البروفايل، والمساحة المستغلة، ويوضح البروفايلات المحلية (<span class=\"en-term\">Local</span>) على الماشين وليس الدومين.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-trash-can\"></i> حذف المستخدمين والبروفايلات</h3>\n<ul>\n<li><strong>الحذف من إعدادات البروفايل:</strong> يؤدي إلى حذف البروفايل مع الداتا نهائياً واختفاء كافة ملفات المستخدم.</li>\n<li><strong>الحذف من إعدادات النظام (<span class=\"en-term\">Local Users</span>):</strong> يحذف اليوزر فقط لمنعه من تسجيل الدخول مع الاحتفاظ بالداتا داخل <span class=\"en-term\">C:\\Users</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-right-to-bracket\"></i> إنشاء بروفايل جديد وتسجيل الدخول</h3>\n<ul>\n<li><strong>إعادة تسجيل الدخول:</strong> يقوم الويندوز بإنشاء داتا ومجلدات جديدة بالكامل للمستخدم من الصفر.</li>\n<li><strong>توافق أنظمة التشغيل:</strong> ينطبق نفس المفهوم على ويندوز 7، 8، و 10.</li>\n<li><strong>إدارة الصلاحيات:</strong> عند الدخول بالبروفايل الجديد يتم الحفاظ على صلاحيات الأدمنستريتور (<span class=\"en-term\">Administrator</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "27. استكشاف الأخطاء وإدارة بروفايلات المستخدمين ملفات المستخدمين (4) استكشاف أخطاء تثبيت البرامج أسباب الأخطاء: حدوث مشاكل في بروفايل اليوزر القديم مثل التلف ( Corrupted Profile ) أو الملفات المرفقة. خطوات الحل: إنشاء بروفايل جديد بصلاحيات جديدة وإعادة تثبيت البرنامج عليه. فحص وعرض بروفايلات المستخدمين مسار الوصول: My PC ← Properties ← System Protection ← Advanced ← User Profiles . معلومات البروفايل: يعرض اسم الكمبيوتر، حالة البروفايل، والمساحة المستغلة، ويوضح البروفايلات المحلية ( Local ) على الماشين وليس الدومين. حذف المستخدمين والبروفايلات الحذف من إعدادات البروفايل: يؤدي إلى حذف البروفايل مع الداتا نهائياً واختفاء كافة ملفات المستخدم. الحذف من إعدادات النظام ( Local Users ): يحذف اليوزر فقط لمنعه من تسجيل الدخول مع الاحتفاظ بالداتا داخل C:\\Users . إنشاء بروفايل جديد وتسجيل الدخول إعادة تسجيل الدخول: يقوم الويندوز بإنشاء داتا ومجلدات جديدة بالكامل للمستخدم من الصفر. توافق أنظمة التشغيل: ينطبق نفس المفهوم على ويندوز 7، 8، و 10. إدارة الصلاحيات: عند الدخول بالبروفايل الجديد يتم الحفاظ على صلاحيات الأدمنستريتور ( Administrator )."
        }
      ],
      "challenges": [
        {
          "id": "m6_c1",
          "type": "mcq",
          "xp": 30,
          "question": "أين تُحفظ مجلدات ملفات المستخدمين (Desktop, Documents, Downloads) افتراضيًا في نظام ويندوز؟",
          "options": [
            "C:\\Users\\<Username>",
            "C:\\Windows\\System32",
            "C:\\Program Files",
            "D:\\Drivers"
          ],
          "answer": 0,
          "explanation": "لكل مستخدم مجلد مستقل داخل C:\\Users يحتوي على سطح المكتب والمستندات والتنزيلات وإعداداته الخاصة."
        },
        {
          "id": "m6_c2",
          "type": "tf",
          "xp": 25,
          "question": "عندما يظهر للمستخدم خطأ 'Temporary Profile' واختفاء ملفاته من سطح المكتب، فهذا يعني دائمًا أن ملفاته حُذفت نهائيًا ولا يمكن استرجاعها.",
          "answer": false,
          "explanation": "خطأ! في أغلب الحالات تكون الملفات ما زالت موجودة داخل مجلد المستخدم الأصلي في C:\\Users، والنظام فقط سجّل الدخول بملف مؤقت بسبب تلف في إعدادات البروفايل."
        },
        {
          "id": "m6_c3",
          "type": "mcq",
          "xp": 35,
          "question": "قبل حذف أو إعادة إنشاء ملف تعريف مستخدم تالف (Corrupted User Profile)، ما الخطوة الأهم التي يجب تنفيذها أولًا؟",
          "options": [
            "أخذ نسخة احتياطية كاملة (Backup) لبيانات المستخدم المهمة مثل Desktop وDocuments وFavorites",
            "عمل فورمات فوري للقرص الصلب",
            "إيقاف جدار الحماية نهائيًا",
            "تغيير عنوان الـ IP"
          ],
          "answer": 0,
          "explanation": "النسخ الاحتياطي للبيانات قبل أي تعديل على البروفايل هو القاعدة الذهبية في الدعم الفني لحماية ملفات الموظفين."
        }
      ]
    },
    {
      "id": "mod-7",
      "number": 7,
      "title": "بناء الشبكات البسيطة (Networking)",
      "subtitle": "كابلات الشبكة، الباتش بانل، السويتشات، الراك، KVM، UPS، وأدوات الاختبار",
      "icon": "🔌",
      "color": "#FFDAC1",
      "lab": {
        "title": "مختبر فحص كارت الشبكة",
        "prompt": "بعد تأريج الكابل وتوصيله بالباتش بانل والسويتش، افتح إعدادات اتصالات الشبكة أو افحص حالة الاتصال عبر CMD.",
        "quickCmds": [
          "ncpa.cpl",
          "ipconfig",
          "ping 192.168.1.1"
        ],
        "targetCmds": [
          "ncpa.cpl",
          "ipconfig",
          "ping"
        ]
      },
      "lessons": [
        {
          "id": "sec28",
          "num": 28,
          "title": "28. إنشاء شبكة بسيطة ومكوناتها",
          "enTitle": "Simple Network & Patch Panel",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-toolbox\"></i> مكونات وأدوات الشبكة</h3>\n<ul>\n<li><strong>أجهزة وتجهيزات الشركات الصغيرة:</strong> البنية التحتية الأساسية لربط الأجهزة.</li>\n<li><strong>كابلات الشبكات الداخلية (<span class=\"en-term\">UTP</span>):</strong> الكابلات المجدولة غير المحمية المستخدمة في الربط الداخلي.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> الباتش بانل <span class=\"en-term\">Patch Panel</span></h3>\n<ul>\n<li><strong>أنواع الكابلات المدعومة:</strong> يدعم كابلات <span class=\"en-term\">Cat 5</span> و <span class=\"en-term\">Cat 6</span>.</li>\n<li><strong>ترقيم الكابلات:</strong> ترقيم منافذ الباتش بانل ومطابقتها مع الفيس بليت (<span class=\"en-term\">Faceplate</span>) في الغرف.</li>\n<li><strong>منظم الكابلات الخلفي:</strong> لتثبيت وترتيب الكابلات القادمة من الحوائط.</li>\n<li><strong>أحزمة بلاستيكية:</strong> استخدام أقفال بلاستيكية لمنع شد الكابلات وتلفها.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-palette\"></i> خطط تدبيس الأسلاك <span class=\"en-term\">Wiring Plans</span></h3>\n<ul>\n<li><strong>خطة العمل أ (<span class=\"en-term\">Plan A - T568A</span>) وخطة العمل ب (<span class=\"en-term\">Plan B - T568B</span>).</strong></li>\n<li><strong>توزيع الألوان:</strong> الالتزام بتوزيع ألوان الأسلاك الداخلية الثمانية بدقة.</li>\n<li><strong>قاعدة التطابق:</strong> ضرورة التطابق التام في خطة الألوان بين الباتش بانل والكي ستون (<span class=\"en-term\">Keystone</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "28. إنشاء شبكة بسيطة ومكوناتها Simple Network & Patch Panel الشبكات (1) مكونات وأدوات الشبكة أجهزة وتجهيزات الشركات الصغيرة: البنية التحتية الأساسية لربط الأجهزة. كابلات الشبكات الداخلية ( UTP ): الكابلات المجدولة غير المحمية المستخدمة في الربط الداخلي. الباتش بانل Patch Panel أنواع الكابلات المدعومة: يدعم كابلات Cat 5 و Cat 6 . ترقيم الكابلات: ترقيم منافذ الباتش بانل ومطابقتها مع الفيس بليت ( Faceplate ) في الغرف. منظم الكابلات الخلفي: لتثبيت وترتيب الكابلات القادمة من الحوائط. أحزمة بلاستيكية: استخدام أقفال بلاستيكية لمنع شد الكابلات وتلفها. خطط تدبيس الأسلاك Wiring Plans خطة العمل أ ( Plan A - T568A ) وخطة العمل ب ( Plan B - T568B ). توزيع الألوان: الالتزام بتوزيع ألوان الأسلاك الداخلية الثمانية بدقة. قاعدة التطابق: ضرورة التطابق التام في خطة الألوان بين الباتش بانل والكي ستون ( Keystone )."
        },
        {
          "id": "sec29",
          "num": 29,
          "title": "29. توصيل شبكات الحاسب وتجهيز الكابينة",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug\"></i> الواجهة الأمامية للباتش بانل</h3>\n<ul>\n<li><strong>طريقة التركيب:</strong> يُثبّت داخل الراك (<span class=\"en-term\">Rack</span>) بأربع مسامير.</li>\n<li><strong>باتش كورد (<span class=\"en-term\">Patch Cord</span>):</strong> كابل متقرش جاهز للربط بين الباتش بانل والسويتش.</li>\n<li><strong>توافق الفئات (<span class=\"en-term\">Cat 6</span>):</strong> يجب أن يكون الكابل من فئة <span class=\"en-term\">Cat 6</span> لضمان الأداء.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-code-compare\"></i> مقارنة أنواع التوصيل</h3>\n<ul>\n<li><strong>التوصيل المباشر:</strong> تقريش الكابلات وتشغيلها على السويتش مباشرة؛ وهو أسلوب قديم وغير مستقر ويسبب مشاكل في موصلات <span class=\"en-term\">RJ</span>.</li>\n<li><strong>التوصيل القياسي (<span class=\"en-term\">Standard</span>):</strong> استخدام الباتش بانل في الشبكات الكبيرة، ويتميز بأنه منظم أكثر وأكثر استقراراً.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sitemap\"></i> هيكلة التوصيل مع السويتش</h3>\n<ul>\n<li><strong>السعة القياسية:</strong> باتش بانل 24 بوينت (<span class=\"en-term\">24-Port</span>) يوضع تحته سويتش 24 بوينت.</li>\n<li><strong>البورتات المستخدمة:</strong> تُخصص 23 بوينت لتوصيل الأجهزة الفعلية.</li>\n<li><strong>بورت الأب لينك (<span class=\"en-term\">Uplink</span>):</strong> البورت رقم 24 يُستخدم لربط السويتشات ببعضها.</li>\n</ul>\n</div>\n</div>",
          "searchText": "29. توصيل شبكات الحاسب وتجهيز الكابينة الشبكات (2) الواجهة الأمامية للباتش بانل طريقة التركيب: يُثبّت داخل الراك ( Rack ) بأربع مسامير. باتش كورد ( Patch Cord ): كابل متقرش جاهز للربط بين الباتش بانل والسويتش. توافق الفئات ( Cat 6 ): يجب أن يكون الكابل من فئة Cat 6 لضمان الأداء. مقارنة أنواع التوصيل التوصيل المباشر: تقريش الكابلات وتشغيلها على السويتش مباشرة؛ وهو أسلوب قديم وغير مستقر ويسبب مشاكل في موصلات RJ . التوصيل القياسي ( Standard ): استخدام الباتش بانل في الشبكات الكبيرة، ويتميز بأنه منظم أكثر وأكثر استقراراً. هيكلة التوصيل مع السويتش السعة القياسية: باتش بانل 24 بوينت ( 24-Port ) يوضع تحته سويتش 24 بوينت. البورتات المستخدمة: تُخصص 23 بوينت لتوصيل الأجهزة الفعلية. بورت الأب لينك ( Uplink ): البورت رقم 24 يُستخدم لربط السويتشات ببعضها."
        },
        {
          "id": "sec30",
          "num": 30,
          "title": "30. إعداد الشبكات البسيطة وأنواع السويتشات",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-link\"></i> توصيلات الباتش بانل والسويتش</h3>\n<ul>\n<li><strong>الباتش بانل:</strong> يكون غير مكتمل التوصيل إلا بعد ربطه بالسويتش.</li>\n<li><strong>كابلات الأب لينك (<span class=\"en-term\">Uplink</span>):</strong> تربط السويتشات ببعضها لنقل البيانات.</li>\n<li><strong>توزيع الباتش:</strong> إمكانية توزيع منافذ الباتش بانل على أكثر من سويتش.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> أنواع السويتشات <span class=\"en-term\">Switch Types</span></h3>\n<ul>\n<li><strong>السويتشات غير المدارة (<span class=\"en-term\">Unmanaged</span>):</strong> تركيب الكابلات مباشرة وتعمل بدون صلاحيات وصول أو تحكم.</li>\n<li><strong>السويتشات الذكية والمدارة (<span class=\"en-term\">Smart &amp; Managed</span>):</strong> توفر واجهة تحكم ويب (<span class=\"en-term\">Web Control Page</span>)، وتحكماً كاملاً في إدارة كل بورت، وتطبيق بروتوكولات وإعدادات متقدمة مثل <span class=\"en-term\">VLANs</span>.</li>\n<li><strong>سويتش الكور (<span class=\"en-term\">Core Switch</span>):</strong> وظيفته الأساسية ربط جميع السويتشات ببعضها في قلب الشبكة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "30. إعداد الشبكات البسيطة وأنواع السويتشات الشبكات (3) توصيلات الباتش بانل والسويتش الباتش بانل: يكون غير مكتمل التوصيل إلا بعد ربطه بالسويتش. كابلات الأب لينك ( Uplink ): تربط السويتشات ببعضها لنقل البيانات. توزيع الباتش: إمكانية توزيع منافذ الباتش بانل على أكثر من سويتش. أنواع السويتشات Switch Types السويتشات غير المدارة ( Unmanaged ): تركيب الكابلات مباشرة وتعمل بدون صلاحيات وصول أو تحكم. السويتشات الذكية والمدارة ( Smart & Managed ): توفر واجهة تحكم ويب ( Web Control Page )، وتحكماً كاملاً في إدارة كل بورت، وتطبيق بروتوكولات وإعدادات متقدمة مثل VLANs . سويتش الكور ( Core Switch ): وظيفته الأساسية ربط جميع السويتشات ببعضها في قلب الشبكة."
        },
        {
          "id": "sec31",
          "num": 31,
          "title": "31. الراك وأبعاده",
          "enTitle": "Rack",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-ruler-vertical\"></i> مقياس الراك <span class=\"en-term\">(U)</span></h3>\n<ul>\n<li><strong>تعريف اليو (<span class=\"en-term\">U</span>):</strong> وحدة قياس الارتفاع وتعادل ثلاث فتحات مسامير تحت بعض.</li>\n<li><strong>مقاسات الراك:</strong> تتراوح المقاسات الشائعة للراكات الصغيرة/المتوسطة من 7 إلى 12 يو (<span class=\"en-term\">7U - 12U</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-arrows-left-right-to-line\"></i> أنواع الراكات والعمق</h3>\n<ul>\n<li><strong>راكات السيرفرات:</strong> يتراوح العمق من 80 سم إلى 1 متر لاستيعاب السيرفرات الطويلة.</li>\n<li><strong>راكات الكابلات والسويتشات:</strong> يتراوح العمق من 60 سم إلى 80 سم.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-maximize\"></i> أبعاد وتصميم الراك</h3>\n<ul>\n<li><strong>العرض الثابت:</strong> العرض القياسي لتركيب الأجهزة هو 60 سم.</li>\n<li><strong>العرض الزيادة (<span class=\"en-term\">Cable Management</span>):</strong> مساحة جانبية إضافية لتنظيم الكابلات وترتيبها.</li>\n</ul>\n</div>\n</div>",
          "searchText": "31. الراك Rack وأبعاده الشبكات (4) مقياس الراك (U) تعريف اليو ( U ): وحدة قياس الارتفاع وتعادل ثلاث فتحات مسامير تحت بعض. مقاسات الراك: تتراوح المقاسات الشائعة للراكات الصغيرة/المتوسطة من 7 إلى 12 يو ( 7U - 12U ). أنواع الراكات والعمق راكات السيرفرات: يتراوح العمق من 80 سم إلى 1 متر لاستيعاب السيرفرات الطويلة. راكات الكابلات والسويتشات: يتراوح العمق من 60 سم إلى 80 سم. أبعاد وتصميم الراك العرض الثابت: العرض القياسي لتركيب الأجهزة هو 60 سم. العرض الزيادة ( Cable Management ): مساحة جانبية إضافية لتنظيم الكابلات وترتيبها."
        },
        {
          "id": "sec32",
          "num": 32,
          "title": "32. إدارة الأجهزة والخوادم",
          "enTitle": "KVM & UPS",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-keyboard\"></i> جهاز <span class=\"en-term\">KVM Switch</span></h3>\n<ul>\n<li><strong>التعريف:</strong> جهاز لربط أجهزة وسيرفرات متعددة بوحدة تحكم واحدة.</li>\n<li><strong>الوظيفة:</strong> تشغيل وإدارة أكثر من سيرفر على شاشة واحدة.</li>\n<li><strong>التحكم:</strong> استخدام زر مخصص للتبديل السريع بين الأجهزة.</li>\n<li><strong>الملحقات:</strong> توصيل كيبورد وماوس واحد لإدارة السيرفرات في وقت واحد.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-car-battery\"></i> جهاز <span class=\"en-term\">UPS</span> (مزود الطاقة غير المنقطع)</h3>\n<ul>\n<li><strong>الوظيفة:</strong> منع فصل التيار الكهربي المفاجئ عن السيرفرات وأجهزة الشبكة.</li>\n<li><strong>الحالة:</strong> العمل تلقائياً بالبطارية عند انقطاع التيار الكهربي لحماية البيانات والأجهزة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "32. إدارة الأجهزة والخوادم KVM & UPS الشبكات (5) جهاز KVM Switch التعريف: جهاز لربط أجهزة وسيرفرات متعددة بوحدة تحكم واحدة. الوظيفة: تشغيل وإدارة أكثر من سيرفر على شاشة واحدة. التحكم: استخدام زر مخصص للتبديل السريع بين الأجهزة. الملحقات: توصيل كيبورد وماوس واحد لإدارة السيرفرات في وقت واحد. جهاز UPS (مزود الطاقة غير المنقطع) الوظيفة: منع فصل التيار الكهربي المفاجئ عن السيرفرات وأجهزة الشبكة. الحالة: العمل تلقائياً بالبطارية عند انقطاع التيار الكهربي لحماية البيانات والأجهزة."
        },
        {
          "id": "sec33",
          "num": 33,
          "title": "33. جهاز اختبار الكابلات",
          "enTitle": "Network Tester",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-info\"></i> الوظيفة والتوافق</h3>\n<ul>\n<li><strong>الوظيفة الأساسية:</strong> فحص كابلات <span class=\"en-term\">UTP</span> والتأكد من سلامة توصيلها.</li>\n<li><strong>التوافق:</strong> يدعم موصلات <span class=\"en-term\">RJ45</span> (الشبكات) و <span class=\"en-term\">RJ11</span> (الهاتف).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ol\"></i> آلية الفحص والعمل</h3>\n<ul>\n<li>فحص الأطراف الثمانية للكابل (<span class=\"en-term\">8 Pins</span>).</li>\n<li>التأكد من مطابقة ترتيب الألوان في طرفي الكابل.</li>\n<li>إضاءة 8 ليدات (<span class=\"en-term\">LEDs</span>) بنفس الترتيب المتسلسل للتأكد من سلامة الكابل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bug\"></i> استكشاف الأخطاء وإصلاحها</h3>\n<ul>\n<li><strong>اختلاف إضاءة الليدات:</strong> يدل على وجود مشكلة في التوصيل أو انقطاع بأحد الأسلاك.</li>\n<li><strong>أخطاء التقريش:</strong> وجود أخطاء في توصيل الأرجية (<span class=\"en-term\">RJ</span>).</li>\n<li><strong>أخطاء الألوان:</strong> وجود أخطاء في ترتيب تدبيس الألوان.</li>\n</ul>\n</div>\n</div>",
          "searchText": "33. جهاز اختبار الكابلات Network Tester الشبكات (6) الوظيفة والتوافق الوظيفة الأساسية: فحص كابلات UTP والتأكد من سلامة توصيلها. التوافق: يدعم موصلات RJ45 (الشبكات) و RJ11 (الهاتف). آلية الفحص والعمل فحص الأطراف الثمانية للكابل ( 8 Pins ). التأكد من مطابقة ترتيب الألوان في طرفي الكابل. إضاءة 8 ليدات ( LEDs ) بنفس الترتيب المتسلسل للتأكد من سلامة الكابل. استكشاف الأخطاء وإصلاحها اختلاف إضاءة الليدات: يدل على وجود مشكلة في التوصيل أو انقطاع بأحد الأسلاك. أخطاء التقريش: وجود أخطاء في توصيل الأرجية ( RJ ). أخطاء الألوان: وجود أخطاء في ترتيب تدبيس الألوان."
        },
        {
          "id": "sec34",
          "num": 34,
          "title": "34. أداة الأراجة",
          "enTitle": "Crimping Tool",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-lightbulb\"></i> إرشادات الاستخدام</h3>\n<ul>\n<li><strong>الجودة:</strong> تجنب الأنواع الرخيصة لعدم إتلاف الكابل أو الأرجية أثناء الكبس.</li>\n<li><strong>العلامة التجارية:</strong> اختيار براند محترم وموثوق مثل <span class=\"en-term\">D-Link</span> أو <span class=\"en-term\">Pro'sKit</span>.</li>\n<li><strong>تجهيز العهدة:</strong> طلب الأدوات الأساسية عند دخول أي شركة للعمل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug-circle-check\"></i> أنواع الموصلات المدعومة</h3>\n<ul>\n<li><strong>موصل <span class=\"en-term\">RJ45</span>:</strong> مخصص لكابلات الشبكات.</li>\n<li><strong>موصل <span class=\"en-term\">RJ11</span>:</strong> مخصص لخطوط التليفون.</li>\n<li><strong>موصلات إضافية:</strong> تدعم بعض الأدوات موصلات تليفونية إضافية.</li>\n</ul>\n</div>\n</div>",
          "searchText": "34. أداة الأراجة Crimping Tool الشبكات (7) إرشادات الاستخدام الجودة: تجنب الأنواع الرخيصة لعدم إتلاف الكابل أو الأرجية أثناء الكبس. العلامة التجارية: اختيار براند محترم وموثوق مثل D-Link أو Pro'sKit . تجهيز العهدة: طلب الأدوات الأساسية عند دخول أي شركة للعمل. أنواع الموصلات المدعومة موصل RJ45 : مخصص لكابلات الشبكات. موصل RJ11 : مخصص لخطوط التليفون. موصلات إضافية: تدعم بعض الأدوات موصلات تليفونية إضافية."
        },
        {
          "id": "sec35",
          "num": 35,
          "title": "35. تركيب الكي ستون وأنظمة الكابلات",
          "enTitle": "Keystone Jack",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-location-dot\"></i> تعريف الكي ستون <span class=\"en-term\">Keystone</span></h3>\n<ul>\n<li><strong>مكان التواجد:</strong> يُركب في نقطة الشبكة الجدارية (<span class=\"en-term\">Faceplate</span>) بجانب المكتب.</li>\n<li><strong>الوظيفة:</strong> توصيل الطرف الثاني من الكابل القادم من الباتش بانل في غرفة السيرفرات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-swatchbook\"></i> معايير توصيل الألوان</h3>\n<ul>\n<li><strong>الخطة الأولى:</strong> بلان <span class=\"en-term\">A (T568A)</span>.</li>\n<li><strong>الخطة الثانية:</strong> بلان <span class=\"en-term\">B (T568B)</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-equals\"></i> قاعدة التوافق في الترتيب</h3>\n<ul>\n<li><strong>التطابق الإلزامي:</strong> يجب التطابق الكامل بين ترتيب ألوان الباتش بانل والكي ستون.</li>\n<li><strong>التنفيذ الموحد:</strong> الالتزام بتطبيق بلان <span class=\"en-term\">A</span> في الباتش بانل والكي ستون معاً، أو تطبيق بلان <span class=\"en-term\">B</span> في الباتش بانل والكي ستون معاً.</li>\n</ul>\n</div>\n</div>",
          "searchText": "35. تركيب الكي ستون وأنظمة الكابلات Keystone Jack الشبكات (8) تعريف الكي ستون Keystone مكان التواجد: يُركب في نقطة الشبكة الجدارية ( Faceplate ) بجانب المكتب. الوظيفة: توصيل الطرف الثاني من الكابل القادم من الباتش بانل في غرفة السيرفرات. معايير توصيل الألوان الخطة الأولى: بلان A (T568A) . الخطة الثانية: بلان B (T568B) . قاعدة التوافق في الترتيب التطابق الإلزامي: يجب التطابق الكامل بين ترتيب ألوان الباتش بانل والكي ستون. التنفيذ الموحد: الالتزام بتطبيق بلان A في الباتش بانل والكي ستون معاً، أو تطبيق بلان B في الباتش بانل والكي ستون معاً."
        },
        {
          "id": "sec36",
          "num": 36,
          "title": "36. جهاز تتبع الكابلات",
          "enTitle": "Cable Tracker / Toner",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bullseye\"></i> الهدف والغرض</h3>\n<ul>\n<li>تحديد مكان الكابل بدقة داخل الداتا سنتر (<span class=\"en-term\">Data Center</span>) وسط عشرات الكابلات.</li>\n<li>معرفة الغرفة أو المكان المرتبط بنهاية الكابل.</li>\n<li>حل مشاكل نقاط الاتصال (<span class=\"en-term\">Points</span>) غير المرقمة أو المجهولة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-microchip\"></i> أجزاء وأوضاع التشغيل</h3>\n<ul>\n<li><strong>الأجزاء:</strong> الهزاز أو البازر (<span class=\"en-term\">Buzzer / Probe</span>)، بكرة التحكم في الصوت (من 1 إلى 9)، والبطارية كمصدر للطاقة.</li>\n<li><strong>وضع <span class=\"en-term\">Count</span>:</strong> لإعطاء رقم على البازر (في الأجهزة غير الديجيتال).</li>\n<li><strong>وضع <span class=\"en-term\">Tone</span>:</strong> لإصدار صوت إنذار وتتبع (الوضع المستخدم للتتبع).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shoe-prints\"></i> خطوات الاستخدام وأهميته</h3>\n<ul>\n<li><strong>الخطوات العملية:</strong> تركيب الكابل المراد بحثه في الجهاز المرسل ← ضبط البازر على وضع <span class=\"en-term\">Tone</span> والتأكد من إضاءته ← تمرير البازر على مجموعة الكابلات في الداتا سنتر كابلاً تلو الآخر ← سماع صوت الإنذار لتحديد الكابل المطلوب بدقة.</li>\n<li><strong>أهمية المعرفة:</strong> معرفة قيمة كل أداة ووظيفتها تمكّن المهندس من التعامل مع المشاكل التي قد يفتقر الفنيون للأدوات اللازمة لحلها.</li>\n</ul>\n</div>\n</div>",
          "searchText": "36. جهاز تتبع الكابلات Cable Tracker / Toner الشبكات (9) الهدف والغرض تحديد مكان الكابل بدقة داخل الداتا سنتر ( Data Center ) وسط عشرات الكابلات. معرفة الغرفة أو المكان المرتبط بنهاية الكابل. حل مشاكل نقاط الاتصال ( Points ) غير المرقمة أو المجهولة. أجزاء وأوضاع التشغيل الأجزاء: الهزاز أو البازر ( Buzzer / Probe )، بكرة التحكم في الصوت (من 1 إلى 9)، والبطارية كمصدر للطاقة. وضع Count : لإعطاء رقم على البازر (في الأجهزة غير الديجيتال). وضع Tone : لإصدار صوت إنذار وتتبع (الوضع المستخدم للتتبع). خطوات الاستخدام وأهميته الخطوات العملية: تركيب الكابل المراد بحثه في الجهاز المرسل ← ضبط البازر على وضع Tone والتأكد من إضاءته ← تمرير البازر على مجموعة الكابلات في الداتا سنتر كابلاً تلو الآخر ← سماع صوت الإنذار لتحديد الكابل المطلوب بدقة. أهمية المعرفة: معرفة قيمة كل أداة ووظيفتها تمكّن المهندس من التعامل مع المشاكل التي قد يفتقر الفنيون للأدوات اللازمة لحلها."
        },
        {
          "id": "sec37",
          "num": 37,
          "title": "37. تركيب شبكة الإنترنت ومكوناتها",
          "enTitle": "Network Outlet Installation",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-cubes\"></i> مكونات التركيب</h3>\n<ul>\n<li><strong>وجه الحائط (<span class=\"en-term\">Faceplate</span>):</strong> الغطاء الخارجي المثبت على الحائط.</li>\n<li><strong>موصل الشبكة (<span class=\"en-term\">Keystone</span>):</strong> القطعة التي يُثبت فيها الكابل داخل الفيس بليت.</li>\n<li><strong>كابل التوصيل (<span class=\"en-term\">Patch Cord</span>):</strong> الكابل الواصل من نقطة الحائط إلى جهاز الموظف.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ol\"></i> خطوات التوصيل</h3>\n<ul>\n<li>تمديد السلك داخل مواسير الحائط.</li>\n<li>تركيب وتثبيت الكي ستون (<span class=\"en-term\">Keystone</span>) في الفيس بليت.</li>\n<li>توصيل الباتش كورد (<span class=\"en-term\">Patch Cord</span>) لمكتب الموظف.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-check\"></i> الشكل النهائي</h3>\n<ul>\n<li><strong>اكتمال توصيل النتورك:</strong> جاهزية نقطة الاتصال واستقرار الشبكة عند الموظف.</li>\n</ul>\n</div>\n</div>",
          "searchText": "37. تركيب شبكة الإنترنت ومكوناتها Network Outlet Installation الشبكات (10) مكونات التركيب وجه الحائط ( Faceplate ): الغطاء الخارجي المثبت على الحائط. موصل الشبكة ( Keystone ): القطعة التي يُثبت فيها الكابل داخل الفيس بليت. كابل التوصيل ( Patch Cord ): الكابل الواصل من نقطة الحائط إلى جهاز الموظف. خطوات التوصيل تمديد السلك داخل مواسير الحائط. تركيب وتثبيت الكي ستون ( Keystone ) في الفيس بليت. توصيل الباتش كورد ( Patch Cord ) لمكتب الموظف. الشكل النهائي اكتمال توصيل النتورك: جاهزية نقطة الاتصال واستقرار الشبكة عند الموظف."
        },
        {
          "id": "sec38",
          "num": 38,
          "title": "38. أدوات شبكات الكمبيوتر والتثبيت",
          "enTitle": "Punch Down & Network Components",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-hammer\"></i> أدوات التثبيت (الدباسات - <span class=\"en-term\">Punch Down Tool</span>)</h3>\n<ul>\n<li><strong>تدبيس الكيبل بالباتش بانل:</strong> تثبيت الأسلاك في المنافذ الخلفية للـ <span class=\"en-term\">Patch Panel</span>.</li>\n<li><strong>تدبيس الكيبل بالكي ستون:</strong> تثبيت الأسلاك داخل موصلات <span class=\"en-term\">Keystone</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> مكونات الشبكة</h3>\n<ul>\n<li><strong>لوحة التصحيح (<span class=\"en-term\">Patch Panel</span>):</strong> لتجميع وتنظيم الكابلات في غرفة السيرفرات.</li>\n<li><strong>موصل الكي ستون (<span class=\"en-term\">Keystone</span>):</strong> لإنهاء الكابلات عند نقاط المكاتب.</li>\n</ul>\n</div>\n</div>",
          "searchText": "38. أدوات شبكات الكمبيوتر والتثبيت Punch Down & Network Components الشبكات (11) أدوات التثبيت (الدباسات - Punch Down Tool ) تدبيس الكيبل بالباتش بانل: تثبيت الأسلاك في المنافذ الخلفية للـ Patch Panel . تدبيس الكيبل بالكي ستون: تثبيت الأسلاك داخل موصلات Keystone . مكونات الشبكة لوحة التصحيح ( Patch Panel ): لتجميع وتنظيم الكابلات في غرفة السيرفرات. موصل الكي ستون ( Keystone ): لإنهاء الكابلات عند نقاط المكاتب."
        },
        {
          "id": "sec39",
          "num": 39,
          "title": "39. أنواع كابلات الشبكات",
          "enTitle": "Network Cable Types",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bolt\"></i> الكابلات النحاسية: كابلات <span class=\"en-term\">UTP</span></h3>\n<ul>\n<li><strong>أطراف الألوان:</strong> برتقالي، أبيض برتقالي، أخضر، أبيض أخضر، أزرق، أبيض أزرق، بني، أبيض بني.</li>\n<li><strong>المسافة القصوى (<span class=\"en-term\">Cat 6</span>):</strong> أطول مسافة بدون سويتش هي <strong>80 متر</strong> (الحد القياسي العملي لتجنب فقد الإشارة).</li>\n<li><strong>التوافق:</strong> تعمل على جميع السويتشات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> الكابلات النحاسية: كابلات <span class=\"en-term\">STP</span> المعزولة</h3>\n<ul>\n<li><strong>الخصائص:</strong> معزولة أكثر وأسرع في نقل الداتا.</li>\n<li><strong>الاستخدام:</strong> تُستخدم بجانب مسارات الكهرباء لتجنب التداخل والمجال المغناطيسي.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-video\"></i> الكابلات المحورية <span class=\"en-term\">Coaxial Cable</span></h3>\n<ul>\n<li><strong>الخصائص:</strong> تشبه كابلات الدش والكاميرات.</li>\n<li><strong>الاستخدام:</strong> كاميرات المراقبة (<span class=\"en-term\">CCTV</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-wave-square\"></i> كابلات الألياف الضوئية <span class=\"en-term\">Fiber Optics</span></h3>\n<ul>\n<li><strong>الخصائص:</strong> توصيل الداتا بسرعات فائقة وعلى مسافات كبيرة بالكيلومترات.</li>\n<li><strong>المعدات:</strong> تتطلب سويتشات وموديولات (<span class=\"en-term\">SFP Modules</span>) خاصة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "39. أنواع كابلات الشبكات Network Cable Types الشبكات (12) الكابلات النحاسية: كابلات UTP أطراف الألوان: برتقالي، أبيض برتقالي، أخضر، أبيض أخضر، أزرق، أبيض أزرق، بني، أبيض بني. المسافة القصوى ( Cat 6 ): أطول مسافة بدون سويتش هي 80 متر (الحد القياسي العملي لتجنب فقد الإشارة). التوافق: تعمل على جميع السويتشات. الكابلات النحاسية: كابلات STP المعزولة الخصائص: معزولة أكثر وأسرع في نقل الداتا. الاستخدام: تُستخدم بجانب مسارات الكهرباء لتجنب التداخل والمجال المغناطيسي. الكابلات المحورية Coaxial Cable الخصائص: تشبه كابلات الدش والكاميرات. الاستخدام: كاميرات المراقبة ( CCTV ). كابلات الألياف الضوئية Fiber Optics الخصائص: توصيل الداتا بسرعات فائقة وعلى مسافات كبيرة بالكيلومترات. المعدات: تتطلب سويتشات وموديولات ( SFP Modules ) خاصة."
        },
        {
          "id": "sec40",
          "num": 40,
          "title": "40. أنواع كابلات الإيثرنت",
          "enTitle": "Straight-through vs Cross-over",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-arrow-right-long\"></i> الكابل المستقيم <span class=\"en-term\">Straight-through</span></h3>\n<ul>\n<li><strong>الاستخدام الأساسي:</strong> توصيل جهازين مختلفين في النوع.</li>\n<li><strong>أمثلة التوصيل:</strong> توصيل سويتش بجهاز كمبيوتر، أو توصيل سويتش براوتر.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shuffle\"></i> الكابل المعكوس <span class=\"en-term\">Cross-over</span></h3>\n<ul>\n<li><strong>الاستخدام الأساسي:</strong> توصيل جهازين متشابهين من نفس النوع.</li>\n<li><strong>أمثلة التوصيل:</strong> توصيل سويتش بسويتش، أو توصيل كمبيوتر بكمبيوتر مباشرة بدون سويتش.</li>\n</ul>\n</div>\n</div>",
          "searchText": "40. أنواع كابلات الإيثرنت Straight-through vs Cross-over الشبكات (13) الكابل المستقيم Straight-through الاستخدام الأساسي: توصيل جهازين مختلفين في النوع. أمثلة التوصيل: توصيل سويتش بجهاز كمبيوتر، أو توصيل سويتش براوتر. الكابل المعكوس Cross-over الاستخدام الأساسي: توصيل جهازين متشابهين من نفس النوع. أمثلة التوصيل: توصيل سويتش بسويتش، أو توصيل كمبيوتر بكمبيوتر مباشرة بدون سويتش."
        }
      ],
      "challenges": [
        {
          "id": "m7_c1",
          "type": "mcq",
          "xp": 30,
          "question": "ما وظيفة جهاز الـ UPS داخل كابينة الشبكة (Rack)؟",
          "options": [
            "توفير طاقة كهربائية احتياطية مؤقتة وحماية السيرفرات والسويتشات عند انقطاع الكهرباء",
            "تأريج كابلات RJ45 تلقائيًا",
            "زيادة سرعة كارت الشاشة",
            "توزيع عناوين البريد الإلكتروني"
          ],
          "answer": 0,
          "explanation": "الـ UPS (Uninterruptible Power Supply) يمنع إيقاف السيرفرات وأجهزة الشبكة فجأة عند انقطاع التيار الكهربائي."
        },
        {
          "id": "m7_c2",
          "type": "mcq",
          "xp": 30,
          "question": "أي أداة يستخدمها مهندس الشبكات لتثبيت سلك الشبكة داخل رأس الـ RJ45 (التأريج)؟",
          "options": [
            "أداة الأراجة (Crimping Tool)",
            "مفك البراغي العادي",
            "جهاز UPS",
            "سويتش غير مُدار"
          ],
          "answer": 0,
          "explanation": "أداة الأراجة (Crimping Tool) تُستخدم لقص وتقشير وضغط أسلاك الكابل داخل موصل RJ45 بدقة."
        },
        {
          "id": "m7_c3",
          "type": "mcq",
          "xp": 35,
          "question": "أي نوع من كابلات الشبكة يستخدم الضوء لنقل البيانات لمسافات طويلة جدًا وبسرعات فائقة دون تأثر بالتشويش الكهرومغناطيسي؟",
          "options": [
            "كابل الألياف الضوئية (Fiber Optic)",
            "كابل UTP Cat5",
            "كابل الهاتف النحاسي",
            "كابل الطاقة"
          ],
          "answer": 0,
          "explanation": "الألياف الضوئية (Fiber Optic) تنقل البيانات عبر نبضات ضوئية، مما يجعلها مثالية للمسافات الطويلة والسرعات العالية."
        }
      ]
    },
    {
      "id": "mod-8",
      "number": 8,
      "title": "عناوين بروتوكول الإنترنت (IP Addresses)",
      "subtitle": "مفهوم IP، الـ Subnet Mask، فئات IP، العام والخاص، وDNS",
      "icon": "🌐",
      "color": "#E2F0CB",
      "lab": {
        "title": "مختبر فحص IP وDNS",
        "prompt": "اعرض عنوان IP وقناع الشبكة (Subnet Mask) وخادم الـ DNS لجهازك باستخدام ipconfig /all أو اختبر DNS عبر nslookup.",
        "quickCmds": [
          "ipconfig /all",
          "nslookup google.com",
          "ipconfig"
        ],
        "targetCmds": [
          "ipconfig /all",
          "nslookup"
        ]
      },
      "lessons": [
        {
          "id": "sec41",
          "num": 41,
          "title": "41. مفهوم عنوان الإنترنت",
          "enTitle": "(IP Address)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-fingerprint\"></i> التعريف والوظيفة</h3>\n<ul>\n<li><strong>التعريف:</strong> بروتوكول الإنترنت (<span class=\"en-term\">Internet Protocol</span>).</li>\n<li><strong>الوظيفة:</strong> العنوان الرئيسي لأي جهاز أو وسيلة اتصال على الشبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-link-slash\"></i> علاقة الشبكة المحلية بالراوتر</h3>\n<ul>\n<li><strong>الاستقلالية (<span class=\"en-term\">ISP</span>):</strong> لا علاقة لها بمزود الخدمة أو راوتر مزود الخدمة.</li>\n<li><strong>الاتصال المحلي:</strong> الأجهزة ترى بعضها بغض النظر عن توفر الإنترنت.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug\"></i> توصيل جهازين بدون سويتش</h3>\n<ul>\n<li><strong>نوع الكابل:</strong> كابل متقاطع (<span class=\"en-term\">Cross UTP</span>).</li>\n<li><strong>إعدادات الجهاز الأول:</strong> <span class=\"en-term\">IP: 192.168.1.10</span>.</li>\n<li><strong>إعدادات الجهاز الثاني:</strong> <span class=\"en-term\">IP: 192.168.1.11</span>.</li>\n<li><strong>قناع الشبكة:</strong> <span class=\"en-term\">Subnet Mask: 255.255.255.0</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> توصيل عدة أجهزة بالسويتش</h3>\n<ul>\n<li><strong>السعة:</strong> ربط أكثر من جهازين (مثل 4 أجهزة).</li>\n<li><strong>آلية الربط:</strong> استخدام كابلات من منافذ السويتش للأجهزة.</li>\n<li><strong>التكوين:</strong> إدخال الأي بي والصبنت ماسك يدوياً لكل جهاز.</li>\n</ul>\n</div>\n</div>",
          "searchText": "41. مفهوم عنوان الإنترنت (IP Address) عناوين IP (1) التعريف والوظيفة التعريف: بروتوكول الإنترنت ( Internet Protocol ). الوظيفة: العنوان الرئيسي لأي جهاز أو وسيلة اتصال على الشبكة. علاقة الشبكة المحلية بالراوتر الاستقلالية ( ISP ): لا علاقة لها بمزود الخدمة أو راوتر مزود الخدمة. الاتصال المحلي: الأجهزة ترى بعضها بغض النظر عن توفر الإنترنت. توصيل جهازين بدون سويتش نوع الكابل: كابل متقاطع ( Cross UTP ). إعدادات الجهاز الأول: IP: 192.168.1.10 . إعدادات الجهاز الثاني: IP: 192.168.1.11 . قناع الشبكة: Subnet Mask: 255.255.255.0 . توصيل عدة أجهزة بالسويتش السعة: ربط أكثر من جهازين (مثل 4 أجهزة). آلية الربط: استخدام كابلات من منافذ السويتش للأجهزة. التكوين: إدخال الأي بي والصبنت ماسك يدوياً لكل جهاز."
        },
        {
          "id": "sec42",
          "num": 42,
          "title": "42. عناوين أي بي وقناع الشبكة الفرعية",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ol\"></i> مكونات عنوان الأي بي</h3>\n<ul>\n<li><strong>العنوان المستخدم كمثال:</strong> <span class=\"en-term\">192.168.1.1</span>.</li>\n<li><strong>رقم الهوست:</strong> يمثله الرقم الأخير (1).</li>\n<li><strong>معرف الشبكة:</strong> الأرقام التي تقابل الـ 255 في قناع الشبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-arrows-left-right\"></i> نطاق العناوين والسعة</h3>\n<ul>\n<li><strong>نطاق الراوتر:</strong> من <span class=\"en-term\">1.1</span> إلى <span class=\"en-term\">1.254</span>.</li>\n<li><strong>عدد الأجهزة المتاحة:</strong> 254 هوست.</li>\n<li><strong>عدد الشبكات الافتراضي:</strong> نتورك واحدة فقط.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-pen-to-square\"></i> تغيير قناع الشبكة الفرعية</h3>\n<ul>\n<li><strong>القناع 254:</strong> يقسم النطاق إلى شبكتين، كل شبكة تتسع لـ 254 هوست.</li>\n<li><strong>القناع 253:</strong> يقسم النطاق إلى 3 شبكات، كل شبكة تتسع لـ 254 هوست.</li>\n</ul>\n</div>\n</div>",
          "searchText": "42. عناوين أي بي وقناع الشبكة الفرعية عناوين IP (2) مكونات عنوان الأي بي العنوان المستخدم كمثال: 192.168.1.1 . رقم الهوست: يمثله الرقم الأخير (1). معرف الشبكة: الأرقام التي تقابل الـ 255 في قناع الشبكة. نطاق العناوين والسعة نطاق الراوتر: من 1.1 إلى 1.254 . عدد الأجهزة المتاحة: 254 هوست. عدد الشبكات الافتراضي: نتورك واحدة فقط. تغيير قناع الشبكة الفرعية القناع 254: يقسم النطاق إلى شبكتين، كل شبكة تتسع لـ 254 هوست. القناع 253: يقسم النطاق إلى 3 شبكات، كل شبكة تتسع لـ 254 هوست."
        },
        {
          "id": "sec43",
          "num": 43,
          "title": "43. فئات عناوين بروتوكول الإنترنت",
          "enTitle": "(IP Classes)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-a\"></i> كلاس إي <span class=\"en-term\">(Class A)</span></h3>\n<ul>\n<li><strong>النطاق:</strong> من <span class=\"en-term\">1.0.0.1</span> إلى <span class=\"en-term\">126.25.25.254</span>.</li>\n<li><strong>السعة:</strong> 16 مليون هوست.</li>\n<li><strong>تعريف الهوست:</strong> يمثل جهاز كمبيوتر أو كارت نتورك.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-b\"></i> كلاس بي <span class=\"en-term\">(Class B)</span></h3>\n<ul>\n<li><strong>عدد الشبكات:</strong> 16000 نتورك.</li>\n<li><strong>سعة الهوست:</strong> 65000 هوست لكل شبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-c\"></i> كلاس سي <span class=\"en-term\">(Class C)</span></h3>\n<ul>\n<li><strong>الاستخدام:</strong> الفئة الأكثر شيوعاً في الاستخدام.</li>\n<li><strong>السعة:</strong> 254 هوست موزعة على 2 مليون نتورك.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-d\"></i> كلاس دي واللوب باك</h3>\n<ul>\n<li><strong>كلاس دي <span class=\"en-term\">(Class D)</span>:</strong> مخصص لمجموعات البث المتعدد (<span class=\"en-term\">Multicast Groups</span>) والاستخدام المستقبلي (<span class=\"en-term\">Future Use</span>).</li>\n<li><strong>عنوان اللوب باك <span class=\"en-term\">(Loopback)</span>:</strong> العنوان <span class=\"en-term\">127.0.0.1</span> ويُستخدم لاختبار كارت النتورك والتأكد من خلوه من المشاكل.</li>\n</ul>\n</div>\n</div>",
          "searchText": "43. فئات عناوين بروتوكول الإنترنت (IP Classes) عناوين IP (3) كلاس إي (Class A) النطاق: من 1.0.0.1 إلى 126.25.25.254 . السعة: 16 مليون هوست. تعريف الهوست: يمثل جهاز كمبيوتر أو كارت نتورك. كلاس بي (Class B) عدد الشبكات: 16000 نتورك. سعة الهوست: 65000 هوست لكل شبكة. كلاس سي (Class C) الاستخدام: الفئة الأكثر شيوعاً في الاستخدام. السعة: 254 هوست موزعة على 2 مليون نتورك. كلاس دي واللوب باك كلاس دي (Class D) : مخصص لمجموعات البث المتعدد ( Multicast Groups ) والاستخدام المستقبلي ( Future Use ). عنوان اللوب باك (Loopback) : العنوان 127.0.0.1 ويُستخدم لاختبار كارت النتورك والتأكد من خلوه من المشاكل."
        },
        {
          "id": "sec44",
          "num": 44,
          "title": "44. إدارة شبكات الحواسيب والعناوين",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-thumbtack\"></i> عناوين أي بي الثابتة <span class=\"en-term\">(Static IP)</span></h3>\n<ul>\n<li><strong>التكوين:</strong> التكوين اليدوي لكل جهاز على حدة.</li>\n<li><strong>آلية العمل:</strong> عند ربط 4 أجهزة بسويتش وإعطائها عناوين ثابتة، تستطيع الأجهزة رؤية بعضها بشكل طبيعي.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> بروتوكول التكوين الديناميكي <span class=\"en-term\">(DHCP)</span></h3>\n<ul>\n<li><strong>المفهوم:</strong> خدمة تقوم بتوزيع وإدارة العناوين تلقائياً.</li>\n<li><strong>آلية طلب العنوان (<span class=\"en-term\">Broadcast</span>):</strong> يرسل الجهاز طلباً للشبكة للحصول على عنوان.</li>\n<li><strong>رد الخادم:</strong> يقوم الخادم بالرد وطلب الماك أدرس (<span class=\"en-term\">MAC Address</span>) الخاص بالجهاز لربطه بالعنوان.</li>\n</ul>\n</div>\n</div>\n<div class=\"sub-box\" style=\"margin-top: 16px;\">\n<h3><i class=\"fa-solid fa-gears\"></i> الإعدادات المطلوبة لتشغيل <span class=\"en-term\">DHCP</span></h3>\n<ul>\n<li><strong><span class=\"en-term\">Start IP</span>:</strong> بداية نطاق العناوين التي سيتم توزيعها.</li>\n<li><strong><span class=\"en-term\">End Range</span>:</strong> نهاية نطاق العناوين.</li>\n<li><strong><span class=\"en-term\">Subnet Mask</span>:</strong> قناع الشبكة لتحديد حجم النطاق.</li>\n<li><strong><span class=\"en-term\">Gateway</span>:</strong> البوابة الافتراضية (عنوان الراوتر).</li>\n<li><strong><span class=\"en-term\">DNS</span>:</strong> خادم الأسماء لتحويل الروابط إلى عناوين IP.</li>\n</ul>\n</div>",
          "searchText": "44. إدارة شبكات الحواسيب والعناوين عناوين IP (4) عناوين أي بي الثابتة (Static IP) التكوين: التكوين اليدوي لكل جهاز على حدة. آلية العمل: عند ربط 4 أجهزة بسويتش وإعطائها عناوين ثابتة، تستطيع الأجهزة رؤية بعضها بشكل طبيعي. بروتوكول التكوين الديناميكي (DHCP) المفهوم: خدمة تقوم بتوزيع وإدارة العناوين تلقائياً. آلية طلب العنوان ( Broadcast ): يرسل الجهاز طلباً للشبكة للحصول على عنوان. رد الخادم: يقوم الخادم بالرد وطلب الماك أدرس ( MAC Address ) الخاص بالجهاز لربطه بالعنوان. الإعدادات المطلوبة لتشغيل DHCP Start IP : بداية نطاق العناوين التي سيتم توزيعها. End Range : نهاية نطاق العناوين. Subnet Mask : قناع الشبكة لتحديد حجم النطاق. Gateway : البوابة الافتراضية (عنوان الراوتر). DNS : خادم الأسماء لتحويل الروابط إلى عناوين IP."
        },
        {
          "id": "sec45",
          "num": 45,
          "title": "45. الشبكات وقناع الشبكة الفرعية",
          "enTitle": "(Subnet Mask)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-puzzle-piece\"></i> مفهوم وتكوين قناع الشبكة</h3>\n<ul>\n<li>يتكون من 4 أوكتت (<span class=\"en-term\">Octets</span>).</li>\n<li>كل أوكتت يحتوي على 8 بت.</li>\n<li>يحدد كلاس شبكة عنوان الآي بي (<span class=\"en-term\">IP</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-table\"></i> جدول قناع الشبكة الفرعية</h3>\n<ul>\n<li><strong>سلاش 24 (<span class=\"en-term\">/24</span>):</strong> يساوي 255.255.255.0 (عدد الأيبيهات: 254 آي بي، عدد الشبكات: شبكة واحدة).</li>\n<li><strong>سلاش 23 (<span class=\"en-term\">/23</span>):</strong> تشيل 510 هوست و 2 نتورك.</li>\n<li><strong>سلاش 22 (<span class=\"en-term\">/22</span>):</strong> تشيل 1022 هوست و 4 نتورك.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> مثال على شبكة كلاس سي <span class=\"en-term\">(Class C)</span></h3>\n<ul>\n<li><strong>عنوان الشبكة:</strong> <span class=\"en-term\">192.168.1.0</span>.</li>\n<li><strong>القناع الافتراضي:</strong> <span class=\"en-term\">255.255.255.0</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sitemap\"></i> أنواع العناوين داخل الشبكة الفرعية</h3>\n<ul>\n<li><strong>عناوين مخصصة للأجهزة:</strong> من عنوان البداية (<span class=\"en-term\">Start IP: 192.168.1.1</span>) إلى عنوان النهاية (<span class=\"en-term\">End IP: 192.168.1.254</span>).</li>\n<li><strong>عناوين غير مخصصة للأجهزة:</strong> عنوان الشبكة (<span class=\"en-term\">Network ID: 192.168.1.0</span>) وعنوان البث (<span class=\"en-term\">Broadcast IP: 192.168.1.255</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "45. الشبكات وقناع الشبكة الفرعية (Subnet Mask) الشبكات الفرعية مفهوم وتكوين قناع الشبكة يتكون من 4 أوكتت ( Octets ). كل أوكتت يحتوي على 8 بت. يحدد كلاس شبكة عنوان الآي بي ( IP ). جدول قناع الشبكة الفرعية سلاش 24 ( /24 ): يساوي 255.255.255.0 (عدد الأيبيهات: 254 آي بي، عدد الشبكات: شبكة واحدة). سلاش 23 ( /23 ): تشيل 510 هوست و 2 نتورك. سلاش 22 ( /22 ): تشيل 1022 هوست و 4 نتورك. مثال على شبكة كلاس سي (Class C) عنوان الشبكة: 192.168.1.0 . القناع الافتراضي: 255.255.255.0 . أنواع العناوين داخل الشبكة الفرعية عناوين مخصصة للأجهزة: من عنوان البداية ( Start IP: 192.168.1.1 ) إلى عنوان النهاية ( End IP: 192.168.1.254 ). عناوين غير مخصصة للأجهزة: عنوان الشبكة ( Network ID: 192.168.1.0 ) وعنوان البث ( Broadcast IP: 192.168.1.255 )."
        },
        {
          "id": "sec46",
          "num": 46,
          "title": "46. بروتوكول وتعيين العناوين",
          "enTitle": "DHCP",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-microchip\"></i> مهمة <span class=\"en-term\">DHCP Server</span></h3>\n<ul>\n<li>توزيع عناوين <span class=\"en-term\">IP</span> تلقائياً للأجهزة.</li>\n<li>خدمة الأجهزة مثل الكمبيوتر، السيرفر، البرينتر، والاستورج.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-pen-to-square\"></i> طرق تعيين عنوان <span class=\"en-term\">IP</span></h3>\n<ul>\n<li>التعيين التلقائي عبر خادم <span class=\"en-term\">DHCP</span>.</li>\n<li>التعيين اليدوي (<span class=\"en-term\">Static</span>) من خلال إعدادات <span class=\"en-term\">TCP/IP</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-fingerprint\"></i> عنوان <span class=\"en-term\">MAC Address</span></h3>\n<ul>\n<li>رقم فريد مكون من أرقام وحروف.</li>\n<li>غير متكرر على مستوى العالم.</li>\n<li>موجود على كارت اللان، الواي فاي، وبورتات السويتش.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> إدارة نطاق العناوين <span class=\"en-term\">(Network Range)</span></h3>\n<ul>\n<li><strong>نطاق الشبكة:</strong> مثال من <span class=\"en-term\">192.168.1.2</span> إلى <span class=\"en-term\">192.168.1.254</span>.</li>\n<li><strong>الاستبعاد (<span class=\"en-term\">Excluded Range</span>):</strong> حجز عناوين للأجهزة والسيرفرات لعدم منحها تلقائياً لتوزيع <span class=\"en-term\">DHCP</span>.</li>\n<li><strong>العنوان المحجوز (<span class=\"en-term\">Reserved IP</span>):</strong> ربط عنوان <span class=\"en-term\">IP</span> معين بـ <span class=\"en-term\">MAC Address</span> لجهاز محدد لضمان حصول الجهاز دائماً على نفس الـ <span class=\"en-term\">IP</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "46. بروتوكول DHCP وتعيين العناوين بروتوكولات الشبكة مهمة DHCP Server توزيع عناوين IP تلقائياً للأجهزة. خدمة الأجهزة مثل الكمبيوتر، السيرفر، البرينتر، والاستورج. طرق تعيين عنوان IP التعيين التلقائي عبر خادم DHCP . التعيين اليدوي ( Static ) من خلال إعدادات TCP/IP . عنوان MAC Address رقم فريد مكون من أرقام وحروف. غير متكرر على مستوى العالم. موجود على كارت اللان، الواي فاي، وبورتات السويتش. إدارة نطاق العناوين (Network Range) نطاق الشبكة: مثال من 192.168.1.2 إلى 192.168.1.254 . الاستبعاد ( Excluded Range ): حجز عناوين للأجهزة والسيرفرات لعدم منحها تلقائياً لتوزيع DHCP . العنوان المحجوز ( Reserved IP ): ربط عنوان IP معين بـ MAC Address لجهاز محدد لضمان حصول الجهاز دائماً على نفس الـ IP ."
        },
        {
          "id": "sec47",
          "num": 47,
          "title": "47. الفرق بين البابلك آي بي واللوكال آي بي",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-house-signal\"></i> اللوكال آي بي (البرايفت آي بي)</h3>\n<ul>\n<li><strong>الاستخدام:</strong> الأجهزة داخل الشبكة الداخلية.</li>\n<li><strong>فئات العناوين:</strong> تبدأ بفئات <span class=\"en-term\">A</span> أو <span class=\"en-term\">B</span> أو <span class=\"en-term\">C</span> مثل 10 أو 192.168.</li>\n<li><strong>التكرار:</strong> قابل للتكرار في شبكات مختلفة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-earth-americas\"></i> البابلك آي بي (الريل آي بي)</h3>\n<ul>\n<li><strong>الاستخدام:</strong> السيرفرات ومواقع الإنترنت.</li>\n<li><strong>التكرار:</strong> فريد لكل سيرفر ولا يتكرر أبدًا.</li>\n<li><strong>الربط:</strong> مرتبط باسم الموقع عبر الـ <span class=\"en-term\">DNS</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "47. الفرق بين البابلك آي بي واللوكال آي بي عناوين IP اللوكال آي بي (البرايفت آي بي) الاستخدام: الأجهزة داخل الشبكة الداخلية. فئات العناوين: تبدأ بفئات A أو B أو C مثل 10 أو 192.168. التكرار: قابل للتكرار في شبكات مختلفة. البابلك آي بي (الريل آي بي) الاستخدام: السيرفرات ومواقع الإنترنت. التكرار: فريد لكل سيرفر ولا يتكرر أبدًا. الربط: مرتبط باسم الموقع عبر الـ DNS ."
        },
        {
          "id": "sec48",
          "num": 48,
          "title": "48. نظام أسماء النطاقات",
          "enTitle": "(DNS)",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bullseye\"></i> المهمة الأساسية</h3>\n<ul>\n<li><strong>الترجمة والحل:</strong> التحويل من اسم النطاق إلى عنوان <span class=\"en-term\">IP</span>.</li>\n<li><strong>تسهيل الحفظ:</strong> استخدام الأسماء مثل جوجل وفيسبوك بدلاً من الأرقام.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> أنواع عناوين <span class=\"en-term\">IP</span> في الـ <span class=\"en-term\">DNS</span></h3>\n<ul>\n<li><strong>حقيقية:</strong> لتصفح الإنترنت العام والمواقع مثل جوجل وفيسبوك.</li>\n<li><strong>خاصة (<span class=\"en-term\">Domain Controller</span>):</strong> للاستخدام المحلي داخل خادم النطاق.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-route\"></i> طرق عمل خادم <span class=\"en-term\">DNS</span></h3>\n<ul>\n<li><strong>البحث الأمامي (<span class=\"en-term\">Forward DNS</span>):</strong> السؤال بالاسم للحصول على عنوان <span class=\"en-term\">IP</span>.</li>\n<li><strong>البحث العكسي (<span class=\"en-term\">Reverse DNS</span>):</strong> السؤال بعنوان <span class=\"en-term\">IP</span> للحصول على الاسم.</li>\n</ul>\n</div>\n</div>",
          "searchText": "48. نظام أسماء النطاقات (DNS) خدمات الشبكة المهمة الأساسية الترجمة والحل: التحويل من اسم النطاق إلى عنوان IP . تسهيل الحفظ: استخدام الأسماء مثل جوجل وفيسبوك بدلاً من الأرقام. أنواع عناوين IP في الـ DNS حقيقية: لتصفح الإنترنت العام والمواقع مثل جوجل وفيسبوك. خاصة ( Domain Controller ): للاستخدام المحلي داخل خادم النطاق. طرق عمل خادم DNS البحث الأمامي ( Forward DNS ): السؤال بالاسم للحصول على عنوان IP . البحث العكسي ( Reverse DNS ): السؤال بعنوان IP للحصول على الاسم."
        }
      ],
      "challenges": [
        {
          "id": "m8_c1",
          "type": "cmd",
          "xp": 35,
          "question": "ما اسم النظام الذي يحوّل أسماء المواقع (مثل google.com) إلى عناوين IP رقمية؟ (ثلاثة حروف)",
          "placeholder": "اكتب الاختصار هنا...",
          "accepted": [
            "dns"
          ],
          "explanation": "DNS (Domain Name System) يعمل كدليل هاتف للإنترنت يترجم أسماء النطاقات إلى عناوين IP."
        },
        {
          "id": "m8_c2",
          "type": "mcq",
          "xp": 30,
          "question": "أي من العناوين التالية يُعد عنوان IP محلي خاص (Private / Local IP) يُستخدم داخل شبكات الشركات والمنازل؟",
          "options": [
            "192.168.1.25",
            "8.8.8.8",
            "1.1.1.1",
            "172.217.16.14"
          ],
          "answer": 0,
          "explanation": "النطاق 192.168.x.x (إضافة إلى 10.x.x.x و172.16.x.x-172.31.x.x) مخصص للشبكات الداخلية الخاصة ولا يُوجّه مباشرة عبر الإنترنت العام."
        },
        {
          "id": "m8_c3",
          "type": "mcq",
          "xp": 30,
          "question": "ما وظيفة قناع الشبكة (Subnet Mask) مثل 255.255.255.0؟",
          "options": [
            "تحديد أي جزء من عنوان الـ IP يمثل الشبكة (Network ID) وأي جزء يمثل الجهاز (Host ID)",
            "تشفير كلمة مرور الواي فاي",
            "تسريع المعالج المركزي",
            "إغلاق النوافذ المفتوحة"
          ],
          "answer": 0,
          "explanation": "الـ Subnet Mask يفصل بين معرف الشبكة ومعرف الجهاز ليتمكن النظام من معرفة هل الجهاز الهدف في نفس الشبكة المحلية أم لا."
        }
      ]
    },
    {
      "id": "mod-9",
      "number": 9,
      "title": "إعدادات TCP/IP وفحص الشبكات",
      "subtitle": "إعدادات TCP/IP، فحص الاتصال بـ Ping، واكتشاف الأجهزة على الشبكة",
      "icon": "📡",
      "color": "#AED6F1",
      "lab": {
        "title": "مختبر تشخيص الشبكة بـ Ping",
        "prompt": "تذكرة #204: موظف لا يستطيع الوصول إلى سيرفر الملفات. استخدم الأمر ping لفحص الاتصال بالراوتر أو السيرفر.",
        "quickCmds": [
          "ping 192.168.1.1",
          "ping 8.8.8.8",
          "tracert google.com",
          "netstat"
        ],
        "targetCmds": [
          "ping",
          "tracert"
        ]
      },
      "lessons": [
        {
          "id": "sec49",
          "num": 49,
          "title": "49. إعدادات",
          "enTitle": "TCP/IP",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> مكونات تكوين الشبكة</h3>\n<ul>\n<li><strong>عنوان <span class=\"en-term\">IP</span> للكمبيوتر:</strong> العنوان الفريد للجهاز داخل الشبكة.</li>\n<li><strong>البوابة الافتراضية (<span class=\"en-term\">Gateway</span>):</strong> المنفذ المسؤول عن ربط الشبكة المحلية بالإنترنت.</li>\n<li><strong>قناع الشبكة (<span class=\"en-term\">Subnet Mask</span>):</strong> لتحديد نطاق الشبكة وعدد الأجهزة.</li>\n<li><strong>خادم أسماء النطاقات (<span class=\"en-term\">DNS</span>):</strong> لتحويل أسماء المواقع إلى عناوين <span class=\"en-term\">IP</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-laptop-code\"></i> التطبيق العملي</h3>\n<ul>\n<li><strong>عرض وتعديل إعدادات الاتصال:</strong> الوصول إلى خصائص كارت الشبكة لمراجعة أو تعديل قيم <span class=\"en-term\">TCP/IP</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "49. إعدادات TCP/IP إعدادات TCP/IP (1) مكونات تكوين الشبكة عنوان IP للكمبيوتر: العنوان الفريد للجهاز داخل الشبكة. البوابة الافتراضية ( Gateway ): المنفذ المسؤول عن ربط الشبكة المحلية بالإنترنت. قناع الشبكة ( Subnet Mask ): لتحديد نطاق الشبكة وعدد الأجهزة. خادم أسماء النطاقات ( DNS ): لتحويل أسماء المواقع إلى عناوين IP . التطبيق العملي عرض وتعديل إعدادات الاتصال: الوصول إلى خصائص كارت الشبكة لمراجعة أو تعديل قيم TCP/IP ."
        },
        {
          "id": "sec50",
          "num": 50,
          "title": "50. إعدادات وتفاصيل شبكة",
          "enTitle": "TCP/IP",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-compass\"></i> طريقة الوصول لخصائص الشبكة</h3>\n<ul>\n<li><strong>فتح مركز الشبكة:</strong> <span class=\"en-term\">Open Network and Sharing Center</span>.</li>\n<li><strong>تفاصيل الاتصال:</strong> <span class=\"en-term\">Local Area Connection Details</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-ethernet\"></i> معلومات كارت الشبكة والاتصال</h3>\n<ul>\n<li><strong>اسم الدومين المحلي:</strong> <span class=\"en-term\">Local Domain</span>.</li>\n<li><strong>نوع الدرايفر:</strong> كارت نتورك إنتل (<span class=\"en-term\">Intel</span>).</li>\n<li><strong>عنوان الماك:</strong> <span class=\"en-term\">Physical Address</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-globe\"></i> عناوين بروتوكول الإنترنت <span class=\"en-term\">(IP)</span></h3>\n<ul>\n<li><strong>حالة الدي إتش سي بي:</strong> <span class=\"en-term\">DHCP Enabled (Yes)</span>.</li>\n<li><strong>عنوان جهاز الكمبيوتر:</strong> <span class=\"en-term\">IPv4 Address (192.168.3.2)</span>.</li>\n<li><strong>قناع الشبكة الفرعية:</strong> <span class=\"en-term\">Subnet Mask (192.168.3.1)</span>.</li>\n<li><strong>البوابة الافتراضية:</strong> <span class=\"en-term\">Gateway</span> للاتصال بالإنترنت.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> سيرفرات التوزيع وأسماء النطاقات</h3>\n<ul>\n<li><strong>سيرفر <span class=\"en-term\">DHCP</span>:</strong> موقعه داخل الجيت واي أو الراوتر أو الدومين كنترولر، ويجب تجنب تشغيل أكثر من سيرفر لمنع تعارض الأيبيهات.</li>\n<li><strong>سيرفر <span class=\"en-term\">DNS</span>:</strong> يشمل سيرفر <span class=\"en-term\">DNS</span> محلي (<span class=\"en-term\">Active Directory</span>) وسيرفر موثوق (<span class=\"en-term\">Authorized DNS</span>) مثل جوجل (<span class=\"en-term\">8.8.8.8</span>)، ووظيفته تحويل الأيبيهات إلى أسماء داخل الشبكة المحلية.</li>\n</ul>\n</div>\n</div>",
          "searchText": "50. إعدادات وتفاصيل شبكة TCP/IP إعدادات TCP/IP (2) طريقة الوصول لخصائص الشبكة فتح مركز الشبكة: Open Network and Sharing Center . تفاصيل الاتصال: Local Area Connection Details . معلومات كارت الشبكة والاتصال اسم الدومين المحلي: Local Domain . نوع الدرايفر: كارت نتورك إنتل ( Intel ). عنوان الماك: Physical Address . عناوين بروتوكول الإنترنت (IP) حالة الدي إتش سي بي: DHCP Enabled (Yes) . عنوان جهاز الكمبيوتر: IPv4 Address (192.168.3.2) . قناع الشبكة الفرعية: Subnet Mask (192.168.3.1) . البوابة الافتراضية: Gateway للاتصال بالإنترنت. سيرفرات التوزيع وأسماء النطاقات سيرفر DHCP : موقعه داخل الجيت واي أو الراوتر أو الدومين كنترولر، ويجب تجنب تشغيل أكثر من سيرفر لمنع تعارض الأيبيهات. سيرفر DNS : يشمل سيرفر DNS محلي ( Active Directory ) وسيرفر موثوق ( Authorized DNS ) مثل جوجل ( 8.8.8.8 )، ووظيفته تحويل الأيبيهات إلى أسماء داخل الشبكة المحلية."
        },
        {
          "id": "sec51",
          "num": 51,
          "title": "51. فحص شبكات الكمبيوتر واكتشاف الأجهزة",
          "enTitle": "Advanced IP Scanner",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-magnifying-glass\"></i> أداة <span class=\"en-term\">Advanced IP Scanner</span></h3>\n<ul>\n<li>تحميل وتثبيت الأداة مجاناً من جوجل.</li>\n<li>نطاق الفحص من أول آيبي حتى 254.</li>\n<li>اكتشاف الأجهزة المتصلة بدون تهيئة مسبقة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-laptop\"></i> معلومات الأجهزة المكتشفة</h3>\n<ul>\n<li><strong>عنوان الآيبي:</strong> <span class=\"en-term\">IP Address</span>.</li>\n<li><strong>عنوان الماك:</strong> <span class=\"en-term\">MAC Address</span>.</li>\n<li><strong>اسم الكمبيوتر ودومين نيم:</strong> <span class=\"en-term\">Domain Name</span>.</li>\n<li><strong>الشركة المصنعة (<span class=\"en-term\">Manufacturer</span>):</strong> كأجهزة فيموير وهواوي.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sitemap\"></i> عناصر البنية التحتية للشبكة</h3>\n<ul>\n<li><strong>البوابة الافتراضية (<span class=\"en-term\">Gateway</span>):</strong> للراوتر أو الفاير وول.</li>\n<li><strong>خادم النطاق ودومين كنترولر:</strong> <span class=\"en-term\">Domain Controller</span>.</li>\n<li><strong>أجهزة الكمبيوتر الوهمية:</strong> <span class=\"en-term\">VMware</span>.</li>\n<li><strong>الأجهزة المتنوعة:</strong> كالهواتف والطابعات وأجهزة البصمة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> إدارة الشبكة والحماية</h3>\n<ul>\n<li>معرفة الأجهزة الحاصلة على آيبي من الدي إتش سي بي (<span class=\"en-term\">DHCP</span>).</li>\n<li>تطبيق فلترة الماك أدرس عبر الفاير وول.</li>\n</ul>\n</div>\n</div>",
          "searchText": "51. فحص شبكات الكمبيوتر واكتشاف الأجهزة Advanced IP Scanner فحص الشبكات أداة Advanced IP Scanner تحميل وتثبيت الأداة مجاناً من جوجل. نطاق الفحص من أول آيبي حتى 254. اكتشاف الأجهزة المتصلة بدون تهيئة مسبقة. معلومات الأجهزة المكتشفة عنوان الآيبي: IP Address . عنوان الماك: MAC Address . اسم الكمبيوتر ودومين نيم: Domain Name . الشركة المصنعة ( Manufacturer ): كأجهزة فيموير وهواوي. عناصر البنية التحتية للشبكة البوابة الافتراضية ( Gateway ): للراوتر أو الفاير وول. خادم النطاق ودومين كنترولر: Domain Controller . أجهزة الكمبيوتر الوهمية: VMware . الأجهزة المتنوعة: كالهواتف والطابعات وأجهزة البصمة. إدارة الشبكة والحماية معرفة الأجهزة الحاصلة على آيبي من الدي إتش سي بي ( DHCP ). تطبيق فلترة الماك أدرس عبر الفاير وول."
        },
        {
          "id": "sec52",
          "num": 52,
          "title": "52. إعدادات بروتوكول وشبكات الحاسوب",
          "enTitle": "TCP/IP",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-check\"></i> طرق تعيين عناوين الأجهزة</h3>\n<ul>\n<li><strong>التوزيع التلقائي (<span class=\"en-term\">DHCP</span>):</strong> يفضل استخدامه مع أجهزة الكمبيوتر الشخصية عبر خيار الحصول على الأيبيات تلقائياً (<span class=\"en-term\">Obtain IP automatically</span>).</li>\n<li><strong>التعديل اليدوي الثابت (<span class=\"en-term\">Static</span>):</strong> يُفعل عبر الخصائص ثم <span class=\"en-term\">IPv4</span>، ويُستخدم مع السيرفرات، الفايروول، الراوتر، نقاط الوصول (<span class=\"en-term\">Access Point</span>)، وطابعات الشبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug-circle-check\"></i> متطلبات الاتصال اليدوي بالشبكة</h3>\n<ul>\n<li><strong>عنوان شبكة متطابق:</strong> التوافق مع نفس رينج الشبكة.</li>\n<li><strong>البوابة الافتراضية (<span class=\"en-term\">Default Gateway</span>):</strong> المسؤولة عن الخروج إلى الإنترنت، وبدونها يحدث انقطاع تام للاتصال بالإنترنت.</li>\n<li><strong>نظام أسماء النطاقات (<span class=\"en-term\">DNS</span>):</strong> لترجمة الأسماء إلى عناوين <span class=\"en-term\">IP</span>، وهو ضروري للوصول الداخلي للدومين كنترولر وفايل سيرفر.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-stethoscope\"></i> استكشاف الأخطاء واختبار الشبكة</h3>\n<ul>\n<li><strong>فحص الاتصال:</strong> تجربة تصفح جوجل (<span class=\"en-term\">Google.com</span>).</li>\n<li><strong>تحليل الأداء:</strong> قراءة تفاصيل بروتوكول <span class=\"en-term\">TCP/IP</span> بدقة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "52. إعدادات بروتوكول TCP/IP وشبكات الحاسوب إعدادات TCP/IP (3) طرق تعيين عناوين الأجهزة التوزيع التلقائي ( DHCP ): يفضل استخدامه مع أجهزة الكمبيوتر الشخصية عبر خيار الحصول على الأيبيات تلقائياً ( Obtain IP automatically ). التعديل اليدوي الثابت ( Static ): يُفعل عبر الخصائص ثم IPv4 ، ويُستخدم مع السيرفرات، الفايروول، الراوتر، نقاط الوصول ( Access Point )، وطابعات الشبكة. متطلبات الاتصال اليدوي بالشبكة عنوان شبكة متطابق: التوافق مع نفس رينج الشبكة. البوابة الافتراضية ( Default Gateway ): المسؤولة عن الخروج إلى الإنترنت، وبدونها يحدث انقطاع تام للاتصال بالإنترنت. نظام أسماء النطاقات ( DNS ): لترجمة الأسماء إلى عناوين IP ، وهو ضروري للوصول الداخلي للدومين كنترولر وفايل سيرفر. استكشاف الأخطاء واختبار الشبكة فحص الاتصال: تجربة تصفح جوجل ( Google.com ). تحليل الأداء: قراءة تفاصيل بروتوكول TCP/IP بدقة."
        }
      ],
      "challenges": [
        {
          "id": "m9_c1",
          "type": "cmd",
          "xp": 35,
          "question": "اكتب الأمر الأساسي في موجه الأوامر (CMD) لاختبار الوصول لجهاز آخر أو موقع عبر الشبكة (كلمة واحدة):",
          "placeholder": "اكتب الأمر هنا...",
          "accepted": [
            "ping"
          ],
          "explanation": "الأمر ping يرسل حزم ICMP للتأكد من إمكانية الوصول للهدف وقياس زمن الاستجابة (Latency)."
        },
        {
          "id": "m9_c2",
          "type": "mcq",
          "xp": 30,
          "question": "في إعدادات TCP/IP، ما المقصود بـ Default Gateway (البوابة الافتراضية)؟",
          "options": [
            "عنوان الـ IP الخاص بالراوتر الذي يسمح للأجهزة بالخروج من الشبكة المحلية إلى شبكات أخرى أو الإنترنت",
            "اسم جهاز الكمبيوتر على الشبكة",
            "عنوان الطابعة المحلية",
            "مساحة القرص الصلب المتاحة"
          ],
          "answer": 0,
          "explanation": "الـ Default Gateway هو بوابة الخروج من الشبكة الداخلية (غالبًا IP الراوتر) للتواصل مع الإنترنت أو الشبكات الأخرى."
        },
        {
          "id": "m9_c3",
          "type": "tf",
          "xp": 25,
          "question": "إذا نجح أمر ping على 8.8.8.8 وفشل على google.com، فالمشكلة غالبًا في إعدادات الـ DNS وليس في كابل الإنترنت.",
          "answer": true,
          "explanation": "صحيح! نجاح الاتصال بالـ IP الرقمي يعني وجود إنترنت، وفشل الاسم يعني تعذّر ترجمة اسم النطاق عبر DNS."
        }
      ]
    },
    {
      "id": "mod-10",
      "number": 10,
      "title": "إعدادات وإدارة DHCP",
      "subtitle": "إدارة DHCP، أوامر Release وRenew، Static IP، والـ Access Point",
      "icon": "🔄",
      "color": "#F9E79F",
      "lab": {
        "title": "مختبر تجديد عنوان IP (DHCP)",
        "prompt": "موظف يواجه تعارض IP أو حصل على عنوان APIPA. نفّذ أوامر تجديد الـ IP عبر ipconfig /release ثم ipconfig /renew.",
        "quickCmds": [
          "ipconfig /release",
          "ipconfig /renew",
          "ipconfig /flushdns",
          "ipconfig /all"
        ],
        "targetCmds": [
          "ipconfig /release",
          "ipconfig /renew"
        ]
      },
      "lessons": [
        {
          "id": "sec53",
          "num": 53,
          "title": "53. إعداد وتكوين والتحقق من الشبكة",
          "enTitle": "DHCP",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gears\"></i> إعدادات خادم <span class=\"en-term\">DHCP</span></h3>\n<ul>\n<li><strong>معرف الشبكة (<span class=\"en-term\">Network ID</span>):</strong> <span class=\"en-term\">3</span>.</li>\n<li><strong>نطاق العناوين المتاح:</strong> من <span class=\"en-term\">3.1</span> إلى <span class=\"en-term\">3.254</span>.</li>\n<li><strong>نطاق التوزيع (<span class=\"en-term\">Pool</span>):</strong> من <span class=\"en-term\">2</span> إلى <span class=\"en-term\">100</span>.</li>\n<li><strong>النطاق المستبعد (<span class=\"en-term\">Excluded</span>):</strong> من <span class=\"en-term\">101</span> إلى <span class=\"en-term\">244</span> (للأجهزة الثابتة والطابعات).</li>\n<li><strong>اسم النطاق (<span class=\"en-term\">Domain Name</span>):</strong> <span class=\"en-term\">freeit.local</span>.</li>\n<li><strong>خادم أسماء النطاقات (<span class=\"en-term\">DNS Server</span>):</strong> <span class=\"en-term\">192.168.3.10</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-terminal\"></i> أوامر الشبكة وفحص الاتصال</h3>\n<ul>\n<li><strong>أمر الفحص:</strong> <span class=\"en-term\">ipconfig /all</span>.</li>\n<li><strong>عنوان الآي بي (<span class=\"en-term\">IP</span>):</strong> <span class=\"en-term\">192.168.3.1</span>.</li>\n<li><strong>البوابة الافتراضية (<span class=\"en-term\">Gateway</span>):</strong> <span class=\"en-term\">192.168.3.1</span>.</li>\n<li><strong>خادم الدي إن إس (<span class=\"en-term\">DNS</span>):</strong> <span class=\"en-term\">192.168.3.10</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> إدارة عناوين الآي بي</h3>\n<ul>\n<li><strong>العنوان الثابت (<span class=\"en-term\">Static</span>):</strong> أو المحجوز بربط الماك أدرس (<span class=\"en-term\">MAC Address</span>).</li>\n<li><strong>الحصول التلقائي:</strong> تغيير إعدادات كارت الشبكة للحصول على الآي بي تلقائياً (<span class=\"en-term\">Obtain IP automatically</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "53. إعداد وتكوين DHCP والتحقق من الشبكة إدارة DHCP (1) إعدادات خادم DHCP معرف الشبكة ( Network ID ): 3 . نطاق العناوين المتاح: من 3.1 إلى 3.254 . نطاق التوزيع ( Pool ): من 2 إلى 100 . النطاق المستبعد ( Excluded ): من 101 إلى 244 (للأجهزة الثابتة والطابعات). اسم النطاق ( Domain Name ): freeit.local . خادم أسماء النطاقات ( DNS Server ): 192.168.3.10 . أوامر الشبكة وفحص الاتصال أمر الفحص: ipconfig /all . عنوان الآي بي ( IP ): 192.168.3.1 . البوابة الافتراضية ( Gateway ): 192.168.3.1 . خادم الدي إن إس ( DNS ): 192.168.3.10 . إدارة عناوين الآي بي العنوان الثابت ( Static ): أو المحجوز بربط الماك أدرس ( MAC Address ). الحصول التلقائي: تغيير إعدادات كارت الشبكة للحصول على الآي بي تلقائياً ( Obtain IP automatically )."
        },
        {
          "id": "sec54",
          "num": 54,
          "title": "54. إعدادات وتأكيدها",
          "enTitle": "DHCP",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> تكوين <span class=\"en-term\">DHCP</span></h3>\n<ul>\n<li><strong>نطاق عناوين <span class=\"en-term\">IP</span>:</strong> من <span class=\"en-term\">1</span> إلى <span class=\"en-term\">100</span>.</li>\n<li><strong>عنوان <span class=\"en-term\">IP</span> المُستلم:</strong> <span class=\"en-term\">2</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-check\"></i> البيانات المُستلمة</h3>\n<ul>\n<li><strong>قناع الشبكة:</strong> <span class=\"en-term\">Subnet Mask</span>.</li>\n<li><strong>البوابة الافتراضية:</strong> <span class=\"en-term\">Gateway</span>.</li>\n<li><strong>خادم <span class=\"en-term\">DHCP</span>:</strong> الخادم الموزع للعناوين.</li>\n<li><strong>خادم أسماء النطاقات:</strong> <span class=\"en-term\">DNS</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "54. إعدادات DHCP وتأكيدها إدارة DHCP (2) تكوين DHCP نطاق عناوين IP : من 1 إلى 100 . عنوان IP المُستلم: 2 . البيانات المُستلمة قناع الشبكة: Subnet Mask . البوابة الافتراضية: Gateway . خادم DHCP : الخادم الموزع للعناوين. خادم أسماء النطاقات: DNS ."
        },
        {
          "id": "sec55",
          "num": 55,
          "title": "55. تخصيص وإدارة عناوين وأوامر",
          "enTitle": "IP",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-fingerprint\"></i> تخصيص <span class=\"en-term\">IP</span> بناءً على الماك أدرس</h3>\n<ul>\n<li>تثبيت عنوان <span class=\"en-term\">IP</span> لجهاز معين.</li>\n<li>التحكم في الأجهزة المتكررة والزوار على الشبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-hourglass-half\"></i> إدارة وقت التأجير <span class=\"en-term\">Lease Time</span></h3>\n<ul>\n<li><strong>مفهوم <span class=\"en-term\">Lease Time</span>:</strong> مدة حجز عنوان <span class=\"en-term\">IP</span> للجهاز.</li>\n<li><strong>انتهاء المدة:</strong> يتم تغيير الـ <span class=\"en-term\">IP</span> بعد انتهاء وقت التأجير.</li>\n<li><strong>سيناريو الاستخدام:</strong> تقليل وقت التأجير للشبكات ذات الحركة الكثيفة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-terminal\"></i> أوامر سطر الأوامر <span class=\"en-term\">CMD</span> للشبكات</h3>\n<ul>\n<li><strong>أمر <span class=\"en-term\">ipconfig /all</span>:</strong> عرض اسم الكمبيوتر (<span class=\"en-term\">Computer Name</span>)، اسم الدومين (<span class=\"en-term\">Domain Name</span>)، وعناوين <span class=\"en-term\">IP</span> الحالية.</li>\n<li><strong>أمر <span class=\"en-term\">ipconfig /renew</span>:</strong> سحب <span class=\"en-term\">IP</span> جديد من <span class=\"en-term\">DHCP</span>؛ ويُستخدم لتحديث الإعدادات أو حل مشاكل الكارت.</li>\n<li><strong>أمر <span class=\"en-term\">ipconfig /release</span>:</strong> مسح جميع عناوين <span class=\"en-term\">IP</span> الحالية؛ ويُتبع عادةً بأمر <span class=\"en-term\">renew</span> لسحب <span class=\"en-term\">IP</span> جديد.</li>\n</ul>\n</div>\n</div>",
          "searchText": "55. تخصيص وإدارة عناوين IP وأوامر CMD إدارة DHCP (3) تخصيص IP بناءً على الماك أدرس تثبيت عنوان IP لجهاز معين. التحكم في الأجهزة المتكررة والزوار على الشبكة. إدارة وقت التأجير Lease Time مفهوم Lease Time : مدة حجز عنوان IP للجهاز. انتهاء المدة: يتم تغيير الـ IP بعد انتهاء وقت التأجير. سيناريو الاستخدام: تقليل وقت التأجير للشبكات ذات الحركة الكثيفة. أوامر سطر الأوامر CMD للشبكات أمر ipconfig /all : عرض اسم الكمبيوتر ( Computer Name )، اسم الدومين ( Domain Name )، وعناوين IP الحالية. أمر ipconfig /renew : سحب IP جديد من DHCP ؛ ويُستخدم لتحديث الإعدادات أو حل مشاكل الكارت. أمر ipconfig /release : مسح جميع عناوين IP الحالية؛ ويُتبع عادةً بأمر renew لسحب IP جديد."
        },
        {
          "id": "sec56",
          "num": 56,
          "title": "56. تخصيص عنوان آي بي ثابت",
          "enTitle": "(Static IP)",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ol\"></i> خطوات حجز الآي بي</h3>\n<ul>\n<li>ربط عنوان الماك (<span class=\"en-term\">MAC Address</span>).</li>\n<li>تحديد رينج بعيد عن نطاق الدي إتش سي بي (<span class=\"en-term\">DHCP Range</span>).</li>\n<li>تأكيد الحفظ (<span class=\"en-term\">Apply</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> مزايا الآي بي الثابت <span class=\"en-term\">(Reserved IP)</span></h3>\n<ul>\n<li>إلغاء وقت الإيجار (<span class=\"en-term\">Lease Time</span>).</li>\n<li>منع تضارب العناوين (<span class=\"en-term\">IP Conflict</span>).</li>\n<li>تقليل الضغط وإلغاء البث المتكرر (<span class=\"en-term\">Broadcast</span>).</li>\n<li>تنظيم الأجهزة عبر شيت إكسل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-rotate\"></i> تطبيق التحديثات على الجهاز</h3>\n<ul>\n<li>أمر إطلاق الآي بي القديم (<span class=\"en-term\">Release</span>).</li>\n<li>أمر سحب الإعدادات الجديدة (<span class=\"en-term\">Renew</span>).</li>\n<li>التحقق من الآي بي الجديد: <span class=\"en-term\">192.168.1.150</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "56. تخصيص عنوان آي بي ثابت (Static IP) إدارة DHCP (4) خطوات حجز الآي بي ربط عنوان الماك ( MAC Address ). تحديد رينج بعيد عن نطاق الدي إتش سي بي ( DHCP Range ). تأكيد الحفظ ( Apply ). مزايا الآي بي الثابت (Reserved IP) إلغاء وقت الإيجار ( Lease Time ). منع تضارب العناوين ( IP Conflict ). تقليل الضغط وإلغاء البث المتكرر ( Broadcast ). تنظيم الأجهزة عبر شيت إكسل. تطبيق التحديثات على الجهاز أمر إطلاق الآي بي القديم ( Release ). أمر سحب الإعدادات الجديدة ( Renew ). التحقق من الآي بي الجديد: 192.168.1.150 ."
        },
        {
          "id": "sec57",
          "num": 57,
          "title": "57. إعدادات وتكوين الراوتر",
          "enTitle": "DHCP",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> إعدادات خادم <span class=\"en-term\">DHCP</span></h3>\n<ul>\n<li><strong>تفعيل أو تعطيل الخدمة:</strong> عبر زر الاختيار (<span class=\"en-term\">Check mark</span>).</li>\n<li><strong>نطاق توزيع عناوين <span class=\"en-term\">IP</span>:</strong> تحديد البداية والنهاية (مثلاً: بداية النطاق دوت <span class=\"en-term\">2</span> ونهاية النطاق دوت <span class=\"en-term\">254</span>).</li>\n<li><strong>تقييد النطاق للأمان:</strong> تحديد عدد الأجهزة المسموح لها بسحب عناوين.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> عناوين الشبكة وإعداداتها</h3>\n<ul>\n<li><strong>عنوان شبكة <span class=\"en-term\">LAN</span>:</strong> آي بي الراوتر.</li>\n<li><strong>قناع الشبكة الفرعية:</strong> <span class=\"en-term\">Subnet Mask</span>.</li>\n<li><strong>البوابة الافتراضية:</strong> <span class=\"en-term\">Default Gateway</span>.</li>\n<li><strong>عناوين خادم <span class=\"en-term\">DNS</span>:</strong> الخادم الأساسي (تي داتا أو مزود الخدمة) والبديل جوجل <span class=\"en-term\">8.8.8.8</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-laptop-file\"></i> إدارة الأجهزة المتصلة</h3>\n<ul>\n<li><strong>قائمة العناوين المخصصة:</strong> <span class=\"en-term\">Allocated Address</span>.</li>\n<li><strong>عرض العناوين:</strong> إظهار عناوين <span class=\"en-term\">IP</span> و <span class=\"en-term\">MAC</span>.</li>\n<li><strong>نوع الاتصال:</strong> متابعة الأجهزة المتصلة عبر الواي فاي أو السلك.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-headset\"></i> تكوين مزود الخدمة <span class=\"en-term\">(ISP)</span></h3>\n<ul>\n<li>التواصل مع الدعم الفني للحصول على اسم المستخدم وكلمة المرور للإنترنت.</li>\n<li>معرفة آي بي الراوتر.</li>\n<li>استخدام برنامج <span class=\"en-term\">Advanced IP Scanner</span> لإجراء فحص الشبكة (<span class=\"en-term\">Scan</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "57. إعدادات DHCP وتكوين الراوتر إدارة DHCP (5) إعدادات خادم DHCP تفعيل أو تعطيل الخدمة: عبر زر الاختيار ( Check mark ). نطاق توزيع عناوين IP : تحديد البداية والنهاية (مثلاً: بداية النطاق دوت 2 ونهاية النطاق دوت 254 ). تقييد النطاق للأمان: تحديد عدد الأجهزة المسموح لها بسحب عناوين. عناوين الشبكة وإعداداتها عنوان شبكة LAN : آي بي الراوتر. قناع الشبكة الفرعية: Subnet Mask . البوابة الافتراضية: Default Gateway . عناوين خادم DNS : الخادم الأساسي (تي داتا أو مزود الخدمة) والبديل جوجل 8.8.8.8 . إدارة الأجهزة المتصلة قائمة العناوين المخصصة: Allocated Address . عرض العناوين: إظهار عناوين IP و MAC . نوع الاتصال: متابعة الأجهزة المتصلة عبر الواي فاي أو السلك. تكوين مزود الخدمة (ISP) التواصل مع الدعم الفني للحصول على اسم المستخدم وكلمة المرور للإنترنت. معرفة آي بي الراوتر. استخدام برنامج Advanced IP Scanner لإجراء فحص الشبكة ( Scan )."
        },
        {
          "id": "sec58",
          "num": 58,
          "title": "58. إعداد وتكوين نقطة الوصول",
          "enTitle": "(Access Point)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug\"></i> التوصيل المادي</h3>\n<ul>\n<li>توصيل كابل الشبكة بالراوتر أو السويتش.</li>\n<li>إرسال الإشارة اللاسلكية لأجهزة الشبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-right-to-bracket\"></i> طرق الدخول والإعداد</h3>\n<ul>\n<li><strong>الطريقة التلقائية (عبر الشبكة):</strong> تفعيل خدمة <span class=\"en-term\">DHCP</span> في الراوتر لتوزيع آي بي تلقائي ← البحث عن الآي بي ببرنامج <span class=\"en-term\">Advanced IP Scanner</span> ← كتابة الآي بي في المتصفح لفتح صفحة الإعدادات.</li>\n<li><strong>الطريقة اليدوية (خارج الشبكة):</strong> التوصيل المباشر بكابل بين الكمبيوتر والأكسس ← معرفة الآي بي الافتراضي والدليل من المانيوال ← ضبط آي بي الكمبيوتر ستاتيك بنفس الرينج.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gears\"></i> الإعدادات الأساسية للشبكة</h3>\n<ul>\n<li><strong>ثلاثة أمور أساسية:</strong> تثبيت آي بي الأكسس (<span class=\"en-term\">192.168.3.100</span>)، تحديد بوابة النطاق (<span class=\"en-term\">Gateway: 192.168.3.1</span>)، وتحديد قناع الشبكة (<span class=\"en-term\">Subnet Mask: 255.255.255.0</span>).</li>\n<li><strong>إيقاف خدمة <span class=\"en-term\">DHCP</span>:</strong> تغيير الخيار إلى (<span class=\"en-term\">OFF</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-tower-broadcast\"></i> إعدادات الواي فاي العملية</h3>\n<ul>\n<li><strong>تفعيل الواي فاي:</strong> <span class=\"en-term\">Enable WiFi</span>.</li>\n<li><strong>نطاق التردد (<span class=\"en-term\">Bandwidth</span>):</strong> ضبطه على <span class=\"en-term\">20</span> ميجا.</li>\n<li><strong>اختيار القنوات (<span class=\"en-term\">Channels</span>):</strong> تجنب الوضع التلقائي (<span class=\"en-term\">Auto</span>) لمنع تداخل الإشارات، واختيار القنوات الآمنة وغير المتداخلة: <span class=\"en-term\">1</span> و <span class=\"en-term\">6</span> و <span class=\"en-term\">11</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "58. إعداد وتكوين نقطة الوصول (Access Point) أجهزة الشبكة التوصيل المادي توصيل كابل الشبكة بالراوتر أو السويتش. إرسال الإشارة اللاسلكية لأجهزة الشبكة. طرق الدخول والإعداد الطريقة التلقائية (عبر الشبكة): تفعيل خدمة DHCP في الراوتر لتوزيع آي بي تلقائي ← البحث عن الآي بي ببرنامج Advanced IP Scanner ← كتابة الآي بي في المتصفح لفتح صفحة الإعدادات. الطريقة اليدوية (خارج الشبكة): التوصيل المباشر بكابل بين الكمبيوتر والأكسس ← معرفة الآي بي الافتراضي والدليل من المانيوال ← ضبط آي بي الكمبيوتر ستاتيك بنفس الرينج. الإعدادات الأساسية للشبكة ثلاثة أمور أساسية: تثبيت آي بي الأكسس ( 192.168.3.100 )، تحديد بوابة النطاق ( Gateway: 192.168.3.1 )، وتحديد قناع الشبكة ( Subnet Mask: 255.255.255.0 ). إيقاف خدمة DHCP : تغيير الخيار إلى ( OFF ). إعدادات الواي فاي العملية تفعيل الواي فاي: Enable WiFi . نطاق التردد ( Bandwidth ): ضبطه على 20 ميجا. اختيار القنوات ( Channels ): تجنب الوضع التلقائي ( Auto ) لمنع تداخل الإشارات، واختيار القنوات الآمنة وغير المتداخلة: 1 و 6 و 11 ."
        }
      ],
      "challenges": [
        {
          "id": "m10_c1",
          "type": "mcq",
          "xp": 30,
          "question": "ما الوظيفة الرئيسية لبروتوكول DHCP في الشبكة؟",
          "options": [
            "توزيع عناوين IP وإعدادات الشبكة (Subnet, Gateway, DNS) تلقائيًا على الأجهزة المتصلة",
            "طباعة المستندات لاسلكيًا",
            "فحص الفيروسات على البريد الإلكتروني",
            "تقسيم القرص الصلب"
          ],
          "answer": 0,
          "explanation": "بروتوكول DHCP يوفّر وقت مهندس الشبكات بتوزيع إعدادات الشبكة تلقائيًا وتجنّب تكرار العناوين يدويًا."
        },
        {
          "id": "m10_c2",
          "type": "cmd",
          "xp": 35,
          "question": "اكتب أمر CMD الكامل الذي يطلب من خادم DHCP تجديد والحصول على عنوان IP جديد:",
          "placeholder": "مثال: ipconfig /...",
          "accepted": [
            "ipconfig /renew",
            "ipconfig/renew"
          ],
          "explanation": "الأمر ipconfig /renew يطلب عنوان IP جديدًا من خادم DHCP (وغالبًا يُسبق بـ ipconfig /release لتحرير العنوان القديم)."
        },
        {
          "id": "m10_c3",
          "type": "mcq",
          "xp": 30,
          "question": "متى نفضّل تعيين Static IP (عنوان ثابت) بدلًا من DHCP التلقائي؟",
          "options": [
            "للسيرفرات وطابعات الشبكة وأجهزة الـ Access Point حتى لا يتغير عنوانها أبدًا",
            "لهواتف الضيوف الزائرين لمدة ساعة فقط",
            "عند إغلاق الجهاز نهائيًا",
            "لا يُستخدم Static IP في الشركات مطلقًا"
          ],
          "answer": 0,
          "explanation": "السيرفرات والطابعات تحتاج عنوان IP ثابتًا دائمًا حتى تتمكن جميع الأجهزة من الوصول إليها دون انقطاع."
        }
      ]
    },
    {
      "id": "mod-11",
      "number": 11,
      "title": "الدومين وإدارة الأجهزة (Domain)",
      "subtitle": "الدومين والورك جروب، تسمية الأجهزة، وخطوات الانضمام للدومين",
      "icon": "🏢",
      "color": "#D7BDE2",
      "lab": {
        "title": "مختبر إعدادات الدومين والسياسات",
        "prompt": "افتح خصائص النظام (sysdm.cpl) لضم الجهاز إلى الدومين، أو جرّب تحديث سياسات المجموعة بالأمر gpupdate /force.",
        "quickCmds": [
          "sysdm.cpl",
          "gpupdate /force",
          "hostname",
          "whoami"
        ],
        "targetCmds": [
          "sysdm.cpl",
          "gpupdate /force"
        ]
      },
      "lessons": [
        {
          "id": "sec59",
          "num": 59,
          "title": "59. إعداد وتسمية أجهزة الكمبيوتر",
          "enTitle": "(Computer Naming)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-cubes\"></i> مكونات اسم الكمبيوتر</h3>\n<ul>\n<li><strong>مكان الكمبيوتر:</strong> (البليس / الفرع).</li>\n<li><strong>قسم الكمبيوتر:</strong> (الديبارتمنت).</li>\n<li><strong>رقم التعريف:</strong> (الآي دي).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ul\"></i> أمثلة على التسمية</h3>\n<ul>\n<li>المقر الرئيسي (<span class=\"en-term\">HQ</span>) - قسم الموارد البشرية (<span class=\"en-term\">HR</span>) - <span class=\"en-term\">0010</span>.</li>\n<li>فرع الجيزة (<span class=\"en-term\">GI</span>) - قسم الموارد البشرية (<span class=\"en-term\">HR</span>) - <span class=\"en-term\">18</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-table\"></i> إدارة الأجهزة والتسجيل</h3>\n<ul>\n<li>تسجيل أسماء الكمبيوتر والماك أدرس في شيت إكسل.</li>\n<li>إضافة اسم المستخدم الحالي في وصف الجهاز (<span class=\"en-term\">Computer Description</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> فوائد تنظيم أسماء الأجهزة</h3>\n<ul>\n<li>تطبيق سياسات الفاير وول (<span class=\"en-term\">Firewall</span>).</li>\n<li>تطبيق سياسات المجموعة (<span class=\"en-term\">Group Policy</span>).</li>\n<li>تسهيل الإدارة عن بعد (<span class=\"en-term\">Remote Management</span>).</li>\n<li>تتبع وحل مشاكل الشبكة (<span class=\"en-term\">Troubleshooting</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "59. إعداد وتسمية أجهزة الكمبيوتر (Computer Naming) الدومين والأجهزة (1) مكونات اسم الكمبيوتر مكان الكمبيوتر: (البليس / الفرع). قسم الكمبيوتر: (الديبارتمنت). رقم التعريف: (الآي دي). أمثلة على التسمية المقر الرئيسي ( HQ ) - قسم الموارد البشرية ( HR ) - 0010 . فرع الجيزة ( GI ) - قسم الموارد البشرية ( HR ) - 18 . إدارة الأجهزة والتسجيل تسجيل أسماء الكمبيوتر والماك أدرس في شيت إكسل. إضافة اسم المستخدم الحالي في وصف الجهاز ( Computer Description ). فوائد تنظيم أسماء الأجهزة تطبيق سياسات الفاير وول ( Firewall ). تطبيق سياسات المجموعة ( Group Policy ). تسهيل الإدارة عن بعد ( Remote Management ). تتبع وحل مشاكل الشبكة ( Troubleshooting )."
        },
        {
          "id": "sec60",
          "num": 60,
          "title": "60. الفرق بين الدومين كنترولر والورك جروب",
          "enTitle": "(Domain vs Workgroup)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> الدومين كنترولر <span class=\"en-term\">(Domain Controller)</span></h3>\n<ul>\n<li><strong>حجم الاستخدام:</strong> أكثر من 10 مستخدمين.</li>\n<li><strong>الإدارة المركزية:</strong> <span class=\"en-term\">Centralized Administration</span> وقاعدة بيانات مركزية لجميع الأجهزة والمستخدمين.</li>\n<li><strong>صلاحيات المستخدمين:</strong> محددة وغير مسموح بالتحكم الكامل في الويندوز.</li>\n<li><strong>السياسات والتحكم:</strong> تطبيق السياسات عبر الجروب بوليسي (<span class=\"en-term\">Group Policy</span>)، والتحكم في البرمجيات ومنع تثبيت وتعديل النظام.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-users\"></i> الورك جروب <span class=\"en-term\">(Workgroup)</span></h3>\n<ul>\n<li><strong>حجم الاستخدام:</strong> أقل من 10 مستخدمين بدون سيرفر.</li>\n<li><strong>صلاحيات المستخدم:</strong> أدمنستريتور (<span class=\"en-term\">Administrator</span>) على جهازه الخاص.</li>\n<li><strong>السياسات:</strong> تطبيق السياسات محلياً لكل جهاز (<span class=\"en-term\">Local Policy</span>) مع غياب قاعدة البيانات المركزية للأجهزة.</li>\n<li><strong>التحكم:</strong> حرية كاملة في تثبيت التطبيقات وتعديل نظام التشغيل.</li>\n</ul>\n</div>\n</div>",
          "searchText": "60. الفرق بين الدومين كنترولر والورك جروب (Domain vs Workgroup) الدومين والأجهزة (2) الدومين كنترولر (Domain Controller) حجم الاستخدام: أكثر من 10 مستخدمين. الإدارة المركزية: Centralized Administration وقاعدة بيانات مركزية لجميع الأجهزة والمستخدمين. صلاحيات المستخدمين: محددة وغير مسموح بالتحكم الكامل في الويندوز. السياسات والتحكم: تطبيق السياسات عبر الجروب بوليسي ( Group Policy )، والتحكم في البرمجيات ومنع تثبيت وتعديل النظام. الورك جروب (Workgroup) حجم الاستخدام: أقل من 10 مستخدمين بدون سيرفر. صلاحيات المستخدم: أدمنستريتور ( Administrator ) على جهازه الخاص. السياسات: تطبيق السياسات محلياً لكل جهاز ( Local Policy ) مع غياب قاعدة البيانات المركزية للأجهزة. التحكم: حرية كاملة في تثبيت التطبيقات وتعديل نظام التشغيل."
        },
        {
          "id": "sec61",
          "num": 61,
          "title": "61. خطوات انضمام الجهاز إلى الدومين (1)",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-open\"></i> التعامل مع ملفات وحسابات المستخدم</h3>\n<ul>\n<li><strong>إنشاء يوزر بروفايل جديد تلقائياً:</strong> يؤدي لفقدان الداتا الموجودة على اليوزر القديم؛ والحل عمل نسخة احتياطية على بارتشن آخر.</li>\n<li><strong>بيانات الدخول الجديدة:</strong> يوزر نيم جديد وباسورد جديدة.</li>\n<li>حذف حسابات المستخدمين المحليين القديمة بالكامل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> الإعدادات التقنية للجهاز</h3>\n<ul>\n<li>إعداد الدي إن إس المحلي (<span class=\"en-term\">DNS</span>): <span class=\"en-term\">192.168.3.10</span>.</li>\n<li>تسمية الجهاز الصحيحة: <span class=\"en-term\">Department + ID</span>.</li>\n<li>تطبيق سياسات المجموعة (<span class=\"en-term\">Group Policy</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-lock\"></i> إعدادات الأمان والحماية</h3>\n<ul>\n<li>تغيير باسورد المسؤول المحلي (<span class=\"en-term\">Local Administrator</span>).</li>\n<li>استخدام كلمة مرور معقدة خاصة بالمشرف.</li>\n</ul>\n</div>\n</div>",
          "searchText": "61. خطوات انضمام الجهاز إلى الدومين (1) الدومين والأجهزة (3) التعامل مع ملفات وحسابات المستخدم إنشاء يوزر بروفايل جديد تلقائياً: يؤدي لفقدان الداتا الموجودة على اليوزر القديم؛ والحل عمل نسخة احتياطية على بارتشن آخر. بيانات الدخول الجديدة: يوزر نيم جديد وباسورد جديدة. حذف حسابات المستخدمين المحليين القديمة بالكامل. الإعدادات التقنية للجهاز إعداد الدي إن إس المحلي ( DNS ): 192.168.3.10 . تسمية الجهاز الصحيحة: Department + ID . تطبيق سياسات المجموعة ( Group Policy ). إعدادات الأمان والحماية تغيير باسورد المسؤول المحلي ( Local Administrator ). استخدام كلمة مرور معقدة خاصة بالمشرف."
        },
        {
          "id": "sec62",
          "num": 62,
          "title": "62. خطوات الانضمام للدومين وإعدادات الأمان (2)",
          "enTitle": "",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> إعدادات الشبكة وعنوان <span class=\"en-term\">IP</span></h3>\n<ul>\n<li><strong>فحص <span class=\"en-term\">Local Area Connection</span>:</strong> عنوان <span class=\"en-term\">IP</span> المحلي <span class=\"en-term\">192.168.3.31</span> والبوابة الافتراضية (<span class=\"en-term\">Gateway</span>): <span class=\"en-term\">192.168.3.1</span>.</li>\n<li><strong>مهام سيرفر <span class=\"en-term\">pfSense</span>:</strong> جدار الحماية (<span class=\"en-term\">Firewall</span>)، خادم <span class=\"en-term\">DHCP</span>، وخادم <span class=\"en-term\">DNS</span>.</li>\n<li><strong>تغيير إعدادات <span class=\"en-term\">DNS</span>:</strong> عنوان الدومين (<span class=\"en-term\">Domain Controller</span>) <span class=\"en-term\">192.168.3.10</span> ونوعه <span class=\"en-term\">Static IP</span>.</li>\n<li><strong>التحقق من الاتصال:</strong> عبر موجه الأوامر <span class=\"en-term\">CMD</span> بأمر الاختبار <span class=\"en-term\">ping 192.168.3.10</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-copy\"></i> النسخ الاحتياطي لملفات المستخدم</h3>\n<ul>\n<li><strong>العناصر الأساسية للنسخ:</strong> رسائل البريد الإلكتروني (<span class=\"en-term\">Mails</span>) والتراخيص (<span class=\"en-term\">Licenses</span>).</li>\n<li>التحقق من برامج البريد مثل <span class=\"en-term\">Outlook</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-users-gear\"></i> إدارة حسابات المستخدمين والصلاحيات</h3>\n<ul>\n<li><strong>تفعيل وحماية حساب <span class=\"en-term\">Administrator</span>:</strong> من <span class=\"en-term\">Local Users and Computers</span> يتم تفعيل الحساب وتعيين كلمة مرور وإعادة تسميته (<span class=\"en-term\">Rename</span>) إلى <span class=\"en-term\">admin free</span>.</li>\n<li><strong>حذف حساب المستخدم القديم:</strong> لمنع الوصول غير المصرح به عبر الدومين، ويتم حذفه من ملف <span class=\"en-term\">SAM</span> الخاص بنظام ويندوز.</li>\n</ul>\n</div>\n</div>",
          "searchText": "62. خطوات الانضمام للدومين وإعدادات الأمان (2) الدومين والأجهزة (4) إعدادات الشبكة وعنوان IP فحص Local Area Connection : عنوان IP المحلي 192.168.3.31 والبوابة الافتراضية ( Gateway ): 192.168.3.1 . مهام سيرفر pfSense : جدار الحماية ( Firewall )، خادم DHCP ، وخادم DNS . تغيير إعدادات DNS : عنوان الدومين ( Domain Controller ) 192.168.3.10 ونوعه Static IP . التحقق من الاتصال: عبر موجه الأوامر CMD بأمر الاختبار ping 192.168.3.10 . النسخ الاحتياطي لملفات المستخدم العناصر الأساسية للنسخ: رسائل البريد الإلكتروني ( Mails ) والتراخيص ( Licenses ). التحقق من برامج البريد مثل Outlook . إدارة حسابات المستخدمين والصلاحيات تفعيل وحماية حساب Administrator : من Local Users and Computers يتم تفعيل الحساب وتعيين كلمة مرور وإعادة تسميته ( Rename ) إلى admin free . حذف حساب المستخدم القديم: لمنع الوصول غير المصرح به عبر الدومين، ويتم حذفه من ملف SAM الخاص بنظام ويندوز."
        },
        {
          "id": "sec63",
          "num": 63,
          "title": "63. خطوات انضمام الكمبيوتر للدومين (3)",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-tag\"></i> تسمية الكمبيوتر</h3>\n<ul>\n<li>اتباع هيكل الشركة بالأحرف الكبيرة (<span class=\"en-term\">Capital Letters</span>).</li>\n<li><strong>اسم الشركة:</strong> فري آي تي (<span class=\"en-term\">Free IT</span>).</li>\n<li><strong>رمز الفرع:</strong> مصر (<span class=\"en-term\">EG</span>).</li>\n<li><strong>رمز القسم:</strong> موارد بشرية (<span class=\"en-term\">HR 001</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-right-to-bracket\"></i> إعدادات الدخول الأولية</h3>\n<ul>\n<li><strong>اسم المستخدم:</strong> <span class=\"en-term\">Administrator</span>.</li>\n<li><strong>رسالة الترحيب:</strong> <span class=\"en-term\">Welcome to Free IT</span>.</li>\n<li>إعادة تشغيل الكمبيوتر لتطبيق الانضمام.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-check\"></i> تسجيل الدخول بيوزر الشبكة</h3>\n<ul>\n<li><strong>اسم المستخدم:</strong> منتصر سمير (<span class=\"en-term\">Montaser.Samir</span>).</li>\n<li>نقل اليوزر إلى مجموعة <span class=\"en-term\">IT Users</span>.</li>\n<li>تغيير الباسورد عند أول دخول.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-clock-rotate-left\"></i> استعادة بروفايل اليوزر</h3>\n<ul>\n<li>نسخ ولصق الباك أب القديم في البروفايل الجديد.</li>\n<li>التأكد من عمل الصلاحيات بنجاح.</li>\n</ul>\n</div>\n</div>",
          "searchText": "63. خطوات انضمام الكمبيوتر للدومين (3) الدومين والأجهزة (5) تسمية الكمبيوتر اتباع هيكل الشركة بالأحرف الكبيرة ( Capital Letters ). اسم الشركة: فري آي تي ( Free IT ). رمز الفرع: مصر ( EG ). رمز القسم: موارد بشرية ( HR 001 ). إعدادات الدخول الأولية اسم المستخدم: Administrator . رسالة الترحيب: Welcome to Free IT . إعادة تشغيل الكمبيوتر لتطبيق الانضمام. تسجيل الدخول بيوزر الشبكة اسم المستخدم: منتصر سمير ( Montaser.Samir ). نقل اليوزر إلى مجموعة IT Users . تغيير الباسورد عند أول دخول. استعادة بروفايل اليوزر نسخ ولصق الباك أب القديم في البروفايل الجديد. التأكد من عمل الصلاحيات بنجاح."
        }
      ],
      "challenges": [
        {
          "id": "m11_c1",
          "type": "mcq",
          "xp": 30,
          "question": "ما الفرق الأساسي بين بيئة الـ Domain وبيئة الـ Workgroup؟",
          "options": [
            "في الـ Domain توجد إدارة مركزية للحسابات والصلاحيات عبر خادم (Active Directory)، بينما في Workgroup كل جهاز يُدار بشكل مستقل",
            "الـ Workgroup يدعم آلاف الأجهزة بسهولة أكبر من الـ Domain",
            "الـ Domain لا يحتاج شبكة محلية",
            "لا يوجد أي فرق بينهما"
          ],
          "answer": 0,
          "explanation": "الدومين يمنح الشركة إدارة مركزية للأمان وكلمات المرور والسياسات (Group Policy) لجميع الأجهزة والموظفين."
        },
        {
          "id": "m11_c2",
          "type": "cmd",
          "xp": 35,
          "question": "ما الأمر السريع الذي يفتح نافذة System Properties لتغيير اسم الجهاز أو ضمّه للدومين؟",
          "placeholder": "مثال: ...cpl",
          "accepted": [
            "sysdm.cpl"
          ],
          "explanation": "الأمر sysdm.cpl يفتح خصائص النظام مباشرة، ومن تبويب Computer Name نضغط Change لضم الجهاز للدومين."
        },
        {
          "id": "m11_c3",
          "type": "tf",
          "xp": 25,
          "question": "لضم جهاز كمبيوتر إلى الدومين بنجاح، يجب أن يكون إعداد الـ DNS على الجهاز يشير إلى عنوان الـ IP الخاص بسيرفر الدومين (Domain Controller).",
          "answer": true,
          "explanation": "صحيح! بدون توجيه الـ DNS إلى الـ Domain Controller لن يتمكن الجهاز من العثور على الدومين وسيفشل الانضمام."
        }
      ]
    },
    {
      "id": "mod-12",
      "number": 12,
      "title": "الطابعات والماسحات (Printers)",
      "subtitle": "إدارة الطابعات وماكينات التصوير والتعامل معها في ويندوز 10",
      "icon": "🖨️",
      "color": "#FADBD8",
      "lab": {
        "title": "مختبر خدمة الطابعات (Print Spooler)",
        "prompt": "الطابعة معلّقة ولا تطبع الأوامر الجديدة! افتح نافذة الخدمات services.msc لإعادة تشغيل خدمة Print Spooler أو افتح لوحة التحكم.",
        "quickCmds": [
          "services.msc",
          "control",
          "ping 192.168.1.50"
        ],
        "targetCmds": [
          "services.msc",
          "control"
        ]
      },
      "lessons": [
        {
          "id": "sec64",
          "num": 64,
          "title": "64. إدارة وتشغيل الطابعات وماكينات التصوير في الشركات",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug\"></i> طرق توصيل الطابعات بجهاز الكمبيوتر</h3>\n<ul>\n<li><strong>التوصيل عبر كابل <span class=\"en-term\">USB</span>:</strong> تثبيت الدرايفر على الجهاز الأساسي المباشر أولاً ← مشاركة الطابعة (<span class=\"en-term\">Share</span>) عبر إعدادات نظام التشغيل ← شرط التشغيل: ضرورة بقاء الجهاز الأساسي مفتوحاً دائماً.</li>\n<li><strong>التوصيل عبر كابل الشبكة <span class=\"en-term\">Network</span>:</strong> استخدام عنوان آي بي ثابت (<span class=\"en-term\">Static IP</span>) ← تثبيت التعريف (<span class=\"en-term\">Network Driver</span>) على كل أجهزة الشركة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-copy\"></i> ماكينات التصوير <span class=\"en-term\">(Copier Machines)</span></h3>\n<ul>\n<li><strong>طريقة التوصيل:</strong> تعتمد أساساً على كابل الشبكة وعنوان <span class=\"en-term\">IP</span>.</li>\n<li><strong>التوصيل المباشر:</strong> نادر الاستخدام عبر كابل <span class=\"en-term\">USB</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-scanner\"></i> الأجهزة المتكاملة <span class=\"en-term\">(All-in-One)</span> والماسح الضوئي</h3>\n<ul>\n<li><strong>عبر الشبكة <span class=\"en-term\">IP</span>:</strong> يتيح تعريف واستخدام الماسح الضوئي (<span class=\"en-term\">Scanner</span>) لجميع الأجهزة.</li>\n<li><strong>عبر كابل <span class=\"en-term\">USB</span>:</strong> لا يدعم مشاركة الماسح الضوئي على الشبكة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-download\"></i> مصادر تحميل تعريفات الأجهزة <span class=\"en-term\">(Drivers)</span></h3>\n<ul>\n<li>الأسطوانة (<span class=\"en-term\">CD</span>) المرفقة مع الطابعة.</li>\n<li>الموقع الرسمي للشركة المنتجة (مثل <span class=\"en-term\">Canon</span> أو <span class=\"en-term\">Ricoh</span> أو <span class=\"en-term\">HP</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "64. إدارة وتشغيل الطابعات وماكينات التصوير في الشركات الطابعات (1) طرق توصيل الطابعات بجهاز الكمبيوتر التوصيل عبر كابل USB : تثبيت الدرايفر على الجهاز الأساسي المباشر أولاً ← مشاركة الطابعة ( Share ) عبر إعدادات نظام التشغيل ← شرط التشغيل: ضرورة بقاء الجهاز الأساسي مفتوحاً دائماً. التوصيل عبر كابل الشبكة Network : استخدام عنوان آي بي ثابت ( Static IP ) ← تثبيت التعريف ( Network Driver ) على كل أجهزة الشركة. ماكينات التصوير (Copier Machines) طريقة التوصيل: تعتمد أساساً على كابل الشبكة وعنوان IP . التوصيل المباشر: نادر الاستخدام عبر كابل USB . الأجهزة المتكاملة (All-in-One) والماسح الضوئي عبر الشبكة IP : يتيح تعريف واستخدام الماسح الضوئي ( Scanner ) لجميع الأجهزة. عبر كابل USB : لا يدعم مشاركة الماسح الضوئي على الشبكة. مصادر تحميل تعريفات الأجهزة (Drivers) الأسطوانة ( CD ) المرفقة مع الطابعة. الموقع الرسمي للشركة المنتجة (مثل Canon أو Ricoh أو HP )."
        },
        {
          "id": "sec65",
          "num": 65,
          "title": "65. التعامل مع الطابعات والماسحات في ويندوز 10",
          "enTitle": "",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> إعدادات الأجهزة والأدوات</h3>\n<ul>\n<li><strong>لوحة التحكم:</strong> <span class=\"en-term\">Control Panel</span>.</li>\n<li><strong>عرض الأجهزة:</strong> <span class=\"en-term\">Devices and Printers</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-share-nodes\"></i> مشاركة الطابعة <span class=\"en-term\">(Printer Sharing)</span></h3>\n<ul>\n<li><strong>خطوات المشاركة:</strong> تغيير خيار المشاركة لتفعيل <span class=\"en-term\">Share this printer</span>.</li>\n<li><strong>تسمية الطابعة:</strong> إدخال اسم مميز للطابعة.</li>\n<li><strong>الوصول للمشاركة:</strong> الاتصال عبر عنوان <span class=\"en-term\">IP</span> أو اسم الكمبيوتر.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-network-wired\"></i> إضافة طابعة تعتمد على الشبكة <span class=\"en-term\">(IP Printer)</span></h3>\n<ul>\n<li><strong>اختيار الطابعة:</strong> تحديد خيار إضافة طابعة عبر <span class=\"en-term\">TCP/IP</span>.</li>\n<li><strong>كتابة العنوان:</strong> إدخال عنوان <span class=\"en-term\">IP</span> الخاص بالطابعة.</li>\n<li><strong>تعريف الطابعة (<span class=\"en-term\">Driver</span>):</strong> تزويد النظام بملف التعريف.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-brands fa-usb\"></i> إضافة طابعة متصلة بيو إس بي <span class=\"en-term\">(USB Printer)</span></h3>\n<ul>\n<li><strong>بحث عن طابعة مشاركة:</strong> اختيار <span class=\"en-term\">Add a shared printer by name</span>.</li>\n<li><strong>استعراض الشبكة:</strong> استخدام <span class=\"en-term\">Browse</span> للوصول للأجهزة المتاحة.</li>\n<li><strong>الاتصال بالجهاز:</strong> النقر المزدوج على اسم الجهاز المرتبط بالطابعة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "65. التعامل مع الطابعات والماسحات في ويندوز 10 الطابعات (2) إعدادات الأجهزة والأدوات لوحة التحكم: Control Panel . عرض الأجهزة: Devices and Printers . مشاركة الطابعة (Printer Sharing) خطوات المشاركة: تغيير خيار المشاركة لتفعيل Share this printer . تسمية الطابعة: إدخال اسم مميز للطابعة. الوصول للمشاركة: الاتصال عبر عنوان IP أو اسم الكمبيوتر. إضافة طابعة تعتمد على الشبكة (IP Printer) اختيار الطابعة: تحديد خيار إضافة طابعة عبر TCP/IP . كتابة العنوان: إدخال عنوان IP الخاص بالطابعة. تعريف الطابعة ( Driver ): تزويد النظام بملف التعريف. إضافة طابعة متصلة بيو إس بي (USB Printer) بحث عن طابعة مشاركة: اختيار Add a shared printer by name . استعراض الشبكة: استخدام Browse للوصول للأجهزة المتاحة. الاتصال بالجهاز: النقر المزدوج على اسم الجهاز المرتبط بالطابعة."
        }
      ],
      "challenges": [
        {
          "id": "m12_c1",
          "type": "mcq",
          "xp": 30,
          "question": "تذكرة #312: أوامر الطباعة متوقفة ومعلّقة في قائمة الانتظار (Print Queue) على جهاز موظف. ما الخدمة التي يُنصح بإعادة تشغيلها في الويندوز؟",
          "options": [
            "Print Spooler",
            "Windows Audio",
            "Bluetooth Support",
            "Themes"
          ],
          "answer": 0,
          "explanation": "خدمة Print Spooler مسؤولة عن إدارة مهام الطباعة؛ إعادة تشغيلها وتفريغ قائمة الانتظار يحل أغلب مشاكل تعليق الطباعة."
        },
        {
          "id": "m12_c2",
          "type": "tf",
          "xp": 25,
          "question": "يمكن توصيل طابعة الشبكة عبر عنوان IP ثابت (TCP/IP Port) لكي يستخدمها جميع موظفي القسم بسهولة.",
          "answer": true,
          "explanation": "صحيح! ربط طابعة الشبكة عبر Static IP يتيح لكل أجهزة القسم الطباعة عليها دون الحاجة لأن يكون جهاز موظف معيّن مفتوحًا."
        },
        {
          "id": "m12_c3",
          "type": "mcq",
          "xp": 30,
          "question": "قبل تعريف طابعة شبكة على جهاز موظف لا يراها، ما أول اختبار شبكة سريع تتأكد به أن الطابعة متصلة؟",
          "options": [
            "عمل ping على عنوان الـ IP الخاص بالطابعة",
            "إعادة تثبيت نظام ويندوز بالكامل",
            "تغيير خلفية سطح المكتب",
            "مسح ذاكرة المتصفح"
          ],
          "answer": 0,
          "explanation": "عمل ping على IP الطابعة يؤكد فورًا ما إذا كانت الطابعة متصلة بالشبكة ويمكن الوصول إليها قبل البدء في التعريف."
        }
      ]
    },
    {
      "id": "mod-13",
      "number": 13,
      "title": "أدوات الدعم الفني وصيانة الويندوز",
      "subtitle": "نظام التذاكر، جرد الأصول، Adware، إدارة كلمات المرور، والوضع الآمن",
      "icon": "🧰",
      "color": "#D1F2EB",
      "lab": {
        "title": "مختبر أدوات الصيانة والوضع الآمن",
        "prompt": "جهاز يعاني من بطء وأخطاء متكررة. افتح msconfig لتفعيل Safe Mode أو افحص ملفات النظام بالأمر sfc /scannow.",
        "quickCmds": [
          "msconfig",
          "sfc /scannow",
          "control"
        ],
        "targetCmds": [
          "msconfig",
          "sfc /scannow"
        ]
      },
      "lessons": [
        {
          "id": "sec66",
          "num": 66,
          "title": "66. نظام التذاكر",
          "enTitle": "(Ticket System)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-info\"></i> مفهوم نظام التذاكر</h3>\n<ul>\n<li><strong>تعريف التكت:</strong> صفحة ويب لطلب حل المشكلة.</li>\n<li><strong>إرفاق الملفات:</strong> إرسال سكرين شوت للمشكلة.</li>\n<li><strong>أولوية المشكلة:</strong> تحديد <span class=\"en-term\">Priority</span>.</li>\n<li><strong>إغلاق التكت:</strong> توضيح سبب المشكلة والحل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> أنظمة التذاكر</h3>\n<ul>\n<li><strong>أونلاين سحابي:</strong> مثل نظام <span class=\"en-term\">Zoho Desk</span>.</li>\n<li><strong>على شبكة محلية:</strong> <span class=\"en-term\">On Network</span> داخل الشركات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-check\"></i> مكونات وتفاصيل التكت</h3>\n<ul>\n<li><strong>البيانات الأساسية:</strong> عنوان التكت ورقم <span class=\"en-term\">ID</span>.</li>\n<li><strong>الحالة والإسناد:</strong> تذاكر <span class=\"en-term\">Open</span> و <span class=\"en-term\">Unassigned</span>.</li>\n<li><strong>بيانات اليوزر:</strong> الهاتف ورقم المنتج واسم اليوزر.</li>\n<li><strong>خطوات العمل:</strong> تبويب <span class=\"en-term\">Activity</span> و <span class=\"en-term\">Resolution</span>.</li>\n<li><strong>المرفقات والهستوري:</strong> الأتاتشمنت وهستوري اليوزر.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-file-excel\"></i> البدائل وطرق التسجيل</h3>\n<ul>\n<li><strong>التدريب:</strong> فترة ترينينج على السيستم بالشركات.</li>\n<li><strong>ورقة طلب:</strong> استخدامها لعدم توفر ثقافة التكت.</li>\n<li><strong>شيت إكسل:</strong> تسجيل الشغلانات وكود المشكلة والحل.</li>\n</ul>\n</div>\n</div>",
          "searchText": "66. نظام التذاكر (Ticket System) أدوات الدعم الفني (1) مفهوم نظام التذاكر تعريف التكت: صفحة ويب لطلب حل المشكلة. إرفاق الملفات: إرسال سكرين شوت للمشكلة. أولوية المشكلة: تحديد Priority . إغلاق التكت: توضيح سبب المشكلة والحل. أنظمة التذاكر أونلاين سحابي: مثل نظام Zoho Desk . على شبكة محلية: On Network داخل الشركات. مكونات وتفاصيل التكت البيانات الأساسية: عنوان التكت ورقم ID . الحالة والإسناد: تذاكر Open و Unassigned . بيانات اليوزر: الهاتف ورقم المنتج واسم اليوزر. خطوات العمل: تبويب Activity و Resolution . المرفقات والهستوري: الأتاتشمنت وهستوري اليوزر. البدائل وطرق التسجيل التدريب: فترة ترينينج على السيستم بالشركات. ورقة طلب: استخدامها لعدم توفر ثقافة التكت. شيت إكسل: تسجيل الشغلانات وكود المشكلة والحل."
        },
        {
          "id": "sec67",
          "num": 67,
          "title": "67. إدارة أصول الأجهزة",
          "enTitle": "(Inventory Sheet)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bullseye\"></i> أهمية شيت الجرد</h3>\n<ul>\n<li>تحديد عدد أجهزة الشركة بدقة.</li>\n<li>معرفة مواصفات وإمكانيات كل جهاز.</li>\n<li>حماية أصول الشركة من السرقة.</li>\n<li>الاحتفاظ بجرد دائم ومحدث (<span class=\"en-term\">Up to date</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-table-columns\"></i> أعمدة شيت الإكسل الأساسية</h3>\n<ul>\n<li>اسم الموظف (<span class=\"en-term\">Name</span>) والقسم (<span class=\"en-term\">Department</span>).</li>\n<li>نوع الجهاز (<span class=\"en-term\">Computer / Laptop</span>) وموديل الجهاز (<span class=\"en-term\">Model Number</span>).</li>\n<li>المواصفات التقنية (<span class=\"en-term\">Specs</span>) والبرامج المثبتة مثل الأوفيس (<span class=\"en-term\">Office</span>).</li>\n<li>ملاحظات إضافية (<span class=\"en-term\">Notes</span>).</li>\n<li>تاريخ التسلم (<span class=\"en-term\">Receive Date</span>) وتاريخ الاسترداد (<span class=\"en-term\">Restore Date</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-address-book\"></i> بيانات الاتصال ومتابعة حالة الأجهزة</h3>\n<ul>\n<li><strong>بيانات الاتصال الإضافية:</strong> البريد الإلكتروني للموظف (<span class=\"en-term\">Email</span>) ورقم الهاتف.</li>\n<li><strong>المخزون:</strong> متابعة الأجهزة المتاحة في المخزن (<span class=\"en-term\">Stock Availability</span>).</li>\n<li><strong>المغادرون:</strong> تتبع الأجهزة المسلمة للمغادرين عند ترك الشركة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-laptop\"></i> مثال على تسجيل جهاز</h3>\n<ul>\n<li><strong>الموظف والقسم:</strong> منتصر — قسم آي تي (<span class=\"en-term\">IT</span>).</li>\n<li><strong>الجهاز والموديل:</strong> لاب توب — <span class=\"en-term\">HP 6410</span>.</li>\n<li><strong>المواصفات والبرامج:</strong> <span class=\"en-term\">Core i5</span> / هارد 250 / رام 4 جيجا — أوفيس 2016.</li>\n<li><strong>التواريخ:</strong> تاريخ التسلم <span class=\"en-term\">1/6/2019</span> — تاريخ الاستلام عند ترك العمل <span class=\"en-term\">1/7/2019</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "67. إدارة أصول الأجهزة (Inventory Sheet) أدوات الدعم الفني (2) أهمية شيت الجرد تحديد عدد أجهزة الشركة بدقة. معرفة مواصفات وإمكانيات كل جهاز. حماية أصول الشركة من السرقة. الاحتفاظ بجرد دائم ومحدث ( Up to date ). أعمدة شيت الإكسل الأساسية اسم الموظف ( Name ) والقسم ( Department ). نوع الجهاز ( Computer / Laptop ) وموديل الجهاز ( Model Number ). المواصفات التقنية ( Specs ) والبرامج المثبتة مثل الأوفيس ( Office ). ملاحظات إضافية ( Notes ). تاريخ التسلم ( Receive Date ) وتاريخ الاسترداد ( Restore Date ). بيانات الاتصال ومتابعة حالة الأجهزة بيانات الاتصال الإضافية: البريد الإلكتروني للموظف ( Email ) ورقم الهاتف. المخزون: متابعة الأجهزة المتاحة في المخزن ( Stock Availability ). المغادرون: تتبع الأجهزة المسلمة للمغادرين عند ترك الشركة. مثال على تسجيل جهاز الموظف والقسم: منتصر — قسم آي تي ( IT ). الجهاز والموديل: لاب توب — HP 6410 . المواصفات والبرامج: Core i5 / هارد 250 / رام 4 جيجا — أوفيس 2016. التواريخ: تاريخ التسلم 1/6/2019 — تاريخ الاستلام عند ترك العمل 1/7/2019 ."
        },
        {
          "id": "sec68",
          "num": 68,
          "title": "68. برنامج الإعلانات المزعجة والأدوير",
          "enTitle": "(Adware)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-virus\"></i> تعريف الأدوير <span class=\"en-term\">(Adware)</span></h3>\n<ul>\n<li><strong>التصنيف:</strong> نوع من أنواع الفيروسات.</li>\n<li><strong>التعريف:</strong> سوفت وير يظهر إعلانات أو يحملها بشكل دائم.</li>\n<li><strong>طريقة العرض:</strong> لافتات وبانرات ونوافذ منبثقة (<span class=\"en-term\">Pop-ups</span>).</li>\n<li><strong>آلية العمل:</strong> باب خلفي (<span class=\"en-term\">Backdoor</span>) مع ويب سيرفر لتوليد الإعلانات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-triangle-exclamation\"></i> أشكال ظهور الأدوير</h3>\n<ul>\n<li>مجموعة تبويبات ونوافذ منبثقة مستمرة.</li>\n<li>تحميل برنامج وتثبيته تلقائياً في الخلفية بدون علم المستخدم.</li>\n<li>استمرار ظهور الإعلانات حتى بعد إغلاق المتصفح.</li>\n<li>اختفاء أيقونات شريط المهام (<span class=\"en-term\">Task Bar</span>) مع بقاء أماكنها ظاهرة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-broom\"></i> أداة التنظيف <span class=\"en-term\">AdwCleaner</span></h3>\n<ul>\n<li><strong>المطور:</strong> موقع <span class=\"en-term\">Malwarebytes</span>.</li>\n<li><strong>طبيعة الأداة:</strong> مجانية (<span class=\"en-term\">Free</span>) وبورتابل (<span class=\"en-term\">Portable</span>).</li>\n<li><strong>المميزات:</strong> سريعة جداً في الفحص والتنظيف.</li>\n<li><strong>نطاق الفحص:</strong> فحص المتصفح ونظام التشغيل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ol\"></i> خطوات استخدام الأداة</h3>\n<ul>\n<li><strong>التحميل:</strong> من موقع <span class=\"en-term\">Malwarebytes</span> لصفحة <span class=\"en-term\">AdwCleaner</span>.</li>\n<li><strong>الفحص:</strong> النقر على <span class=\"en-term\">Scan Now</span> لتحديث الداتابيز وفحص السيستم.</li>\n<li><strong>التنظيف:</strong> حذف (<span class=\"en-term\">Delete</span>) الأدوير المكتشفة من السيستم.</li>\n<li><strong>الإصلاح:</strong> إجراء تنظيف أساسي (<span class=\"en-term\">Basic Clean</span>) لإصلاح مشاكل الكمبيوتر تلقائياً.</li>\n</ul>\n</div>\n</div>",
          "searchText": "68. برنامج الإعلانات المزعجة والأدوير (Adware) الحماية والصيانة (1) تعريف الأدوير (Adware) التصنيف: نوع من أنواع الفيروسات. التعريف: سوفت وير يظهر إعلانات أو يحملها بشكل دائم. طريقة العرض: لافتات وبانرات ونوافذ منبثقة ( Pop-ups ). آلية العمل: باب خلفي ( Backdoor ) مع ويب سيرفر لتوليد الإعلانات. أشكال ظهور الأدوير مجموعة تبويبات ونوافذ منبثقة مستمرة. تحميل برنامج وتثبيته تلقائياً في الخلفية بدون علم المستخدم. استمرار ظهور الإعلانات حتى بعد إغلاق المتصفح. اختفاء أيقونات شريط المهام ( Task Bar ) مع بقاء أماكنها ظاهرة. أداة التنظيف AdwCleaner المطور: موقع Malwarebytes . طبيعة الأداة: مجانية ( Free ) وبورتابل ( Portable ). المميزات: سريعة جداً في الفحص والتنظيف. نطاق الفحص: فحص المتصفح ونظام التشغيل. خطوات استخدام الأداة التحميل: من موقع Malwarebytes لصفحة AdwCleaner . الفحص: النقر على Scan Now لتحديث الداتابيز وفحص السيستم. التنظيف: حذف ( Delete ) الأدوير المكتشفة من السيستم. الإصلاح: إجراء تنظيف أساسي ( Basic Clean ) لإصلاح مشاكل الكمبيوتر تلقائياً."
        },
        {
          "id": "sec69",
          "num": 69,
          "title": "69. إدارة كلمات المرور",
          "enTitle": "(Password Manager)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-unlock-keyhole\"></i> مخاطر تخزين كلمات المرور التقليدية</h3>\n<ul>\n<li>كتابة كلمات المرور بلين تكست في شيت إكسل.</li>\n<li>تعرض البيانات للرؤية من الأشخاص المحيطين.</li>\n<li>صعوبة تذكر كلمات مرور معقدة لمديري النظام.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-vault\"></i> أهم مميزات <span class=\"en-term\">Zoho Vault</span></h3>\n<ul>\n<li><strong>إضافة المتصفح (<span class=\"en-term\">Browser Add-on</span>):</strong> توليد وحفظ كلمات المرور الجديدة بسهولة، وحفظ بيانات المواقع ولوحات التحكم (<span class=\"en-term\">cPanel</span>).</li>\n<li><strong>تطبيق الهاتف (<span class=\"en-term\">Mobile App</span>):</strong> مزامنة تلقائية للبيانات المحفوظة.</li>\n<li><strong>الاستيراد والتصدير (<span class=\"en-term\">Import &amp; Export</span>):</strong> استيراد جميع كلمات المرور السابقة، وتصدير البيانات دورياً عبر ملف <span class=\"en-term\">HTML</span> محمي.</li>\n<li><strong>توليد كلمات المرور (<span class=\"en-term\">Password Generator</span>):</strong> تحديد عدد الحروف الكبيرة والصغيرة.</li>\n<li><strong>تسجيل الدخول التلقائي (<span class=\"en-term\">Auto Login</span>):</strong> فتح الروابط وتسجيل الدخول بضغطة زر واحدة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-tags\"></i> الخطط والأسعار</h3>\n<ul>\n<li>النسخة المجانية بميزات قوية تماماً.</li>\n<li>باقات مدفوعة تبدأ من 90 سنت شهرياً حتى 7 دولار.</li>\n<li>مزايا الفرق لمشاركة كلمات المرور مع الأعضاء.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-rocket\"></i> طريقة البدء والاستخدام</h3>\n<ul>\n<li>إنشاء حساب والدخول على <span class=\"en-term\">Zoho Vault</span>.</li>\n<li>تحميل أداة الإدارة المناسبة.</li>\n<li>الاعتماد على الفيديوهات التعليمية المتاحة.</li>\n<li>الاستعانة بدليل المشرف (<span class=\"en-term\">Admin Guide</span>).</li>\n</ul>\n</div>\n</div>\n<div class=\"alert alert-danger\">\n<i class=\"fa-solid fa-triangle-exclamation\"></i> <strong>التحذير الأمني الأهم:</strong><br/>\n                • <strong>فقدان الماستر باسورد:</strong> لا توجد طريقة لاستعادة البيانات.<br/>\n                • <strong>الحل البديل:</strong> الاعتماد على ملفات <span class=\"en-term\">HTML</span> الاحتياطية المرسلة للإيميل.\n            </div>",
          "searchText": "69. إدارة كلمات المرور (Password Manager) الحماية والصيانة (2) مخاطر تخزين كلمات المرور التقليدية كتابة كلمات المرور بلين تكست في شيت إكسل. تعرض البيانات للرؤية من الأشخاص المحيطين. صعوبة تذكر كلمات مرور معقدة لمديري النظام. أهم مميزات Zoho Vault إضافة المتصفح ( Browser Add-on ): توليد وحفظ كلمات المرور الجديدة بسهولة، وحفظ بيانات المواقع ولوحات التحكم ( cPanel ). تطبيق الهاتف ( Mobile App ): مزامنة تلقائية للبيانات المحفوظة. الاستيراد والتصدير ( Import & Export ): استيراد جميع كلمات المرور السابقة، وتصدير البيانات دورياً عبر ملف HTML محمي. توليد كلمات المرور ( Password Generator ): تحديد عدد الحروف الكبيرة والصغيرة. تسجيل الدخول التلقائي ( Auto Login ): فتح الروابط وتسجيل الدخول بضغطة زر واحدة. الخطط والأسعار النسخة المجانية بميزات قوية تماماً. باقات مدفوعة تبدأ من 90 سنت شهرياً حتى 7 دولار. مزايا الفرق لمشاركة كلمات المرور مع الأعضاء. طريقة البدء والاستخدام إنشاء حساب والدخول على Zoho Vault . تحميل أداة الإدارة المناسبة. الاعتماد على الفيديوهات التعليمية المتاحة. الاستعانة بدليل المشرف ( Admin Guide ). التحذير الأمني الأهم: • فقدان الماستر باسورد: لا توجد طريقة لاستعادة البيانات. • الحل البديل: الاعتماد على ملفات HTML الاحتياطية المرسلة للإيميل."
        },
        {
          "id": "sec70",
          "num": 70,
          "title": "70. إعدادات اللغة في الويندوز",
          "enTitle": "(Language Settings)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-star\"></i> أهمية إعدادات اللغة</h3>\n<ul>\n<li>دعم البرامج الهندسية وبرامج التصميم مثل أوتوكاد وأدوبي.</li>\n<li>منع مشاكل ظهور الكتابة العربية بشكل مقلوب داخل التطبيقات.</li>\n<li>تحديد لغة واجهة بعض البرامج لتظهر بالعربية افتراضياً.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gears\"></i> إعدادات اللغة الإدارية <span class=\"en-term\">(Administrative)</span></h3>\n<ul>\n<li><strong>تغيير لغة البرامج غير الداعمة لليونيكود (<span class=\"en-term\">Non-Unicode</span>):</strong> الذهاب إلى <span class=\"en-term\">Administrative</span> ثم تغيير <span class=\"en-term\">System Locale</span> إلى العربية.</li>\n<li>التحكم في عرض عناوين الفيديوهات والملفات العربية بشكل صحيح.</li>\n<li>إخبار الإنترنت وتطبيقات النظام بأن المستخدم عربي.</li>\n<li><strong>متى لا نحتاج هذا الإعداد؟</strong> عند تثبيت ويندوز لشخص أجنبي لا يتكلم العربية.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-calendar-days\"></i> إعدادات التنسيق والتاريخ والوقت <span class=\"en-term\">(Date Format)</span></h3>\n<ul>\n<li><strong>التفضيل العام:</strong> جعله بالإنجليزية لكي تفهمه بعض البرامج.</li>\n<li><strong>الشكل الافتراضي:</strong> الشهر ثم اليوم ثم السنة (مثال: <span class=\"en-term\">12/5/2019</span>).</li>\n<li><strong>تعديل الشكل:</strong> الدخول إلى <span class=\"en-term\">Additional Settings</span> وتغيير الترتيب ليصبح اليوم ثم الشهر (مثال: <span class=\"en-term\">5/12/2019</span>).</li>\n<li><strong>خطوات التعديل:</strong> الانتقال إلى إعدادات <span class=\"en-term\">Date and Time</span> ← اختيار <span class=\"en-term\">Change Calendar Settings</span> ثم <span class=\"en-term\">Additional Settings</span> ← تعديل رموز التاريخ باستخدام <span class=\"en-term\">D</span> لليوم و <span class=\"en-term\">M</span> للشهر.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plus-circle\"></i> إضافة اللغات في الويندوز</h3>\n<ul>\n<li>التحكم في اللغات المفضلة من قسم <span class=\"en-term\">Language</span>.</li>\n<li><strong>خطوات الإضافة:</strong> اختيار <span class=\"en-term\">Add Preferred Language</span> ثم تحديد اللغة مثل العربية.</li>\n<li><strong>دعم الأنظمة:</strong> تطبق على ويندوز 10 ونسخ ويندوز 7 و 8 بشكل مشابه.</li>\n</ul>\n</div>\n</div>",
          "searchText": "70. إعدادات اللغة في الويندوز (Language Settings) إعدادات الويندوز (1) أهمية إعدادات اللغة دعم البرامج الهندسية وبرامج التصميم مثل أوتوكاد وأدوبي. منع مشاكل ظهور الكتابة العربية بشكل مقلوب داخل التطبيقات. تحديد لغة واجهة بعض البرامج لتظهر بالعربية افتراضياً. إعدادات اللغة الإدارية (Administrative) تغيير لغة البرامج غير الداعمة لليونيكود ( Non-Unicode ): الذهاب إلى Administrative ثم تغيير System Locale إلى العربية. التحكم في عرض عناوين الفيديوهات والملفات العربية بشكل صحيح. إخبار الإنترنت وتطبيقات النظام بأن المستخدم عربي. متى لا نحتاج هذا الإعداد؟ عند تثبيت ويندوز لشخص أجنبي لا يتكلم العربية. إعدادات التنسيق والتاريخ والوقت (Date Format) التفضيل العام: جعله بالإنجليزية لكي تفهمه بعض البرامج. الشكل الافتراضي: الشهر ثم اليوم ثم السنة (مثال: 12/5/2019 ). تعديل الشكل: الدخول إلى Additional Settings وتغيير الترتيب ليصبح اليوم ثم الشهر (مثال: 5/12/2019 ). خطوات التعديل: الانتقال إلى إعدادات Date and Time ← اختيار Change Calendar Settings ثم Additional Settings ← تعديل رموز التاريخ باستخدام D لليوم و M للشهر. إضافة اللغات في الويندوز التحكم في اللغات المفضلة من قسم Language . خطوات الإضافة: اختيار Add Preferred Language ثم تحديد اللغة مثل العربية. دعم الأنظمة: تطبق على ويندوز 10 ونسخ ويندوز 7 و 8 بشكل مشابه."
        },
        {
          "id": "sec71",
          "num": 71,
          "title": "71. الوضع الآمن",
          "enTitle": "(Safe Mode)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-question\"></i> مفهوم واستخدامات الوضع الآمن</h3>\n<ul>\n<li>تحميل النظام بدون درايفرات لتجنب مشاكل التعريفات الخاطئة والـ <span class=\"en-term\">Blue Screen</span>.</li>\n<li>التحقق من سبب انهيار ويندوز والتأكد من عدم وجود مشاكل سوفتوير أو هاردوير.</li>\n<li>إزالة البرامج المستعصية والخدمات التي ترفض الإيقاف أو الحذف في الوضع العادي.</li>\n<li>التخلص من الملفات غير الضرورية وتحرير مساحات التخزين على قرص النظام (<span class=\"en-term\">C</span>).</li>\n<li>أخذ نسخة احتياطية (<span class=\"en-term\">Backup</span>) عند مواجهة مشاكل تعذر قيام الويندوز بصورة طبيعية.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-brands fa-windows\"></i> الدخول للوضع الآمن في ويندوز 7</h3>\n<ul>\n<li><strong>طريقة الدخول:</strong> الضغط المتكرر على مفتاح <span class=\"en-term\">F8</span> قبل تحميل الويندوز.</li>\n<li><strong><span class=\"en-term\">Safe Mode</span>:</strong> التشغيل الأساسي بدون تعريفات.</li>\n<li><strong><span class=\"en-term\">Safe Mode with Networking</span>:</strong> تفعيل كارت الشبكة والإنترنت.</li>\n<li><strong><span class=\"en-term\">Safe Mode with Command Prompt</span>:</strong> تشغيل سطر الأوامر.</li>\n<li><strong><span class=\"en-term\">Enable Low-Resolution Video</span>:</strong> حل مشاكل الشاشات الكبيرة بدقة منخفضة.</li>\n<li><strong><span class=\"en-term\">Last Known Good Configuration</span>:</strong> العودة لأفضل حالة مستقرة سابقة.</li>\n<li><strong><span class=\"en-term\">Directory Services Restore Mode</span>:</strong> استعادة بيانات الأكتف ديريكتوري.</li>\n<li><strong><span class=\"en-term\">Disable Automatic Restart on System Failure</span>:</strong> منع إعادة التشغيل التلقائي لرؤية الأخطاء.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> الدخول للوضع الآمن في ويندوز 8 و 10</h3>\n<ul>\n<li><strong>خطوات التفعيل:</strong> عبر أداة <span class=\"en-term\">MSConfig</span> في قائمة ابدأ.</li>\n<li>الذهاب إلى تبويب <span class=\"en-term\">Boot</span> وتفعيل خيار <span class=\"en-term\">Safe Boot</span>.</li>\n<li>تطبيق الإعدادات عبر الضغط على <span class=\"en-term\">Apply</span> ثم <span class=\"en-term\">OK</span>.</li>\n<li><strong>أنماط الإقلاع الآمن:</strong> <span class=\"en-term\">Minimal</span> و <span class=\"en-term\">Active Directory repair</span> و <span class=\"en-term\">Network</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-rotate-left\"></i> العودة للوضع العادي <span class=\"en-term\">(Normal Mode)</span></h3>\n<ul>\n<li><strong>ويندوز 7 و 8:</strong> إعادة تشغيل الجهاز فقط (<span class=\"en-term\">Restart</span>).</li>\n<li><strong>ويندوز 10:</strong> إلغاء تفعيل خيار <span class=\"en-term\">Safe Boot</span> من أداة <span class=\"en-term\">MSConfig</span> ثم إعادة التشغيل.</li>\n</ul>\n</div>\n</div>",
          "searchText": "71. الوضع الآمن (Safe Mode) إعدادات الويندوز (2) مفهوم واستخدامات الوضع الآمن تحميل النظام بدون درايفرات لتجنب مشاكل التعريفات الخاطئة والـ Blue Screen . التحقق من سبب انهيار ويندوز والتأكد من عدم وجود مشاكل سوفتوير أو هاردوير. إزالة البرامج المستعصية والخدمات التي ترفض الإيقاف أو الحذف في الوضع العادي. التخلص من الملفات غير الضرورية وتحرير مساحات التخزين على قرص النظام ( C ). أخذ نسخة احتياطية ( Backup ) عند مواجهة مشاكل تعذر قيام الويندوز بصورة طبيعية. الدخول للوضع الآمن في ويندوز 7 طريقة الدخول: الضغط المتكرر على مفتاح F8 قبل تحميل الويندوز. Safe Mode : التشغيل الأساسي بدون تعريفات. Safe Mode with Networking : تفعيل كارت الشبكة والإنترنت. Safe Mode with Command Prompt : تشغيل سطر الأوامر. Enable Low-Resolution Video : حل مشاكل الشاشات الكبيرة بدقة منخفضة. Last Known Good Configuration : العودة لأفضل حالة مستقرة سابقة. Directory Services Restore Mode : استعادة بيانات الأكتف ديريكتوري. Disable Automatic Restart on System Failure : منع إعادة التشغيل التلقائي لرؤية الأخطاء. الدخول للوضع الآمن في ويندوز 8 و 10 خطوات التفعيل: عبر أداة MSConfig في قائمة ابدأ. الذهاب إلى تبويب Boot وتفعيل خيار Safe Boot . تطبيق الإعدادات عبر الضغط على Apply ثم OK . أنماط الإقلاع الآمن: Minimal و Active Directory repair و Network . العودة للوضع العادي (Normal Mode) ويندوز 7 و 8: إعادة تشغيل الجهاز فقط ( Restart ). ويندوز 10: إلغاء تفعيل خيار Safe Boot من أداة MSConfig ثم إعادة التشغيل."
        }
      ],
      "challenges": [
        {
          "id": "m13_c1",
          "type": "mcq",
          "xp": 30,
          "question": "ما الفائدة الأساسية من استخدام نظام التذاكر (Ticket System) في قسم الدعم الفني؟",
          "options": [
            "تنظيم بلاغات الأعطال وتحديد أولوياتها ومتابعة حالة كل مشكلة وتوثيق الحلول",
            "زيادة حجم الصور على سطح المكتب",
            "إلغاء الحاجة لكلمات المرور",
            "تبريد المعالج تلقائيًا"
          ],
          "answer": 0,
          "explanation": "نظام التذاكر يضمن عدم ضياع أي بلاغ ويقيس سرعة الاستجابة (SLA) ويبني قاعدة معرفة للأعطال المتكررة."
        },
        {
          "id": "m13_c2",
          "type": "cmd",
          "xp": 35,
          "question": "اكتب اسم الأداة المدمجة في ويندوز التي نستخدمها لتفعيل الوضع الآمن (Safe Mode) وإدارة الإقلاع:",
          "placeholder": "مثال: ms...",
          "accepted": [
            "msconfig"
          ],
          "explanation": "الأمر msconfig يفتح System Configuration ومن تبويب Boot يمكن تفعيل Safe boot للدخول إلى الوضع الآمن."
        },
        {
          "id": "m13_c3",
          "type": "mcq",
          "xp": 30,
          "question": "ما المقصود بجدول جرد الأصول (Inventory Sheet) في إدارة تكنولوجيا المعلومات؟",
          "options": [
            "سجل شامل يوثّق جميع الأجهزة وعهد الموظفين والأرقام التسلسلية والمواصفات",
            "برنامج لإزالة الإعلانات المزعجة",
            "قائمة المواقع المحظورة فقط",
            "إعدادات اللغة ولوحة المفاتيح"
          ],
          "answer": 0,
          "explanation": "الـ Inventory Sheet يحفظ بيانات كل جهاز (الرقم التسلسلي، الموظف المستلم، المواصفات، وتاريخ الصيانة) لسهولة التتبع."
        }
      ]
    },
    {
      "id": "mod-14",
      "number": 14,
      "title": "البريد الإلكتروني للشركات (Email)",
      "subtitle": "البريد الإلكتروني للشركات، الفرق بين POP3 وIMAP، والنسخ الاحتياطي",
      "icon": "📧",
      "color": "#FCF3CF",
      "lab": {
        "title": "مختبر فحص خادم البريد",
        "prompt": "موظف يشتكي من عدم وصول الرسائل على Outlook. افحص اتصال DNS واسم خادم البريد باستخدام nslookup أو ping.",
        "quickCmds": [
          "nslookup mail.company.com",
          "ping mail.company.com",
          "ipconfig /flushdns"
        ],
        "targetCmds": [
          "nslookup",
          "ping",
          "ipconfig /flushdns"
        ]
      },
      "lessons": [
        {
          "id": "sec72",
          "num": 72,
          "title": "72. حساب البريد الإلكتروني للشركات",
          "enTitle": "(Corporate Email)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-cubes\"></i> مكونات نظام البريد الإلكتروني</h3>\n<ul>\n<li><strong>خادم البريد (<span class=\"en-term\">Mail Server</span>):</strong> سيرفرات في الداتا سنتر لتخزين واستقبال الرسائل.</li>\n<li><strong>عميل البريد (<span class=\"en-term\">Mail Client</span>):</strong> برامج الواجهات مثل أوتلوك (<span class=\"en-term\">Outlook</span>).</li>\n<li><strong>بريد الويب (<span class=\"en-term\">Webmail</span>):</strong> التصفح عبر المتصفح مثل واجهة جيميل (<span class=\"en-term\">Gmail</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-paper-plane\"></i> بروتوكول الإرسال <span class=\"en-term\">SMTP</span></h3>\n<ul>\n<li><strong>الوظيفة:</strong> إخراج الرسائل من جهاز المستخدم إلى خادم البريد.</li>\n<li><strong>المنفذ الأساسي:</strong> <span class=\"en-term\">465</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-download\"></i> بروتوكول الاستقبال <span class=\"en-term\">POP3</span></h3>\n<ul>\n<li><strong>آلية العمل:</strong> تحميل الرسائل محلياً على جهاز المستخدم.</li>\n<li><strong>التأثير على السيرفر:</strong> التغييرات والحذف لا تتطابق تلقائياً مع السيرفر.</li>\n<li><strong>النسخ الاحتياطي:</strong> الاحتفاظ بنسخ عبر ملفات <span class=\"en-term\">PST</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-arrows-rotate\"></i> بروتوكول الاستقبال <span class=\"en-term\">IMAP</span></h3>\n<ul>\n<li><strong>آلية العمل (<span class=\"en-term\">Sync</span>):</strong> مزامنة حية بين الجهاز والسيرفر.</li>\n<li><strong>التأثير على السيرفر:</strong> أي تعديل أو حذف ينعكس مباشرة على الجميع.</li>\n</ul>\n</div>\n</div>\n<div class=\"alert alert-info\">\n<i class=\"fa-solid fa-lock\"></i> <strong>أمان وحماية البريد (بروتوكول التشفير <span class=\"en-term\">SSL</span>):</strong><br/>\n                • <strong>الأهمية:</strong> تشفير البيانات أثناء النقل بين السيرفر والكلاينت.<br/>\n                • <strong>الحماية:</strong> منع المخترقين من سرقة التقارير البنكية والمالية.\n            </div>",
          "searchText": "72. حساب البريد الإلكتروني للشركات (Corporate Email) البريد الإلكتروني (1) مكونات نظام البريد الإلكتروني خادم البريد ( Mail Server ): سيرفرات في الداتا سنتر لتخزين واستقبال الرسائل. عميل البريد ( Mail Client ): برامج الواجهات مثل أوتلوك ( Outlook ). بريد الويب ( Webmail ): التصفح عبر المتصفح مثل واجهة جيميل ( Gmail ). بروتوكول الإرسال SMTP الوظيفة: إخراج الرسائل من جهاز المستخدم إلى خادم البريد. المنفذ الأساسي: 465 . بروتوكول الاستقبال POP3 آلية العمل: تحميل الرسائل محلياً على جهاز المستخدم. التأثير على السيرفر: التغييرات والحذف لا تتطابق تلقائياً مع السيرفر. النسخ الاحتياطي: الاحتفاظ بنسخ عبر ملفات PST . بروتوكول الاستقبال IMAP آلية العمل ( Sync ): مزامنة حية بين الجهاز والسيرفر. التأثير على السيرفر: أي تعديل أو حذف ينعكس مباشرة على الجميع. أمان وحماية البريد (بروتوكول التشفير SSL ): • الأهمية: تشفير البيانات أثناء النقل بين السيرفر والكلاينت. • الحماية: منع المخترقين من سرقة التقارير البنكية والمالية."
        },
        {
          "id": "sec73",
          "num": 73,
          "title": "73. إدارة البريد الإلكتروني للشركات",
          "enTitle": "(Email Administration)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> أنواع سيرفرات البريد (الاستضافة والمزودون)</h3>\n<ul>\n<li><strong>استضافة الموقع (<span class=\"en-term\">cPanel</span>):</strong> استخدام سيرفر الهوستنج الأساسي، أداء بطيء في استلام الميلز، حد المرفقات 5 إلى 10 ميجا، وخصائص تحكم وميزات محدودة.</li>\n<li><strong>مزود منفصل (<span class=\"en-term\">GoDaddy</span>):</strong> خدمة ميل بروفايدر مستقلة.</li>\n<li><strong>البريد المجاني للتدريب:</strong> جيميل وأوتلوك العادي للتعلم والتدريب العملي.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-cloud\"></i> حلول البريد السحابية للشركات</h3>\n<ul>\n<li><strong>سحابة جوجل (<span class=\"en-term\">Google Workspace</span>):</strong> حل سحابة متخصص لإدارة الميلز، فترة تجريبية مدتها 15 يوم، وصيغة إيميل باسم الشركة.</li>\n<li><strong>سحابة مايكروسوفت (<span class=\"en-term\">Office 365</span>):</strong> بورتال إلكتروني للتحكم في الميلز، فترة تجريبية مدتها 15 يوم، مساحة تخزين 1 تيرا لكل أكونت، وميزات إضافية مثل سكايب.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-headset\"></i> مهام <span class=\"en-term\">IT Help Desk</span> والصلاحيات</h3>\n<ul>\n<li>إنشاء بريد إلكتروني جديد للموظف (كريت ميل جديد للموظف).</li>\n<li>إعادة تعيين كلمة المرور (<span class=\"en-term\">Reset Password</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-gear\"></i> مهام <span class=\"en-term\">System Admin</span> والتطبيق العملي</h3>\n<ul>\n<li><strong>الإدارة المتقدمة (<span class=\"en-term\">System Admin</span>):</strong> إدارة كاملة (<span class=\"en-term\">Manage</span>) لـ <span class=\"en-term\">Office 365</span> و <span class=\"en-term\">Google Workspace</span>.</li>\n<li><strong>بروتوكولات الاستقبال والتطبيق العملي:</strong> إعداد (<span class=\"en-term\">Configure</span>) بروتوكول <span class=\"en-term\">POP3</span> أو <span class=\"en-term\">IMAP</span>، وربط جيميل على أوتلوك.</li>\n</ul>\n</div>\n</div>",
          "searchText": "73. إدارة البريد الإلكتروني للشركات (Email Administration) البريد الإلكتروني (2) أنواع سيرفرات البريد (الاستضافة والمزودون) استضافة الموقع ( cPanel ): استخدام سيرفر الهوستنج الأساسي، أداء بطيء في استلام الميلز، حد المرفقات 5 إلى 10 ميجا، وخصائص تحكم وميزات محدودة. مزود منفصل ( GoDaddy ): خدمة ميل بروفايدر مستقلة. البريد المجاني للتدريب: جيميل وأوتلوك العادي للتعلم والتدريب العملي. حلول البريد السحابية للشركات سحابة جوجل ( Google Workspace ): حل سحابة متخصص لإدارة الميلز، فترة تجريبية مدتها 15 يوم، وصيغة إيميل باسم الشركة. سحابة مايكروسوفت ( Office 365 ): بورتال إلكتروني للتحكم في الميلز، فترة تجريبية مدتها 15 يوم، مساحة تخزين 1 تيرا لكل أكونت، وميزات إضافية مثل سكايب. مهام IT Help Desk والصلاحيات إنشاء بريد إلكتروني جديد للموظف (كريت ميل جديد للموظف). إعادة تعيين كلمة المرور ( Reset Password ). مهام System Admin والتطبيق العملي الإدارة المتقدمة ( System Admin ): إدارة كاملة ( Manage ) لـ Office 365 و Google Workspace . بروتوكولات الاستقبال والتطبيق العملي: إعداد ( Configure ) بروتوكول POP3 أو IMAP ، وربط جيميل على أوتلوك."
        },
        {
          "id": "sec74",
          "num": 74,
          "title": "74. إعداد واستخدام بروتوكول البوب 3 في أوتلوك",
          "enTitle": "(POP3 in Outlook)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-plus\"></i> إنشاء حساب جيميل والوصول للبريد</h3>\n<ul>\n<li><strong>بيانات التسجيل:</strong> الاسم وكلمة المرور.</li>\n<li><strong>وسيلة الاسترجاع:</strong> رقم الهاتف أو إيميل بديل.</li>\n<li><strong>مجلدات البريد الإلكتروني:</strong> البريد الوارد (<span class=\"en-term\">Inbox</span>)، البريد المرسل (<span class=\"en-term\">Sent</span>)، المسودات (<span class=\"en-term\">Drafts</span>)، والبريد المزعج (<span class=\"en-term\">Spam</span> أو <span class=\"en-term\">Junk</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> تفعيل وإعداد بروتوكول <span class=\"en-term\">POP3</span> و <span class=\"en-term\">IMAP</span></h3>\n<ul>\n<li><strong>التفعيل:</strong> من الإعدادات (<span class=\"en-term\">Settings</span>).</li>\n<li><strong>إعدادات الاتصال في أوتلوك:</strong> خادم البريد الوارد <span class=\"en-term\">pop.gmail.com</span>، خادم البريد المرسل <span class=\"en-term\">smtp.gmail.com</span>، وتفعيل مصادقة الخادم المرسل (<span class=\"en-term\">My outgoing server requires authentication</span>).</li>\n<li><strong>المنافذ والأمان:</strong> منفذ الوارد <span class=\"en-term\">POP3: 995</span>، منفذ المرسل <span class=\"en-term\">SMTP: 587</span>، نوع الأمان <span class=\"en-term\">TLS</span>.</li>\n<li><strong>الاحتفاظ بنسخة على السيرفر:</strong> لمدة 14 يوماً.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> حل مشاكل الاتصال والأمان في جيميل</h3>\n<ul>\n<li><strong>رسالة حظر تسجيل الدخول:</strong> محاولة دخول محظورة.</li>\n<li><strong>الحل:</strong> تفعيل التطبيقات الأقل أمناً من إعدادات الأمان في جوجل.</li>\n<li><strong>السياسة الرسمية للشركات:</strong> عدم استخدام الكراكات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-open\"></i> إدارة الرسائل والمزامنة في أوتلوك</h3>\n<ul>\n<li><strong>مجلدات أوتلوك الإضافية:</strong> العناصر المحذوفة (<span class=\"en-term\">Deleted Items</span>)، وصادر البريد (<span class=\"en-term\">Outbox</span> - فترة مؤقتة للإرسال).</li>\n<li><strong>حذف الرسائل:</strong> الحذف من أوتلوك لا يحذفه من السيرفر قبل 14 يوماً.</li>\n<li><strong>إرسال واستقبال البريد:</strong> عبر <span class=\"en-term\">Send and Receive</span>.</li>\n<li><strong>استثناء جيميل:</strong> حفظ نسخة من المرسلات على الويب ميل.</li>\n</ul>\n</div>\n</div>",
          "searchText": "74. إعداد واستخدام بروتوكول البوب 3 في أوتلوك (POP3 in Outlook) البريد الإلكتروني (3) إنشاء حساب جيميل والوصول للبريد بيانات التسجيل: الاسم وكلمة المرور. وسيلة الاسترجاع: رقم الهاتف أو إيميل بديل. مجلدات البريد الإلكتروني: البريد الوارد ( Inbox )، البريد المرسل ( Sent )، المسودات ( Drafts )، والبريد المزعج ( Spam أو Junk ). تفعيل وإعداد بروتوكول POP3 و IMAP التفعيل: من الإعدادات ( Settings ). إعدادات الاتصال في أوتلوك: خادم البريد الوارد pop.gmail.com ، خادم البريد المرسل smtp.gmail.com ، وتفعيل مصادقة الخادم المرسل ( My outgoing server requires authentication ). المنافذ والأمان: منفذ الوارد POP3: 995 ، منفذ المرسل SMTP: 587 ، نوع الأمان TLS . الاحتفاظ بنسخة على السيرفر: لمدة 14 يوماً. حل مشاكل الاتصال والأمان في جيميل رسالة حظر تسجيل الدخول: محاولة دخول محظورة. الحل: تفعيل التطبيقات الأقل أمناً من إعدادات الأمان في جوجل. السياسة الرسمية للشركات: عدم استخدام الكراكات. إدارة الرسائل والمزامنة في أوتلوك مجلدات أوتلوك الإضافية: العناصر المحذوفة ( Deleted Items )، وصادر البريد ( Outbox - فترة مؤقتة للإرسال). حذف الرسائل: الحذف من أوتلوك لا يحذفه من السيرفر قبل 14 يوماً. إرسال واستقبال البريد: عبر Send and Receive . استثناء جيميل: حفظ نسخة من المرسلات على الويب ميل."
        },
        {
          "id": "sec75",
          "num": 75,
          "title": "75. نسخ واختبار البريد الإلكتروني",
          "enTitle": "(POP3 Backup & Restore)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-floppy-disk\"></i> إنشاء نسخة احتياطية <span class=\"en-term\">(Backup)</span> - خطوات التصدير</h3>\n<ul>\n<li>فتح القائمة <span class=\"en-term\">File</span>.</li>\n<li>فتح خيار <span class=\"en-term\">Open &amp; Export</span>.</li>\n<li>اختيار <span class=\"en-term\">Import / Export</span>.</li>\n<li>تحديد نوع الملف: <span class=\"en-term\">Export to a file</span>.</li>\n<li>نوع الملف الناتج: <span class=\"en-term\">Outlook Data File (.pst)</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gears\"></i> إعدادات الحفظ للنسخة الاحتياطية</h3>\n<ul>\n<li>تحديد الحساب بالكامل.</li>\n<li>تفعيل الخيار <span class=\"en-term\">Include subfolders</span>.</li>\n<li>تحديد مكان الحفظ عبر <span class=\"en-term\">Browse</span>.</li>\n<li>إعادة التسمية: تغيير اسم الملف لاسمه الجديد.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-file-import\"></i> استرجاع النسخة الاحتياطية: طريقة الاستيراد الكامل <span class=\"en-term\">(Import)</span></h3>\n<ul>\n<li>فتح القائمة <span class=\"en-term\">File</span> ثم <span class=\"en-term\">Open &amp; Export</span>.</li>\n<li>اختيار <span class=\"en-term\">Import and Export</span>.</li>\n<li>تحديد الملف: <span class=\"en-term\">Outlook Data File</span>.</li>\n<li>تصفح واختيار الملف عبر <span class=\"en-term\">Browse</span>.</li>\n<li>إتمام الخطوات بالضغط على <span class=\"en-term\">Finish</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-open\"></i> استرجاع النسخة الاحتياطية: طريقة الفتح المباشر <span class=\"en-term\">(Open)</span></h3>\n<ul>\n<li>فتح القائمة <span class=\"en-term\">File</span>.</li>\n<li>اختيار <span class=\"en-term\">Open Outlook Data File</span>.</li>\n<li><strong>عرض الملف:</strong> يظهر في تبويب منفصل أسفل القائمة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "75. نسخ واختبار البريد الإلكتروني (POP3 Backup & Restore) البريد الإلكتروني (4) إنشاء نسخة احتياطية (Backup) - خطوات التصدير فتح القائمة File . فتح خيار Open & Export . اختيار Import / Export . تحديد نوع الملف: Export to a file . نوع الملف الناتج: Outlook Data File (.pst) . إعدادات الحفظ للنسخة الاحتياطية تحديد الحساب بالكامل. تفعيل الخيار Include subfolders . تحديد مكان الحفظ عبر Browse . إعادة التسمية: تغيير اسم الملف لاسمه الجديد. استرجاع النسخة الاحتياطية: طريقة الاستيراد الكامل (Import) فتح القائمة File ثم Open & Export . اختيار Import and Export . تحديد الملف: Outlook Data File . تصفح واختيار الملف عبر Browse . إتمام الخطوات بالضغط على Finish . استرجاع النسخة الاحتياطية: طريقة الفتح المباشر (Open) فتح القائمة File . اختيار Open Outlook Data File . عرض الملف: يظهر في تبويب منفصل أسفل القائمة."
        },
        {
          "id": "sec76",
          "num": 76,
          "title": "76. بروتوكول آي ماب",
          "enTitle": "(IMAP)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-gear\"></i> إعداد ملف تعريف جديد</h3>\n<ul>\n<li>حذف البروفايل القديم من لوحة التحكم (<span class=\"en-term\">Control Panel</span>).</li>\n<li>إضافة بروفايل جديد واختيار الإعداد اليدوي أو آي ماب (<span class=\"en-term\">IMAP</span>).</li>\n<li>إدخال بيانات الحساب: الاسم والبريد الإلكتروني وكلمة المرور.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-server\"></i> الإعدادات المتقدمة والخوادم</h3>\n<ul>\n<li><strong>الخادم الوارد:</strong> <span class=\"en-term\">imap.gmail.com</span>.</li>\n<li><strong>الخادم الصادر:</strong> تفعيل تشفير <span class=\"en-term\">SSL</span> واختيار المنفذ <span class=\"en-term\">587</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sync\"></i> المميزات والمزامنة</h3>\n<ul>\n<li><strong>المزامنة الشاملة:</strong> تتطابق مع الموبايل والخادم وجميع الأجهزة.</li>\n<li><strong>مزامنة المجلدات:</strong> مثل البريد المزعج (السبام) والمهمات.</li>\n<li><strong>حذف الرسائل:</strong> الحذف من أوتلوك ينعكس فوراً على السيرفر.</li>\n<li><strong>نقل الرسائل:</strong> نقل رسالة للمسودة أو السبام ينعكس على السيرفر.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-box-archive\"></i> النسخ الاحتياطي <span class=\"en-term\">(Backup)</span></h3>\n<ul>\n<li>فتح الاستيراد والتصدير (<span class=\"en-term\">Open Import and Export</span>).</li>\n<li>تصدير إلى ملف (<span class=\"en-term\">Export to a file</span>).</li>\n<li>نوع الملف: أوتلوك داتا فايل (<span class=\"en-term\">Outlook Data File - PST</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "76. بروتوكول آي ماب (IMAP) البريد الإلكتروني (5) إعداد ملف تعريف جديد حذف البروفايل القديم من لوحة التحكم ( Control Panel ). إضافة بروفايل جديد واختيار الإعداد اليدوي أو آي ماب ( IMAP ). إدخال بيانات الحساب: الاسم والبريد الإلكتروني وكلمة المرور. الإعدادات المتقدمة والخوادم الخادم الوارد: imap.gmail.com . الخادم الصادر: تفعيل تشفير SSL واختيار المنفذ 587 . المميزات والمزامنة المزامنة الشاملة: تتطابق مع الموبايل والخادم وجميع الأجهزة. مزامنة المجلدات: مثل البريد المزعج (السبام) والمهمات. حذف الرسائل: الحذف من أوتلوك ينعكس فوراً على السيرفر. نقل الرسائل: نقل رسالة للمسودة أو السبام ينعكس على السيرفر. النسخ الاحتياطي (Backup) فتح الاستيراد والتصدير ( Open Import and Export ). تصدير إلى ملف ( Export to a file ). نوع الملف: أوتلوك داتا فايل ( Outlook Data File - PST )."
        }
      ],
      "challenges": [
        {
          "id": "m14_c1",
          "type": "mcq",
          "xp": 30,
          "question": "موظف يريد قراءة بريده الإلكتروني من اللابتوب والموبايل معًا بحيث تبقى الرسائل متزامنة على الجهازين والسيرفر. أي بروتوكول استقبال نختار؟",
          "options": [
            "IMAP",
            "POP3",
            "FTP",
            "DHCP"
          ],
          "answer": 0,
          "explanation": "بروتوكول IMAP يبقي الرسائل على الخادم ويزامن حالتها (مقروءة/محذوفة/مجلدات) عبر جميع الأجهزة."
        },
        {
          "id": "m14_c2",
          "type": "tf",
          "xp": 25,
          "question": "في بروتوكول POP3، يتم تنزيل الرسائل محليًا على جهاز المستخدم (مثل ملف PST في Outlook)، مما يجعل النسخ الاحتياطي الدوري ضروريًا جدًا.",
          "answer": true,
          "explanation": "صحيح! لأن POP3 غالبًا يسحب الرسائل ويحفظها محليًا على الجهاز، فأي تلف بالهارد دون Backup يعني فقدان أرشيف البريد."
        },
        {
          "id": "m14_c3",
          "type": "cmd",
          "xp": 35,
          "question": "ما اسم بروتوكول إرسال رسائل البريد الإلكتروني الصادرة؟ (أربعة حروف)",
          "placeholder": "اكتب الاختصار هنا...",
          "accepted": [
            "smtp"
          ],
          "explanation": "بروتوكول SMTP (Simple Mail Transfer Protocol) مسؤول عن إرسال البريد الإلكتروني، بينما POP3 وIMAP للاستقبال."
        }
      ]
    },
    {
      "id": "mod-15",
      "number": 15,
      "title": "مكافحة الفيروسات والحماية (Antivirus)",
      "subtitle": "مكافحة الفيروسات، إعدادات الحماية، والتعامل مع الأجهزة المصابة",
      "icon": "🦠",
      "color": "#F5CBA7",
      "lab": {
        "title": "مختبر فحص ملفات النظام بعد الإصابة",
        "prompt": "بعد إزالة فيروس من جهاز مصاب، افحص سلامة ملفات نظام ويندوز الأساسية عبر الأمر sfc /scannow.",
        "quickCmds": [
          "sfc /scannow",
          "netstat",
          "msconfig"
        ],
        "targetCmds": [
          "sfc /scannow",
          "netstat"
        ]
      },
      "lessons": [
        {
          "id": "sec77",
          "num": 77,
          "title": "77. أنظمة الحماية وبرامج مكافحة الفيروسات",
          "enTitle": "(Antivirus Systems)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-bug\"></i> مفهوم الفيروسات وأنواعها</h3>\n<ul>\n<li><strong>تعريف الفيروس:</strong> برنامج مكتوب لتنفيذ خطوات بنظام التشغيل.</li>\n<li><strong>الغرض الأساسي:</strong> إسقاط نظام التشغيل وتخريب ملفات العمل.</li>\n<li><strong>التهديدات الحديثة (2019):</strong> برامج الفدية (<span class=\"en-term\">Ransomware</span>).</li>\n<li><strong>أنواع البرمجيات الخبيثة:</strong> طروادة (<span class=\"en-term\">Trojans</span>)، برامج تجسس (<span class=\"en-term\">Spyware</span>)، برمجيات ضارة (<span class=\"en-term\">Malware</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-laptop-medical\"></i> أنواع برامج مكافحة الفيروسات</h3>\n<ul>\n<li><strong>نسخ الأفراد (<span class=\"en-term\">Standalone</span>):</strong> تثبيت مستقل عبر ملف <span class=\"en-term\">EXE</span>، تراخيص مجانية ومدفوعة، تحكم كامل للمستخدم على الجهاز، وترخيص لفرد أو عدة أفراد (عائلة).</li>\n<li><strong>نسخ الشركات (<span class=\"en-term\">Endpoint</span>):</strong> البنية الأساسية نظام سيرفر وكلاينت، التحكم المركزي عبر سيرفر الأمان (<span class=\"en-term\">Security Server</span>)، التثبيت تلقائي عبر الشبكة بإعدادات موحدة، ونطاق الاستخدام من 5 إلى 1000 جهاز.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-code-compare\"></i> مقارنة النسخ المجانية والمدفوعة للأفراد</h3>\n<ul>\n<li><strong>النسخ المجانية:</strong> وصول التحديثات متأخر قليلاً، ومستوى الأمان أقل (<span class=\"en-term\">Less secure</span>).</li>\n<li><strong>النسخ المدفوعة:</strong> فحص الأجهزة والبيانات عبر <span class=\"en-term\">USB</span>.</li>\n<li><strong>أمثلة شهيرة:</strong> كاسبرسكي (<span class=\"en-term\">Kaspersky</span>)، وأفاست (<span class=\"en-term\">Avast</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-check\"></i> إجراءات الأمان وأفضل الممارسات</h3>\n<ul>\n<li><strong>قاعدة البيانات:</strong> تحديث دوري (<span class=\"en-term\">Up-to-date</span>).</li>\n<li><strong>حماية الإعدادات:</strong> وضع كلمة مرور لبرنامج الحماية.</li>\n<li><strong>الفحص الشامل:</strong> التأكد من عمل الفحص الدوري.</li>\n<li><strong>التوصية بالبرامج:</strong> استخدام كاسبرسكي للنسخ المجانية والمدفوعة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "77. أنظمة الحماية وبرامج مكافحة الفيروسات (Antivirus Systems) مكافحة الفيروسات (1) مفهوم الفيروسات وأنواعها تعريف الفيروس: برنامج مكتوب لتنفيذ خطوات بنظام التشغيل. الغرض الأساسي: إسقاط نظام التشغيل وتخريب ملفات العمل. التهديدات الحديثة (2019): برامج الفدية ( Ransomware ). أنواع البرمجيات الخبيثة: طروادة ( Trojans )، برامج تجسس ( Spyware )، برمجيات ضارة ( Malware ). أنواع برامج مكافحة الفيروسات نسخ الأفراد ( Standalone ): تثبيت مستقل عبر ملف EXE ، تراخيص مجانية ومدفوعة، تحكم كامل للمستخدم على الجهاز، وترخيص لفرد أو عدة أفراد (عائلة). نسخ الشركات ( Endpoint ): البنية الأساسية نظام سيرفر وكلاينت، التحكم المركزي عبر سيرفر الأمان ( Security Server )، التثبيت تلقائي عبر الشبكة بإعدادات موحدة، ونطاق الاستخدام من 5 إلى 1000 جهاز. مقارنة النسخ المجانية والمدفوعة للأفراد النسخ المجانية: وصول التحديثات متأخر قليلاً، ومستوى الأمان أقل ( Less secure ). النسخ المدفوعة: فحص الأجهزة والبيانات عبر USB . أمثلة شهيرة: كاسبرسكي ( Kaspersky )، وأفاست ( Avast ). إجراءات الأمان وأفضل الممارسات قاعدة البيانات: تحديث دوري ( Up-to-date ). حماية الإعدادات: وضع كلمة مرور لبرنامج الحماية. الفحص الشامل: التأكد من عمل الفحص الدوري. التوصية بالبرامج: استخدام كاسبرسكي للنسخ المجانية والمدفوعة."
        },
        {
          "id": "sec78",
          "num": 78,
          "title": "78. إعدادات مضاد الفيروسات",
          "enTitle": "(Antivirus Settings)",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-file-waveform\"></i> التقارير والفحوصات</h3>\n<ul>\n<li><strong>تقارير قاعدة البيانات:</strong> تقرير آخر تحديث لقاعدة البيانات.</li>\n<li><strong>أنواع الفحص:</strong> فحص كامل (<span class=\"en-term\">Full Scan</span>) وفحص سريع (<span class=\"en-term\">Quick Scan</span>).</li>\n<li><strong>إدارة الأجهزة عن بعد:</strong> التحقق من الأجهزة داخل الشركة ببرامج الريموت.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-key\"></i> حماية كلمة المرور</h3>\n<ul>\n<li><strong>طريقة التفعيل من الإعدادات:</strong> <span class=\"en-term\">Set Password Protection</span>.</li>\n<li><strong>قيود الحماية:</strong> منع إيقاف تشغيل التطبيق، ومنع إزالة التطبيق.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> وحدات الحماية والفرق بين النسخ</h3>\n<ul>\n<li><strong>النسخة المجانية:</strong> تتضمن الكور فيتشرز الأساسية فقط.</li>\n<li><strong>النسخة المدفوعة:</strong> حماية هجمات الشبكة (<span class=\"en-term\">Network Attack Locker</span>)، مراقب النظام (<span class=\"en-term\">System Watcher</span>)، ومضاد فيروسات البريد الإلكتروني (<span class=\"en-term\">EM Antivirus</span>).</li>\n<li><strong>ملاحظة هامة:</strong> التحقق من تفعيل جميع الوحدات الأساسية.</li>\n</ul>\n</div>\n</div>",
          "searchText": "78. إعدادات مضاد الفيروسات (Antivirus Settings) مكافحة الفيروسات (2) التقارير والفحوصات تقارير قاعدة البيانات: تقرير آخر تحديث لقاعدة البيانات. أنواع الفحص: فحص كامل ( Full Scan ) وفحص سريع ( Quick Scan ). إدارة الأجهزة عن بعد: التحقق من الأجهزة داخل الشركة ببرامج الريموت. حماية كلمة المرور طريقة التفعيل من الإعدادات: Set Password Protection . قيود الحماية: منع إيقاف تشغيل التطبيق، ومنع إزالة التطبيق. وحدات الحماية والفرق بين النسخ النسخة المجانية: تتضمن الكور فيتشرز الأساسية فقط. النسخة المدفوعة: حماية هجمات الشبكة ( Network Attack Locker )، مراقب النظام ( System Watcher )، ومضاد فيروسات البريد الإلكتروني ( EM Antivirus ). ملاحظة هامة: التحقق من تفعيل جميع الوحدات الأساسية."
        },
        {
          "id": "sec79",
          "num": 79,
          "title": "79. التعامل مع الفيروسات وحماية الأجهزة",
          "enTitle": "(Virus Handling & Protection)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-triangle-exclamation\"></i> علامات الإصابة بالفيروسات</h3>\n<ul>\n<li>ظهور رسائل خطأ عند بدء التشغيل (<span class=\"en-term\">Errors</span>).</li>\n<li>إعادة تشغيل الجهاز بشكل متكرر.</li>\n<li>ظهور الشاشة الزرقاء (<span class=\"en-term\">Blue Screen</span>).</li>\n<li>فشل تثبيت برامج معينة.</li>\n<li>مشاكل في الاتصال بالشبكة (<span class=\"en-term\">Network</span>).</li>\n<li>ثقل وبطء شديد في الجهاز.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-brands fa-usb\"></i> التعامل مع الفلاشات والأجهزة المصابة</h3>\n<ul>\n<li>استخدام فلاشة فارغة ومخصصة فقط للأجهزة المصابة.</li>\n<li>فرمتة الفلاشة فوراً عند دخولها جهاز مصاب بالخطأ.</li>\n<li>إعادة تثبيت البرامج بعد فرمتة الفلاشة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-kit-medical\"></i> خطوات معالجة الجهاز بعد الإصابة</h3>\n<ul>\n<li><strong>أخذ نسخة احتياطية (<span class=\"en-term\">Backup</span>):</strong> نسخ احتياطي للدرايفرات، نسخ احتياطي لملفات المستخدم (<span class=\"en-term\">User Profile</span>)، ونسخ احتياطي للبريد الإلكتروني (<span class=\"en-term\">Mail</span>).</li>\n<li><strong>تثبيت النظام والحماية الجديدة:</strong> تثبيت نظام تشغيل جديد (<span class=\"en-term\">New OS</span>) ← عدم فتح أي بارتيشن بعد الويندوز مباشرة ← تثبيت برنامج مكافحة الفيروسات أولاً ← تحديث قاعدة بيانات الانتي فيروس (<span class=\"en-term\">Run Update</span>) ← تحديث نظام الويندوز لسد الثغرات.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-magnifying-glass-chart\"></i> طرق الفحص والحماية للملفات</h3>\n<ul>\n<li>الفحص الانتقائي للبارتيشنات (<span class=\"en-term\">Start Scan</span>).</li>\n<li>فحص الملفات المحملة من الإنترنت قبل تثبيتها.</li>\n<li>خيارات التعامل مع الفيروس: <span class=\"en-term\">Clean</span> أو <span class=\"en-term\">Delete</span>.</li>\n<li>تفضيل وضع الملفات التنفيذية داخل ملفات <span class=\"en-term\">ISO</span>.</li>\n</ul>\n</div>\n</div>\n<div class=\"alert alert-danger\">\n<i class=\"fa-solid fa-skull-crossbones\"></i> <strong>الوقاية من برامج الفدية (<span class=\"en-term\">Ransomware</span>):</strong><br/>\n                • النسخ الاحتياطي غير المتصل (<span class=\"en-term\">Offline Backup</span>) وجدولته كل أسبوع على هارد خارجي.<br/>\n                • عزل جهاز الكمبيوتر عن الشبكة لتجربة البرامج الجديدة، وتحديث الويندوز بالكامل قبل استخدام الكراكات.<br/>\n                • مراقبة ملفات وألعاب المستخدمين وحذفها.\n            </div>",
          "searchText": "79. التعامل مع الفيروسات وحماية الأجهزة (Virus Handling & Protection) مكافحة الفيروسات (3) علامات الإصابة بالفيروسات ظهور رسائل خطأ عند بدء التشغيل ( Errors ). إعادة تشغيل الجهاز بشكل متكرر. ظهور الشاشة الزرقاء ( Blue Screen ). فشل تثبيت برامج معينة. مشاكل في الاتصال بالشبكة ( Network ). ثقل وبطء شديد في الجهاز. التعامل مع الفلاشات والأجهزة المصابة استخدام فلاشة فارغة ومخصصة فقط للأجهزة المصابة. فرمتة الفلاشة فوراً عند دخولها جهاز مصاب بالخطأ. إعادة تثبيت البرامج بعد فرمتة الفلاشة. خطوات معالجة الجهاز بعد الإصابة أخذ نسخة احتياطية ( Backup ): نسخ احتياطي للدرايفرات، نسخ احتياطي لملفات المستخدم ( User Profile )، ونسخ احتياطي للبريد الإلكتروني ( Mail ). تثبيت النظام والحماية الجديدة: تثبيت نظام تشغيل جديد ( New OS ) ← عدم فتح أي بارتيشن بعد الويندوز مباشرة ← تثبيت برنامج مكافحة الفيروسات أولاً ← تحديث قاعدة بيانات الانتي فيروس ( Run Update ) ← تحديث نظام الويندوز لسد الثغرات. طرق الفحص والحماية للملفات الفحص الانتقائي للبارتيشنات ( Start Scan ). فحص الملفات المحملة من الإنترنت قبل تثبيتها. خيارات التعامل مع الفيروس: Clean أو Delete . تفضيل وضع الملفات التنفيذية داخل ملفات ISO . الوقاية من برامج الفدية ( Ransomware ): • النسخ الاحتياطي غير المتصل ( Offline Backup ) وجدولته كل أسبوع على هارد خارجي. • عزل جهاز الكمبيوتر عن الشبكة لتجربة البرامج الجديدة، وتحديث الويندوز بالكامل قبل استخدام الكراكات. • مراقبة ملفات وألعاب المستخدمين وحذفها."
        }
      ],
      "challenges": [
        {
          "id": "m15_c1",
          "type": "mcq",
          "xp": 30,
          "question": "تذكرة طارئة #911: اشتبهت بإصابة جهاز موظف بفيروس فدية (Ransomware) ينتشر عبر الشبكة. ما أول إجراء فوري يجب فعله؟",
          "options": [
            "عزل الجهاز فورًا عن الشبكة (فصل كابل الإيثرنت وإغلاق الواي فاي) لمنع انتشار العدوى",
            "إرسال الملفات المصابة عبر البريد لكل الموظفين",
            "إيقاف مضاد الفيروسات على السيرفر",
            "تغيير اسم الطابعة"
          ],
          "answer": 0,
          "explanation": "عزل الجهاز المصاب عن الشبكة فورًا هو خط الدفاع الأول لمنع تشفير ملفات السيرفرات والأجهزة الأخرى."
        },
        {
          "id": "m15_c2",
          "type": "tf",
          "xp": 25,
          "question": "تحديث قاعدة بيانات مضاد الفيروسات (Virus Definitions) بشكل مستمر ضروري لاكتشاف التهديدات الجديدة.",
          "answer": true,
          "explanation": "صحيح! بدون التحديث المستمر لن يتعرف برنامج الحماية على السلالات الحديثة من البرمجيات الخبيثة."
        },
        {
          "id": "m15_c3",
          "type": "mcq",
          "xp": 30,
          "question": "ما الفائدة من استخدام ميزة الحجر الصحي (Quarantine) في مضاد الفيروسات بدل الحذف الفوري أحيانًا؟",
          "options": [
            "عزل الملف المشبوه بأمان ومنعه من العمل، مع إمكانية استعادته إذا تبيّن أنه ملف عمل سليم (False Positive)",
            "تسريع اتصال الواي فاي",
            "مشاركة الملف مع جميع المستخدمين",
            "تحديث تعريف كارت الصوت"
          ],
          "answer": 0,
          "explanation": "الحجر الصحي يوقف خطر الملف المشبوه تمامًا مع حفظ حقك في استعادته إذا كان إنذارًا خاطئًا."
        }
      ]
    },
    {
      "id": "mod-16",
      "number": 16,
      "title": "تثبيت الويندوز وصيانة الأجهزة (Windows Install)",
      "subtitle": "تثبيت ويندوز 10، النسخ الاحتياطي، Rufus، إعداد ما بعد التثبيت، والقائمة النهائية",
      "icon": "💿",
      "color": "#A9CCE3",
      "lab": {
        "title": "مختبر التخرج: فحص جهاز جاهز للتسليم",
        "prompt": "أنهيت تثبيت ويندوز والتعريفات! قم بالفحص النهائي قبل تسليم الجهاز للموظف باستخدام winver وdevmgmt.msc وipconfig.",
        "quickCmds": [
          "winver",
          "devmgmt.msc",
          "ipconfig",
          "diskmgmt.msc"
        ],
        "targetCmds": [
          "winver",
          "devmgmt.msc",
          "ipconfig"
        ]
      },
      "lessons": [
        {
          "id": "sec80",
          "num": 80,
          "title": "80. خطوات تثبيت ويندوز للأجهزة",
          "enTitle": "(Windows Installation Overview)",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-clipboard-check\"></i> التحضير والفحص المسبق</h3>\n<ul>\n<li>فحص البايوس (<span class=\"en-term\">BIOS</span>).</li>\n<li>تحديد بارتيشن الهارد ديسك.</li>\n<li>التحقق من تراخيص النسخة.</li>\n<li><strong>تحديد مواصفات الويندوز:</strong> إصدار الويندوز (10 أو 8 أو 7) ومعمارية النظام (64 أو 32 بت).</li>\n<li>تجهيز فلاش ميموري بوت (<span class=\"en-term\">Boot</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-floppy-disk\"></i> النسخ الاحتياطي للبيانات</h3>\n<ul>\n<li>نسخ بيانات يوزر بروفايل (<span class=\"en-term\">User Profile</span>).</li>\n<li>نسخ البريد الإلكتروني (<span class=\"en-term\">Email</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-check\"></i> خطوات ما بعد تثبيت الويندوز</h3>\n<ul>\n<li>تثبيت الدرايفرز (<span class=\"en-term\">Drivers</span>).</li>\n<li>تثبيت برنامج الانتي فايرس (<span class=\"en-term\">Antivirus</span>).</li>\n<li>استرجاع داتا اليوزر.</li>\n<li>استرجاع الإيميل.</li>\n<li>تثبيت البرامج المطلوبة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "80. خطوات تثبيت ويندوز للأجهزة (Windows Installation Overview) تثبيت الويندوز (1) التحضير والفحص المسبق فحص البايوس ( BIOS ). تحديد بارتيشن الهارد ديسك. التحقق من تراخيص النسخة. تحديد مواصفات الويندوز: إصدار الويندوز (10 أو 8 أو 7) ومعمارية النظام (64 أو 32 بت). تجهيز فلاش ميموري بوت ( Boot ). النسخ الاحتياطي للبيانات نسخ بيانات يوزر بروفايل ( User Profile ). نسخ البريد الإلكتروني ( Email ). خطوات ما بعد تثبيت الويندوز تثبيت الدرايفرز ( Drivers ). تثبيت برنامج الانتي فايرس ( Antivirus ). استرجاع داتا اليوزر. استرجاع الإيميل. تثبيت البرامج المطلوبة."
        },
        {
          "id": "sec81",
          "num": 81,
          "title": "81. عملية أخذ النسخ الاحتياطي للويندوز",
          "enTitle": "(Windows Backup Process)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-gears\"></i> الخطوات التحضيرية على الجهاز</h3>\n<ul>\n<li><strong>التحقق من المستخدمين:</strong> معرفة حسابات أدمن وأحمد.</li>\n<li><strong>إظهار الملفات المخفية:</strong> لكشف الفيروسات والبيانات المستخبية.</li>\n<li><strong>إظهار امتدادات الملفات:</strong> لفهم أنواع الملفات بدقة.</li>\n<li>إعادة تسمية بارتيشن السي لتصبح ويندوز (<span class=\"en-term\">Windows</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-tree\"></i> إنشاء هيكل مجلد الباك أب</h3>\n<ul>\n<li>كتابة تاريخ اليوم مثل <span class=\"en-term\">6/6/2019</span>.</li>\n<li>مجلد الروت (<span class=\"en-term\">Root</span>).</li>\n<li>مجلد المستخدمين (<span class=\"en-term\">Users</span>).</li>\n<li>ملف الملاحظات النصي (<span class=\"en-term\">Note</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-hard-drive\"></i> حفظ بيانات الروت <span class=\"en-term\">(Root)</span></h3>\n<ul>\n<li>البيانات خارج اليوزر بروفايل في بارتيشن السي.</li>\n<li>الفولدرات غير المعروفة أو الغريبة.</li>\n<li><strong>مسؤولية الدعم:</strong> حفظ أي بيانات حتى لو غاب الموظف.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-users\"></i> حفظ ملفات المستخدمين <span class=\"en-term\">(Users)</span></h3>\n<ul>\n<li><strong>مجلدات الأدمن الأساسية:</strong> سطح المكتب والمستندات (<span class=\"en-term\">Desktop &amp; Documents</span>)، التنزيلات والمفضلات (<span class=\"en-term\">Downloads &amp; Favorites</span>)، الصور والموسيقى و <span class=\"en-term\">OneDrive</span>، وكائنات ثلاثية الأبعاد (<span class=\"en-term\">3D Objects</span>).</li>\n<li><strong>حفظ البريد الإلكتروني (<span class=\"en-term\">Outlook</span>):</strong> البحث عن ملفات <span class=\"en-term\">PST</span> في المستندات، تصدير البريد باستخدام <span class=\"en-term\">Import and Export</span>، وتحديد اسم المستخدم وحفظ الملف بالباك أب.</li>\n</ul>\n</div>\n</div>",
          "searchText": "81. عملية أخذ النسخ الاحتياطي للويندوز (Windows Backup Process) تثبيت الويندوز (2) الخطوات التحضيرية على الجهاز التحقق من المستخدمين: معرفة حسابات أدمن وأحمد. إظهار الملفات المخفية: لكشف الفيروسات والبيانات المستخبية. إظهار امتدادات الملفات: لفهم أنواع الملفات بدقة. إعادة تسمية بارتيشن السي لتصبح ويندوز ( Windows ). إنشاء هيكل مجلد الباك أب كتابة تاريخ اليوم مثل 6/6/2019 . مجلد الروت ( Root ). مجلد المستخدمين ( Users ). ملف الملاحظات النصي ( Note ). حفظ بيانات الروت (Root) البيانات خارج اليوزر بروفايل في بارتيشن السي. الفولدرات غير المعروفة أو الغريبة. مسؤولية الدعم: حفظ أي بيانات حتى لو غاب الموظف. حفظ ملفات المستخدمين (Users) مجلدات الأدمن الأساسية: سطح المكتب والمستندات ( Desktop & Documents )، التنزيلات والمفضلات ( Downloads & Favorites )، الصور والموسيقى و OneDrive ، وكائنات ثلاثية الأبعاد ( 3D Objects ). حفظ البريد الإلكتروني ( Outlook ): البحث عن ملفات PST في المستندات، تصدير البريد باستخدام Import and Export ، وتحديد اسم المستخدم وحفظ الملف بالباك أب."
        },
        {
          "id": "sec82",
          "num": 82,
          "title": "82. خطوات تثبيت ويندوز وإعداد الجهاز",
          "enTitle": "(Pre-Install & OS Selection)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-folder-open\"></i> الخطوات التمهيدية قبل التثبيت</h3>\n<ul>\n<li><strong>التعامل مع ملفات المستخدمين:</strong> إظهار الملفات المخفية وعرض الامتدادات، نسخ ملفات اليوزرز مثل أحمد ومنتصر والأدمن، ونقل البيانات الاحتياطية إلى القرص <span class=\"en-term\">D</span>.</li>\n<li><strong>التحقق من البريد الإلكتروني:</strong> سؤال المستخدم عن استخدام برنامج أوتلوك (<span class=\"en-term\">Outlook</span>)، والاحتفاظ بنسخة احتياطية بصيغة <span class=\"en-term\">PST</span> إذا وجد بريد.</li>\n<li><strong>فحص مجلد الروت للقرص <span class=\"en-term\">C</span>:</strong> تخطي الملفات التالفة (<span class=\"en-term\">Corrupted</span>)، والتأكد من خلو الروت من أي بيانات هامة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-microchip\"></i> تحديد إصدار ونوع الويندوز المناسب</h3>\n<ul>\n<li><strong>التحقق من توافق الدرايفرز:</strong> الدخول على موقع <span class=\"en-term\">Dell Drivers</span>، التحقق من موديل الجهاز مثل <span class=\"en-term\">Latitude 6420</span>، ومعرفة أقصى ويندوز مدعوم مثل ويندوز 8 للأنظمة القديمة.</li>\n<li><strong>التحقق من حجم الرامات (<span class=\"en-term\">RAM</span>):</strong> الرامات حتى 4 جيجا: ويندوز 32 بت؛ الرامات أكثر من 4 جيجا: ويندوز 64 بت؛ دعم الأنوية: دعم 64 بت لكل التعريفات والتطبيقات الحديثة؛ متطلبات التدريب: استخدام 64 بت للتدريب حتى لو الرامات 2 جيجا.</li>\n</ul>\n</div>\n</div>",
          "searchText": "82. خطوات تثبيت ويندوز وإعداد الجهاز (Pre-Install & OS Selection) تثبيت الويندوز (3) الخطوات التمهيدية قبل التثبيت التعامل مع ملفات المستخدمين: إظهار الملفات المخفية وعرض الامتدادات، نسخ ملفات اليوزرز مثل أحمد ومنتصر والأدمن، ونقل البيانات الاحتياطية إلى القرص D . التحقق من البريد الإلكتروني: سؤال المستخدم عن استخدام برنامج أوتلوك ( Outlook )، والاحتفاظ بنسخة احتياطية بصيغة PST إذا وجد بريد. فحص مجلد الروت للقرص C : تخطي الملفات التالفة ( Corrupted )، والتأكد من خلو الروت من أي بيانات هامة. تحديد إصدار ونوع الويندوز المناسب التحقق من توافق الدرايفرز: الدخول على موقع Dell Drivers ، التحقق من موديل الجهاز مثل Latitude 6420 ، ومعرفة أقصى ويندوز مدعوم مثل ويندوز 8 للأنظمة القديمة. التحقق من حجم الرامات ( RAM ): الرامات حتى 4 جيجا: ويندوز 32 بت؛ الرامات أكثر من 4 جيجا: ويندوز 64 بت؛ دعم الأنوية: دعم 64 بت لكل التعريفات والتطبيقات الحديثة؛ متطلبات التدريب: استخدام 64 بت للتدريب حتى لو الرامات 2 جيجا."
        },
        {
          "id": "sec83",
          "num": 83,
          "title": "83. التراخيص والبايوس وأنماط التقسيم",
          "enTitle": "(Licenses, BIOS & Partition Style)",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-certificate\"></i> إدارة تراخيص السوفت وير</h3>\n<ul>\n<li><strong>مصادر الترخيص:</strong> الميل الإلكتروني أو السي دي.</li>\n<li><strong>مكان السيريال:</strong> كارت صغير أو الكرتونة.</li>\n<li><strong>فقدان السيريال:</strong> التواصل مع الشركة وطلب استعادة الترخيص.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-microchip\"></i> فحص إعدادات البايوس <span class=\"en-term\">(BIOS)</span></h3>\n<ul>\n<li><strong>أنواع البايوس:</strong> <span class=\"en-term\">UEFI</span> أو بايوس عادي (<span class=\"en-term\">Legacy</span>).</li>\n<li><strong>التوافق:</strong> ربط نوع البايوس بنمط تقسيم الهارد ديسك.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-hard-drive\"></i> أنماط تقسيم الهارد <span class=\"en-term\">(Partition Style)</span></h3>\n<ul>\n<li><strong>نمط <span class=\"en-term\">MBR</span>:</strong> متوافق مع البايوس العادي (<span class=\"en-term\">Legacy</span>).</li>\n<li><strong>نمط <span class=\"en-term\">GPT</span>:</strong> متوافق مع نظام <span class=\"en-term\">UEFI</span> الحديث.</li>\n<li><strong>طريقة التحقق:</strong> كليك يمين على ديسك زيرو واختيار بروبرتيز.</li>\n</ul>\n</div>\n</div>",
          "searchText": "83. التراخيص والبايوس وأنماط التقسيم (Licenses, BIOS & Partition Style) تثبيت الويندوز (4) إدارة تراخيص السوفت وير مصادر الترخيص: الميل الإلكتروني أو السي دي. مكان السيريال: كارت صغير أو الكرتونة. فقدان السيريال: التواصل مع الشركة وطلب استعادة الترخيص. فحص إعدادات البايوس (BIOS) أنواع البايوس: UEFI أو بايوس عادي ( Legacy ). التوافق: ربط نوع البايوس بنمط تقسيم الهارد ديسك. أنماط تقسيم الهارد (Partition Style) نمط MBR : متوافق مع البايوس العادي ( Legacy ). نمط GPT : متوافق مع نظام UEFI الحديث. طريقة التحقق: كليك يمين على ديسك زيرو واختيار بروبرتيز."
        },
        {
          "id": "sec84",
          "num": 84,
          "title": "84. إنشاء فلاش ميموري بوت لتثبيت ويندوز",
          "enTitle": "(Bootable USB - Rufus)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-toolbox\"></i> الأدوات والمكونات المطلوبة</h3>\n<ul>\n<li><strong>فلاش ميموري (<span class=\"en-term\">USB</span>):</strong> المساحة لا تقل عن 8 جيجا.</li>\n<li><strong>أداة <span class=\"en-term\">Rufus</span>:</strong> برنامج مجاني بحجم لا يتعدى 1 ميجا.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-list-ol\"></i> خطوات التحضير والتثبيت</h3>\n<ul>\n<li>توصيل الفلاش ميموري بالجهاز.</li>\n<li>تحميل وفتح أداة <span class=\"en-term\">Rufus</span> من موقع <span class=\"en-term\">rufus</span>.</li>\n<li>اختيار ملف نظام التشغيل (<span class=\"en-term\">ISO</span>) مثل ويندوز 10.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> خيارات التقسيم والتوافق</h3>\n<ul>\n<li><strong>نمط التقسيم:</strong> <span class=\"en-term\">GPT</span> أو <span class=\"en-term\">MBR</span>.</li>\n<li><strong>التوافق:</strong> <span class=\"en-term\">UEFI</span> أو البايوس (<span class=\"en-term\">BIOS</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-circle-check\"></i> بدء وإنهاء العملية</h3>\n<ul>\n<li><strong>بدء العملية:</strong> الضغط على زر <span class=\"en-term\">Start</span>.</li>\n<li><strong>اكتمال العملية:</strong> الوصول إلى 100% لتصبح الفلاشة جاهزة.</li>\n</ul>\n</div>\n</div>",
          "searchText": "84. إنشاء فلاش ميموري بوت لتثبيت ويندوز (Bootable USB - Rufus) تثبيت الويندوز (5) الأدوات والمكونات المطلوبة فلاش ميموري ( USB ): المساحة لا تقل عن 8 جيجا. أداة Rufus : برنامج مجاني بحجم لا يتعدى 1 ميجا. خطوات التحضير والتثبيت توصيل الفلاش ميموري بالجهاز. تحميل وفتح أداة Rufus من موقع rufus . اختيار ملف نظام التشغيل ( ISO ) مثل ويندوز 10. خيارات التقسيم والتوافق نمط التقسيم: GPT أو MBR . التوافق: UEFI أو البايوس ( BIOS ). بدء وإنهاء العملية بدء العملية: الضغط على زر Start . اكتمال العملية: الوصول إلى 100% لتصبح الفلاشة جاهزة."
        },
        {
          "id": "sec85",
          "num": 85,
          "title": "85. خطوات تثبيت ويندوز 10",
          "enTitle": "(Installing Windows 10)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-power-off\"></i> التحضير وبدء التثبيت</h3>\n<ul>\n<li>إيقاف التشغيل وأخذ النسخة الاحتياطية.</li>\n<li>تعديل إعدادات الجهاز الافتراضي (<span class=\"en-term\">Edit Virtual Machine</span>).</li>\n<li>الإقلاع عبر محرك الأقراص الافتراضي (<span class=\"en-term\">UEFI Virtual CD-ROM</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-brands fa-windows\"></i> إصدارات ويندوز وإعدادات التثبيت</h3>\n<ul>\n<li>إصدار ويندوز 10 برو (<span class=\"en-term\">Windows 10 Pro</span>).</li>\n<li><strong>إصدارات حرف <span class=\"en-term\">N</span>:</strong> خالية من مشغلات الميديا والألعاب.</li>\n<li>الموافقة على شروط الاستخدام (<span class=\"en-term\">I accept</span>).</li>\n<li><strong>نوع التثبيت:</strong> مخصص (<span class=\"en-term\">Custom</span>) لتجنب مجلد <span class=\"en-term\">Windows.old</span>.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-hard-drive\"></i> إدارة الأقراص والتقسيم</h3>\n<ul>\n<li>تسمية وحدة التخزين مسبقاً (مثل <span class=\"en-term\">Windows</span>) لتحديد قسم <span class=\"en-term\">C</span> بدقة.</li>\n<li>حذف أقسام الاسترداد القديمة ونظام <span class=\"en-term\">UEFI</span>.</li>\n<li>إنشاء قسم جديد (<span class=\"en-term\">New</span>) لإنشاء أقسام البوت تلقائياً.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-sliders\"></i> الإعدادات الأولية بعد التثبيت</h3>\n<ul>\n<li>اختيار البلد.</li>\n<li><strong>لغة لوحة المفاتيح:</strong> <span class=\"en-term\">US</span>.</li>\n<li><strong>نوع الاستخدام:</strong> شخصي أو للمؤسسات (<span class=\"en-term\">Organization</span>).</li>\n<li>إجابات الأمان لاستعادة كلمة المرور.</li>\n<li>الانضمام إلى النطاق (<span class=\"en-term\">Join Domain</span>) وإنشاء حساب المستخدم.</li>\n</ul>\n</div>\n</div>",
          "searchText": "85. خطوات تثبيت ويندوز 10 (Installing Windows 10) تثبيت الويندوز (6) التحضير وبدء التثبيت إيقاف التشغيل وأخذ النسخة الاحتياطية. تعديل إعدادات الجهاز الافتراضي ( Edit Virtual Machine ). الإقلاع عبر محرك الأقراص الافتراضي ( UEFI Virtual CD-ROM ). إصدارات ويندوز وإعدادات التثبيت إصدار ويندوز 10 برو ( Windows 10 Pro ). إصدارات حرف N : خالية من مشغلات الميديا والألعاب. الموافقة على شروط الاستخدام ( I accept ). نوع التثبيت: مخصص ( Custom ) لتجنب مجلد Windows.old . إدارة الأقراص والتقسيم تسمية وحدة التخزين مسبقاً (مثل Windows ) لتحديد قسم C بدقة. حذف أقسام الاسترداد القديمة ونظام UEFI . إنشاء قسم جديد ( New ) لإنشاء أقسام البوت تلقائياً. الإعدادات الأولية بعد التثبيت اختيار البلد. لغة لوحة المفاتيح: US . نوع الاستخدام: شخصي أو للمؤسسات ( Organization ). إجابات الأمان لاستعادة كلمة المرور. الانضمام إلى النطاق ( Join Domain ) وإنشاء حساب المستخدم."
        },
        {
          "id": "sec86",
          "num": 86,
          "title": "86. خطوات ما بعد تثبيت الويندوز",
          "enTitle": "(Post-Install Steps)",
          "html": "<div class=\"grid-3\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-plug\"></i> تثبيت التعريفات <span class=\"en-term\">(Drivers)</span></h3>\n<ul>\n<li>تحديد نوع الجهاز أو السيريال (مثل <span class=\"en-term\">Latitude</span>).</li>\n<li>تحميل تعريفات نواة ويندوز 10 <span class=\"en-term\">64-bit</span> المناسبة.</li>\n<li>تثبيت التعريفات تدريجياً بصيغة <span class=\"en-term\">EXE</span>.</li>\n<li>التحقق من خلو مدير الأجهزة (<span class=\"en-term\">Device Manager</span>) من المشاكل.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-virus\"></i> تثبيت مضاد الفيروسات <span class=\"en-term\">(Antivirus)</span></h3>\n<ul>\n<li>البحث عن برنامج كاسبرسكي المجاني (<span class=\"en-term\">Kaspersky Free</span>).</li>\n<li>تنزيل النسخة باللغة الإنجليزية.</li>\n<li>التحقق من حالة الترخيص وتجديدها (<span class=\"en-term\">Renew</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-magnifying-glass-chart\"></i> الفحص والأمان <span class=\"en-term\">(Security &amp; Scanning)</span></h3>\n<ul>\n<li>تحديث قاعدة البيانات (<span class=\"en-term\">Database Update</span>).</li>\n<li>فحص جميع البارتشنات ضد الفيروسات (<span class=\"en-term\">Scan for viruses</span>).</li>\n<li>تجنب الكراكات نهائياً بسبب مخاطر برامج الفدية (<span class=\"en-term\">Ransomware</span>).</li>\n<li>تحليل الملفات المصابة وحذفها.</li>\n<li>إعادة تشغيل الكمبيوتر (<span class=\"en-term\">Restart</span>).</li>\n</ul>\n</div>\n</div>",
          "searchText": "86. خطوات ما بعد تثبيت الويندوز (Post-Install Steps) تثبيت الويندوز (7) تثبيت التعريفات (Drivers) تحديد نوع الجهاز أو السيريال (مثل Latitude ). تحميل تعريفات نواة ويندوز 10 64-bit المناسبة. تثبيت التعريفات تدريجياً بصيغة EXE . التحقق من خلو مدير الأجهزة ( Device Manager ) من المشاكل. تثبيت مضاد الفيروسات (Antivirus) البحث عن برنامج كاسبرسكي المجاني ( Kaspersky Free ). تنزيل النسخة باللغة الإنجليزية. التحقق من حالة الترخيص وتجديدها ( Renew ). الفحص والأمان (Security & Scanning) تحديث قاعدة البيانات ( Database Update ). فحص جميع البارتشنات ضد الفيروسات ( Scan for viruses ). تجنب الكراكات نهائياً بسبب مخاطر برامج الفدية ( Ransomware ). تحليل الملفات المصابة وحذفها. إعادة تشغيل الكمبيوتر ( Restart )."
        },
        {
          "id": "sec87",
          "num": 87,
          "title": "87. إعداد ويندوز واستعادة بيانات المستخدمين",
          "enTitle": "(Setup & Data Restore)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-user-shield\"></i> إدارة المستخدمين والصلاحيات</h3>\n<ul>\n<li><strong>تفعيل حساب الأدمن:</strong> حساب <span class=\"en-term\">Built-in: Administrator</span> بصلاحيات تحكم كامل؛ الخطوات: كليك يمين ثم <span class=\"en-term\">Manage</span> ثم تفعيل الحساب.</li>\n<li><strong>إنشاء مستخدم جديد:</strong> اسم المستخدم: أحمد، نوع الحساب: مستخدم عادي غير مسؤول، كلمة المرور: بدون كلمة مرور مؤقتاً.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-link\"></i> أدوات الربط والمشاركة <span class=\"en-term\">(VMware Tools)</span></h3>\n<ul>\n<li><strong>أهمية أدوات <span class=\"en-term\">VMware</span>:</strong> تعريف كارت الفيجا والشاشة، نسخ ولصق النصوص (<span class=\"en-term\">Clipboard</span>)، وتسهيل نقل الملفات.</li>\n<li><strong>إعداد المجلد المشترك (<span class=\"en-term\">Shared Folder</span>):</strong> الربط بين الجهاز الحقيقي والوهمي عبر المسار <span class=\"en-term\">Map Network Drive</span> للوصول لملفات التثبيت والنسخ الاحتياطي.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-file-word\"></i> تثبيت البرامج <span class=\"en-term\">(Office 2013)</span></h3>\n<ul>\n<li>تشغيل ملف التثبيت <span class=\"en-term\">Install</span>.</li>\n<li>الابتعاد التام عن استخدام الكراكات.</li>\n<li>التعامل التجريبي (<span class=\"en-term\">Trial</span>) عند الحاجة.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-clock-rotate-left\"></i> استعادة بيانات المستخدمين <span class=\"en-term\">(Backup and Restore)</span></h3>\n<ul>\n<li><strong>استعادة ملفات مستخدم منتصر:</strong> من مجلد <span class=\"en-term\">Backup</span> استعادة سطح المكتب والمستندات بطريقة النسخ واللصق مع الاستبدال.</li>\n<li><strong>استعادة ملفات حساب الأدمن:</strong> إنشاء بروفايل الأدمن الجديد بتسجيل الدخول، ونقل ملفات البيانات إلى مسار المستخدم.</li>\n<li><strong>إعداد البريد الإلكتروني (<span class=\"en-term\">Outlook</span>):</strong> الإعداد يدوياً (<span class=\"en-term\">Manual Setup</span>)، بروتوكولات <span class=\"en-term\">IMAP</span> أو <span class=\"en-term\">POP3</span>، وفتح أو استيراد ملفات الأرشيف القديمة <span class=\"en-term\">PST</span>.</li>\n</ul>\n</div>\n</div>",
          "searchText": "87. إعداد ويندوز واستعادة بيانات المستخدمين (Setup & Data Restore) تثبيت الويندوز (8) إدارة المستخدمين والصلاحيات تفعيل حساب الأدمن: حساب Built-in: Administrator بصلاحيات تحكم كامل؛ الخطوات: كليك يمين ثم Manage ثم تفعيل الحساب. إنشاء مستخدم جديد: اسم المستخدم: أحمد، نوع الحساب: مستخدم عادي غير مسؤول، كلمة المرور: بدون كلمة مرور مؤقتاً. أدوات الربط والمشاركة (VMware Tools) أهمية أدوات VMware : تعريف كارت الفيجا والشاشة، نسخ ولصق النصوص ( Clipboard )، وتسهيل نقل الملفات. إعداد المجلد المشترك ( Shared Folder ): الربط بين الجهاز الحقيقي والوهمي عبر المسار Map Network Drive للوصول لملفات التثبيت والنسخ الاحتياطي. تثبيت البرامج (Office 2013) تشغيل ملف التثبيت Install . الابتعاد التام عن استخدام الكراكات. التعامل التجريبي ( Trial ) عند الحاجة. استعادة بيانات المستخدمين (Backup and Restore) استعادة ملفات مستخدم منتصر: من مجلد Backup استعادة سطح المكتب والمستندات بطريقة النسخ واللصق مع الاستبدال. استعادة ملفات حساب الأدمن: إنشاء بروفايل الأدمن الجديد بتسجيل الدخول، ونقل ملفات البيانات إلى مسار المستخدم. إعداد البريد الإلكتروني ( Outlook ): الإعداد يدوياً ( Manual Setup )، بروتوكولات IMAP أو POP3 ، وفتح أو استيراد ملفات الأرشيف القديمة PST ."
        },
        {
          "id": "sec88",
          "num": 88,
          "title": "88. القائمة النهائية لتثبيت ويندوز وصيانة الأجهزة",
          "enTitle": "(Checklist)",
          "html": "<div class=\"grid-2\">\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-shield-halved\"></i> التحضير والتأمين المسبق</h3>\n<ul>\n<li>نسخ احتياطي لبيانات المستخدم.</li>\n<li>نسخ احتياطي للترخيص.</li>\n<li>تحميل التعريفات اللازمة.</li>\n<li>فحص تقسيم القرص الصلب (<span class=\"en-term\">Partition Schema</span>).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-brands fa-windows\"></i> خطوات التثبيت والتجهيز</h3>\n<ul>\n<li>تحديد نوع إصدار الويندوز.</li>\n<li>إنشاء ويندوز على الفلاش ميموري.</li>\n<li>تثبيت نظام التشغيل ويندوز.</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-screwdriver-wrench\"></i> التجهيز بعد التثبيت</h3>\n<ul>\n<li>تثبيت التعريفات.</li>\n<li>تثبيت برنامج مضاد الفيروسات.</li>\n<li>استعادة بيانات المستخدم.</li>\n<li>استعادة حساب البريد الإلكتروني.</li>\n<li>تثبيت البرامج المطلوبة (مثل تثبيت حزمة أوفيس).</li>\n</ul>\n</div>\n<div class=\"sub-box\">\n<h3><i class=\"fa-solid fa-check-double\"></i> قائمة المهام الأساسية <span class=\"en-term\">(Checklist)</span></h3>\n<ul>\n<li>حماية البيانات من الفقدان.</li>\n<li>معيار ثابت لأجهزة الموظفين.</li>\n</ul>\n</div>\n</div>",
          "searchText": "88. القائمة النهائية لتثبيت ويندوز وصيانة الأجهزة (Checklist) تثبيت الويندوز (9) التحضير والتأمين المسبق نسخ احتياطي لبيانات المستخدم. نسخ احتياطي للترخيص. تحميل التعريفات اللازمة. فحص تقسيم القرص الصلب ( Partition Schema ). خطوات التثبيت والتجهيز تحديد نوع إصدار الويندوز. إنشاء ويندوز على الفلاش ميموري. تثبيت نظام التشغيل ويندوز. التجهيز بعد التثبيت تثبيت التعريفات. تثبيت برنامج مضاد الفيروسات. استعادة بيانات المستخدم. استعادة حساب البريد الإلكتروني. تثبيت البرامج المطلوبة (مثل تثبيت حزمة أوفيس). قائمة المهام الأساسية (Checklist) حماية البيانات من الفقدان. معيار ثابت لأجهزة الموظفين."
        }
      ],
      "challenges": [
        {
          "id": "m16_c1",
          "type": "cmd",
          "xp": 35,
          "question": "ما اسم الأداة الشهيرة المذكورة في الكورس لحرق ملف ISO للويندوز على فلاش ميموري قابلة للإقلاع (Bootable USB)؟",
          "placeholder": "اكتب اسم الأداة...",
          "accepted": [
            "rufus"
          ],
          "explanation": "أداة Rufus هي الأشهر والأسرع لإنشاء فلاشة إقلاع (Bootable USB) وتحديد نمط التقسيم المناسب (GPT لـ UEFI أو MBR لـ Legacy)."
        },
        {
          "id": "m16_c2",
          "type": "mcq",
          "xp": 30,
          "question": "ما الخطوة الأولى الإلزامية قبل البدء في فورمات وتثبيت نسخة ويندوز جديدة لجهاز موظف؟",
          "options": [
            "أخذ نسخة احتياطية كاملة (Backup) لبيانات الموظف والتحقق من وجودها",
            "حذف جميع الأقسام فورًا دون سؤال",
            "فصل الشاشة عن الجهاز",
            "تثبيت الألعاب أولًا"
          ],
          "answer": 0,
          "explanation": "التحقق من النسخة الاحتياطية (Backup) قبل الفورمات يحمي الشركة والموظف من فقدان بيانات لا يمكن تعويضها."
        },
        {
          "id": "m16_c3",
          "type": "mcq",
          "xp": 40,
          "question": "بعد انتهاء تثبيت ويندوز 10 بنجاح، أي قائمة تمثل خطوات ما بعد التثبيت الصحيحة قبل تسليم الجهاز؟",
          "options": [
            "تثبيت التعريفات، تفعيل الويندوز والتحديثات، تثبيت البرامج الأساسية ومضاد الفيروسات، ضم الجهاز للدومين، واستعادة بيانات المستخدم",
            "تسليم الجهاز مباشرة دون تعريفات أو برامج أو شبكة",
            "حذف مجلد Windows لتوفير المساحة",
            "إلغاء تعريف كارت الشبكة"
          ],
          "answer": 0,
          "explanation": "هذه القائمة النهائية (Checklist) تضمن استلام الموظف جهازًا جاهزًا للعمل وآمنًا ومرتبطًا بشبكة الشركة بالكامل."
        }
      ]
    }
  ],
  "achievements": [
    {
      "id": "first_lesson",
      "icon": "📘",
      "title": "أول خطوة في الدعم",
      "desc": "أتممت قراءة أول درس في الأكاديمية"
    },
    {
      "id": "first_ticket",
      "icon": "🎫",
      "title": "أول تذكرة محلولة",
      "desc": "نجحت في حل أول تحدٍ عملي"
    },
    {
      "id": "cmd_hero",
      "icon": "💻",
      "title": "بطل موجه الأوامر",
      "desc": "نفّذت 5 أوامر حقيقية داخل محاكي CMD"
    },
    {
      "id": "mod_first",
      "icon": "🏆",
      "title": "إنجاز أول محور",
      "desc": "أكملت جميع تحديات محور كامل"
    },
    {
      "id": "lessons_20",
      "icon": "📚",
      "title": "قارئ متفوق",
      "desc": "أتممت قراءة 20 درسًا من الكورس"
    },
    {
      "id": "network_pro",
      "icon": "🌐",
      "title": "خبير الشبكات",
      "desc": "أتممت تحديات محور الشبكات أو الـ IP"
    },
    {
      "id": "domain_master",
      "icon": "🏢",
      "title": "مدير الدومين",
      "desc": "أتممت تحديات محور الدومين والـ DHCP"
    },
    {
      "id": "xp_500",
      "icon": "⚡",
      "title": "طاقة 500 XP",
      "desc": "وصلت إلى 500 نقطة خبرة أو أكثر"
    },
    {
      "id": "halfway",
      "icon": "🚀",
      "title": "منتصف الطريق",
      "desc": "أتممت 8 محاور من أصل 16 محورًا"
    },
    {
      "id": "graduate",
      "icon": "🎓",
      "title": "مهندس IT Help Desk معتمد",
      "desc": "أكملت جميع الـ 16 محورًا وتأهلت للشهادة"
    }
  ],
  "ranks": [
    {
      "minXp": 0,
      "title": "متدرب دعم فني",
      "level": 1,
      "badge": "🌱"
    },
    {
      "minXp": 250,
      "title": "فني دعم مبتدئ",
      "level": 2,
      "badge": "🔧"
    },
    {
      "minXp": 600,
      "title": "مهندس Help Desk",
      "level": 3,
      "badge": "🎧"
    },
    {
      "minXp": 1100,
      "title": "أخصائي شبكات وأنظمة",
      "level": 4,
      "badge": "🌐"
    },
    {
      "minXp": 1700,
      "title": "خبير بنية تحتية",
      "level": 5,
      "badge": "🛡️"
    },
    {
      "minXp": 2300,
      "title": "مدير دعم فني معتمد",
      "level": 6,
      "badge": "👑"
    }
  ]
};
