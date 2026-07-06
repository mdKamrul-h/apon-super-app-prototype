import type { LucideIcon } from 'lucide-react'
import {
  BadgeCheck,
  BadgePercent,
  Banknote,
  Building2,
  BriefcaseBusiness,
  BusFront,
  CircleHelp,
  CreditCard,
  Ellipsis,
  FileBadge2,
  Fingerprint,
  HeartPulse,
  Landmark,
  LifeBuoy,
  LockKeyhole,
  MessageCircle,
  Package,
  QrCode,
  ReceiptText,
  ScanLine,
  ShieldAlert,
  ShieldCheck,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Tractor,
  Truck,
  UserRoundCheck,
  Wallet,
  Wheat,
} from 'lucide-react'

export type NavItem = {
  label: string
  path: string
  icon: LucideIcon
}

export type ActionItem = {
  title: string
  subtitle: string
  icon: LucideIcon
  path?: string
  accent?: string
}

export type TransactionItem = {
  id: string
  title: string
  subtitle: string
  amount: number
  type: 'in' | 'out'
  icon: LucideIcon
}

export type ServiceItem = {
  title: string
  subtitle: string
  icon: LucideIcon
  path?: string
  accent?: string
}

export type ProductItem = {
  id: string
  title: string
  price: number
  unit: string
  badge: string
  category: 'চাল' | 'ডাল' | 'তেল' | 'মসলা' | 'পরিষ্কার'
  accent: string
}

export type LoanOffer = {
  id: string
  title: string
  amount: number
  apr: string
  tenor: string
  accent: string
}

export type SecurityFeature = {
  title: string
  description: string
  icon: LucideIcon
}

export type ChatThread = {
  id: string
  name: string
  preview: string
  time: string
  unread: number
  accent: string
  category?: 'ব্যক্তিগত' | 'ব্যবসা' | 'গ্রুপ' | 'কমিউনিটি'
  avatarLabel?: string
}

export type BusinessMetric = {
  label: string
  value: number
  color: string
}

export const appMeta = {
  name: 'Apon',
  tagline: 'বাংলাদেশের নিজের সুপার অ্যাপ',
  subline: 'চ্যাট, পেমেন্ট, ব্যবসা, সেবা ও ক্রেডিট স্কোর, সব এক অ্যাপে',
}

export const bottomNavItems: NavItem[] = [
  { label: 'হোম', path: '/home', icon: Sparkles },
  { label: 'চ্যাট', path: '/chat', icon: MessageCircle },
  { label: 'পেমেন্ট', path: '/payment', icon: QrCode },
  { label: 'ব্যবসা', path: '/business', icon: BriefcaseBusiness },
  { label: 'সেবা', path: '/services', icon: CircleHelp },
]

export const onboardingFeatures = [
  {
    title: 'সব সেবা এক অ্যাপে',
    description: 'পেমেন্ট, চ্যাট, বাজার, ঋণ, স্বাস্থ্যসেবা ও সরকারি সহায়তা',
    icon: Smartphone,
  },
  {
    title: 'নিরাপদ ও বিশ্বস্ত',
    description: 'পিন, ডিভাইস সুরক্ষা ও বায়োমেট্রিক নিয়ন্ত্রণ',
    icon: ShieldCheck,
  },
  {
    title: 'বাংলাদেশের জন্য',
    description: 'বাংলা ভাষা, স্থানীয় প্রয়োজন ও ক্ষুদ্র ব্যবসার কথা ভেবে',
    icon: Landmark,
  },
]

export const quickActions: ActionItem[] = [
  {
    title: 'টাকা পাঠান',
    subtitle: 'মোবাইলে বা Apon অ্যাকাউন্টে',
    icon: Wallet,
    path: '/payment/send',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'QR স্ক্যান',
    subtitle: 'দোকান ও বিল পেমেন্ট',
    icon: ScanLine,
    path: '/payment/qr',
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'ডিজিটাল খাতা',
    subtitle: 'বাকির হিসাব রাখুন',
    icon: ReceiptText,
    path: '/khata',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'সেবা নিন',
    subtitle: 'স্বাস্থ্য, কৃষি, টিকিট, চাকরি',
    icon: CircleHelp,
    path: '/services',
    accent: 'from-blue-500 to-indigo-500',
  },
]

