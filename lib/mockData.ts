export const userProfile = {
  name: "Priya Sharma",
  email: "priya.sharma@gmail.com",
  avatar: "PS",
  memberSince: "Jan 2024",
  plan: "Pro",
  streakDays: 18,
  xp: 2340,
  level: 7,
  nextLevelXp: 3000,
};

export const scores = {
  cibil: {
    current: 742,
    previous: 724,
    change: +18,
    label: "CIBIL",
    color: "#4F46E5",
    max: 900,
    min: 300,
    lastUpdated: "Today, 9:00 AM",
  },
  crif: {
    current: 738,
    previous: 721,
    change: +17,
    label: "CRIF",
    color: "#0D9488",
    max: 900,
    min: 300,
    lastUpdated: "Yesterday",
  },
  experian: {
    current: 750,
    previous: 729,
    change: +21,
    label: "Experian",
    color: "#7C3AED",
    max: 900,
    min: 300,
    lastUpdated: "2 days ago",
  },
};

export const scoreHistory = [
  { month: "Dec", cibil: 698, crif: 694, experian: 701 },
  { month: "Jan", cibil: 706, crif: 703, experian: 712 },
  { month: "Feb", cibil: 714, crif: 711, experian: 718 },
  { month: "Mar", cibil: 720, crif: 718, experian: 725 },
  { month: "Apr", cibil: 724, crif: 721, experian: 729 },
  { month: "May", cibil: 742, crif: 738, experian: 750 },
];

export const scoreFactors = [
  {
    id: "payment",
    label: "Payment History",
    value: 94,
    weight: "35%",
    status: "excellent",
    icon: "✓",
    insight:
      "You've paid on time for 22 of 23 months. One missed payment in Oct 2024 is aging out.",
    tip: "Set up auto-pay to hit 100%.",
    neuroTip:
      "Your brain's reward system fires stronger when automating good habits — it removes the cognitive load of remembering.",
  },
  {
    id: "utilization",
    label: "Credit Utilization",
    value: 28,
    weight: "30%",
    status: "good",
    icon: "~",
    insight:
      "You're using 28% of your available ₹2.4L credit limit. Ideal is under 30%.",
    tip: "Request a limit increase to push utilization below 20%.",
    neuroTip:
      "Present bias makes us spend up to our limit. Treating 30% as a psychological ceiling rewires spending patterns.",
  },
  {
    id: "age",
    label: "Credit Age",
    value: 62,
    weight: "15%",
    status: "fair",
    icon: "⏱",
    insight:
      "Your oldest account is 4.2 years old. Average age is 2.8 years.",
    tip: "Don't close your oldest SBI card — it's your credit anchor.",
    neuroTip:
      "We tend to undervalue long-term assets (temporal discounting). Your old card is worth more than it feels.",
  },
  {
    id: "mix",
    label: "Credit Mix",
    value: 78,
    weight: "10%",
    status: "good",
    icon: "◈",
    insight:
      "You have a healthy mix: 1 home loan, 1 personal loan, 2 credit cards.",
    tip: "No action needed — your mix is well-diversified.",
    neuroTip:
      "Diversification applies to credit just as it does to investments. Your brain naturally seeks variety in financial tools.",
  },
  {
    id: "inquiries",
    label: "New Inquiries",
    value: 88,
    weight: "10%",
    status: "good",
    icon: "🔍",
    insight:
      "2 hard inquiries in the last 12 months. Each inquiry is 1–2 points.",
    tip: "Avoid applying for new credit until your score reaches 770.",
    neuroTip:
      "The excitement of new credit triggers dopamine — but each application costs you. Name the urge before acting on it.",
  },
];

