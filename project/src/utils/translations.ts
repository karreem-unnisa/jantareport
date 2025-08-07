import { Translation } from '../types';

export const translations: Translation = {
  welcome: {
    english: "Welcome to JantaReport",
    hindi: "जंताReport में आपका स्वागत है",
    telugu: "JantaReport కి స్వాగతం",
    tamil: "JantaReport க்கு வரவேற்கிறோம்",
    bengali: "JantaReport-এ স্বাগতম",
    marathi: "JantaReport मध्ये आपले स्वागत आहे"
  },
  reportIssue: {
    english: "Report an Issue",
    hindi: "समस्या की रिपोर्ट करें",
    telugu: "సమస్యను నివేదించండి",
    tamil: "சிக்கலைப் புகாரளிக்கவும்",
    bengali: "একটি সমস্যা রিপোর্ট করুন",
    marathi: "समस्या नोंदवा"
  },
  viewIssues: {
    english: "View Issues",
    hindi: "समस्याएं देखें",
    telugu: "సమస్యలను చూడండి",
    tamil: "சிக்கல்களைக் காண்க",
    bengali: "সমস্যা দেখুন",
    marathi: "समस्या पहा"
  },
  recordVoice: {
    english: "Tap to Record Voice",
    hindi: "आवाज रिकॉर्ड करने के लिए टैप करें",
    telugu: "వాయిస్ రికార్డ్ చేయడానికి నొక్కండి",
    tamil: "குரல் பதிவு செய்ய தட்டவும்",
    bengali: "ভয়েস রেকর্ড করতে ট্যাপ করুন",
    marathi: "आवाज रेकॉर्ड करण्यासाठी टॅप करा"
  },
  typeMessage: {
    english: "Or type your message",
    hindi: "या अपना संदेश टाइप करें",
    telugu: "లేదా మీ సందేశాన్ని టైప్ చేయండి",
    tamil: "அல்லது உங்கள் செய்தியை டைப் செய்யவும்",
    bengali: "অথবা আপনার বার্তা টাইপ করুন",
    marathi: "किंवा तुमचा संदेश टाइप करा"
  },
  selectRegion: {
    english: "Select Your Region",
    hindi: "अपना क्षेत्र चुनें",
    telugu: "మీ ప్రాంతాన్ని ఎంచుకోండి",
    tamil: "உங்கள் பகுதியைத் தேர்ந்தெடுக்கவும்",
    bengali: "আপনার অঞ্চল নির্বাচন করুন",
    marathi: "तुमचा प्रदेश निवडा"
  },
  submit: {
    english: "Submit",
    hindi: "जमा करें",
    telugu: "సమర్పించండి",
    tamil: "சமர்ப்பிக்கவும்",
    bengali: "জমা দিন",
    marathi: "सबमिट करा"
  },
  pending: {
    english: "Pending",
    hindi: "लंबित",
    telugu: "పెండింగ్",
    tamil: "நிலுவையில்",
    bengali: "মুলতুবি",
    marathi: "प्रलंबित"
  },
  inProgress: {
    english: "In Progress",
    hindi: "प्रगति में",
    telugu: "పురోగతిలో",
    tamil: "முன்னேற்றத்தில்",
    bengali: "চলমান",
    marathi: "प्रगतीपथावर"
  },
  resolved: {
    english: "Resolved",
    hindi: "हल हो गया",
    telugu: "పరిష్కరించబడింది",
    tamil: "தீர்க்கப்பட்டது",
    bengali: "সমাধান হয়েছে",
    marathi: "निराकरण झाले"
  },
  categories: {
    roads: {
      english: "Roads",
      hindi: "सड़कें",
      telugu: "రోడ్లు",
      tamil: "சாலைகள்",
      bengali: "রাস্তা",
      marathi: "रस्ते"
    },
    water: {
      english: "Water",
      hindi: "पानी",
      telugu: "నీరు",
      tamil: "நீர்",
      bengali: "জল",
      marathi: "पाणी"
    },
    electricity: {
      english: "Electricity",
      hindi: "बिजली",
      telugu: "విద్యుత్",
      tamil: "மின்சாரம்",
      bengali: "বিদ্যুৎ",
      marathi: "वीज"
    },
    sanitation: {
      english: "Sanitation",
      hindi: "स्वच्छता",
      telugu: "పరిశుభ్రత",
      tamil: "துப்புரவு",
      bengali: "স্যানিটেশন",
      marathi: "स्वच्छता"
    },
    education: {
      english: "Education",
      hindi: "शिक्षा",
      telugu: "విద్య",
      tamil: "கல்வி",
      bengali: "শিক্ষা",
      marathi: "शिक्षण"
    },
    healthcare: {
      english: "Healthcare",
      hindi: "स्वास्थ्य सेवा",
      telugu: "ఆరోగ్య సేవ",
      tamil: "சுகாதாரம்",
      bengali: "স্বাস্থ্যসেবা",
      marathi: "आरोग्यसेवा"
    },
    other: {
      english: "Other",
      hindi: "अन्य",
      telugu: "ఇతరం",
      tamil: "மற்றவை",
      bengali: "অন্যান্য",
      marathi: "इतर"
    }
  }
};

export const getTranslation = (key: string, language: string): string => {
  const keys = key.split('.');
  let value: any = translations;
  
  for (const k of keys) {
    value = value?.[k];
  }
  
  return value?.[language as keyof typeof value] || key;
};