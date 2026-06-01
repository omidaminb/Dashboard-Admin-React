import { http, HttpResponse, delay } from "msw";
import courseImages from "../helper/image";
import { v4 as uuidv4 } from "uuid";

const STORAGE_KEY = "fake_users_db";
const TOKENS_STORAGE_KEY = "valid_tokens_db";
const COURSES_STORAGE_KEY = "fake_courses_db";

let users = [];

// تابع کمکی برای تولید UUID
const generateUUID = () => {
  return uuidv4();
};

// ذخیره شناسه‌های سه دوره اول برای محافظت از حذف و ویرایش
let protectedCourseIds = [];

const loadUsersFromStorage = () => {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored) {
    const data = JSON.parse(stored);
    users = data.users;
  } else {
    users = [
      {
        id: generateUUID(),
        email: "admin@test.com",
        password: "1234",
        name: "Admin User",
        mobile: "09120000000",
      },
    ];
  }
};

const saveUsersToStorage = () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({
      users: users,
    }),
  );
};

loadUsersFromStorage();

// ========== توابع کمکی برای احراز هویت ==========

const validTokens = new Map();

const loadTokensFromStorage = () => {
  const stored = localStorage.getItem(TOKENS_STORAGE_KEY);
  if (stored) {
    const tokensArray = JSON.parse(stored);
    tokensArray.forEach(([key, value]) => {
      validTokens.set(key, value);
    });
  }
};

const saveTokensToStorage = () => {
  const tokensArray = Array.from(validTokens.entries());
  localStorage.setItem(TOKENS_STORAGE_KEY, JSON.stringify(tokensArray));
};

loadTokensFromStorage();

const extractToken = (request) => {
  const authHeader = request.headers.get("Authorization");
  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return null;
  }
  return authHeader.split(" ")[1];
};

const validateToken = (request) => {
  const token = extractToken(request);
  if (!token || !validTokens.has(token)) {
    return null;
  }
  return validTokens.get(token);
};

// ========== دیتا و توابع دوره‌ها ==========

