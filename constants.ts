import {
  BadgeCheck,
  Brush,
  Gauge,
  LayoutGrid,
  MonitorSmartphone,
  Rocket,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserRound,
  MessageCircleMore,
  Building2,
  FileText,
  Youtube,
  LayoutTemplate,
} from 'lucide-react';

export const features = [
  {
    icon: Rocket,
    title: 'إنشاء فوري',
    description: 'حوّل أي رابط إلى QR Code خلال ثوانٍ مع تجربة سلسة بدون إعادة تحميل.',
  },
  {
    icon: LayoutGrid,
    title: 'واجهة سهلة',
    description: 'تصميم عربي واضح يجعل إنشاء الرمز وتخصيصه بسيطًا حتى للمبتدئين.',
  },
  {
    icon: BadgeCheck,
    title: 'تنزيل بجودة عالية',
    description: 'نزّل الرمز بصيغة PNG واستخدم SVG عند الحاجة للمرونة والطباعة.',
  },
  {
    icon: Brush,
    title: 'تخصيص الألوان',
    description: 'اضبط ألوان المقدمة والخلفية وحجم الرمز بما يناسب هوية مشروعك.',
  },
  {
    icon: MonitorSmartphone,
    title: 'متوافق مع الجوال',
    description: 'واجهة مستجيبة بالكامل تمنح تجربة ممتازة على الهاتف والكمبيوتر.',
  },
  {
    icon: Gauge,
    title: 'أداء سريع',
    description: 'الإنشاء يتم محليًا داخل الواجهة للحصول على استجابة فورية ومرنة.',
  },
  {
    icon: ShoppingBag,
    title: 'مناسب للأعمال والتسويق',
    description: 'استخدمه في العروض، الإعلانات، التغليف، الكروت، وصفحات الهبوط.',
  },
  {
    icon: ShieldCheck,
    title: 'لا يحتاج خبرة تقنية',
    description: 'كل ما تحتاجه هو الرابط، وسنتولى الباقي ضمن تجربة احترافية وواضحة.',
  },
] as const;

export const useCases = [
  {
    icon: UserRound,
    title: 'بطاقات الأعمال',
    description: 'أضف QR Code إلى بطاقة العمل لفتح ملفك الشخصي أو موقعك مباشرة.',
  },
  {
    icon: Store,
    title: 'المطاعم والمنيو',
    description: 'وفّر وصولًا سريعًا لقائمة الطعام الرقمية دون طباعة إضافية.',
  },
  {
    icon: Rocket,
    title: 'الحملات التسويقية',
    description: 'اربط الإعلانات والمنشورات بصفحات عروض أو صفحات تتبع مخصصة.',
  },
  {
    icon: MessageCircleMore,
    title: 'روابط واتساب',
    description: 'سهّل بدء المحادثات مع العملاء عبر QR يقود مباشرة إلى واتساب.',
  },
  {
    icon: Building2,
    title: 'مواقع الشركات',
    description: 'اجعل الوصول إلى موقع الشركة أو صفحة التعريف أسرع وأسهل.',
  },
  {
    icon: FileText,
    title: 'ملفات PDF',
    description: 'شارك الكتالوجات، البروفايلات، أو الأدلة التعريفية عبر رمز واحد.',
  },
  {
    icon: Youtube,
    title: 'فيديوهات يوتيوب',
    description: 'حوّل المشاهدات من المواد المطبوعة إلى الفيديو مباشرة عبر المسح.',
  },
  {
    icon: LayoutTemplate,
    title: 'صفحات الهبوط',
    description: 'اربط الحضور الفعلي أو الإعلاني بصفحات تحويل عالية الأداء.',
  },
] as const;

export const faqs = [
  {
    question: 'هل الأداة مجانية؟',
    answer: 'نعم، يمكنك استخدام الإصدار الحالي مجانًا لإنشاء رموز QR للروابط وتنزيلها مباشرة.',
  },
  {
    question: 'هل يمكنني تخصيص الألوان؟',
    answer: 'بالتأكيد، يمكنك تغيير لون الرمز والخلفية وتحديد الحجم ومستوى تصحيح الخطأ.',
  },
  {
    question: 'هل أستطيع استخدام الرمز في الطباعة؟',
    answer: 'نعم، التنزيل بجودة عالية مناسب للاستخدام في المطبوعات، كما أن SVG خيار ممتاز للتصميمات الكبيرة.',
  },
  {
    question: 'هل يعمل QR Code على كل الهواتف؟',
    answer: 'معظم الهواتف الحديثة تدعم مسح QR مباشرة من الكاميرا أو عبر تطبيقات القراءة المعتادة.',
  },
  {
    question: 'هل يمكن إضافة شعار داخل الرمز؟',
    answer: 'هذه الميزة جاهزة كمرحلة قادمة في الواجهة، وتم تصميم المشروع بحيث يسهل إضافتها لاحقًا.',
  },
] as const;
