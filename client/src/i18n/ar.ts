import type { Translations } from './types';

export const ar: Translations = {
  app: {
    name: 'SmartSum',
    tagline: 'مساحة عمل التلخيص التحريري',
    version: 'v1.0.0',
  },
  nav: {
    newSummary: 'ملخص جديد',
    history: 'السجل',
    settings: 'الإعدادات',
    openMenu: 'فتح قائمة التنقل',
    closeMenu: 'إغلاق قائمة التنقل',
  },
  header: {
    workspaceTitle: 'ملخص جديد',
    historyTitle: 'السجل',
    settingsTitle: 'الإعدادات',
    languageLabel: 'لغة الواجهة',
  },
  workspace: {
    heading: 'لخّص النصوص والمستندات بوضوح',
    description:
      'الصق مقالاً أو ملاحظات دراسية أو تقريراً للحصول على ملخص منظم وسهل القراءة بالعربية أو الإنجليزية.',
    inputModeText: 'لصق نص',
    inputModeFile: 'رفع ملف',
    textLabel: 'النص المصدر',
    textPlaceholder:
      'الصق المقال أو التقرير أو ملاحظات الاجتماع أو المادة الدراسية هنا...',
    characters: 'حرف',
    words: 'كلمة',
    clear: 'مسح',
    loadSample: 'إدراج نص تجريبي',
    uploadTitle: 'أسقط ملف PDF أو TXT هنا',
    uploadSubtitle: 'أو اختر ملفاً من جهازك',
    uploadFormats: 'الصيغ المدعومة: PDF، TXT · الحد الأقصى للحجم: 10 ميجابايت',
    processingFile: 'جارٍ استخراج النص وتلخيص المستند...',
    browseFiles: 'اختيار ملف',
    removeFile: 'إزالة الملف',
    selectedFile: 'المستند المختار',
    optionsHeading: 'خيارات التلخيص',
    lengthLabel: 'طول الملخص',
    lengthShort: 'قصير',
    lengthMedium: 'متوسط',
    lengthDetailed: 'مفصّل',
    outputLanguageLabel: 'لغة الملخص',
    langEnglish: 'الإنجليزية',
    langArabic: 'العربية',
    includeKeyPoints: 'تضمين النقاط الرئيسية',
    includeKeyPointsHint: 'استخراج أهم الأفكار في قائمة منظمة',
    summarizeAction: 'تلخيص',
    summarizingAction: 'جارٍ التلخيص...',
    updateSummaryAction: 'تحديث الملخص',
    summarizeAgain: 'إعادة التلخيص',
    resetWorkspace: 'إعادة تعيين',
    sourceSectionTitle: 'المصدر',
    validation: {
      emptyText: 'أدخل أو الصق نصاً قبل إنشاء الملخص.',
      textTooLong:
        'يتجاوز النص الحد الأقصى المسموح به (50,000 حرف). يرجى تقصير النص والمحاولة مجدداً.',
      noFileSelected: 'اختر ملف PDF أو TXT قبل إنشاء الملخص.',
      invalidFileType: 'صيغة الملف غير مدعومة. يرجى رفع ملف PDF أو TXT.',
      fileTooLarge: 'يتجاوز حجم الملف الحد الأقصى 10 ميجابايت. يرجى اختيار ملف أصغر.',
    },
    errors: {
      title: 'تعذّر إنشاء الملخص',
      aiNotConfigured:
        'مفتاح Gemini API غير مُعدّ على الخادم. أضف GEMINI_API_KEY إلى server/.env وأعد تشغيل الخادم.',
      aiRateLimited:
        'تم تجاوز حد الطلبات المسموح به مؤقتاً. يرجى الانتظار قليلاً والمحاولة مرة أخرى.',
      aiAuthError:
        'تعذّر التحقق من بيانات اعتماد خدمة الذكاء الاصطناعي على الخادم. تحقق من GEMINI_API_KEY.',
      aiInvalidResponse:
        'أعادت خدمة الذكاء الاصطناعي استجابة غير مكتملة أو غير صالحة. يرجى المحاولة مجدداً.',
      aiProviderError:
        'حدث خطأ في خدمة الذكاء الاصطناعي أثناء معالجة الطلب. يرجى المحاولة بعد قليل.',
      networkError:
        'تعذّر الاتصال بالخادم. تأكد من تشغيل الخادم المحلي وحاول مجدداً.',
      validationError:
        'يرجى التحقق من النص المدخل وخيارات التلخيص ثم المحاولة مجدداً.',
      emptyDocumentText:
        'تعذّر استخراج نص مقروء من هذا الملف. لا يمكن تلخيص ملفات PDF المصوّرة بالكامل أو الملفات الفارغة.',
      pdfExtractionFailed:
        'تعذّرت قراءة ملف PDF هذا. يرجى التأكد من أن الملف سليم وغير محمي بكلمة مرور.',
      unknownError:
        'حدث خطأ غير متوقع أثناء إنشاء الملخص. يرجى المحاولة مرة أخرى.',
    },
  },
  results: {
    heading: 'الملخص',
    keyPointsHeading: 'النقاط الرئيسية',
    copy: 'نسخ',
    copied: 'تم النسخ',
    downloadTxt: 'تنزيل TXT',
    summarizeAgain: 'إعادة التلخيص',
    loadingTitle: 'جارٍ إنشاء الملخص',
    loadingDescription: 'يتم تنظيم الأفكار الرئيسية واستخلاص النقاط المهمة...',
    emptyTitle: 'سيظهر الملخص هنا',
    emptyDescription:
      'أضف نصاً ثم حدد خيارات التلخيص واضغط على تلخيص.',
    sourcePrefix: 'المصدر',
    downloadFilename: 'smartsum-summary.txt',
  },
  history: {
    heading: 'الملخصات المحفوظة',
    description:
      'يتم حفظ كل ملخص تُنشئه تلقائياً في متصفحك للرجوع إليه أو نسخه أو تنزيله في أي وقت.',
    emptyTitle: 'لا توجد ملخصات محفوظة بعد',
    emptyDescription:
      'سيتم حفظ كل ملخص تقوم بإنشائه هنا تلقائياً لتتمكن من مراجعته أو نسخه أو تنزيله لاحقاً.',
    emptyNote:
      'يُحفظ السجل محلياً داخل متصفحك فقط ولا يُرسل إلى أي قاعدة بيانات خارجية.',
    startSummarizing: 'ابدأ ملخصاً جديداً',
    clearAll: 'مسح السجل',
    deleteItem: 'حذف الملخص',
    savedCount: 'محفوظ',
  },
  settings: {
    heading: 'تفضيلات مساحة العمل',
    description:
      'اضبط لغة الواجهة والإعدادات الافتراضية للتلخيص. يتم حفظ التغييرات تلقائياً في متصفحك.',
    interfaceSection: 'الواجهة',
    interfaceLanguage: 'لغة الواجهة',
    interfaceLanguageHint:
      'تغيّر القوائم والنصوص واتجاه القراءة (يمين إلى يسار / يسار إلى يمين) بشكل مستقل عن لغة الملخص.',
    defaultsSection: 'إعدادات التلخيص الافتراضية',
    defaultLength: 'طول الملخص الافتراضي',
    defaultLengthHint: 'مستوى التفصيل المحدد مسبقاً عند بدء ملخص جديد.',
    defaultOutputLanguage: 'لغة الملخص الافتراضية',
    defaultOutputLanguageHint:
      'اللغة المحددة مسبقاً للملخصات الناتجة، بشكل مستقل عن لغة الواجهة.',
    defaultKeyPoints: 'تضمين النقاط الرئيسية افتراضياً',
    defaultKeyPointsHint:
      'تفعيل استخراج النقاط الرئيسية تلقائياً عند إنشاء ملخصات جديدة.',
    savedNotice: 'تم حفظ التفضيلات',
    resetDefaults: 'استعادة الإعدادات الافتراضية',
  },
};