const initialCourses = [
  {
    id: generateUUID(),
    title: "دوره جامع React",
    level: 3,
    description:
      "آموزش کامل React از صفر تا صد شامل مبانی React، کار با کامپوننت‌های تابعی و کلاسی، مدیریت state با useState و useReducer، context API برای مدیریت وضعیت سراسری، روتینگ با React Router، connect به backend با axios و fetch، آشنایی عملی با Redux و Redux Toolkit، مباحث پیشرفته‌ای مثل memo، useCallback، useMemo، custom hooks، تست کامپوننت‌ها با React Testing Library، همچنین پروژه‌های عملی مانند ساخت فروشگاه آنلاین، داشبورد مدیریتی و اپلیکیشن Todo با backend شبیه‌سازی‌شده تا بتوانید پس از دوره مستقیماً وارد بازار کار شوید.",
    duration: "۴۵ ساعت",
    chaptersCount: 18,
    topicsCount: 120,
    reviewsCount: 234,
    averageRating: 4.7,
    popularity: 95,
    image: courseImages[1],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "دوره کامل Python",
    level: 1,
    description:
      "آموزش برنامه‌نویسی پایتون از پایه شامل متغیرها، حلقه‌ها، شرط‌ها، توابع، لیست‌ها، دیکشنری‌ها، کار با فایل‌ها، مدیریت خطاها، برنامه‌نویسی شی‌گرا (کلاس و آبجکت)، ماژول‌ها و پکیج‌ها، آشنایی با کتابخانه‌های پرکاربرد مانند datetime، os، json، همچنین پروژه‌های عملی مثل ساخت ماشین حساب، مدیریت مخاطبین، بازی سنگ کاغذ قیچی، و یک پروژه نهایی فروشگاه ساده با ذخیره‌سازی در فایل. تمام تمرین‌ها به صورت گام به گام حل می‌شوند تا بتوانید پس از دوره به راحتی وارد حوزه داده‌کاوی یا وب شوید.",
    duration: "۴۰ ساعت",
    chaptersCount: 15,
    topicsCount: 95,
    reviewsCount: 312,
    averageRating: 4.8,
    popularity: 98,
    image: courseImages[2],
    category: "backend",
  },
  {
    id: generateUUID(),
    title: "دوره Vue.js پیشرفته",
    level: 3,
    description:
      "آموزش Vue 3 به صورت پیشرفته شامل Composition API در مقابل Options API، مدیریت وضعیت با Pinia (جانشین Vuex)، روتینگ با Vue Router، ساخت کامپوننت‌های داینامیک، دسترسی به DOM با refها، استفاده از teleport، suspense، directives سفارشی، ترکیب توابع reusable (composables)، ارتباط با API با axios، فرم‌ها و اعتبارسنجی، همچنین ساخت یک پروژه فروشگاهی کامل با سبد خرید، صفحه محصولات، احراز هویت و پردازش سفارشات، همراه با بهینه‌سازی و تست کامپوننت‌ها.",
    duration: "۳۵ ساعت",
    chaptersCount: 14,
    topicsCount: 85,
    reviewsCount: 156,
    averageRating: 4.5,
    popularity: 82,
    image: courseImages[3],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "آموزش Bootstrap 5",
    level: 1,
    description:
      "طراحی وبسایت واکنش‌گرا با Bootstrap 5 از صفر شامل آموزش کامل grid system و ردیف‌ها و ستون‌ها، استفاده از کامپوننت‌های آماده مانند نوار ناوبری، کارت، دکمه، مودال، اسلایدر، تب‌ها، آکاردئون، فرم‌ها و اعتبارسنجی، ابزارهای کاربردی (utilities) برای فاصله‌گذاری، رنگ‌ها، تایپوگرافی، همچنین سفارشی‌سازی با CSS سفارشی، تم‌های روشن و تیره، بهینه‌سازی برای دستگاه‌های مختلف، و در نهایت ساخت یک پروژه وبسایت شرکتی کامل و واکنش‌گرا.",
    duration: "۲۰ ساعت",
    chaptersCount: 10,
    topicsCount: 60,
    reviewsCount: 189,
    averageRating: 4.6,
    popularity: 88,
    image: courseImages[4],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "دوره تخصصی Node.js",
    level: 2,
    description:
      "ساخت REST API حرفه‌ای با Express.js از مبتدی تا پیشرفته شامل آشنایی با ماژول‌های داخلی Node (fs، path، http، os)، کار با Express و middlewareها، روتینگ و کنترلرها، اتصال به پایگاه داده MongoDB با Mongoose، طراحی اسکیما و مدل‌ها، اعتبارسنجی و احراز هویت با JWT و bcrypt، محافظت از مسیرها، مدیریت نقش‌های کاربری، معماری MVC و لایه‌بندی پروژه، آپلود فایل، لاگ‌گیری، مدیریت خطاها، همچنین استقرار روی هاست و استفاده از محیط‌های متغیر.",
    duration: "۵۰ ساعت",
    chaptersCount: 20,
    topicsCount: 130,
    reviewsCount: 267,
    averageRating: 4.9,
    popularity: 96,
    image: courseImages[5],
    category: "backend",
  },
  {
    id: generateUUID(),
    title: "Tailwind CSS از صفر تا صد",
    level: 2,
    description:
      "یادگیری کامل Tailwind CSS شامل نصب و راه‌اندازی از طریق CDN و npm، آشنایی با utility-first workflow، طراحی تمام المان‌های رابط کاربری فقط با کلاس‌های Tailwind، مدیریت فاصله، تایپوگرافی، سایه‌ها، انیمیشن‌ها، transitions، طراحی کامپوننت‌های سفارشی مثل نوار ناوبری، کارت، دکمه، مدال، فرم، فوتر، استفاده از dark mode، ساخت تم سفارشی با extend theme، ترکیب با CSS معمولی، بهینه‌سازی برای تولید و کاهش حجم فایل نهایی با PurgeCSS، و در نهایت ساخت چندین پروژه مدرن و واکنش‌گرا.",
    duration: "۲۵ ساعت",
    chaptersCount: 12,
    topicsCount: 75,
    reviewsCount: 145,
    averageRating: 4.4,
    popularity: 79,
    image: courseImages[6],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "TypeScript حرفه‌ای",
    level: 2,
    description:
      "تایپ‌اسکریپت پیشرفته با تمرکز بر type safety شامل انواع اولیه (primitive types)، آرایه‌ها، تاپل‌ها، enumها، any و unknown و never، type alias و interface، union و intersection types، type narrowing، generics در توابع، کلاس‌ها و اینترفیس‌ها، decorators، utility types (Partial, Pick, Omit, Record, ...)، declaration merging، کار با TypeScript در پروژه‌های React و Node.js، تنظیم فایل tsconfig.json، همچنین الگوهای طراحی رایج در تایپ‌اسکریپت برای نوشتن کد مقیاس‌پذیر و مقاوم در برابر خطا.",
    duration: "۳۰ ساعت",
    chaptersCount: 13,
    topicsCount: 80,
    reviewsCount: 198,
    averageRating: 4.7,
    popularity: 90,
    image: courseImages[7],
    category: "language",
  },
  {
    id: generateUUID(),
    title: "Next.js کامل",
    level: 3,
    description:
      "آموزش Next.js 14 به صورت کامل با App Router و فناوری‌های جدید شامل مفاهیم page router در مقابل app router، روتینگ پویا و catch-all routes، Server Components و Client Components، data fetching با fetch و کش کردن خودکار، استفاده از server actions، متادیتا و بهبود SEO، استاتیک و داینامیک rendering، ISR (Incremental Static Regeneration)، Middlewareها، احراز هویت با NextAuth، مدیریت فرم‌ها، بهینه‌سازی تصاویر با next/image، font optimization، آپلود فایل، همچنین ساخت یک پروژه وبلاگ کامل یا فروشگاه با قابلیت جستجو و فیلتر و صفحه‌بندی.",
    duration: "۴۰ ساعت",
    chaptersCount: 16,
    topicsCount: 105,
    reviewsCount: 220,
    averageRating: 4.8,
    popularity: 93,
    image: courseImages[8],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "CSS و HTML مدرن",
    level: 1,
    description:
      "یادگیری HTML5 و CSS3 از پایه بدون نیاز به پیش‌نیاز شامل ساختار اسناد HTML، تگ‌های معنی‌دار (semantic)، فرم‌ها، جدول‌ها، چندرسانه‌ای (ویدئو و صدا)، SVG، مفاهیم CSS: باکس مدل، رنگ‌ها، فونت‌ها، پس‌زمینه، Flexbox کامل (مقادیر مختلف justify-content، align-items، flex-grow و ...)، Grid پیشرفته، positionها (absolute، relative، fixed، sticky)، انیمیشن‌ها و ترنزیشن‌ها، responsive design با media queries، همچنین پروژه نهایی طراحی یک وبسایت شخصی یا شرکتی کاملاً واکنش‌گرا و مدرن.",
    duration: "۳۰ ساعت",
    chaptersCount: 14,
    topicsCount: 90,
    reviewsCount: 280,
    averageRating: 4.6,
    popularity: 91,
    image: courseImages[9],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "آموزش PHP کامل",
    level: 3,
    description:
      "برنامه‌نویسی PHP با MySQL شامل مبانی PHP (متغیرها، آرایه‌ها، حلقه‌ها، شرط‌ها، توابع)، کار با فرم‌ها و متدهای GET و POST، مدیریت جلسات (session) و کوکی‌ها، آپلود فایل، برنامه‌نویسی شی‌گرا (کلاس، اینکپسولیشن، وراثت، پلی‌مورفیسم، اینترفیس، تریت‌ها)، اتصال به MySQL با PDO و MySQLi، کوئری‌نویسی پیشرفته، محافظت در برابر SQL injection و XSS، همچنین ساخت یک سیستم مدیریت محتوا (CMS) ساده شامل احراز هویت، مدیریت مقالات، مدیریت کاربران و خروجی گرفتن از دیتابیس با معماری MVC سبک.",
    duration: "۳۵ ساعت",
    chaptersCount: 15,
    topicsCount: 100,
    reviewsCount: 175,
    averageRating: 4.3,
    popularity: 75,
    image: courseImages[10],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "دوره جامع JavaScript",
    level: 2,
    category: "language",
    description:
      "آموزش کامل JavaScript از صفر تا صد شامل مبانی برنامه‌نویسی (متغیرها، داده‌ها، عملگرها، شرط‌ها، حلقه‌ها)، توابع (تعریف، پارامترها، برگرداندن مقدار، توابع بازگشتی)، آرایه‌ها و متدهای پیشرفته (map, filter, reduce, forEach, find, some, every)، اشیاء و prototype، برنامه‌نویسی شی‌گرا با ES6 (کلاس‌ها، اینکپسولیشن، وراثت، پلی‌مورفیسم)، DOM manipulation کامل (انتخاب المان‌ها، تغییر استایل، ایجاد و حذف المان، رویدادها)، event delegation، AJAX و Fetch API برای ارتباط با سرور، Promise و async/await برای مدیریت کدهای ناهمزمان، Error handling با try/catch، localStorage و sessionStorage، module system (import/export)، مفاهیم this، closure، hoisting، event loop، و در نهایت ساخت چندین پروژه عملی شامل ماشین حساب، لیست کارها، اپلیکیشن آب و هوا، و یک بازی ساده برای تثبیت تمام مفاهیم.",
    duration: "۵۰ ساعت",
    chaptersCount: 22,
    topicsCount: 180,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[11],
  },
  // ======================== دوره‌های جدید اضافه شده ========================

  {
    id: generateUUID(),
    title: "NestJS پیشرفته",
    level: 3,
    description:
      "دوره کامل فریمورک NestJS برای ساخت APIهای مقیاس‌پذیر و سازمان‌یافته شامل مفاهیم ماژول‌ها، کنترلرها و سرویس‌ها، تزریق وابستگی (Dependency Injection)، کار با Decorators، Middlewareها، Pipes برای اعتبارسنجی و تبدیل داده، Guards برای احراز هویت و مجوزدهی، Interceptorها، Exception Filters سفارشی، اتصال به پایگاه داده با TypeORM و Mongoose، معماری ماژولار، تست واحد و end-to-end با Jest، مستند‌سازی خودکار با Swagger، استفاده از میکروسرویس‌ها، WebSocket Gatewayها، و در نهایت ساخت یک پروژه کامل فروشگاهی یا سیستمی شبیه به تسک‌منیجر با معماری تمیز و اصول SOLID.",
    duration: "۴۸ ساعت",
    chaptersCount: 19,
    topicsCount: 125,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[12],
    category: "backend",
  },
  {
    id: generateUUID(),
    title: "آموزش n8n - اتوماسیون بدون کدنویسی",
    level: 2,
    description:
      "آموزش کامل n8n (ابزار قدرتمند اتوماسیون workflowهای open-source) شامل نصب و راه‌اندازی n8n روی سرور و لوکال، آشنایی با رابط کاربری و گره‌های (nodes) مختلف، ساخت workflowهای هوشمند بین اپلیکیشن‌های مختلف مثل Google Sheets، Slack، Discord، Telegram، Notion، Airtable، HTTP Requestها، Webhookها، شرط‌گذاری و حلقه‌ها در workflowها، مدیریت خطا و لاگ‌گیری، زمان‌بندی اجرا (cron jobs)، پردازش داده با توابع کدنویسی در n8n (Code Node)، اتصال به دیتابیس‌ها (PostgreSQL، MySQL، MongoDB)، ساخت APIهای داخلی، استقرار با Docker و تنظیمات پیشرفته امنیتی، همچنین پروژه‌های عملی مثل ربات خودکار تلگرام، همگام‌سازی خودکار بین CRM و ایمیل مارکتینگ، و مانیتورینگ سایت.",
    duration: "۲۸ ساعت",
    chaptersCount: 11,
    topicsCount: 70,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[13],
    category: "automation",
  },
  {
    id: generateUUID(),
    title: "دوره کامل Flutter",
    level: 2,
    description:
      "آموزش جامع Flutter و Dart برای ساخت اپلیکیشن‌های cross-platform اندروید و iOS شامل مبانی زبان Dart (نوع‌دهی، توابع، کلاس‌ها، streams، futures)، آشنایی با ویجت‌های stateful و stateless، layout با ویجت‌های Row، Column، Stack، Container، کار با لیست‌ها و Gridها، مدیریت ناوبری و مسیریابی، تعامل با کاربر (اشکال زدایی، تاچ، اشاره‌گرها)، مدیریت وضعیت با Provider، Riverpod، Bloc، اتصال به REST API با dio و http، ذخیره‌سازی محلی با SharedPreferences و sqflite، احراز هویت با Firebase Authentication، آپلود فایل و تصاویر، تست و دیباگ، و در نهایت انتشار اپلیکیشن در Google Play و App Store با پروژه‌های عملی مانند اپلیکیشن آب و هوا، فروشگاه آنلاین، و شبکه اجتماعی ساده.",
    duration: "۵۵ ساعت",
    chaptersCount: 21,
    topicsCount: 155,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[14],
    category: "mobile",
  },
  {
    id: generateUUID(),
    title: "C#.net حرفه‌ای",
    level: 2,
    description:
      "دوره کامل برنامه‌نویسی با زبان C# و دات‌نت شامل مبانی C# (متغیرها، حلقه‌ها، آرایه‌ها، متدها)، برنامه‌نویسی شی‌گرا (کلاس، وراثت، پلی‌مورفیسم، اینکپسولیشن، abstraction)، کار با کالکشن‌ها (List، Dictionary، HashSet، Queue)، LINQ، مدیریت استثناها (exception handling)، کار با فایل‌ها و استریم‌ها، async/await، delegates و events، کار با دیتابیس با Entity Framework Core (Code First و Database First)، ساخت API با ASP.NET Core Web API، احراز هویت با JWT، تزریق وابستگی (DI)، Middlewareها، تست با xUnit، و در نهایت ساخت یک پروژه کامل مدیریت فروش یا سیستم انبارداری با معماری لایه‌بندی شده و امنیت پیشرفته.",
    duration: "۵۲ ساعت",
    chaptersCount: 20,
    topicsCount: 145,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[15],
    category: "backend",
  },
  {
    id: generateUUID(),
    title: "گواهی نامه بین المللی NetworkPlus",
    level: 2,
    description:
      "آموزش کامل مبانی شبکه مبتنی بر سرفصل‌های CompTIA Network+ (N10-008) شامل مدل OSI و TCP/IP، آدرس‌دهی IP و subnetting (IPv4 و IPv6)، پروتکل‌های مسیریابی (RIP، OSPF، EIGRP، BGP)، تجهیزات شبکه (سوییچ، روتر، فایروال، اکسس پوینت)، کابل‌کشی (فیبر نوری و مسی)، عیب‌یابی شبکه با ابزارهایی مثل ping، traceroute، netstat، Wireshark، امنیت شبکه (VPN، ACL،防火牆)، شبکه‌های بی‌سیم (Wi-Fi استانداردها، امنیت WPA2/WPA3)، ابری‌سازی (cloud computing) و مجازی‌سازی شبکه، مدیریت و مانیتورینگ با SNMP، همچنین آمادگی برای آزمون Network+ با سوالات شبیه‌سازی شده و تمرین‌های عملی در Packet Tracer و GNS3.",
    duration: "۴۲ ساعت",
    chaptersCount: 18,
    topicsCount: 140,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[16],
    category: "networking",
  },
  {
    id: generateUUID(),
    title: "Alpine.js مدرن",
    level: 3,
    description:
      "دوره کامل Alpine.js فریمورک سبک و واکنش‌گرا برای frontend شامل نصب و راه‌اندازی (CDN و npm)، دایرکتیوهای اصلی: x-data (تعریف داده)، x-init (مقداردهی اولیه)، x-show و x-if (شرط‌گذاری)، x-for (حلقه)، x-model (اتصال دوطرفه داده)، x-on و @ (رویدادها)، x-bind و : (اتصال به attributeها)، x-text و x-html، x-effect (واکنش‌گرایی خودکار)، x-transition (انیمیشن‌ها)، ساخت کامپوننت‌های قابل استفاده مجدد با x-data و توابع، ترکیب با Tailwind CSS و Bootstrap، مدیریت state اشتراکی بدون نیاز به فروشگاه جداگانه، ساخته شدن یک اپلیکیشن Todo، فرم با اعتبارسنجی، مودال و dropdown، و در نهایت ساخت داشبورد مدیریتی کوچک و سریع با Alpine.js و مقایسه با Vue و React.",
    duration: "۱۵ ساعت",
    chaptersCount: 8,
    topicsCount: 50,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[17],
    category: "frontend",
  },
  {
    id: generateUUID(),
    title: "Golang (Go) زبان برنامه‌نویسی مدرن گوگل",
    level: 2,
    description:
      "آموزش کامل زبان Go (Golang) شامل نصب و راه‌اندازی، مبانی نحو (سینتکس) ساده و خوانا، متغیرها و انواع داده، حلقه‌ها و شرط‌ها، توابع و چندمقداری (multiple returns)، اشاره‌گرها، structها و interfaceها، کار با آرایه‌ها و sliceها، mapها، مدیریت خطاها (error handling بدون exception)، همزمانی با goroutines و channels (مدل concurrency خاص گو)، پکیج‌های مهم (fmt، net/http، encoding/json، io، os)، تست واحد با testing پکیج، ساخت REST API با net/http و فریمورک Gin، اتصال به پایگاه داده با GORM، کار با فایل‌ها، همچنین بهترین شیوه‌ها و پترن‌های طراحی در گو برای ساخت میکروسرویس‌های مقیاس‌پذیر و پرسرعت با پروژه عملی بک‌اند یک فروشگاه یا سیستم پیام‌رسان ساده.",
    duration: "۳۸ ساعت",
    chaptersCount: 16,
    topicsCount: 110,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[18],
    category: "backend",
  },
  {
    id: generateUUID(),
    title: "برنامه‌نویسی C (مقدماتی تا پیشرفته)",
    level: 2,
    description:
      "آموزش زبان C از صفر شامل مبانی (متغیرها، عملگرها، شرط‌ها، حلقه‌ها)، تابع‌ها و بازگشت‌پذیری، اشاره‌گرها (pointers) و آدرس‌دهی حافظه، آرایه‌های یک بعدی و دو بعدی، رشته‌ها و کاراکترها، ساختارها (structها)، مدیریت داینامیک حافظه با malloc، calloc، free، فایل‌ها (خواندن و نوشتن با fopen، fprintf، fscanf)، preprocessor و ماکروها، recursion، unionها و enumها، مباحث پیشرفته‌تر مثل linked list، stack و queue با اشاره‌گرها، همچنین پروژه‌های عملی شامل ساخت ماشین حساب، سیستم مدیریت دانشجو، ویرایشگر متن ساده، و آشنایی با الگوریتم‌های پایه (جستجوی دودویی، مرتب‌سازی حبابی و انتخابی) برای تقویت پایه برنامه‌نویسی سیستم‌های embedded و سیستمی.",
    duration: "۴۰ ساعت",
    chaptersCount: 17,
    topicsCount: 125,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[19],
    category: "language",
  },
  {
    id: generateUUID(),
    title: "وردپرس حرفه‌ای (WordPress)",
    level: 1,
    description:
      "دوره کامل وردپرس بدون نیاز به کدنویسی پیشرفته شامل نصب و راه‌اندازی روی هاست، آشنایی با پنل مدیریت و تنظیمات عمومی، مدیریت نوشته‌ها و صفحات، دسته‌بندی‌ها و برچسب‌ها، مدیریت رسانه، انواع پست‌های سفارشی (Custom Post Types)، فیلدهای سفارشی با ACF (Advanced Custom Fields)، ساخت منوهای داینامیک، شخصی‌سازی قالب با استفاده از ویرایشگر بلوکی (گوتنبرگ) و المنتور، نصب و تنظیم قالب‌های حرفه‌ای، ساخت قالب کودک (child theme)، آشنایی با hookها (action و filter) برای تغییر عملکرد وردپرس بدون تغییر کد اصلی، افزونه‌نویسی مقدماتی (ساخت افزونه ساده)، بهینه‌سازی سئو با Yoast SEO یا Rank Math، امنیت وردپرس و مقابله با حملات رایج، پشتیبان‌گیری و مهاجرت سایت، همچنین ساخت فروشگاه با WooCommerce (محصولات، سبد خرید، درگاه پرداخت) و وبسایت شرکتی کامل به صورت عملی.",
    duration: "۳۵ ساعت",
    chaptersCount: 15,
    topicsCount: 105,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[20],
    category: "cms",
  },
  {
    id: generateUUID(),
    title: "لینوکس مقدماتی تا پیشرفته (Linux)",
    level: 3,
    description:
      "دوره کامل لینوکس شامل تاریخچه و توزیع‌های مختلف (Ubuntu، CentOS، Debian، Fedora)، نصب و راه‌اندازی در محیط مجازی و واقعی، ساختار دایرکتوری (FHS)، دستورات ضروری خط فرمان (ls، cd، pwd، cp، mv، rm، mkdir، rmdir، cat، less، head، tail، grep، find، chmod، chown، ps، kill، df، du، tar، zip/unzip)، مدیریت کاربران و گروه‌ها و مجوزها (permissions)، مدیریت فرآیندها (jobs، foreground/background، nohup)، مدیریت بسته با apt، yum، dnf و snap، cron jobs و زمان‌بندی کارها، اسکریپت‌نویسی bash (متغیرها، حلقه‌ها، شرط‌ها، توابع)، شبکه در لینوکس (ifconfig، ip، netstat، ss، ping، traceroute، SSH کلید عمومی/خصوصی، scp، rsync)، نصب و پیکربندی وب سرور Apache/Nginx و PHP و MySQL (LAMP/LEMP stack)، فایروال (iptables، ufw) و SELinux، مجازی‌سازی با VirtualBox و KVM، همچنین پروژه نهایی: راه‌اندازی یک سرور وب کامل با امنیت و پشتیبان‌گیری خودکار.",
    duration: "۵۰ ساعت",
    chaptersCount: 23,
    topicsCount: 185,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[21],
    category: "sysadmin",
  },
  {
    id: generateUUID(),
    title: "Webpack - باندلر حرفه‌ای ماژول‌های جاوااسکریپت",
    level: 2,
    description:
      "آموزش کامل Webpack 5 شامل مفاهیم باندل کردن و asset management، نصب و راه‌اندازی webpack با npm/yarn، پیکربندی webpack.config.js (entry، output، mode)، loaderها (babel-loader برای تبدیل ES6+، css-loader و style-loader برای CSS، sass-loader برای SCSS/SASS، file-loader و url-loader برای تصاویر و فونت‌ها)، pluginها (HtmlWebpackPlugin، MiniCssExtractPlugin، CleanWebpackPlugin، DefinePlugin)، development server با webpack-dev-server و hot module replacement (HMR)، تفکیک محیط development و production، code splitting با optimization.splitChunks، lazy loading (import() داینامیک)، استفاده از source maps برای دیباگ، asset modules جدید (asset/resource، asset/inline، asset/source)، برپایی یک پروژه React از صفر با webpack و babel، همچنین ساخت یک کتابخانه جاوااسکریپتی و باندل آن برای استفاده در CDN، و بهینه‌سازی نهایی برای production (minification، tree shaking، hashing برای کش کردن).",
    duration: "۲۲ ساعت",
    chaptersCount: 10,
    topicsCount: 65,
    reviewsCount: 0,
    averageRating: 0,
    popularity: 0,
    image: courseImages[22],
    category: "frontend",
  },
];