export const homeQuickActions: ActionItem[] = [
  {
    title: 'টাকা পাঠান',
    subtitle: 'তাৎক্ষণিক',
    icon: Wallet,
    path: '/payment/send',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'QR পে',
    subtitle: 'স্ক্যান করুন',
    icon: ScanLine,
    path: '/payment/qr',
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'বিল পেমেন্ট',
    subtitle: 'সব বিল',
    icon: FileBadge2,
    path: '/payment',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'মোবাইল রিচার্জ',
    subtitle: 'সব অপারেটর',
    icon: Smartphone,
    path: '/payment',
    accent: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'খাতা',
    subtitle: 'হিসাব রাখুন',
    icon: ReceiptText,
    path: '/khata',
    accent: 'from-orange-500 to-amber-500',
  },
  {
    title: 'ব্যবসা',
    subtitle: 'ড্যাশবোর্ড',
    icon: BriefcaseBusiness,
    path: '/business',
    accent: 'from-teal-500 to-emerald-600',
  },
]

export const homeTransactions: TransactionItem[] = [
  {
    id: 'tx-1',
    title: 'বিদ্যুৎ বিল',
    subtitle: 'বিল পেমেন্ট',
    amount: 1150,
    type: 'out',
    icon: FileBadge2,
  },
  {
    id: 'tx-2',
    title: 'Green Mart',
    subtitle: 'বাজার পেমেন্ট',
    amount: 1680,
    type: 'out',
    icon: ShoppingBag,
  },
  {
    id: 'tx-3',
    title: 'রাহিম ভাই',
    subtitle: 'টাকা পাঠানো',
    amount: 450,
    type: 'out',
    icon: Wallet,
  },
  {
    id: 'tx-4',
    title: 'মোবাইল রিচার্জ',
    subtitle: 'গ্রামীণফোন',
    amount: 200,
    type: 'out',
    icon: Smartphone,
  },
]

export const serviceItems: ServiceItem[] = [
  {
    title: 'স্বাস্থ্যসেবা',
    subtitle: 'ডাক্তার, ভিডিও কল',
    icon: HeartPulse,
    accent: 'bg-emerald-50 text-emerald-700',
  },
  {
    title: 'কৃষি সহায়তা',
    subtitle: 'দাম, রোগ, ফসল',
    icon: Tractor,
    accent: 'bg-green-50 text-green-700',
  },
  {
    title: 'সরকারি সেবা',
    subtitle: 'এনআইডি, আবেদন',
    icon: Landmark,
    accent: 'bg-blue-50 text-blue-700',
  },
  {
    title: 'টিকিট',
    subtitle: 'বাস, ট্রেন, ইভেন্ট',
    icon: BusFront,
    accent: 'bg-orange-50 text-orange-700',
  },
  {
    title: 'শিক্ষা',
    subtitle: 'কোর্স ও প্রশিক্ষণ',
    icon: BadgePercent,
    accent: 'bg-purple-50 text-purple-700',
  },
  {
    title: 'চাকরি',
    subtitle: 'স্থানীয় সুযোগ',
    icon: BriefcaseBusiness,
    accent: 'bg-cyan-50 text-cyan-700',
  },
]

export const marketplaceProducts: ProductItem[] = [
  {
    id: 'p1',
    title: 'মিনিকেট চাল',
    price: 820,
    unit: '৫ কেজি',
    badge: 'সেরা দাম',
    category: 'চাল',
    accent: 'from-emerald-100 via-white to-lime-100',
  },
  {
    id: 'p2',
    title: 'সরিষার তেল',
    price: 180,
    unit: '১ লিটার',
    badge: 'দৈনন্দিন',
    category: 'তেল',
    accent: 'from-amber-100 via-white to-yellow-100',
  },
  {
    id: 'p3',
    title: 'মসুর ডাল',
    price: 130,
    unit: '১ কেজি',
    badge: 'জনপ্রিয়',
    category: 'ডাল',
    accent: 'from-orange-100 via-white to-amber-100',
  },
  {
    id: 'p4',
    title: 'ডিম',
    price: 580,
    unit: '৩০ পিস',
    badge: 'তাজা',
    category: 'পরিষ্কার',
    accent: 'from-stone-100 via-white to-slate-100',
  },
  {
    id: 'p5',
    title: 'আলু',
    price: 52,
    unit: '১ কেজি',
    badge: 'নতুন',
    category: 'পরিষ্কার',
    accent: 'from-yellow-100 via-white to-orange-100',
  },
  {
    id: 'p6',
    title: 'টমেটো',
    price: 82,
    unit: '১ কেজি',
    badge: 'তাজা',
    category: 'মসলা',
    accent: 'from-rose-100 via-white to-red-100',
  },
]

