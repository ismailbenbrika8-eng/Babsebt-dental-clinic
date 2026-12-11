export type Lang = "ar" | "fr";

export const CLINIC = {
  phoneRaw: "0559401944",
  phoneDisplay: "0559 40 19 44",
  phoneHref: "tel:+213559401944",
  whatsappDigits: "213559401944",
  mapsUrl: "https://maps.app.goo.gl/4rQr8ipgmcwjrzPC9",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=36.4730625,2.8246875+(Clinique+dentaire+Bab+Sebt)&ll=36.4730625,2.8246875&z=17&output=embed",
  coords: { lat: 36.4730625, lng: 2.8246875 },
  plusCode: "FRFF+6VC",
} as const;

export interface ServiceItem {
  id: string;
  icon: "shield" | "activity" | "sparkles" | "crown" | "align" | "scissors" | "baby";
  title: string;
  subtitle: string;
  description: string;
  points: [string, string, string];
}

export interface WhyItem {
  icon: "shieldCheck" | "messageSquare" | "feather" | "clock";
  title: string;
  description: string;
}

export interface StepItem {
  num: string;
  title: string;
  description: string;
}

export interface FaqItem {
  q: string;
  a: string;
}

export interface DayItem {
  key: string;
  jsDay: number; // 0 = Sun ... 5 = Fri, 6 = Sat
  label: string;
  hours: string;
  openHour: number;
  closeHour: number;
}

export interface SiteCopy {
  dir: "rtl" | "ltr";
  docTitle: string;
  topStripAddress: string;
  topStripHours: string;
  brandShort: string;
  brandSub: string;
  brandFull: string;
  langSwitchLabel: string;
  langSwitchAria: string;
  nav: {
    home: string;
    about: string;
    services: string;
    why: string;
    faq: string;
    contact: string;
    book: string;
    menu: string;
    close: string;
  };
  hero: {
    badge: string;
    welcomePrefix: string;
    title: string;
    lead: string;
    ctaBook: string;
    ctaSub: string;
    ctaServices: string;
    specialtyTag: string;
    locationTag: string;
    hoursTag: string;
    sterileTag: string;
    callLabel: string;
    floatTop: string;
    floatBottom: string;
    imageAlt: string;
    strip: {
      addressLabel: string;
      addressValue: string;
      phoneLabel: string;
      hoursLabel: string;
      hoursValue: string;
      mapLabel: string;
      mapValue: string;
    };
  };
  about: {
    eyebrow: string;
    title: string;
    lead: string;
    p1: string;
    p2: string;
    pillars: {
      title: string;
      desc: string;
      icon: "users" | "shieldCheck" | "clock";
    }[];
    mission: string;
    cta: string;
    imageAlt: string;
    captionTitle: string;
    captionSub: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    hint: string;
    bookThis: string;
    items: ServiceItem[];
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: WhyItem[];
    stepsEyebrow: string;
    stepsTitle: string;
    stepsSubtitle: string;
    steps: StepItem[];
    hoursBadge: string;
    hoursTitle: string;
    weekdaysLabel: string;
    weekdaysTime: string;
    fridayLabel: string;
    fridayTime: string;
    hoursNote: string;
  };
  aesthetic: {
    eyebrow: string;
    title: string;
    description: string;
    cta: string;
    imageAlt: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: FaqItem[];
    cardTitle: string;
    cardDesc: string;
    cardCta: string;
    whatsappQuestionPrefix: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    ctaBook: string;
    ctaCall: string;
    hoursTitle: string;
    openNow: string;
    closedNow: string;
    todayBadge: string;
    hoursHint: string;
    infoTitle: string;
    phoneLabel: string;
    phoneAction: string;
    whatsappLabel: string;
    whatsappAction: string;
    addressLabel: string;
    addressValue: string;
    directionsAction: string;
    hoursShortLabel: string;
    hoursShortValue: string;
    mapEyebrow: string;
    mapTitle: string;
    mapSubtitle: string;
    mapButton: string;
    mapIframeTitle: string;
  };
  booking: {
    title: string;
    badge: string;
    closeAria: string;
    nameLabel: string;
    namePlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    dayLabel: string;
    daySoonest: string;
    serviceLabel: string;
    serviceGeneral: string;
    hoursNote: string;
    errorName: string;
    errorPhone: string;
    submit: string;
    orCall: string;
    confirmedTitle: string;
    confirmedDesc: string;
    summaryTitle: string;
    qrHint: string;
    qrAlt: string;
    sendWhatsapp: string;
    callClinic: string;
    copyDetails: string;
    copied: string;
    editRequest: string;
    waIntro: string;
    waName: string;
    waPhone: string;
    waDay: string;
    waService: string;
  };
  days: DayItem[];
  footer: {
    about: string;
    quickLinks: string;
    contactTitle: string;
    copyright: string;
    backToTop: string;
  };
  mobileDock: {
    call: string;
    book: string;
  };
}

