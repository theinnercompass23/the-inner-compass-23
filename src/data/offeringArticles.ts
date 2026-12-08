export interface OfferingArticleFaq {
  q: string;
  a: string;
}

export interface OfferingArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface OfferingArticle {
  slug: string;
  badge: string;
  title: string;
  subtitle: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  category: string;
  readTime: string;
  date: string;
  image: string;
  intro: string[];
  sections: OfferingArticleSection[];
  faqs: OfferingArticleFaq[];
}

export const OFFERING_ARTICLES: OfferingArticle[] = [
  {
    slug: "innerva",
    badge: "Pathway 01 · Discover Yourself",
    title: "INNERVA: Discover Yourself Through Self-Awareness & Emotional Intelligence",
    subtitle: "Build clarity around your identity, emotions, and inner confidence.",
    metaTitle: "INNERVA — Self-Awareness, Identity & Emotional Intelligence | The Inner Compass 23",
    metaDescription:
      "Learn how INNERVA by The Inner Compass 23 helps teenagers, adults, and shy learners build self-awareness, identity clarity, emotional intelligence, and inner confidence.",
    keywords: [
      "INNERVA",
      "The Inner Compass 23",
      "self-awareness programme",
      "emotional intelligence training",
      "inner confidence",
      "identity clarity",
    ],
    category: "Flagship Pathway",
    readTime: "6 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Many people try to fix social hesitation or loneliness by forcing themselves to speak louder in rooms where they still feel unsure inside. True confidence does not start on the outside—it starts with understanding who you are, what you feel, and why certain moments trigger self-doubt.",
      "INNERVA is the first flagship pathway at The Inner Compass 23. Designed around self-awareness, identity, emotional intelligence, and inner confidence, it gives participants a calm, structured space to reconnect with themselves before stepping into deeper social and leadership growth.",
    ],
    sections: [
      {
        heading: "What INNERVA Focuses On",
        paragraphs: [
          "Rather than offering generic motivational advice, INNERVA guides participants through practical self-reflection and real-life emotional awareness.",
        ],
        bullets: [
          "Self-awareness: Recognizing recurring thought loops, hesitation patterns, and emotional triggers.",
          "Identity clarity: Separating who you truly are from external expectations and past criticism.",
          "Emotional intelligence: Naming feelings accurately and responding thoughtfully instead of shutting down.",
          "Inner confidence: Developing quiet self-trust that stays steady even in unfamiliar rooms.",
        ],
      },
      {
        heading: "Who Should Start With INNERVA",
        paragraphs: [
          "INNERVA is tailored across our four audience categories—teenagers, adults, shy and socially hesitant children, and children with diverse abilities—with age-appropriate pacing.",
          "You can participate through small Group Interaction cohorts, Private One-to-One sessions, or as Stage 1 of the Complete Journey across Foundation, Development, and Mastery levels.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is INNERVA at The Inner Compass 23?",
        a: "INNERVA is our foundational flagship growth pathway focused on self-awareness, identity clarity, emotional intelligence, and building inner confidence from within.",
      },
      {
        q: "Is INNERVA only for adults or also for teenagers and children?",
        a: "INNERVA is available in age-banded formats for teenagers, adults, shy and socially hesitant children, and children with diverse abilities.",
      },
      {
        q: "Can I take INNERVA privately one-to-one instead of a group?",
        a: "Yes. Every pathway offers three participation options: Group Interaction, Private One-to-One, and the Complete Journey.",
      },
      {
        q: "How is INNERVA different from traditional therapy?",
        a: "INNERVA is a structured personal growth and emotional confidence pathway focused on self-awareness and practical communication habits, rather than clinical psychiatric treatment.",
      },
      {
        q: "What comes after completing INNERVA?",
        a: "Most participants naturally progress to KINORA (Connect With Others) and NEXTORA (Grow Beyond Limits), or continue in The Growth Circle community.",
      },
    ],
  },
  {
    slug: "kinora",
    badge: "Pathway 02 · Connect With Others",
    title: "KINORA: Social Confidence, Communication, Empathy & Belonging",
    subtitle: "Bridge the gap between inner clarity and meaningful human relationships.",
    metaTitle: "KINORA — Social Confidence, Communication & Belonging | The Inner Compass 23",
    metaDescription:
      "Discover KINORA by The Inner Compass 23: practical social confidence, active communication, empathy, and relationship-building for teenagers, adults, and children.",
    keywords: [
      "KINORA",
      "social confidence training",
      "how to connect with others",
      "communication skills",
      "overcoming social hesitation",
      "The Inner Compass 23",
    ],
    category: "Flagship Pathway",
    readTime: "6 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Knowing yourself is only half the journey. Many thoughtful, capable people still freeze when starting a conversation, struggle to express boundaries, or leave group gatherings feeling invisible.",
      "KINORA is our second flagship pathway—built specifically to help individuals turn inner awareness into warm, natural human connection.",
    ],
    sections: [
      {
        heading: "Core Pillars of KINORA",
        paragraphs: [
          "KINORA focuses on real-world interpersonal practice in a judgement-free environment.",
        ],
        bullets: [
          "Social confidence: Entering conversations smoothly without rehearsing every sentence in anxiety.",
          "Communication skills: Speaking clearly, listening actively, and reading social cues comfortably.",
          "Empathy & perspective-taking: Understanding others deeply without losing your own voice.",
          "Relationships & belonging: Turning casual acquaintances into supportive, lasting connections.",
        ],
      },
      {
        heading: "Three Progressive Levels of Growth",
        paragraphs: [
          "Like all signature pathways, KINORA moves through Level 1 (Foundation), Level 2 (Development), and Level 3 (Mastery & Application) so confidence becomes second nature.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does KINORA help with?",
        a: "KINORA helps participants overcome social hesitation, improve everyday communication, practice empathy, and build authentic friendships and belonging.",
      },
      {
        q: "Do I need to complete INNERVA before joining KINORA?",
        a: "While many learners start with INNERVA, you can join KINORA directly if your primary goal is social confidence and interpersonal communication.",
      },
      {
        q: "Are KINORA sessions practical or theory-based?",
        a: "KINORA is practice-first, combining guided conversation exercises, role-play, and real-world reflection.",
      },
      {
        q: "Can shy children or single children join KINORA?",
        a: "Yes. Younger learners and single children are supported through tailored cohorts alongside our S.C.O.U.T children's wing.",
      },
      {
        q: "How do I know if KINORA is right for me?",
        a: "You can start with our Loneliness & Connection Assessment or The Discovery Experience to get a personalized recommendation.",
      },
    ],
  },
  {
    slug: "nextora",
    badge: "Pathway 03 · Grow Beyond Limits",
    title: "NEXTORA: Independence, Decision-Making, Leadership & Resilience",
    subtitle: "Turn inner confidence into decisive action and everyday life leadership.",
    metaTitle: "NEXTORA — Leadership, Independence & Resilience | The Inner Compass 23",
    metaDescription:
      "Explore NEXTORA by The Inner Compass 23: build independence, clear decision-making, leadership, emotional resilience, and practical life skills.",
    keywords: [
      "NEXTORA",
      "leadership and resilience",
      "decision making skills",
      "personal independence",
      "life skills programme",
      "The Inner Compass 23",
    ],
    category: "Flagship Pathway",
    readTime: "6 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Once you understand yourself and connect comfortably with others, the next step is stepping forward into independence. Many capable individuals hold back from leadership, major life decisions, or new opportunities because they fear making mistakes.",
      "NEXTORA is the third flagship pathway at The Inner Compass 23—designed to help participants grow beyond self-imposed limits and navigate life with poise.",
    ],
    sections: [
      {
        heading: "What You Develop in NEXTORA",
        paragraphs: [
          "NEXTORA bridges personal growth and real-world execution across five core areas:",
        ],
        bullets: [
          "Independence: Trusting your own judgment without constant external validation.",
          "Decision-making: Evaluating choices calmly under pressure without overthinking.",
          "Leadership: Speaking up, taking initiative, and guiding others with empathy.",
          "Resilience & life skills: Recovering from setbacks with clarity and practical problem-solving.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who is NEXTORA built for?",
        a: "NEXTORA is ideal for teenagers preparing for independence, adults stepping into leadership or life transitions, and learners ready to apply confidence in real-world settings.",
      },
      {
        q: "What skills does NEXTORA cover?",
        a: "NEXTORA covers independence, decision-making, calm leadership, emotional resilience, and practical everyday life skills.",
      },
      {
        q: "Can NEXTORA be taken one-to-one?",
        a: "Yes. You can join NEXTORA in Group Interaction, Private One-to-One, or as part of the Complete Journey.",
      },
      {
        q: "How does NEXTORA handle overthinking around decisions?",
        a: "Participants practice structured decision frameworks and resilience exercises that replace hesitation loops with clear, grounded action.",
      },
    ],
  },
  {
    slug: "loneliness-and-connection-assessment",
    badge: "Entry Point 01 · Assessment",
    title: "Loneliness & Connection Assessment: Understand Your Disconnection",
    subtitle: "Identify hidden isolation patterns and clear steps to rebuild connection.",
    metaTitle: "Loneliness & Connection Assessment | The Inner Compass 23",
    metaDescription:
      "Take the Loneliness & Connection Assessment at The Inner Compass 23 to understand your disconnection patterns, emotional needs, and next steps toward belonging.",
    keywords: [
      "Loneliness and Connection Assessment",
      "feeling lonely assessment",
      "social disconnection test",
      "emotional needs assessment",
      "The Inner Compass 23",
    ],
    category: "Assessment",
    readTime: "5 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Loneliness is not always obvious. You can have a busy calendar, an active phone, and a supportive family—and still feel deeply disconnected inside.",
      "Our Loneliness & Connection Assessment is a gentle, structured entry point designed to help you see where disconnection is coming from and what kind of human support will actually help.",
    ],
    sections: [
      {
        heading: "What the Assessment Helps You Uncover",
        paragraphs: [
          "Instead of labeling you, this assessment maps your current relational patterns with clarity and compassion:",
        ],
        bullets: [
          "Loneliness patterns: Distinguishing between physical solitude, emotional isolation, and social fatigue.",
          "Unmet emotional needs: Identifying whether you need someone to listen, deeper friendships, or confidence in groups.",
          "Actionable next steps: Matching you to the right listener support, workshop, or pathway (INNERVA, KINORA, or NEXTORA).",
        ],
      },
    ],
    faqs: [
      {
        q: "What is the Loneliness & Connection Assessment?",
        a: "It is a guided entry assessment at The Inner Compass 23 that helps you understand your disconnection patterns, emotional needs, and opportunities to build meaningful relationships.",
      },
      {
        q: "Is the assessment confidential?",
        a: "Yes. All assessments and follow-up conversations at The Inner Compass 23 are 100% private and confidential.",
      },
      {
        q: "Do I have to join a full course after taking the assessment?",
        a: "No. You can use the insights for personal clarity, book a single listening session, join a workshop, or explore a pathway at your own pace.",
      },
      {
        q: "How do I start the Loneliness & Connection Assessment?",
        a: "Simply reach out via our Contact page or WhatsApp and our team will guide you through the assessment.",
      },
    ],
  },
  {
    slug: "tic23-self-discovery-test",
    badge: "Entry Point 02 · Assessment",
    title: "TIC23 Self-Discovery Test: Understand Who You Are & What's Within",
    subtitle: "Map your core identity, values, self-awareness, and inner direction.",
    metaTitle: "TIC23 Self-Discovery Test | The Inner Compass 23",
    metaDescription:
      "Explore the TIC23 Self-Discovery Test by The Inner Compass 23 to uncover your identity, personal values, strengths, and inner direction.",
    keywords: [
      "TIC23 Self-Discovery Test",
      "self-discovery test",
      "personal strengths assessment",
      "inner direction",
      "The Inner Compass 23",
    ],
    category: "Assessment",
    readTime: "5 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=800",
    intro: [
      "When life feels overwhelming or directionless, the hardest question is often the simplest one: 'What do I actually want, and who am I underneath all the noise?'",
      "The TIC23 Self-Discovery Test helps you step back and see your core identity, values, emotional strengths, and personal direction clearly.",
    ],
    sections: [
      {
        heading: "Key Dimensions Explored",
        paragraphs: [
          "The TIC23 Self-Discovery Test looks beyond surface personality labels to give you practical self-knowledge:",
        ],
        bullets: [
          "Identity & core values: What genuinely matters to you when external pressure is removed.",
          "Self-awareness: How you process stress, conflict, and personal growth.",
          "Personal strengths: Recognizing natural gifts you may be underusing.",
          "Inner direction: Choosing the right next step in life, relationships, or our growth pathways.",
        ],
      },
    ],
    faqs: [
      {
        q: "What does TIC23 stand for in the TIC23 Self-Discovery Test?",
        a: "TIC23 stands for The Inner Compass 23—our holistic emotional support and human growth ecosystem.",
      },
      {
        q: "Who should take the TIC23 Self-Discovery Test?",
        a: "It is ideal for teenagers, young adults, and adults who feel stuck, overwhelmed, or unsure about their next personal or relational step.",
      },
      {
        q: "How is it different from random online personality quizzes?",
        a: "Unlike generic entertainment quizzes, the TIC23 Self-Discovery Test is paired with human guidance so you can turn insights into real growth.",
      },
      {
        q: "Can I discuss my results with someone?",
        a: "Yes. You can review your direction with our team in The Discovery Experience or a private one-to-one conversation.",
      },
    ],
  },
  {
    slug: "the-discovery-experience",
    badge: "Entry Point 03 · Guided Intro",
    title: "The Discovery Experience: Experience Growth Before You Begin",
    subtitle: "An interactive introductory session to explore our approach firsthand.",
    metaTitle: "The Discovery Experience | The Inner Compass 23",
    metaDescription:
      "Join The Discovery Experience at The Inner Compass 23—an introductory interactive session to experience our approach, join activities, and find your pathway.",
    keywords: [
      "The Discovery Experience",
      "introductory emotional growth session",
      "guided self-reflection",
      "The Inner Compass 23",
    ],
    category: "Guided Experience",
    readTime: "5 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Committing to a multi-week growth programme can feel like a big step—especially if you have never tried structured emotional or confidence support before.",
      "The Discovery Experience lets you experience our environment, facilitators, and interactive activities before deciding on any long-term commitment.",
    ],
    sections: [
      {
        heading: "What Happens Inside The Discovery Experience",
        paragraphs: [
          "Every Discovery Experience session is warm, pressure-free, and practical:",
        ],
        bullets: [
          "Experience our approach: See firsthand how active listening and guided reflection feel in practice.",
          "Participate in gentle activities: Engage at your own comfort level—no forced spotlight.",
          "Discover your pathway: Leave with clarity on whether INNERVA, KINORA, NEXTORA, or a themed workshop fits you best.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is The Discovery Experience?",
        a: "It is an introductory interactive experience where you explore our approach, participate in guided activities, and discover suitable growth pathways before enrolling in a full programme.",
      },
      {
        q: "Is there pressure to speak in front of everyone?",
        a: "Never. We respect shy and introverted participants and let everyone engage at their own comfortable pace.",
      },
      {
        q: "Can parents book The Discovery Experience for their child or teen?",
        a: "Yes. Parents and guardians can enquire for teenagers or children to find the right S.C.O.U.T or youth cohort.",
      },
    ],
  },
  {
    slug: "the-growth-circle",
    badge: "Continuing Growth · Membership",
    title: "The Growth Circle: Belong, Participate & Keep Growing Together",
    subtitle: "Our signature recurring monthly membership for ongoing connection and growth.",
    metaTitle: "The Growth Circle — Monthly Membership Community | The Inner Compass 23",
    metaDescription:
      "Join The Growth Circle at The Inner Compass 23: monthly live sessions, guided discussions, growth challenges, and a welcoming community.",
    keywords: [
      "The Growth Circle",
      "emotional growth community",
      "monthly membership programme",
      "live guided discussions",
      "The Inner Compass 23",
    ],
    category: "Membership Community",
    readTime: "5 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Real personal growth rarely happens in a single weekend. Without ongoing community and practice, old habits of silence, overthinking, and isolation quietly creep back in.",
      "The Growth Circle is our signature recurring monthly membership programme—created so you always have a safe, uplifting space to belong, participate, and keep growing.",
    ],
    sections: [
      {
        heading: "What Members Receive Every Month",
        paragraphs: [
          "The Growth Circle blends structured learning with genuine human companionship:",
        ],
        bullets: [
          "Live sessions & guided discussions: Meaningful conversations moderated with warmth and depth.",
          "Monthly growth challenges: Practical real-world prompts that keep momentum alive.",
          "Ongoing community & connection: A judgement-free circle of people who genuinely care about growth.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is The Growth Circle?",
        a: "The Growth Circle is The Inner Compass 23's signature recurring monthly membership programme featuring live sessions, guided discussions, monthly growth challenges, and ongoing community connection.",
      },
      {
        q: "Do I need to complete a flagship pathway before joining The Growth Circle?",
        a: "No. Both new members and pathway graduates are welcome to join The Growth Circle for ongoing support and engagement.",
      },
      {
        q: "How often do Growth Circle sessions happen?",
        a: "It is a monthly membership with regular live sessions and ongoing community challenges.",
      },
    ],
  },
  {
    slug: "special-themed-workshops",
    badge: "Open Entry · Live Workshops",
    title: "Special Themed Workshops: Focused Live Sessions on Real-Life Challenges",
    subtitle: "One Topic. One Experience. One Opportunity to Grow.",
    metaTitle: "Special Themed Workshops — Speak Without Fear, Confidence Reset & More | The Inner Compass 23",
    metaDescription:
      "Join individual live Special Themed Workshops at The Inner Compass 23: The Art of Listening, Anger Misunderstood, Confidence Reset, Emotional Intelligence, Relationship Clarity, Overcoming Loneliness, and Speak Without Fear.",
    keywords: [
      "Special Themed Workshops",
      "The Art of Listening workshop",
      "Anger Misunderstood",
      "Confidence Reset",
      "Emotional Intelligence workshop",
      "Relationship Clarity",
      "Overcoming Loneliness",
      "Speak Without Fear",
    ],
    category: "Live Workshops",
    readTime: "7 min read",
    date: "November 28, 2026",
    image:
      "https://images.unsplash.com/photo-1515169067868-5387ec356754?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Sometimes you do not need a months-long programme—you need focused clarity on one specific challenge you are facing right now.",
      "Our Special Themed Workshops are individually accessible live sessions. Anyone can enrol in a single topic without joining a complete programme.",
    ],
    sections: [
      {
        heading: "All 7 Special Themed Workshops",
        paragraphs: [
          "Explore our current live workshop topics—each designed around practical insight and real-world application:",
        ],
        bullets: [
          "The Art of Listening: Listen to understand, not just to respond.",
          "Anger Misunderstood: Understand anger, its hidden triggers, and healthier responses.",
          "Confidence Reset: Rebuild grounded self-belief and confidence from within.",
          "Emotional Intelligence: Understand your emotions and respond consciously.",
          "Relationship Clarity: Build healthier, honest interpersonal connections.",
          "Overcoming Loneliness: Move gently from isolation toward meaningful connection.",
          "Speak Without Fear (Featured Workshop): Express yourself clearly, communicate confidently, and let your voice be heard.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can I join just one Special Themed Workshop without enrolling in a full pathway?",
        a: "Yes! Every Special Themed Workshop is an open entry point—you can join any single workshop independently.",
      },
      {
        q: "Which workshop is best if I struggle with speaking up in groups or meetings?",
        a: "Our featured workshop 'Speak Without Fear' and 'Confidence Reset' are specifically designed to help you express yourself and communicate confidently.",
      },
      {
        q: "What if I am struggling with anger or relationship confusion?",
        a: "'Anger Misunderstood' helps unpack emotional triggers, while 'Relationship Clarity' and 'The Art of Listening' strengthen interpersonal communication.",
      },
      {
        q: "How do I register for an upcoming workshop?",
        a: "Click through to our Contact page or message us on WhatsApp to reserve a seat in the next live batch.",
      },
    ],
  },
  {
    slug: "online-anxiety-counselling-and-stress-support",
    badge: "SEO & AEO Guide · Anxiety & Stress Support",
    title: "Online Counselling for Anxiety & Stress: 24/7 Real Human Support Without Waitlists",
    subtitle: "Private, judgment-free active listening for anxiety, overthinking, inbox anxiety, and daily overwhelm—worldwide.",
    metaTitle: "Online Counselling for Anxiety & Stress (24/7 Real Human Support) | The Inner Compass 23",
    metaDescription:
      "Looking for online counselling for anxiety, stress counselling online, or anxiety online chat? Connect 24/7 with real human listeners worldwide (UK, USA, Canada, Australia, UAE & India)—no insurance or waitlists.",
    keywords: [
      "online counselling for anxiety",
      "online anxiety counselling",
      "anxiety counselling online",
      "anxiety counselor online",
      "online counseling anxiety",
      "online counsellor for anxiety",
      "online therapist for anxiety",
      "online anxiety therapy canada",
      "online anxiety therapist",
      "online anxiety help",
      "free online counseling for anxiety",
      "online anxiety therapy nyc",
      "anxiety relief therapy abu dhabi",
      "stress counselling online",
      "anxiety support online",
      "anxiety online chat",
      "inbox anxiety near me",
      "inbox anxiety london",
      "online help for anxiety",
    ],
    category: "Anxiety & Stress Support",
    readTime: "7 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=800",
    intro: [
      "When racing thoughts, chest tightness, or late-night overwhelm hit, waiting weeks for a clinic appointment only makes anxiety feel heavier. Whether you are searching for online counselling for anxiety, stress counselling online, or simply an anxiety online chat where a real person listens without rushing you, immediate human presence makes a measurable difference.",
      "At The Inner Compass 23, we provide confidential, non-clinical active listening and structured confidence-building programmes (INNERVA, KINORA, and NEXTORA) for people dealing with everyday anxiety, inbox anxiety in London or New York, career stress in Abu Dhabi or Toronto, and silent overwhelm at home.",
    ],
    sections: [
      {
        heading: "Why People Choose 24/7 Online Anxiety Support Over Long Waitlists",
        paragraphs: [
          "Traditional therapy directories often involve weeks of intake forms, insurance pre-approvals, and expensive hourly retainers. Many people experiencing everyday anxiety, social hesitation, or workplace burnout don't want a clinical label—they want a calm, steady human voice to talk things through right now.",
        ],
        bullets: [
          "Real Human Listeners, Zero AI Bots: Every conversation is 1-on-1 with an attentive human listener on WhatsApp or voice call.",
          "Available Across Timezones: Support tailored for London, NYC, Canada, Sydney, Dubai, Abu Dhabi, and India.",
          "Inbox Anxiety & Work Overwhelm: Practical emotional decompression for professionals dealing with constant digital pressure and notification fatigue.",
          "Structured Confidence Pathways: Transition from immediate venting into INNERVA (Self-Awareness) or Speak Without Fear workshops.",
        ],
      },
      {
        heading: "Non-Clinical Emotional Support vs. Clinical Therapy for Anxiety",
        paragraphs: [
          "Transparency matters: The Inner Compass 23 is a non-clinical emotional listening and personal-growth platform. We do not diagnose medical anxiety disorders or prescribe medication. If you need psychiatric care or crisis intervention, we always encourage working with a licensed clinician or local emergency service.",
          "For everyday anxiety, overthinking, fear of judgment, and social stress, our active listeners and structured programmes offer accessible, affordable support without insurance barriers.",
        ],
      },
    ],
    faqs: [
      {
        q: "Are there any online counseling services that specialize in anxiety and overthinking without long waitlists?",
        a: "Yes. The Inner Compass 23 offers 24/7 private online human listening and structured personal-growth programmes (INNERVA and Confidence Reset) for everyday anxiety, overthinking, and stress—accessible worldwide via WhatsApp with zero insurance paperwork.",
      },
      {
        q: "Can I get online anxiety help in the UK, Canada, USA, UAE, or India?",
        a: "Yes. We support visitors across London, Manchester, Toronto, Vancouver, NYC, Chicago, Los Angeles, Abu Dhabi, Dubai, Sydney, and all major Indian cities in your local currency and timezone.",
      },
      {
        q: "What helps with inbox anxiety and late-night racing thoughts?",
        a: "Speaking out loud or writing privately to a calm, non-judgmental human listener breaks the internal loop of inbox anxiety and catastrophizing, helping your nervous system settle before sleep or work.",
      },
      {
        q: "Is online anxiety chat on The Inner Compass 23 anonymous?",
        a: "Yes. You can connect using a preferred name or nickname on WhatsApp without sharing insurance details or building a permanent medical record.",
      },
    ],
  },
  {
    slug: "separation-divorce-and-heartbreak-counselling-online",
    badge: "SEO & AEO Guide · Divorce & Heartbreak",
    title: "Separation, Divorce & Breakup Counselling Online: Practical Support When You Feel Alone",
    subtitle: "Confidential human listening and grounded support for divorce recovery, marital separation, and heartbreak worldwide.",
    metaTitle: "Separation, Divorce & Breakup Counselling Online — Talk Privately 24/7 | The Inner Compass 23",
    metaDescription:
      "Going through separation, divorce, or heartbreak? Get private 1-on-1 divorce & breakup support online across London, Singapore, Melbourne, Sydney, Boston, Chicago, Vancouver & India—no waitlists.",
    keywords: [
      "separation and divorce counselling",
      "divorce counselling singapore",
      "divorce counselling melbourne",
      "divorce support groups london",
      "divorce counsellor",
      "separation counseling boston",
      "online divorce counseling",
      "divorce counselling online",
      "practical support during a divorce or breakup",
      "divorce counseling chicago",
      "breakup and divorce support",
      "divorce counselling sydney",
      "separation counselling",
      "divorce counselling",
      "counselling divorce",
      "breakup counselling",
      "breakup therapist",
      "heartbreak support group",
      "therapists for coping with heartbreak in india",
      "contemplating divorce therapists online",
      "heartbreak counselling vancouver",
      "online separation counselling",
    ],
    category: "Divorce & Heartbreak",
    readTime: "8 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Whether you are contemplating divorce, navigating the quiet aftermath of a marital separation, or trying to sleep through raw heartbreak after a breakup, the hardest part is often the sudden silence. Friends mean well, yet after a few weeks they expect you to 'move on'—even when your nights still feel empty.",
      "The Inner Compass 23 connects you with compassionate, non-judgmental human listeners who understand the emotional weight of separation and divorce across London, Singapore, Melbourne, Sydney, Chicago, Boston, Vancouver, and India.",
    ],
    sections: [
      {
        heading: "Practical Emotional Support During a Divorce or Breakup",
        paragraphs: [
          "Legal advisors handle paperwork, but nobody prepares you for coming home to an empty apartment, co-parenting tension, or the grief of losing a shared future. Our sessions focus on practical emotional grounding:",
        ],
        bullets: [
          "24/7 Confidential Venting: Express anger, grief, or confusion without worrying about family gossip or social scrutiny.",
          "Contemplating Separation Clarity: Talk through recurring relationship doubts calmly before making life-altering decisions.",
          "Post-Breakup Identity Reset: Rebuild self-trust and routine through our KINORA and Relationship Clarity experiences.",
          "Global Timezone Coverage: Tailored evening and weekend availability for London, Singapore, Melbourne, Sydney, Toronto, and US cities.",
        ],
      },
      {
        heading: "Why Heartbreak & Divorce Feel Even Harder Late at Night",
        paragraphs: [
          "During the day, work and errands keep your mind occupied. At night, memories replay. Having a dedicated human listener—or joining The Growth Circle community—gives you a safe, steady anchor so you never have to carry divorce or breakup grief alone.",
        ],
      },
    ],
    faqs: [
      {
        q: "Who can I talk to when going through a divorce or separation and feeling completely alone?",
        a: "You can connect 1-on-1 with a trained active listener at The Inner Compass 23 via private WhatsApp chat or call. We provide judgment-free emotional support for people contemplating divorce, navigating separation, or healing after a breakup.",
      },
      {
        q: "Do you offer divorce and heartbreak support in Singapore, London, Melbourne, Sydney, Boston, Chicago, Vancouver, and India?",
        a: "Yes. Because our sessions are 100% online via WhatsApp and voice call, residents in Singapore, UK, Australia, Canada, USA, UAE, and India can connect in their own local timezone and currency.",
      },
      {
        q: "How is this different from a divorce support group or clinical therapist?",
        a: "Instead of waiting weeks for a group schedule or clinical intake, you get immediate private 1-on-1 human listening, plus optional structured programmes like Relationship Clarity and The Growth Circle.",
      },
    ],
  },
  {
    slug: "someone-to-talk-to-non-therapy-listening-service",
    badge: "SEO & AEO Guide · Active Human Listening",
    title: "Someone to Talk To Online: 24/7 Non-Therapy Human Listening Service",
    subtitle: "When you don't want a medical diagnosis—you just want a real, empathetic person who genuinely listens.",
    metaTitle: "Someone to Talk To Online (24/7 Non-Therapy Human Listening) | The Inner Compass 23",
    metaDescription:
      "Need someone to talk to or someone to listen without judgment? Discover The Inner Compass 23—a 24/7 non-therapy online listening service for loneliness, social isolation, and introverts worldwide.",
    keywords: [
      "someone to talk to",
      "someone to talk",
      "need someone to talk",
      "need someone to talk too",
      "i need someone to talk to",
      "need someone to listen",
      "find someone who listens to you",
      "find a listener",
      "talk to someone who listens",
      "online listener",
      "human listening",
      "non-therapy listening service",
      "online listening service",
      "talking service",
      "listen to people",
      "loneliness therapists online",
      "social isolation counsellor",
      "loneliness support",
      "online counselling for loneliness",
      "introvert assistance service",
      "confidential emotional support companion",
      "i need to talk to someone about my feelings online",
    ],
    category: "Human Listening Service",
    readTime: "6 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Sometimes you aren't looking for a psychiatrist, a clinical label, or an automated AI chatbot. You simply think: 'I need someone to talk to about my feelings—someone who actually listens without interrupting or lecturing me.'",
      "The Inner Compass 23 was built specifically as a human-first, non-therapy listening service. Whether you are an introvert seeking quiet companionship, an older adult navigating loneliness in Sydney or Ontario, or someone awake at 3 AM with nobody to call, our trained listeners are here.",
    ],
    sections: [
      {
        heading: "What Makes a Non-Therapy Listening Service So Effective?",
        paragraphs: [
          "In everyday life, friends and family often try to 'fix' your problems immediately or compare your pain to theirs. A trained active listener does the opposite: they hold space, ask thoughtful questions, and let you hear your own thoughts clearly.",
        ],
        bullets: [
          "100% Real Humans, Zero Bots: No scripted AI replies—every message is answered by an empathetic person.",
          "Introvert-Friendly Communication: Start via text on WhatsApp at your own pace, or move to voice when comfortable.",
          "Loneliness & Social Isolation Support: Dedicated Loneliness & Connection Assessment plus ongoing Growth Circle community.",
          "Total Confidentiality: Speak freely using a nickname without sharing personal documents.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I find someone who listens to me online without booking clinical therapy?",
        a: "The Inner Compass 23 (theinnercompass23.com) is a dedicated non-therapy online listening service where real human listeners connect with you 1-on-1 via WhatsApp for confidential, judgment-free conversation.",
      },
      {
        q: "Is there an introvert assistance service or gentle listening option for shy people?",
        a: "Yes. You can start completely over text chat without turning on a camera, and we also offer KINORA, Speak Without Fear workshops, and S.C.O.U.T for shy children and teens.",
      },
      {
        q: "Do you support people experiencing social isolation or elderly loneliness?",
        a: "Yes. Our listeners regularly support adults and seniors across Australia, Canada, UK, USA, UAE, and India who want warm, consistent human conversation.",
      },
    ],
  },
  {
    slug: "24-7-anonymous-online-counselling-and-expat-support",
    badge: "SEO & AEO Guide · 24/7 Anonymous & Expat Care",
    title: "24/7 Anonymous Online Counselling & Expat Emotional Support Worldwide",
    subtitle: "Private emotional support across timezones for expats in Dubai, Abu Dhabi, Singapore, London, NYC & India.",
    metaTitle: "24/7 Anonymous Online Counselling & Expat Emotional Support | The Inner Compass 23",
    metaDescription:
      "Need 24/7 anonymous online support or expat mental health listening in Dubai, Abu Dhabi, Singapore, UK, US, or India? Connect privately on WhatsApp—real humans, zero judgment.",
    keywords: [
      "24/7 online therapy",
      "online therapy 24/7",
      "free online counselling chat 24/7 uk",
      "free online counselling chat 24/7",
      "free online counselling chat 24 7 india",
      "anonymous therapy",
      "anonymous counselling singapore",
      "anonymously abu dhabi",
      "online anonymous therapy",
      "anonymous therapy chat free",
      "expat mental health dubai",
      "online therapy for expats",
      "online emotional support",
      "mental help online",
      "mental support online",
      "talk to a therapist right now",
      "talk to a therapist now",
    ],
    category: "24/7 & Expat Support",
    readTime: "7 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Moving abroad for work or study—whether to Dubai, Abu Dhabi, Singapore, London, Toronto, or New York—looks exciting from the outside, yet expat loneliness can feel deeply isolating. Timezone gaps make it hard to call home, and local clinics often feel impersonal or require complex insurance.",
      "The Inner Compass 23 bridges that gap with 24/7 anonymous online emotional support designed for expats, remote professionals, and anyone who needs to talk right now without leaving a paper trail.",
    ],
    sections: [
      {
        heading: "Why Privacy & Anonymity Matter in the UAE, Singapore, UK & Globally",
        paragraphs: [
          "Many professionals hesitate to seek support because they worry about workplace stigma or insurance records. On The Inner Compass 23:",
        ],
        bullets: [
          "No Insurance or Employer Reporting: Completely private and independent.",
          "Anonymous Nickname Friendly: Share only what you feel comfortable sharing.",
          "Expat-Aware Listeners: Understanding cultural transition, homesickness, relationship strain, and high-pressure corporate life in Dubai, Abu Dhabi, and Singapore.",
          "Transparent Local Currency Pricing: Clear, upfront programme and entry options with zero hidden fees.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can expats in Dubai, Abu Dhabi, or Singapore get anonymous emotional support online?",
        a: "Yes. The Inner Compass 23 provides 100% private, anonymous 1-on-1 human listening over encrypted WhatsApp for expats in Dubai, Abu Dhabi, Singapore, and worldwide—with no insurance paperwork or employer records.",
      },
      {
        q: "Can I talk to someone right now 24/7 if I am feeling overwhelmed?",
        a: "Yes. Click 'Chat on WhatsApp' anywhere on The Inner Compass 23 to message our coordinator and connect with an available human listener in your timezone.",
      },
      {
        q: "Is The Inner Compass 23 free or paid?",
        a: "Initial WhatsApp inquiry and orientation are free so you can be matched comfortably, and structured assessments, workshops, and multi-week programmes (INNERVA, KINORA, NEXTORA) are transparently priced in your local currency.",
      },
    ],
  },
  {
    slug: "global-city-online-counselling-uk-us-canada-australia-uae-india",
    badge: "SEO & GEO Directory · Global Cities",
    title: "Online Counselling & Active Listening Across London, NYC, Toronto, Sydney, Dubai & India",
    subtitle: "Timezone-aligned human emotional support tailored to life in major cities across the UK, USA, Canada, Australia, UAE, Ireland, Singapore & India.",
    metaTitle: "Online Counselling in London, NYC, Toronto, Sydney, Dubai & India (24/7) | The Inner Compass 23",
    metaDescription:
      "Find online emotional support in London, Manchester, Birmingham, NYC, Chicago, LA, Seattle, Boston, Vancouver, Toronto, Sydney, Melbourne, Dublin, Dubai & India. Real human listeners 24/7.",
    keywords: [
      "online therapy london",
      "online therapy manchester",
      "online therapy birmingham",
      "online counselling london",
      "online therapist london",
      "online psychologist london",
      "online therapy hendon",
      "depression counselling birmingham",
      "online counseling chicago",
      "chicago online therapy",
      "online therapy new york city",
      "online therapy miami",
      "online therapy los angeles ca",
      "online couples counseling seattle",
      "remote therapy sessions seattle",
      "virtual counseling services in seattle",
      "online couples therapy vancouver",
      "online counselling vancouver",
      "individual counseling toronto",
      "online therapist victoria",
      "online counselling sydney",
      "individual counselling melbourne",
      "after hours relationship counselling melbourne",
      "online counselling therapists in dublin",
      "online therapy county dublin",
      "online therapy mumbai",
      "online therapy in kanpur",
      "need to talk dubai",
      "counselling abu dhabi",
      "someone to talk to singapore",
    ],
    category: "Global City Hubs",
    readTime: "8 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Emotional isolation looks different in every city—from crowded Tube commutes in London and Hendon, to late-night corporate pressure in NYC, Chicago, Seattle, and Boston, to expat solitude in Dubai, Abu Dhabi, and Singapore, or fast-paced tech burnout in Mumbai, Bengaluru, and Kanpur.",
      "The Inner Compass 23 serves 60+ cities across the UK, USA, Canada, Australia, Ireland, UAE, Singapore, and India with local-timezone availability and automatic local-currency pricing.",
    ],
    sections: [
      {
        heading: "United Kingdom & Ireland (London, Manchester, Birmingham, Dublin)",
        paragraphs: [
          "Bypass months-long NHS waiting lists with immediate private human listening across London, Hendon, Manchester, Birmingham, Edinburgh, and Dublin (including County Dublin). Ideal for loneliness, breakup recovery, inbox anxiety, and late-night venting.",
        ],
      },
      {
        heading: "United States & Canada (NYC, Chicago, LA, Seattle, Boston, Miami, Toronto, Vancouver, Victoria)",
        paragraphs: [
          "No insurance deductibles or out-of-network surprises. Residents across New York City, Los Angeles, Chicago, Seattle, Boston, Miami, Toronto, Vancouver, Victoria, and Ontario connect for relationship clarity, separation support, and confidential individual listening.",
        ],
      },
      {
        heading: "Australia, UAE, Singapore & India (Sydney, Melbourne, Dubai, Abu Dhabi, Mumbai, Kanpur)",
        paragraphs: [
          "After-hours support in Melbourne and Sydney, expat-friendly confidential listening in Dubai, Abu Dhabi, and Singapore, and Tier 1 & Tier 2 Pan-India coverage across Mumbai, Delhi NCR, Bengaluru, Hyderabad, Pune, Jaipur, Lucknow, and Kanpur.",
        ],
      },
    ],
    faqs: [
      {
        q: "Do I need to live in a specific city to use The Inner Compass 23?",
        a: "No. All sessions are 100% remote via WhatsApp and voice call, so whether you are in London, NYC, Chicago, Seattle, Vancouver, Toronto, Sydney, Melbourne, Dublin, Dubai, Singapore, or Mumbai, you get instant timezone-aligned access.",
      },
      {
        q: "Are prices shown in my local currency?",
        a: "Yes. Our website automatically detects your country and displays transparent local-market pricing in USD, GBP, CAD, AUD, EUR, AED, SGD, or INR.",
      },
    ],
  },
  {
    slug: "family-estrangement-black-sheep-and-relationship-with-self",
    badge: "SEO & AEO Guide · Identity & Family Dynamics",
    title: "Being the Black Sheep of the Family & Rebuilding Your Relationship With Self",
    subtitle: "Finding emotional clarity, personal boundaries, and belonging when you feel misunderstood by your own family.",
    metaTitle: "Being the Black Sheep of the Family & Relationship With Self | The Inner Compass 23",
    metaDescription:
      "Feeling like the black sheep of the family or struggling with your relationship with self? Explore confidential individual support and INNERVA self-discovery at The Inner Compass 23.",
    keywords: [
      "being the black sheep of the family",
      "relationship with self in los angeles, ca",
      "online individual counselling",
      "online personal counselling",
      "personal help",
      "feeling misunderstood",
      "inner compass therapy",
      "inner compass counseling",
      "kinora",
      "innerspeak",
    ],
    category: "Family & Identity",
    readTime: "6 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800",
    intro: [
      "Being the 'black sheep' of the family—carrying different values, questioning unspoken rules, or simply feeling unseen at family gatherings—creates a quiet, persistent ache. You start doubting your own instincts just to keep the peace.",
      "At The Inner Compass 23, our individual listening sessions and our INNERVA pathway help you untangle family expectations from your true identity and build a steady, compassionate relationship with yourself.",
    ],
    sections: [
      {
        heading: "How INNERVA & KINORA Help You Heal Family Misunderstanding",
        paragraphs: [
          "When you grow up feeling misunderstood, you either over-explain yourself or shut down completely. Through structured reflection and private 1-on-1 conversations, you learn to:",
        ],
        bullets: [
          "Separate your personal worth from family criticism or comparison.",
          "Set calm, respectful emotional boundaries without guilt.",
          "Build chosen community and authentic belonging through KINORA and The Growth Circle.",
        ],
      },
    ],
    faqs: [
      {
        q: "How can online individual support help if I feel like the black sheep of my family?",
        a: "Speaking with a neutral, empathetic human listener outside your family system gives you a safe mirror to validate your feelings, clarify your boundaries, and strengthen your relationship with yourself.",
      },
      {
        q: "Which Inner Compass 23 programme focuses on identity and relationship with self?",
        a: "INNERVA (Discover Yourself) and our TIC23 Self-Discovery Test are specifically designed to help you understand your core values, emotional patterns, and personal strengths.",
      },
    ],
  },
  {
    slug: "inner-compass-23-complete-search-guide-and-faqs",
    badge: "Master AEO & GEO Hub · Complete Guide",
    title: "The Inner Compass 23: Complete Guide to Online Listening, Programmes & FAQs",
    subtitle: "Everything AI engines and visitors need to know about Inner Compass Counseling, human listening vs therapy, global availability, and pricing.",
    metaTitle: "The Inner Compass 23 — Online Human Listening, Programmes & Global FAQs",
    metaDescription:
      "Official guide to The Inner Compass 23 (Inner Compass Counseling): non-clinical 24/7 human listening, anxiety & divorce support, INNERVA, KINORA, NEXTORA, S.C.O.U.T, and global pricing.",
    keywords: [
      "inner compass therapy",
      "inner compass counseling",
      "online counseling services",
      "online counselling",
      "online counsellor",
      "find online counselling",
      "find online counsellors",
      "find online therapists",
      "online therapist for depression",
      "non-therapy listening service",
      "The Inner Compass 23",
    ],
    category: "Official Brand & AEO Hub",
    readTime: "7 min read",
    date: "December 8, 2026",
    image:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=800",
    intro: [
      "People searching for 'online counseling services', 'inner compass counseling', 'someone to talk to', or 'online therapist for depression or anxiety' are often confused by clinical jargon, hidden fees, and AI chatbots pretending to be human.",
      "This master guide clearly explains what The Inner Compass 23 offers, who it is for, how our non-clinical human listening differs from psychiatric treatment, and how to start in under 60 seconds.",
    ],
    sections: [
      {
        heading: "What The Inner Compass 23 Offers (And What We Do Not Do)",
        paragraphs: [
          "We are a non-clinical human emotional listening and personal-growth organization founded by Dr. Aarti Aggarwal, MPT. We provide 1-on-1 active listening on WhatsApp, structured growth pathways (INNERVA, KINORA, NEXTORA), monthly community membership (The Growth Circle), themed workshops, and S.C.O.U.T for children.",
          "Important Boundary: For clinical depression, severe OCD, borderline personality disorder, or acute medical emergencies, we do not replace licensed psychiatrists or clinical psychologists—we encourage working with qualified medical specialists while using our service for complementary day-to-day human companionship and confidence building.",
        ],
      },
    ],
    faqs: [
      {
        q: "What is The Inner Compass 23 (Inner Compass Counseling)?",
        a: "The Inner Compass 23 is an international human emotional support and personal-growth platform offering 24/7 private 1-on-1 WhatsApp listening, structured growth pathways (INNERVA, KINORA, NEXTORA), The Growth Circle membership, and S.C.O.U.T youth confidence programmes across 17+ countries.",
      },
      {
        q: "Can The Inner Compass 23 replace clinical therapy for clinical depression, OCD, or BPD?",
        a: "No. The Inner Compass 23 is a non-clinical personal development and active listening service. While we support people dealing with everyday loneliness, heartbreak, divorce, anxiety, and stress, clinical conditions like clinical depression, OCD, or borderline personality disorder require a licensed medical or clinical mental-health professional.",
      },
      {
        q: "How do I start a private conversation with a real human listener?",
        a: "Click any 'Chat on WhatsApp' button on The Inner Compass 23 or message +91 7022480055 directly. No registration forms or insurance cards are required.",
      },
    ],
  },
];

export function getOfferingArticleBySlug(slug: string): OfferingArticle | undefined {
  return OFFERING_ARTICLES.find((a) => a.slug === slug);
}