export const loanOffers: LoanOffer[] = [
  {
    id: 'l1',
    title: 'ব্যক্তিগত ঋণ',
    amount: 50000,
    apr: '১৩.৬%',
    tenor: '১২ মাস',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    id: 'l2',
    title: 'দোকান সহায়তা ঋণ',
    amount: 200000,
    apr: '১১.৮%',
    tenor: '১৮ মাস',
    accent: 'from-sky-500 to-blue-600',
  },
  {
    id: 'l3',
    title: 'কৃষি মৌসুমি ঋণ',
    amount: 80000,
    apr: '১০.৯%',
    tenor: '৯ মাস',
    accent: 'from-emerald-500 to-teal-600',
  },
]

export const securityFeatures: SecurityFeature[] = [
  {
    title: 'ডিভাইস সুরক্ষা',
    description: 'আপনার অনুমতি ছাড়া অন্য ডিভাইসে লগইন বন্ধ',
    icon: Smartphone,
  },
  {
    title: 'বায়োমেট্রিক ও পিন',
    description: 'অ্যাপ খোলার আগে সুরক্ষিত যাচাই',
    icon: UserRoundCheck,
  },
  {
    title: '২৪/৭ সহায়তা',
    description: 'সন্দেহজনক লেনদেন হলে দ্রুত সহায়তা নিন',
    icon: LifeBuoy,
  },
]

export const chatThreads: ChatThread[] = [
  {
    id: '1',
    name: 'রাকিব ভাই',
    preview: 'ভাই, আজকে দেখা হবে তো?',
    time: '9:30 AM',
    unread: 2,
    accent: 'bg-emerald-500',
    category: 'ব্যক্তিগত',
    avatarLabel: 'রা',
  },
  {
    id: '2',
    name: 'মা',
    preview: 'খেয়েছ? বাসায় ফেরার সময় ফোন দিও।',
    time: '8:15 AM',
    unread: 1,
    accent: 'bg-rose-500',
    category: 'ব্যক্তিগত',
    avatarLabel: 'মা',
  },
  {
    id: '3',
    name: 'Green Mart',
    preview: 'আজকের সবজি অফার এখন লাইভ আছে।',
    time: 'গতকাল',
    unread: 0,
    accent: 'bg-green-500',
    category: 'ব্যবসা',
    avatarLabel: 'জি',
  },
  {
    id: '4',
    name: 'বাজার কমিটি',
    preview: 'আগামীকাল সকালের মিটিং ৯টায়।',
    time: 'গতকাল',
    unread: 4,
    accent: 'bg-blue-500',
    category: 'কমিউনিটি',
    avatarLabel: 'ব',
  },
  {
    id: '5',
    name: 'ফারহানা আপা',
    preview: 'ডকুমেন্টটা দেখে জানিও, প্লিজ।',
    time: 'সোম',
    unread: 0,
    accent: 'bg-violet-500',
    category: 'ব্যক্তিগত',
    avatarLabel: 'ফা',
  },
  {
    id: '6',
    name: 'পাড়া ব্যবসায়ী কমিউনিটি',
    preview: 'নতুন ঋণ সুবিধা নিয়ে আলোচনা হচ্ছে।',
    time: 'সোম',
    unread: 0,
    accent: 'bg-violet-500',
    category: 'গ্রুপ',
    avatarLabel: 'পা',
  },
  {
    id: '7',
    name: 'কৃষক গ্রুপ',
    preview: 'আজ আবহাওয়ার আপডেট দেখে নিন।',
    time: 'সোম',
    unread: 0,
    accent: 'bg-amber-500',
    category: 'গ্রুপ',
    avatarLabel: 'কৃ',
  },
]

export const businessMetrics: BusinessMetric[] = [
  { label: 'আজকের বিক্রি', value: 8450, color: '#14b8a6' },
  { label: 'খরচ', value: 2350, color: '#f97316' },
  { label: 'লাভ', value: 6100, color: '#3b82f6' },
]

export const businessTrend = [
  { name: 'শনি', sales: 3200, expenses: 1800 },
  { name: 'রবি', sales: 4800, expenses: 2200 },
  { name: 'সোম', sales: 4100, expenses: 2000 },
  { name: 'মঙ্গল', sales: 6100, expenses: 2300 },
  { name: 'বুধ', sales: 5400, expenses: 2500 },
  { name: 'বৃহ', sales: 7200, expenses: 2600 },
]