export const cognitiveInsights = [
  {
    id: "present-bias",
    bias: "Present Bias",
    emoji: "⏳",
    severity: "medium",
    detected: true,
    title: "You're discounting future savings",
    description:
      "Your spending data shows you're paying ₹18,400/year in credit card interest — equivalent to a ₹1,533/month EMI you never signed up for.",
    action: "Switch ₹45,000 balance to a 0% transfer card and save ₹7,200.",
    science:
      "Present bias is the tendency to over-value immediate rewards vs future ones. Studies show naming this bias in real-time reduces its effect by 31%.",
    color: "amber",
  },
  {
    id: "loss-aversion",
    bias: "Loss Aversion",
    emoji: "🛡",
    severity: "low",
    detected: true,
    title: "Fear of loss is keeping your limit low",
    description:
      "You haven't requested a credit limit increase in 18 months, likely due to fear of rejection. But your score now qualifies you for ₹1.5L more.",
    action: "Request an increase today — approval probability: 87%.",
    science:
      "We feel losses ~2.5x more intensely than equivalent gains (Kahneman, 1979). A pre-computed 87% approval rate reframes the request as a likely win.",
    color: "brand",
  },
  {
    id: "status-quo",
    bias: "Status Quo Bias",
    emoji: "🔄",
    severity: "medium",
    detected: true,
    title: "Your old personal loan is costing you 2.1 points",
    description:
      "You're still paying 16.5% on a ₹85,000 personal loan from 2022. Refinancing at 11.2% would save ₹4,420 and improve your payment ratio.",
    action: "Compare refinance offers — takes 3 minutes.",
    science:
      "Status quo bias makes existing arrangements feel 'safe' even when alternatives are objectively better. The perceived effort of switching feels larger than it is.",
    color: "calm",
  },
  {
    id: "optimism",
    bias: "Optimism Bias",
    emoji: "☀️",
    severity: "low",
    detected: false,
    title: "Great job on emergency planning",
    description:
      "You have 3.2 months of expenses in savings. This reduces credit dependency during emergencies — a key credit-score protector.",
    action: "Aim for 6 months to fully insulate your score from life events.",
    science:
      "Optimism bias typically leads people to underestimate financial shocks. Your buffer shows you're actively countering this tendency.",
    color: "emerald",
  },
];

export const dailyHabits = [
  {
    id: "h1",
    title: "Check your utilization",
    description: "Log in to your card portal and note today's balance",
    xp: 15,
    streak: 18,
    completed: true,
    category: "monitoring",
    emoji: "📊",
    frequency: "daily",
  },
  {
    id: "h2",
    title: "Review tomorrow's payment dues",
    description: "Check if any EMI or minimum payment is due in the next 3 days",
    xp: 20,
    streak: 12,
    completed: true,
    category: "payments",
    emoji: "💳",
    frequency: "daily",
  },
  {
    id: "h3",
    title: "Read one NeuroScore insight",
    description: "Spend 2 minutes understanding a financial bias or credit tip",
    xp: 10,
    streak: 7,
    completed: false,
    category: "learning",
    emoji: "🧠",
    frequency: "daily",
  },
  {
    id: "h4",
    title: "Resist one impulse purchase",
    description: "Notice and name an impulse — even if you end up buying it",
    xp: 25,
    streak: 5,
    completed: false,
    category: "behavior",
    emoji: "🎯",
    frequency: "daily",
  },
  {
    id: "h5",
    title: "Weekly score check",
    description: "Review all 3 bureau scores and note any changes",
    xp: 30,
    streak: 8,
    completed: true,
    category: "monitoring",
    emoji: "📈",
    frequency: "weekly",
  },
];

export const achievements = [
  {
    id: "a1",
    title: "First Step",
    description: "Completed your first habit",
    emoji: "🎯",
    unlocked: true,
    date: "Jan 15, 2024",
  },
  {
    id: "a2",
    title: "Week Warrior",
    description: "7-day habit streak",
    emoji: "🔥",
    unlocked: true,
    date: "Jan 22, 2024",
  },
  {
    id: "a3",
    title: "Score Climber",
    description: "Improved score by 20+ points",
    emoji: "📈",
    unlocked: true,
    date: "Mar 10, 2024",
  },
  {
    id: "a4",
    title: "Bias Buster",
    description: "Read all 4 cognitive bias insights",
    emoji: "🧠",
    unlocked: true,
    date: "Apr 3, 2024",
  },
  {
    id: "a5",
    title: "Perfect Month",
    description: "Complete all habits for 30 days",
    emoji: "💎",
    unlocked: false,
    date: null,
  },
  {
    id: "a6",
    title: "750 Club",
    description: "Hit a 750+ CIBIL score",
    emoji: "🏆",
    unlocked: false,
    date: null,
  },
];