let courses = [];

const loadCoursesFromStorage = () => {
  const stored = localStorage.getItem(COURSES_STORAGE_KEY);
  if (stored) {
    const data = JSON.parse(stored);
    courses = data.courses;
    // اگر protectedCourseIds در localStorage ذخیره شده بود، از آن استفاده کن
    if (data.protectedCourseIds) {
      protectedCourseIds = data.protectedCourseIds;
    }
  } else {
    courses = [...initialCourses];
    // ذخیره شناسه‌های سه دوره اول
    protectedCourseIds = [courses[0].id, courses[1].id, courses[2].id];
    // ذخیره اولیه در localStorage
    saveCoursesToStorage();
  }
};

const saveCoursesToStorage = () => {
  localStorage.setItem(
    COURSES_STORAGE_KEY,
    JSON.stringify({
      courses: courses,
      protectedCourseIds: protectedCourseIds,
    }),
  );
};

loadCoursesFromStorage();

// ========== هندلرها ==========

export const handlers = [
  // ========== ثبت نام ==========
  http.post("api/fakeServer/register", async ({ request }) => {
    await delay(1500);

    const { email, password, name, mobile } = await request.json();
    const errors = [];

    // تبدیل ایمیل به lowercase برای مقایسه case-insensitive
    const normalizedEmail = email.toLowerCase().trim();

    const existingEmail = users.find(
      (user) => user.email.toLowerCase() === normalizedEmail,
    );
    if (existingEmail) {
      errors.push({
        field: "email",
        message: "ایمیل قبلاً ثبت شده است.",
      });
    }

    const existingMobile = users.find((user) => user.mobile === mobile);
    if (existingMobile) {
      errors.push({
        field: "mobile",
        message: "شماره موبایل قبلاً ثبت شده است.",
      });
    }

    if (errors.length > 0) {
      return HttpResponse.json(
        {
          message: "خطا در اطلاعات ورودی",
          errors,
          status: 400,
        },
        { status: 400 },
      );
    }

    const newUser = {
      id: generateUUID(),
      email: normalizedEmail, // ذخیره ایمیل به صورت lowercase
      password,
      name,
      mobile,
    };

    users.push(newUser);
    saveUsersToStorage();

    const token = `fake-token-${Date.now()}-${newUser.id}`;
    validTokens.set(token, newUser.id);
    saveTokensToStorage();

    return HttpResponse.json({
      message: "ثبت نام موفقیت آمیز بود.",
      user: {
        id: newUser.id,
        email: newUser.email,
        name: newUser.name,
        mobile: newUser.mobile,
      },
      token: token,
      status: 201,
    });
  }),

  // ========== ورود ==========
  http.post("api/fakeServer/login", async ({ request }) => {
    await delay(1500);

    const { mobile, password } = await request.json();
    const user = users.find(
      (u) => u.mobile === mobile && u.password === password,
    );

    if (user) {
      const token = `fake-token-${Date.now()}-${user.id}`;
      validTokens.set(token, user.id);
      saveTokensToStorage();

      return HttpResponse.json({
        message: "ورود موفقیت آمیز بود.",
        user: {
          id: user.id,
          email: user.email,
          name: user.name,
          mobile: user.mobile,
        },
        token: token,
        status: 200,
      });
    } else {
      return HttpResponse.json(
        {
          message: "نام کاربری یا رمز عبور نامعتبر است.",
          status: 401,
        },
        { status: 401 },
      );
    }
  }),

  // ========== گرفتن لیست کاربران ==========
  http.get("api/fakeServer/users", async ({ request }) => {
    await delay(1500);

    const userId = validateToken(request);

    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const userList = users.map((user) => ({
      id: user.id,
      email: user.email,
      name: user.name,
      mobile: user.mobile,
    }));

    return HttpResponse.json({
      data: userList,
      status: 200,
    });
  }),

  // ========== گرفتن لیست محصولات ==========
  http.get("api/fakeServer/products", async ({ request }) => {
    await delay(1500);

    const userId = validateToken(request);

    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const products = [
      { id: 1, name: "محصول ۱", price: 100000 },
      { id: 2, name: "محصول ۲", price: 200000 },
    ];

    return HttpResponse.json({
      data: products,
      status: 200,
    });
  }),

  // ========== گرفتن لیست دوره‌ها با سرچ، فیلتر، سورت و پجینیشن ==========
  http.get("api/fakeServer/courses", async ({ request }) => {
    await delay(1000);

    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const url = new URL(request.url);
    const searchTerm = url.searchParams.get("search") || "";
    const sortBy = url.searchParams.get("sort") || "default";
    const levels = url.searchParams.get("levels") || "";

    const page = parseInt(url.searchParams.get("page") || "1", 10);
    const limit = parseInt(url.searchParams.get("limit") || "1000", 10);

    let filteredCourses = [...courses];

    if (searchTerm) {
      filteredCourses = filteredCourses.filter((course) =>
        course.title.includes(searchTerm),
      );
    }

    if (levels) {
      const levelsArray = levels.split(",");
      filteredCourses = filteredCourses.filter((course) =>
        levelsArray.includes(course.level),
      );
    }

    if (sortBy === "averageRating") {
      filteredCourses.sort((a, b) => b.popularity - a.popularity);
    }

    const totalRecords = filteredCourses.length;
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedCourses = filteredCourses.slice(startIndex, endIndex);

    return HttpResponse.json({
      data: paginatedCourses,
      totalRecords: totalRecords,
      page: page,
      limit: limit,
      totalPages: Math.ceil(totalRecords / limit),
      status: 200,
    });
  }),

  // ========== گرفتن یک دوره با id ==========
  http.get("/api/fakeServer/courses/:id", async ({ request, params }) => {
    await delay(800);

    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const courseId = params.id;
    const course = courses.find((c) => c.id === courseId);

    if (!course) {
      return HttpResponse.json(
        {
          message: "دوره مورد نظر یافت نشد.",
          status: 404,
        },
        { status: 404 },
      );
    }

    // مستقیم course رو برمیگردونیم (نه توی data)
    return HttpResponse.json(course);
  }),

  // ========== افزودن دوره جدید ==========
  http.post("api/fakeServer/courses", async ({ request }) => {
    await delay(1200);

    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const newCourseData = await request.json();

    // بررسی تکراری نبودن عنوان دوره (case-insensitive)
    const normalizedTitle = newCourseData.title.trim().toLowerCase();
    const existingCourse = courses.find(
      (course) => course.title.trim().toLowerCase() === normalizedTitle,
    );

    if (existingCourse) {
      return HttpResponse.json(
        {
          message: "امکان افزودن دوره تکراری وجود ندارد.",
          status: 400,
        },
        { status: 400 },
      );
    }

    const newCourse = {
      id: generateUUID(),
      title: newCourseData.title,
      level: newCourseData.level,
      description: newCourseData.description || "",
      duration: newCourseData.duration || "",
      chaptersCount: newCourseData.chaptersCount || 0,
      topicsCount: newCourseData.topicsCount || 0,
      reviewsCount: 0,
      averageRating: 0,
      popularity: 0,
      image: newCourseData.image || null,
      category: newCourseData.category || "",
    };

    courses.push(newCourse);
    saveCoursesToStorage();

    return HttpResponse.json(
      {
        message: "دوره با موفقیت اضافه شد.",
        course: newCourse,
        status: 201,
      },
      { status: 201 },
    );
  }),

  // ========== ویرایش دوره ==========
  http.put("api/fakeServer/courses/:id", async ({ request, params }) => {
    await delay(1200);

    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const courseId = params.id;

    // بررسی اینکه دوره جزو سه دوره محافظت‌شده است
    if (protectedCourseIds.includes(courseId)) {
      return HttpResponse.json(
        {
          message: "این دوره قابل ویرایش نیست.",
          status: 400,
        },
        { status: 400 }, // از 401 به 400 تغییر کرد
      );
    }

    const courseIndex = courses.findIndex((c) => c.id === courseId);

    if (courseIndex === -1) {
      return HttpResponse.json(
        {
          message: "دوره مورد نظر یافت نشد.",
          status: 404,
        },
        { status: 404 },
      );
    }

    const updates = await request.json();

    // اگر عنوان در حال تغییر است، بررسی‌های تکراری نبودن
    if (updates.title) {
      const normalizedNewTitle = updates.title.trim().toLowerCase();

      // بررسی تکراری نبودن با تمام دوره‌ها (غیر از خودش)
      const duplicateCourse = courses.find(
        (course) =>
          course.id !== courseId &&
          course.title.trim().toLowerCase() === normalizedNewTitle,
      );

      if (duplicateCourse) {
        return HttpResponse.json(
          {
            message: "عنوان دوره تکراری است.",
            status: 400,
          },
          { status: 400 },
        );
      }
    }

    courses[courseIndex] = {
      ...courses[courseIndex],
      ...updates,
      id: courseId,
    };

    saveCoursesToStorage();

    return HttpResponse.json({
      message: "دوره با موفقیت ویرایش شد.",
      course: courses[courseIndex],
      status: 200,
    });
  }),

  // ========== حذف دوره ==========
  http.delete("api/fakeServer/courses/:id", async ({ request, params }) => {
    await delay(1000);

    const userId = validateToken(request);
    if (!userId) {
      return HttpResponse.json(
        {
          message: "دسترسی غیرمجاز. لطفاً وارد شوید.",
          status: 401,
        },
        { status: 401 },
      );
    }

    const courseId = params.id;

    // بررسی اینکه دوره جزو سه دوره محافظت‌شده است
    if (protectedCourseIds.includes(courseId)) {
      return HttpResponse.json(
        {
          message: "این دوره قابل حذف نیست.",
          status: 400,
        },
        { status: 400 },
      );
    }

    const courseIndex = courses.findIndex((c) => c.id === courseId);

    if (courseIndex === -1) {
      return HttpResponse.json(
        {
          message: "دوره مورد نظر یافت نشد.",
          status: 404,
        },
        { status: 404 },
      );
    }

    courses.splice(courseIndex, 1);
    saveCoursesToStorage();

    return HttpResponse.json({
      message: "دوره با موفقیت حذف شد.",
      status: 200,
    });
  }),

  // ========== خروج از حساب ==========
  http.post("api/fakeServer/logout", async ({ request }) => {
    await delay(500);

    const token = extractToken(request);
    if (token) {
      validTokens.delete(token);
      saveTokensToStorage();
    }

    return HttpResponse.json({
      message: "خروج موفقیت آمیز بود.",
      status: 200,
    });
  }),
];