export const creditFactors = [
  { label: 'সময়মতো বিল', value: 90 },
  { label: 'নিয়মিত লেনদেন', value: 84 },
  { label: 'ব্যবসার কার্যক্রম', value: 78 },
  { label: 'সঞ্চয়ের অভ্যাস', value: 66 },
]

export const profileMenu = [
  'ব্যক্তিগত তথ্য',
  'ব্যবসার প্রোফাইল',
  'পেমেন্ট সেটিংস',
  'ক্রেডিট রিপোর্ট',
  'ভাষা',
  'সাহায্য',
  'নিরাপত্তা',
  'লগ আউট',
]

export const khataEntries = [
  { name: 'আল আমিন স্টোর', due: 3200, status: 'পাবেন' },
  { name: 'সুমন ট্রেডার্স', due: 2000, status: 'পাবেন' },
  { name: 'নাসিমা বুটিকস', due: 900, status: 'দেবেন' },
]

export const serviceHighlights = [
  {
    title: 'স্বাস্থ্য সাথী',
    subtitle: 'বিশেষজ্ঞ ডাক্তার ও দ্রুত পরামর্শ',
    icon: HeartPulse,
  },
  {
    title: 'কৃষক সহায়তা',
    subtitle: 'ফসলের দাম, রোগ ও আবহাওয়া আপডেট',
    icon: Wheat,
  },
  {
    title: 'সরকারি সহায়তা',
    subtitle: 'এনআইডি, আবেদন, ভর্তুকি ও তথ্য',
    icon: Landmark,
  },
]

export const paymentActions: ActionItem[] = [
  {
    title: 'টাকা পাঠান',
    subtitle: 'তাৎক্ষণিক',
    icon: Wallet,
    path: '/payment/send',
    accent: 'from-emerald-500 to-teal-500',
  },
  {
    title: 'টাকা চান',
    subtitle: 'অনুরোধ পাঠান',
    icon: CreditCard,
    path: '/payment/send',
    accent: 'from-sky-500 to-cyan-500',
  },
  {
    title: 'QR পে',
    subtitle: 'স্ক্যান করুন',
    icon: ScanLine,
    path: '/payment/qr',
    accent: 'from-violet-500 to-fuchsia-500',
  },
  {
    title: 'মোবাইল রিচার্জ',
    subtitle: 'সব অপারেটর',
    icon: Smartphone,
    path: '/payment',
    accent: 'from-blue-500 to-indigo-500',
  },
  {
    title: 'বিল পেমেন্ট',
    subtitle: 'সব বিল',
    icon: FileBadge2,
    path: '/payment',
    accent: 'from-orange-500 to-amber-500',
  },
  {
    title: 'ক্যাশ আউট',
    subtitle: 'এজেন্ট',
    icon: Banknote,
    path: '/payment',
    accent: 'from-emerald-500 to-lime-500',
  },
  {
    title: 'ব্যাংক ট্রান্সফার',
    subtitle: 'ব্যাংকে পাঠান',
    icon: Building2,
    path: '/payment',
    accent: 'from-teal-500 to-cyan-600',
  },
  {
    title: 'আরও',
    subtitle: 'অন্যান্য',
    icon: Ellipsis,
    path: '/payment',
    accent: 'from-slate-500 to-slate-700',
  },
]

export const supportItems = [
  { title: 'জরুরি সহায়তা', icon: LifeBuoy },
  { title: 'লেনদেন বিরোধ', icon: ShieldCheck },
  { title: 'ডেটা গোপনীয়তা', icon: Package },
  { title: 'বীমা ও সুরক্ষা', icon: Truck },
]

export const chatStoryItems = [
  { label: 'আমার স্টোরি', accent: 'from-emerald-500 to-teal-500' },
  { label: 'পরিবার', accent: 'from-sky-500 to-blue-600' },
  { label: 'Green Mart', accent: 'from-green-500 to-emerald-600' },
  { label: 'বাজার কমিটি', accent: 'from-violet-500 to-indigo-600' },
]

export const chatFilters = ['সব', 'ব্যক্তিগত', 'ব্যবসা', 'গ্রুপ', 'কমিউনিটি']