export const CONTENT: Record<Lang, SiteCopy> = {
  ar: {
    dir: "rtl",
    docTitle: "عيادة باب السبت لطب الأسنان | البليدة",
    topStripAddress: "باب السبت، البليدة 09000",
    topStripHours: "السبت – الخميس: 8 صباحاً – منتصف الليل · الجمعة: 4 مساءً – منتصف الليل",
    brandShort: "باب السبت",
    brandSub: "عيادة الأسنان · البليدة",
    brandFull: "عيادة باب السبت لطب الأسنان",
    langSwitchLabel: "FR",
    langSwitchAria: "Passer en français",
    nav: {
      home: "الرئيسية",
      about: "عن العيادة",
      services: "خدماتنا",
      why: "لماذا نحن",
      faq: "أسئلة شائعة",
      contact: "تواصل معنا",
      book: "احجز موعداً",
      menu: "القائمة",
      close: "إغلاق",
    },
    hero: {
      badge: "عيادة باب السبت لطب الأسنان · البليدة",
      welcomePrefix: "مرحباً بكم في",
      title: "عيادة باب السبت",
      lead: "عناية متكاملة بأسنانك في قلب البليدة: فريق يستمع إليك ويشرح كل خطوة، أجهزة معقّمة بعد كل مريض، ونستقبلك من 8 صباحاً إلى منتصف الليل.",
      ctaBook: "احجز موعدك",
      ctaSub: "أقل من دقيقة",
      ctaServices: "اكتشف خدماتنا",
      specialtyTag: "طب وجراحة الأسنان",
      locationTag: "البليدة · باب السبت",
      hoursTag: "من 8 صباحاً إلى منتصف الليل",
      sterileTag: "تعقيم بعد كل مريض",
      callLabel: "اتصل بنا",
      floatTop: "ابتسامة جميلة",
      floatBottom: "تبدأ من باب السبت",
      imageAlt: "غرفة العلاج في عيادة باب السبت لطب الأسنان",
      strip: {
        addressLabel: "العنوان",
        addressValue: "باب السبت، البليدة",
        phoneLabel: "الهاتف",
        hoursLabel: "أوقات العمل",
        hoursValue: "من 8 صباحاً إلى منتصف الليل",
        mapLabel: "الموقع على الخريطة",
        mapValue: "افتح في Google Maps",
      },
    },
    about: {
      eyebrow: "عن العيادة",
      title: "عيادة باب السبت — حيث تبدأ الابتسامة الجميلة",
      lead: "نؤمن أن زيارة طبيب الأسنان يجب أن تكون تجربة هادئة ومريحة، وفي أوقات تناسب جدولك.",
      p1: "تقع العيادة في حي باب السبت بالبليدة وتستقبل العائلات كاملة: من فحص الأطفال إلى التركيبات وتجميل الابتسامة. يبدأ كل علاج بالاستماع الجيد، ثم خطة واضحة تشرح الخيارات المتاحة وتكاليفها قبل البدء.",
      p2: "نعتمد أجهزة حديثة ومواد عالية الجودة مع تعقيم صارم بعد كل مريض، ونستقبلك من 8 صباحاً إلى منتصف الليل حتى لا يتعارض علاجك مع عملك أو دراستك.",
      pillars: [
        {
          icon: "users",
          title: "فريق متخصص",
          desc: "تشخيص دقيق وخطة علاج واضحة لكل مريض",
        },
        {
          icon: "shieldCheck",
          title: "تعقيم صارم",
          desc: "أدوات معقّمة بالأوتوكلاف ومواد أحادية الاستخدام",
        },
        {
          icon: "clock",
          title: "ساعات عمل مريحة",
          desc: "من 8 صباحاً إلى منتصف الليل تناسب جدولك",
        },
      ],
      mission: "رسالتنا: رعاية أسنان بجودة عالية، في أوقات مريحة، وبأسعار واضحة.",
      cta: "احجز زيارتك",
      imageAlt: "يد بقفاز تُجهّز أدوات الأسنان المعقّمة قبل كل جلسة",
      captionTitle: "عيادة باب السبت",
      captionSub: "طب الأسنان · البليدة",
    },
    services: {
      eyebrow: "خدماتنا",
      title: "عناية متكاملة لأسنان كل العائلة",
      subtitle: "من الفحص الدوري إلى تجميل الابتسامة، كل الخدمات في مكان واحد وبأسلوب واضح ومريح.",
      hint: "اختر خدمة للاطّلاع على التفاصيل",
      bookThis: "احجز هذه الخدمة",
      items: [
        {
          id: "general",
          icon: "shield",
          title: "العناية العامة بالأسنان",
          subtitle: "فحص، تنظيف، حشوات",
          description:
            "الأساس لصحة الفم: فحص دوري يكشف المشاكل مبكراً، تنظيف الجير والتصبغات، وعلاج التسوس بحشوات بلون الأسنان الطبيعي.",
          points: [
            "فحص دوري كل 6 أشهر",
            "تنظيف الجير بالأولتراسون",
            "حشوات مركّبة بلون الأسنان",
          ],
        },
        {
          id: "endo",
          icon: "activity",
          title: "علاج الأعصاب والجذور",
          subtitle: "تخفيف الألم والالتهاب",
          description:
            "عندما يصل التسوس إلى عصب السن، يصبح علاج القنوات ضرورياً للحفاظ على السن الطبيعي. نُجريه تحت البنج الموضعي وبخطوات هادئة لتجربة مريحة قدر الإمكان.",
          points: [
            "تخفيف ألم الأسنان الحاد",
            "الحفاظ على السن بدل خلعه",
            "بنج موضعي قبل كل خطوة",
          ],
        },
        {
          id: "cosmetic",
          icon: "sparkles",
          title: "تجميل الأسنان",
          subtitle: "تبييض، قشور، حشوات جمالية",
          description:
            "ابتسامة أكثر إشراقاً وتناسقاً: تبييض بإشراف طبي داخل العيادة، حشوات تجميلية لإصلاح الشقوق والفراغات، وقشور لتصحيح اللون والشكل.",
          points: [
            "تبييض آمن بإشراف طبي",
            "إغلاق الفراغات بين الأسنان",
            "نتيجة طبيعية متناسبة",
          ],
        },
        {
          id: "prosthetics",
          icon: "crown",
          title: "التيجان والتركيبات",
          subtitle: "أطقم وجسور وتيجان",
          description:
            "استعادة وظيفة المضغ وجمال الابتسامة بعد فقدان أو تلف الأسنان: تيجان وجسور ثابتة، وأطقم جزئية أو كلية مريحة ومضبوطة المقاس.",
          points: [
            "تيجان وجسور ثابتة",
            "أطقم جزئية وكلية",
            "ضبط المقاس والراحة",
          ],
        },
        {
          id: "ortho",
          icon: "align",
          title: "تقويم الأسنان",
          subtitle: "تقويم معدني وشفاف",
          description:
            "تصحيح اعوجاج الأسنان وسوء الإطباق بتقويم معدني أو شفاف، مع متابعة دورية لضمان ابتسامة متناسقة ووظيفة مضغ سليمة.",
          points: [
            "تقويم معدني وشفاف",
            "متابعة دورية",
            "ابتسامة متناسقة",
          ],
        },
        {
          id: "surgery",
          icon: "scissors",
          title: "جراحة الفم",
          subtitle: "خلع الأسنان والأضراس",
          description:
            "خلع الأسنان المتضررة أو الأضراس المطمورة تحت البنج الموضعي، مع تعليمات واضحة للعناية بعد العملية لتسريع الشفاء.",
          points: [
            "خلع بسيط وجراحي",
            "خلع الأضراس المطمورة",
            "تعليمات ما بعد الجراحة",
          ],
        },
        {
          id: "pediatric",
          icon: "baby",
          title: "أسنان الأطفال",
          subtitle: "عناية وقائية ممتعة",
          description:
            "نحرص على أن تكون أول زيارة لطفلك تجربة إيجابية: فحص وقائي، عناية وقائية للثلمات، وعلاج لطيف، مع تعليمهم طريقة التفريش الصحيحة.",
          points: [
            "أول زيارة بلا خوف",
            "حماية وقائية",
            "علاج لطيف لأسنان الأطفال",
          ],
        },
      ],
    },
    why: {
      eyebrow: "لماذا نحن",
      title: "راحتك وثقتك أولويتنا",
      subtitle: "تفاصيل صغيرة تصنع الفرق بين زيارة عادية وتجربة مطمئنة.",
      items: [
        {
          icon: "shieldCheck",
          title: "تعقيم بعد كل مريض",
          description: "أدوات تُعقّم بالأوتوكلاف ومواد أحادية الاستخدام لكل جلسة.",
        },
        {
          icon: "messageSquare",
          title: "شرح قبل كل إجراء",
          description: "خطة علاجية واضحة وتكاليف معلومة مسبقاً، بلا مفاجآت.",
        },
        {
          icon: "feather",
          title: "نهج هادئ ولطيف",
          description: "بنج موضعي ووقت كافٍ للمرضى القلقين والأطفال.",
        },
        {
          icon: "clock",
          title: "ساعات عمل مريحة",
          description: "نستقبلك من 8 صباحاً حتى منتصف الليل، قبل الدوام وبعده.",
        },
      ],
      stepsEyebrow: "كيف تتم الزيارة",
      stepsTitle: "أربع خطوات نحو ابتسامة مرتاحة",
      stepsSubtitle: "من أول تواصل إلى المتابعة، كل خطوة واضحة.",
      steps: [
        {
          num: "01",
          title: "اطلب موعدك",
          description: "أدخل اسمك ورقم هاتفك واليوم والخدمة في نموذج الحجز.",
        },
        {
          num: "02",
          title: "فحص شامل",
          description: "فحص دقيق للأسنان واللثة ومناقشة ما يقلقك.",
        },
        {
          num: "03",
          title: "خطة علاجية واضحة",
          description: "نشرح الخيارات المتاحة وتكاليفها قبل البدء.",
        },
        {
          num: "04",
          title: "العلاج والمتابعة",
          description: "جلسات مريحة ومتابعة بعد كل إجراء.",
        },
      ],
      hoursBadge: "من 8 صباحاً إلى منتصف الليل",
      hoursTitle: "أوقات العمل",
      weekdaysLabel: "السبت – الخميس",
      weekdaysTime: "8:00 صباحاً – 12:00",
      fridayLabel: "الجمعة",
      fridayTime: "4:00 مساءً – 12:00",
      hoursNote: "نستقبل المرضى بموعد مسبق من الصباح إلى منتصف الليل.",
    },
    aesthetic: {
      eyebrow: "تجميل الأسنان",
      title: "ابتسم بثقة… ابتسامتك تستحق",
      description:
        "تبييض بإشراف طبي، حشوات تجميلية، وقشور متناسقة مع لون أسنانك الطبيعي.",
      cta: "استشارة تجميلية",
      imageAlt: "ابتسامة مشرقة وأسنان صحية",
    },
    faq: {
      eyebrow: "أسئلة شائعة",
      title: "كل ما تودّ معرفته قبل زيارتك",
      subtitle: "إجابات مختصرة عن أكثر الأسئلة التي تصلنا.",
      items: [
        {
          q: "كم مرة يجب أن أزور طبيب الأسنان؟",
          a: "يُنصح بفحص دوري كل 6 أشهر للكشف المبكر عن التسوس وأمراض اللثة، ولتنظيف الجير بشكل احترافي.",
        },
        {
          q: "هل علاج الأعصاب مؤلم؟",
          a: "يُجرى تحت البنج الموضعي، ومعظم المرضى يشعرون بارتياح بعد العلاج لأنه يزيل مصدر الألم. نخطو ببطء ونشرح كل خطوة.",
        },
        {
          q: "هل التبييض آمن للأسنان؟",
          a: "عند إجرائه بإشراف طبيب الأسنان وبتركيز مناسب يكون آمناً. قد تشعر بحساسية مؤقتة تزول خلال أيام.",
        },
        {
          q: "هل التقويم مناسب للكبار؟",
          a: "نعم، يمكن عمل التقويم في أي عمر طالما كانت اللثة والأسنان سليمة. يحدد الفحص النوع الأنسب: معدني أو شفاف.",
        },
        {
          q: "ماذا أحضر في أول زيارة؟",
          a: "بطاقة التعريف، قائمة الأدوية التي تتناولها إن وُجدت، وأي أشعة أو تقارير سابقة. لا تنسَ إخبارنا بما يقلقك.",
        },
        {
          q: "هل تستقبلون الأطفال؟",
          a: "نعم. نحرص على أن تكون زيارة الطفل ممتعة وإيجابية، مع نصائح وقائية للأهل.",
        },
        {
          q: "ما هي أوقات العمل؟",
          a: "نستقبل المرضى من السبت إلى الخميس من 8:00 صباحاً إلى 12:00 منتصف الليل، ويوم الجمعة من 4:00 مساءً إلى 12:00 منتصف الليل.",
        },
        {
          q: "كيف أحجز موعداً؟",
          a: "اضغط على «احجز موعدك» وأدخل اسمك الكامل، رقم هاتفك، اليوم والخدمة في أقل من دقيقة، أو اتصل بنا مباشرة على 0559 40 19 44.",
        },
      ],
      cardTitle: "لم تجد إجابتك؟",
      cardDesc: "اتصل بنا أو أرسل سؤالك عبر واتساب، نسعد بمساعدتك.",
      cardCta: "اطرح سؤالك",
      whatsappQuestionPrefix: "مرحباً، لديّ سؤال:",
    },
    contact: {
      eyebrow: "تواصل معنا",
      title: "احجز موعدك في أقل من دقيقة",
      subtitle: "أدخل بياناتك واليوم والخدمة، وسنؤكد موعدك في أقرب وقت.",
      ctaBook: "احجز موعدك",
      ctaCall: "اتصال مباشر",
      hoursTitle: "أوقات العمل",
      openNow: "مفتوح الآن",
      closedNow: "مغلق الآن",
      todayBadge: "اليوم",
      hoursHint: "يُستحسن طلب موعد مسبق قبل الزيارة.",
      infoTitle: "معلومات التواصل",
      phoneLabel: "الهاتف",
      phoneAction: "اتصال",
      whatsappLabel: "واتساب",
      whatsappAction: "مراسلة",
      addressLabel: "العنوان",
      addressValue: "باب السبت، البليدة 09000",
      directionsAction: "الاتجاهات",
      hoursShortLabel: "أوقات العمل",
      hoursShortValue:
        "السبت – الخميس 8:00 صباحاً – 12:00 منتصف الليل · الجمعة 4:00 مساءً – 12:00",
      mapEyebrow: "موقعنا",
      mapTitle: "في حي باب السبت بالبليدة",
      mapSubtitle: "باب السبت، البليدة 09000 — الجزائر.",
      mapButton: "الاتجاهات عبر Google Maps",
      mapIframeTitle: "خريطة عيادة باب السبت لطب الأسنان على Google Maps",
    },
    booking: {
      title: "حجز موعد",
      badge: "أقل من دقيقة",
      closeAria: "إغلاق",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "اكتب اسمك الكامل",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "0559 00 00 00",
      dayLabel: "اليوم",
      daySoonest: "في أقرب وقت",
      serviceLabel: "الخدمة",
      serviceGeneral: "استشارة عامة",
      hoursNote:
        "أوقات العمل: السبت – الخميس من 8:00 صباحاً إلى 12:00 منتصف الليل · الجمعة من 4:00 مساءً إلى 12:00 منتصف الليل",
      errorName: "يرجى إدخال الاسم الكامل",
      errorPhone: "يرجى إدخال رقم هاتف صحيح من 10 أرقام",
      submit: "تأكيد الطلب",
      orCall: "أو اتصل مباشرة:",
      confirmedTitle: "تم تسجيل طلبك",
      confirmedDesc:
        "رسالتك جاهزة في واتساب، اضغط «إرسال» وسنؤكد موعدك في أقرب وقت.",
      summaryTitle: "تفاصيل الطلب",
      qrHint: "على الحاسوب؟ امسح هذا الرمز بكاميرا هاتفك لإرسال الطلب.",
      qrAlt: "رمز QR لإرسال طلب الحجز",
      sendWhatsapp: "إرسال الطلب عبر واتساب",
      callClinic: "اتصال بالعيادة",
      copyDetails: "نسخ تفاصيل الطلب",
      copied: "تم النسخ",
      editRequest: "تعديل الطلب",
      waIntro: "مرحباً، أودّ حجز موعد في عيادة باب السبت لطب الأسنان.",
      waName: "الاسم الكامل",
      waPhone: "رقم الهاتف",
      waDay: "اليوم",
      waService: "الخدمة",
    },
    days: [
      { key: "sat", jsDay: 6, label: "السبت", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "sun", jsDay: 0, label: "الأحد", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "mon", jsDay: 1, label: "الاثنين", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "tue", jsDay: 2, label: "الثلاثاء", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "wed", jsDay: 3, label: "الأربعاء", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "thu", jsDay: 4, label: "الخميس", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "fri", jsDay: 5, label: "الجمعة", hours: "16:00 – 00:00", openHour: 16, closeHour: 24 },
    ],
    footer: {
      about:
        "عيادة باب السبت لطب الأسنان في البليدة: عناية عامة، علاج الأعصاب، تجميل الأسنان، تقويم، تركيبات، جراحة فم وأسنان الأطفال — من 8 صباحاً إلى منتصف الليل.",
      quickLinks: "روابط سريعة",
      contactTitle: "تواصل",
      copyright: "عيادة باب السبت لطب الأسنان — البليدة. جميع الحقوق محفوظة.",
      backToTop: "العودة إلى الأعلى",
    },
    mobileDock: {
      call: "اتصال",
      book: "احجز موعدك",
    },
  },
  fr: {
    dir: "ltr",
    docTitle: "Clinique dentaire Bab Sebt | Blida",
    topStripAddress: "Bab Sebt, Blida 09000",
    topStripHours: "Sam – Jeu : 8h00 – minuit · Ven : 16h00 – minuit",
    brandShort: "Bab Sebt",
    brandSub: "Clinique dentaire · Blida",
    brandFull: "Clinique dentaire Bab Sebt",
    langSwitchLabel: "عربية",
    langSwitchAria: "تغيير اللغة إلى العربية",
    nav: {
      home: "Accueil",
      about: "À propos",
      services: "Soins",
      why: "Pourquoi nous",
      faq: "FAQ",
      contact: "Contact",
      book: "Rendez-vous",
      menu: "Menu",
      close: "Fermer",
    },
    hero: {
      badge: "Clinique dentaire Bab Sebt · Blida",
      welcomePrefix: "Bienvenue à la",
      title: "Clinique Bab Sebt",
      lead: "Des soins dentaires complets au cœur de Blida : une équipe à l’écoute qui explique chaque étape, du matériel stérilisé après chaque patient, et un accueil continu de 8h à minuit.",
      ctaBook: "Prendre rendez-vous",
      ctaSub: "Moins d’une minute",
      ctaServices: "Découvrir nos soins",
      specialtyTag: "Chirurgie dentaire",
      locationTag: "Blida · Bab Sebt",
      hoursTag: "De 8h à minuit",
      sterileTag: "Stérilisation après chaque patient",
      callLabel: "Appelez-nous",
      floatTop: "Un beau sourire",
      floatBottom: "commence à Bab Sebt",
      imageAlt: "Salle de soins à la Clinique dentaire Bab Sebt",
      strip: {
        addressLabel: "Adresse",
        addressValue: "Bab Sebt, Blida",
        phoneLabel: "Téléphone",
        hoursLabel: "Horaires",
        hoursValue: "De 8h00 à minuit",
        mapLabel: "Localisation",
        mapValue: "Ouvrir Google Maps",
      },
    },
    about: {
      eyebrow: "À propos",
      title: "Clinique Bab Sebt — là où commence un beau sourire",
      lead: "Nous croyons qu’une visite chez le dentiste doit être sereine, rassurante et adaptée à votre emploi du temps.",
      p1: "Située au quartier Bab Sebt à Blida, la clinique accueille toute la famille : du contrôle pédiatrique aux prothèses et à l’esthétique du sourire. Chaque soin débute par une écoute attentive et un plan clair détaillant les options et tarifs.",
      p2: "Nous utilisons des équipements modernes et une stérilisation stricte après chaque patient, avec une amplitude de 8h à minuit pour convenir au travail comme aux études.",
      pillars: [
        {
          icon: "users",
          title: "Équipe attentive",
          desc: "Diagnostic précis et plan de traitement clair",
        },
        {
          icon: "shieldCheck",
          title: "Stérilisation stricte",
          desc: "Instruments autoclavés et consommables à usage unique",
        },
        {
          icon: "clock",
          title: "Horaires étendus",
          desc: "Ouvert de 8h00 à minuit selon vos disponibilités",
        },
      ],
      mission: "Notre mission : des soins de qualité, accessibles jusqu’à minuit, en toute transparence.",
      cta: "Réserver une visite",
      imageAlt: "Préparation d’instruments dentaires stérilisés avant chaque séance",
      captionTitle: "Clinique Bab Sebt",
      captionSub: "Soins dentaires · Blida",
    },
    services: {
      eyebrow: "Nos soins",
      title: "Des soins complets pour toute la famille",
      subtitle: "Du bilan préventif à l’esthétique du sourire, réunis au même endroit avec douceur.",
      hint: "Sélectionnez un soin pour voir les détails",
      bookThis: "Réserver ce soin",
      items: [
        {
          id: "general",
          icon: "shield",
          title: "Soins dentaires généraux",
          subtitle: "Bilan, détartrage, composites",
          description:
            "La base d’une bouche saine : examen régulier précoce, détartrage par ultrasons et traitement des caries par composites esthétiques teinte dent.",
          points: [
            "Contrôle conseillé tous les 6 mois",
            "Détartrage doux aux ultrasons",
            "Composites couleur naturelle",
          ],
        },
        {
          id: "endo",
          icon: "activity",
          title: "Endodontie (soin de nerf)",
          subtitle: "Soulagement de la douleur",
          description:
            "Lorsque la carie atteint le nerf, le traitement canalaire permet de sauver la dent naturelle. Réalisé sous anesthésie locale dans le calme.",
          points: [
            "Soulagement rapide de la douleur",
            "Préservation de la dent naturelle",
            "Anesthésie locale confortable",
          ],
        },
        {
          id: "cosmetic",
          icon: "sparkles",
          title: "Esthétique dentaire",
          subtitle: "Blanchiment, facettes, retouches",
          description:
            "Un sourire lumineux et harmonieux : blanchiment encadré au cabinet, restaurations esthétiques et facettes adaptées à votre visage.",
          points: [
            "Blanchiment sûr au cabinet",
            "Fermeture des espaces dentaires",
            "Rendu naturel et équilibré",
          ],
        },
        {
          id: "prosthetics",
          icon: "crown",
          title: "Couronnes & prothèses",
          subtitle: "Bridges, couronnes et appareils",
          description:
            "Retrouvez confort de mastication et esthétique : couronnes et bridges fixes, ainsi que prothèses partielles ou complètes ajustées avec soin.",
          points: [
            "Couronnes et bridges fixes",
            "Prothèses partielles et complètes",
            "Ajustement précis et durable",
          ],
        },
        {
          id: "ortho",
          icon: "align",
          title: "Orthodontie",
          subtitle: "Appareils métalliques & transparents",
          description:
            "Alignement des dents et correction de l’occlusion par bagues ou aligneurs transparents, avec un suivi régulier personnalisé.",
          points: [
            "Options métalliques ou discrètes",
            "Suivi périodique attentif",
            "Sourire aligné et équilibré",
          ],
        },
        {
          id: "surgery",
          icon: "scissors",
          title: "Chirurgie buccale",
          subtitle: "Extractions & dents de sagesse",
          description:
            "Extraction de dents abîmées ou incluses sous anesthésie locale, accompagnée de conseils post-opératoires clairs pour une récupération sereine.",
          points: [
            "Extractions simples et chirurgicales",
            "Dents de sagesse incluses",
            "Conseils détaillés après l’acte",
          ],
        },
        {
          id: "pediatric",
          icon: "baby",
          title: "Dentisterie pédiatrique",
          subtitle: "Soins doux pour les enfants",
          description:
            "Nous faisons de la première visite un moment rassurant : prévention, protection des sillons, soins tout en douceur et apprentissage du brossage.",
          points: [
            "Accueil rassurant sans peur",
            "Soins préventifs adaptés",
            "Accompagnement doux des enfants",
          ],
        },
      ],
    },
    why: {
      eyebrow: "Pourquoi nous",
      title: "Votre confort et votre confiance avant tout",
      subtitle: "Des attentions concrètes qui transforment chaque visite en moment serein.",
      items: [
        {
          icon: "shieldCheck",
          title: "Stérilisation systématique",
          description: "Passage à l’autoclave et matériel à usage unique à chaque séance.",
        },
        {
          icon: "messageSquare",
          title: "Explications transparentes",
          description: "Plan de soins et tarifs présentés clairement avant de commencer.",
        },
        {
          icon: "feather",
          title: "Approche douce & posée",
          description: "Anesthésie locale et écoute dédiée aux patients anxieux et enfants.",
        },
        {
          icon: "clock",
          title: "Horaires flexibles",
          description: "Accueil continu de 8h00 à minuit, avant ou après le travail.",
        },
      ],
      stepsEyebrow: "Déroulement",
      stepsTitle: "Quatre étapes vers un sourire serein",
      stepsSubtitle: "De votre demande au suivi, tout reste simple et limpide.",
      steps: [
        {
          num: "01",
          title: "Demandez un créneau",
          description: "Indiquez votre nom, téléphone, jour souhaité et le soin.",
        },
        {
          num: "02",
          title: "Examen complet",
          description: "Bilan attentif des dents et gencives et écoute de vos besoins.",
        },
        {
          num: "03",
          title: "Plan de soins clair",
          description: "Présentation des options et des tarifs avant tout acte.",
        },
        {
          num: "04",
          title: "Soin & suivi",
          description: "Séances confortables et suivi attentif après chaque intervention.",
        },
      ],
      hoursBadge: "De 8h00 à minuit",
      hoursTitle: "Horaires d’ouverture",
      weekdaysLabel: "Samedi – Jeudi",
      weekdaysTime: "08:00 – 00:00",
      fridayLabel: "Vendredi",
      fridayTime: "16:00 – 00:00",
      hoursNote: "Nous accueillons les patients sur rendez-vous du matin jusqu’à minuit.",
    },
    aesthetic: {
      eyebrow: "Esthétique dentaire",
      title: "Souriez avec assurance… votre sourire le mérite",
      description:
        "Blanchiment sous contrôle médical, retouches esthétiques et facettes fidèles à la teinte naturelle.",
      cta: "Consultation esthétique",
      imageAlt: "Sourire lumineux et dents saines",
    },
    faq: {
      eyebrow: "FAQ",
      title: "Tout savoir avant votre visite",
      subtitle: "Réponses rapides aux questions les plus fréquentes.",
      items: [
        {
          q: "À quelle fréquence consulter le dentiste ?",
          a: "Un contrôle tous les 6 mois est recommandé pour dépister précocement caries et problèmes gingivaux et effectuer un détartrage.",
        },
        {
          q: "Le traitement de nerf est-il douloureux ?",
          a: "Il est pratiqué sous anesthésie locale. La plupart des patients sont soulagés rapidement car le soin élimine la cause de la douleur.",
        },
        {
          q: "Le blanchiment est-il sûr ?",
          a: "Réalisé sous supervision médicale avec une concentration adaptée, il est sûr. Une légère sensibilité passagère peut survenir quelques jours.",
        },
        {
          q: "L’orthodontie convient-elle aux adultes ?",
          a: "Oui, à tout âge dès lors que les gencives et les dents sont saines. Le bilan oriente vers l’option la plus adaptée.",
        },
        {
          q: "Que faut-il apporter à la première visite ?",
          a: "Une pièce d’identité, la liste de vos traitements médicaux éventuels et vos radios récentes si vous en possédez.",
        },
        {
          q: "Recevez-vous les enfants ?",
          a: "Oui, nous veillons à offrir aux enfants une expérience positive, rassurante et préventive.",
        },
        {
          q: "Quels sont vos horaires ?",
          a: "Du samedi au jeudi de 8h00 à minuit (00:00), et le vendredi de 16h00 à minuit.",
        },
        {
          q: "Comment prendre rendez-vous ?",
          a: "Cliquez sur « Prendre rendez-vous » et renseignez nom, téléphone, jour et soin en moins d’une minute, ou appelez le 0559 40 19 44.",
        },
      ],
      cardTitle: "Une autre question ?",
      cardDesc: "Appelez-nous ou envoyez un message sur WhatsApp, nous répondons avec plaisir.",
      cardCta: "Poser une question",
      whatsappQuestionPrefix: "Bonjour, j’ai une question :",
    },
    contact: {
      eyebrow: "Contact",
      title: "Prenez rendez-vous en moins d’une minute",
      subtitle: "Indiquez vos coordonnées, le jour et le soin : nous confirmons rapidement.",
      ctaBook: "Prendre rendez-vous",
      ctaCall: "Appel direct",
      hoursTitle: "Horaires d’ouverture",
      openNow: "Ouvert maintenant",
      closedNow: "Fermé maintenant",
      todayBadge: "Aujourd’hui",
      hoursHint: "La prise de rendez-vous préalable est recommandée.",
      infoTitle: "Coordonnées",
      phoneLabel: "Téléphone",
      phoneAction: "Appeler",
      whatsappLabel: "WhatsApp",
      whatsappAction: "Écrire",
      addressLabel: "Adresse",
      addressValue: "Bab Sebt, Blida 09000",
      directionsAction: "Itinéraire",
      hoursShortLabel: "Horaires",
      hoursShortValue: "Sam – Jeu 08:00 – 00:00 · Ven 16:00 – 00:00",
      mapEyebrow: "Nous trouver",
      mapTitle: "Au quartier Bab Sebt, Blida",
      mapSubtitle: "Bab Sebt, Blida 09000 — Algérie.",
      mapButton: "Itinéraire sur Google Maps",
      mapIframeTitle: "Carte Google Maps de la Clinique dentaire Bab Sebt",
    },
    booking: {
      title: "Rendez-vous",
      badge: "Moins d’une minute",
      closeAria: "Fermer",
      nameLabel: "Nom complet",
      namePlaceholder: "Votre nom et prénom",
      phoneLabel: "Téléphone",
      phonePlaceholder: "0559 00 00 00",
      dayLabel: "Jour souhaité",
      daySoonest: "Dès que possible",
      serviceLabel: "Soin souhaité",
      serviceGeneral: "Consultation générale",
      hoursNote: "Horaires : Sam – Jeu de 8h00 à minuit · Ven de 16h00 à minuit",
      errorName: "Veuillez saisir votre nom complet",
      errorPhone: "Veuillez saisir un numéro valide à 10 chiffres",
      submit: "Confirmer la demande",
      orCall: "Ou appelez directement :",
      confirmedTitle: "Demande enregistrée",
      confirmedDesc:
        "Votre message est prêt dans WhatsApp. Appuyez sur « Envoyer » et nous confirmerons votre créneau rapidement.",
      summaryTitle: "Récapitulatif",
      qrHint: "Sur ordinateur ? Scannez ce QR code avec votre téléphone pour envoyer la demande.",
      qrAlt: "QR code pour envoyer la demande de rendez-vous",
      sendWhatsapp: "Envoyer via WhatsApp",
      callClinic: "Appeler la clinique",
      copyDetails: "Copier les détails",
      copied: "Copié",
      editRequest: "Modifier la demande",
      waIntro: "Bonjour, je souhaite prendre rendez-vous à la Clinique dentaire Bab Sebt.",
      waName: "Nom complet",
      waPhone: "Téléphone",
      waDay: "Jour",
      waService: "Soin",
    },
    days: [
      { key: "sat", jsDay: 6, label: "Samedi", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "sun", jsDay: 0, label: "Dimanche", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "mon", jsDay: 1, label: "Lundi", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "tue", jsDay: 2, label: "Mardi", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "wed", jsDay: 3, label: "Mercredi", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "thu", jsDay: 4, label: "Jeudi", hours: "08:00 – 00:00", openHour: 8, closeHour: 24 },
      { key: "fri", jsDay: 5, label: "Vendredi", hours: "16:00 – 00:00", openHour: 16, closeHour: 24 },
    ],
    footer: {
      about:
        "Clinique dentaire Bab Sebt à Blida : soins généraux, endodontie, esthétique, orthodontie, prothèses, chirurgie et pédiatrie — de 8h à minuit.",
      quickLinks: "Liens rapides",
      contactTitle: "Contact",
      copyright: "Clinique dentaire Bab Sebt — Blida. Tous droits réservés.",
      backToTop: "Haut de page",
    },
    mobileDock: {
      call: "Appeler",
      book: "Rendez-vous",
    },
  },
};

export function getLiveClinicStatus(days: DayItem[], now = new Date()) {
  const jsDay = now.getDay();
  const today = days.find((d) => d.jsDay === jsDay) ?? days[0];
  const hour = now.getHours() + now.getMinutes() / 60;
  const isOpen = hour >= today.openHour && hour < today.closeHour;
  return { today, isOpen };
}