export const todayNudge = {
  title: "The 2-Minute Utilization Check",
  body: "Opening your credit card app right now — before checking social media — takes exactly 2 minutes and could be worth 8 points over the next quarter. Your brain's implementation intentions are strongest in the morning.",
  action: "Check Utilization Now",
  science: "Implementation intentions (if-then planning) increase follow-through by 3x vs vague goals.",
  emoji: "🧠",
  category: "Habit Formation",
};

export const actionPlan = [
  {
    id: "act1",
    priority: "high",
    title: "Request a credit limit increase on HDFC card",
    impact: "+8 to +12 points",
    effort: "Low — 3 min",
    deadline: "This week",
    reason: "Will drop your utilization from 28% to ~19%",
    done: false,
  },
  {
    id: "act2",
    priority: "medium",
    title: "Set up auto-pay for all cards",
    impact: "+5 to +8 points over 3 months",
    effort: "Low — 10 min",
    deadline: "Before next billing cycle",
    reason: "Eliminates late payment risk — the #1 score killer",
    done: true,
  },
  {
    id: "act3",
    priority: "medium",
    title: "Refinance personal loan at 11.2%",
    impact: "+3 to +5 points + ₹4,420 saved",
    effort: "Medium — compare 3 offers",
    deadline: "Next 30 days",
    reason: "Better loan terms improve your payment-to-balance ratio",
    done: false,
  },
  {
    id: "act4",
    priority: "low",
    title: "Add a secured FD-backed credit card",
    impact: "+4 to +6 points over 6 months",
    effort: "Low — 20 min",
    deadline: "Optional",
    reason: "Improves credit mix and increases available limit",
    done: false,
  },
];

export const testimonials = [
  {
    name: "Arjun Menon",
    city: "Bangalore",
    before: 634,
    after: 748,
    months: 7,
    quote:
      "I tried 3 credit apps before NeuroScore. The others just showed me a number. NeuroScore told me WHY my brain kept missing payments and exactly how to fix it. My score jumped 114 points in 7 months.",
    avatar: "AM",
    role: "Software Engineer",
  },
  {
    name: "Sneha Patel",
    city: "Ahmedabad",
    before: 681,
    after: 762,
    months: 5,
    quote:
      "The 'present bias' insight hit different. I genuinely didn't realize I was paying ₹16K/year in interest because of a mindset issue. NeuroScore made invisible patterns visible.",
    avatar: "SP",
    role: "Entrepreneur",
  },
  {
    name: "Rohit Kumar",
    city: "Delhi",
    before: 598,
    after: 721,
    months: 9,
    quote:
      "GoodScore kept charging me ₹99 mysteriously. NeuroScore's pricing is crystal clear — ₹199/month, no surprises. The habit tracker alone is worth it.",
    avatar: "RK",
    role: "Marketing Manager",
  },
];

export const pricingPlans = [
  {
    name: "Free",
    price: 0,
    period: "forever",
    description: "Start understanding your score",
    color: "slate",
    features: [
      "Monthly CIBIL score check",
      "Basic score factors",
      "1 cognitive bias insight",
      "Email nudges",
    ],
    cta: "Start Free",
    popular: false,
  },
  {
    name: "Pro",
    price: 199,
    period: "month",
    annualPrice: 1499,
    description: "Full neuroscience toolkit",
    color: "brand",
    features: [
      "All 3 bureaus weekly",
      "Full cognitive bias analysis",
      "Unlimited habit tracking",
      "Personalized action plan",
      "Score alert notifications",
      "Priority support",
      "No hidden charges",
    ],
    cta: "Start 14-day Free Trial",
    popular: true,
  },
  {
    name: "Family",
    price: 349,
    period: "month",
    annualPrice: 2999,
    description: "For you and your partner",
    color: "calm",
    features: [
      "Everything in Pro",
      "2 family members included",
      "Family score comparison",
      "Joint credit planning",
      "Couples finance insights",
      "Dedicated advisor (quarterly)",
    ],
    cta: "Start Family Trial",
    popular: false,
  },
];