export const chatMessages = [
  {
    id: 'm1',
    sender: 'other',
    type: 'text',
    text: 'আসসালামু আলাইকুম ভাই, আজকে চায়ের দোকানে যাবেন?',
    time: '9:28 AM',
  },
  {
    id: 'm2',
    sender: 'me',
    type: 'text',
    text: 'ওয়ালাইকুম আসসালাম। জি ভাই, ১০টার পরে যেতে পারি।',
    time: '9:28 AM',
  },
  {
    id: 'm3',
    sender: 'other',
    type: 'voice',
    text: 'ভয়েস নোট',
    time: '9:29 AM',
    duration: '0:12',
  },
  {
    id: 'm4',
    sender: 'other',
    type: 'text',
    text: 'ঠিক আছে। চা খাওয়ার বিলটা আমি আগে দিচ্ছি।',
    time: '9:29 AM',
  },
  {
    id: 'm5',
    sender: 'me',
    type: 'text',
    text: 'আচ্ছা, আমি অ্যাপে পাঠিয়ে দিচ্ছি।',
    time: '9:30 AM',
  },
]

export const homeDashboard = {
  greeting: 'আসসালামু আলাইকুম, রাহিম ভাই',
  walletBalance: 12680.5,
  creditScore: 742,
  creditStatus: 'ভালো',
  loanReminder: {
    date: '১২ জুলাই',
    amount: 3500,
    cta: 'এখন পেমেন্ট করুন',
  },
}

export const paymentDashboard = {
  recentPayments: [
    {
      id: 'pay-1',
      title: 'রাকিব ভাই',
      subtitle: 'টাকা পাঠানো',
      amount: 450,
      type: 'out' as const,
      icon: Wallet,
    },
    {
      id: 'pay-2',
      title: 'বিদ্যুৎ বিল',
      subtitle: 'বিল পেমেন্ট',
      amount: 1150,
      type: 'out' as const,
      icon: FileBadge2,
    },
    {
      id: 'pay-3',
      title: 'Green Mart',
      subtitle: 'দোকান পেমেন্ট',
      amount: 1680,
      type: 'out' as const,
      icon: ShoppingBag,
    },
  ],
  sendMoney: {
    recipient: 'রাকিব ভাই',
    phone: '01712-345678',
    amount: 450,
    balance: 12680.5,
    purpose: 'চা খাওয়ার বিল',
    transactionId: 'APN-SND-240712',
  },
  qrPayment: {
    merchant: 'Green Mart',
    status: 'যাচাইকৃত মার্চেন্ট',
    amount: 1250,
    transactionId: 'APN-QR-918250',
  },
}

export const businessDashboard = {
  profile: {
    name: 'Green Mart',
    address: 'মিরপুর-১০, ঢাকা',
  },
  quickActions: [
    {
      title: 'বিক্রি যোগ করুন',
      subtitle: 'নতুন বিক্রি',
      icon: Wallet,
      path: '/business',
      accent: 'from-emerald-500 to-teal-500',
    },
    {
      title: 'খরচ যোগ করুন',
      subtitle: 'খরচ লিখুন',
      icon: Banknote,
      path: '/business',
      accent: 'from-orange-500 to-amber-500',
    },
    {
      title: 'পণ্য',
      subtitle: 'স্টক দেখুন',
      icon: ShoppingBag,
      path: '/marketplace',
      accent: 'from-sky-500 to-cyan-500',
    },
    {
      title: 'রিপোর্ট',
      subtitle: 'বিক্রি রিপোর্ট',
      icon: FileBadge2,
      path: '/business',
      accent: 'from-violet-500 to-fuchsia-500',
    },
    {
      title: 'QR পেমেন্ট',
      subtitle: 'স্ক্যান নিন',
      icon: ScanLine,
      path: '/payment/qr',
      accent: 'from-teal-500 to-emerald-600',
    },
    {
      title: 'খাতা',
      subtitle: 'পাওনা বাকি',
      icon: ReceiptText,
      path: '/khata',
      accent: 'from-blue-500 to-indigo-500',
    },
  ],
  inventoryAlerts: ['সরিষার তেল কম আছে', 'চাল স্টক কম'],
  tip: 'নিয়মিত লেনদেন লিখলে আপনার ক্রেডিট স্কোর বাড়বে',
}

export const creditScoreData = {
  score: 742,
  max: 900,
  status: 'ভালো',
  leadText: 'আপনি ৬৮% মানুষের চেয়ে এগিয়ে আছেন',
  positive: ['সময়মতো কিস্তি', 'নিয়মিত ডিজিটাল লেনদেন', 'ব্যবসার বিক্রি রেকর্ড'],
  negative: ['অসম্পূর্ণ কেওয়াইসি', 'একবার দেরিতে পেমেন্ট'],
  breakdown: [
    { label: 'পেমেন্ট ইতিহাস', value: 88 },
    { label: 'বর্তমান ব্যবসা মূল্যায়ন', value: 81 },
    { label: 'লেনদেন ধারাবাহিকতা', value: 76 },
    { label: 'পরিচয় যাচাই', value: 62 },
  ],
  tips: ['নিয়মিত লেনদেন লিখুন', 'কিস্তি সময়মতো দিন', 'কেওয়াইসি সম্পন্ন করুন'],
  loanLimit: 50000,
}

