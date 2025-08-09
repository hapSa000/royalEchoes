// constants/TextConstants.ts

export const TEXT_CONSTANTS = {
  common: {
    submit: { en: "Submit", hi: "जमा करें" },
    cancel: { en: "Cancel", hi: "रद्द करें" },
    back: { en: "Back", hi: "वापस" },
    next: { en: "Next", hi: "अगला" },
    search: { en: "Search", hi: "खोजें" },
    language: { en: "Language", hi: "भाषा" },
  },

  home: {
    heading: { en: "Sand of Times", hi: "समय की रेत" },
    trending: { en: "Trending", hi: "ट्रेंडिंग" },
    oldIsGold: { en: "Old is Gold", hi: "पुराना है सोना" },
    popular: { en: "Popular", hi: "लोकप्रिय" },
    viewAll: { en: "View All", hi: "सभी देखें" },
  },

  storyDetails: {
    title: { en: "Story Details", hi: "कहानी का विवरण" },
    readMore: { en: "Read More", hi: "और पढ़ें" },
    duration: { en: "Duration", hi: "अवधि" },
    region: { en: "Region", hi: "क्षेत्र" },
    tags: { en: "Tags", hi: "टैग्स" },
    playAudio: { en: "Play Audio", hi: "ऑडियो चलाएं" },
  },

  auth: {
    login: { en: "Login", hi: "लॉग इन" },
    signup: { en: "Sign Up", hi: "साइन अप" },
    email: { en: "Email", hi: "ईमेल" },
    password: { en: "Password", hi: "पासवर्ड" },
    forgotPassword: { en: "Forgot Password?", hi: "पासवर्ड भूल गए?" },
  },

  settings: {
    title: { en: "Settings", hi: "सेटिंग्स" },
    changeLanguage: { en: "Change Language", hi: "भाषा बदलें" },
    darkMode: { en: "Dark Mode", hi: "डार्क मोड" },
  },

  errors: {
    network: { en: "Network Error", hi: "नेटवर्क त्रुटि" },
    required: { en: "This field is required", hi: "यह फ़ील्ड आवश्यक है" },
  },
} as const;

export type ScreenKeys = keyof typeof TEXT_CONSTANTS;