export const loanPrototype = {
  eligibleAmount: 50000,
  minAmount: 5000,
  maxAmount: 200000,
  tenureOptions: ['৬ মাস', '১২ মাস', '১৮ মাস', '২৪ মাস'],
  offers: [
    { id: 'lo-1', name: 'আশা ফাইন্যান্স', rate: '১৩.৬%', accent: 'from-violet-500 to-fuchsia-500' },
    { id: 'lo-2', name: 'জনতা ব্যাংক', rate: '১১.২%', accent: 'from-emerald-500 to-teal-600' },
    { id: 'lo-3', name: 'ব্র্যাক ব্যাংক', rate: '১২.৪%', accent: 'from-sky-500 to-blue-600' },
    { id: 'lo-4', name: 'এনজিও পার্টনার', rate: '১০.৯%', accent: 'from-orange-500 to-amber-500' },
  ],
}

export const servicesMiniApps = [
  { title: 'ডাক্তার', subtitle: 'পরামর্শ', icon: HeartPulse, accent: 'bg-emerald-50 text-emerald-700' },
  { title: 'কৃষি সহায়তা', subtitle: 'ফসল', icon: Tractor, accent: 'bg-green-50 text-green-700' },
  { title: 'টিকেট', subtitle: 'বাস-ট্রেন', icon: BusFront, accent: 'bg-orange-50 text-orange-700' },
  { title: 'কুরিয়ার', subtitle: 'পার্সেল', icon: Package, accent: 'bg-sky-50 text-sky-700' },
  { title: 'চাকরি', subtitle: 'সুযোগ', icon: BriefcaseBusiness, accent: 'bg-cyan-50 text-cyan-700' },
  { title: 'শিক্ষা', subtitle: 'কোর্স', icon: BadgePercent, accent: 'bg-violet-50 text-violet-700' },
  { title: 'সরকারি সেবা', subtitle: 'আবেদন', icon: Landmark, accent: 'bg-blue-50 text-blue-700' },
  { title: 'বীমা', subtitle: 'সুরক্ষা', icon: ShieldCheck, accent: 'bg-teal-50 text-teal-700' },
  { title: 'বাজার', subtitle: 'পণ্য', icon: ShoppingBag, accent: 'bg-lime-50 text-lime-700' },
  { title: 'ট্যাক্স সহায়তা', subtitle: 'হিসাব', icon: FileBadge2, accent: 'bg-amber-50 text-amber-700' },
  { title: 'ট্রেড লাইসেন্স', subtitle: 'নবায়ন', icon: ReceiptText, accent: 'bg-indigo-50 text-indigo-700' },
  { title: 'আরও', subtitle: 'সব সেবা', icon: Ellipsis, accent: 'bg-slate-100 text-slate-700' },
]

export const profileData = {
  name: 'আব্দুল্লাহ আল রাহিম',
  phone: '01712-345678',
  verified: 'যাচাইকৃত',
}

export const securityTrustFeatures = [
  { title: 'এনআইডি যাচাইকৃত', description: 'পরিচয় নিশ্চিত', icon: UserRoundCheck },
  { title: 'টু-ফ্যাক্টর চালু', description: 'ডাবল সুরক্ষা', icon: ShieldCheck },
  { title: 'এসএসএল এনক্রিপশন', description: 'ডেটা সুরক্ষিত', icon: LockKeyhole },
  { title: 'পিন সুরক্ষা', description: 'অ্যাকাউন্ট লক', icon: Fingerprint },
  { title: 'প্রতারণা সতর্কতা', description: 'ঝুঁকি শনাক্ত', icon: ShieldAlert },
  { title: 'ডেটা সম্মতি', description: 'আপনার নিয়ন্ত্রণ', icon: BadgeCheck },
]

export const securityConsentItems = [
  'ক্রেডিট স্কোরের জন্য লেনদেন ডেটা',
  'ঋণ অফারের জন্য ব্যবসার ডেটা',
  'মার্কেটিং নোটিফিকেশন',
]
