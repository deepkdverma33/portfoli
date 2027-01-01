export const portfolioData = {
  personalInfo: {
    name: '[YOUR NAME]',
    initials: 'YN',
    tagline: 'EDUCATOR | PROFESSIONAL | LEADER',
    location: 'Nepal',
    profileImage: '/images/profile-placeholder.svg',
    profileImageAlt: '[YOUR NAME] - Educator, Business Professional, and Leader',
    cv: {
      label: 'Download CV',
      fileUrl: '/resume/CV-Placeholder.txt',
      fileName: 'CV-Placeholder.txt',
      isPlaceholder: true,
    },
  },

  navigation: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Me' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  hero: {
    greeting: "Hello, I'm",
    rotatingRoles: [
      'Experienced Educator',
      'Dedicated Teacher',
      'Business Professional',
      'Growth-Oriented Leader',
    ],
    description:
      'An experienced educator with approximately 8 years of teaching experience and 3 years of professional business experience, passionate about education, leadership, communication, and continuous professional development.',
    primaryCta: {
      label: 'Explore My Journey',
      target: '#experience',
    },
    secondaryCta: {
      label: 'Get In Touch',
      target: '#contact',
    },
    badges: [
      {
        title: '8+ Years in Education',
        subtitle: 'Teaching & Mentoring',
      },
      {
        title: '3 Years Business Experience',
        subtitle: 'Leadership & Growth',
      },
    ],
  },

  about: {
    title: 'About Me',
    subtitle: 'Passionate About Education, Leadership & Professional Growth',
    paragraphs: [
      "I am a dedicated education professional with a Bachelor's Degree in Education from Chitwan Balkumari College, Nepal. With approximately eight years of experience in the teaching profession, I have developed strong abilities in communication, classroom management, student engagement, mentoring, and educational development.",
      'Alongside my teaching career, I have gained approximately three years of experience in different business sectors and organizations, where I have developed valuable knowledge of business operations, professional relationships, leadership, teamwork, and organizational development.',
      'My professional journey reflects my commitment to continuous learning, personal growth, effective communication, and making a positive contribution to both education and business.',
    ],
    stats: [
      {
        id: 'teaching',
        numericValue: 8,
        suffix: '+',
        displayValue: null,
        label: 'Years Teaching Experience',
        caption: 'Dedicated Academic Service',
      },
      {
        id: 'business',
        numericValue: 3,
        suffix: '',
        displayValue: null,
        label: 'Years Business Experience',
        caption: 'Star Director & Operations',
      },
      {
        id: 'degree',
        numericValue: null,
        suffix: '',
        displayValue: 'B.Ed.',
        label: "Bachelor's Degree in Education",
        caption: 'Chitwan Balkumari College',
      },
      {
        id: 'fields',
        numericValue: null,
        suffix: '',
        displayValue: 'Multi-Sector',
        label: 'Multiple Professional Fields',
        caption: 'Education & Business Leadership',
      },
    ],
  },

  experience: {
    title: 'My Professional Journey',
    subtitle: 'A Dual-Track Career Bridging Education and Organizational Leadership',
    items: [
      {
        id: 'exp-01',
        index: '01',
        position: 'Educator / Teaching Professional',
        duration: 'Approximately 8 Years',
        sector: 'Education Sector',
        description:
          'Developed extensive experience in the education sector, supporting student learning, classroom management, educational communication, academic development, and student mentoring.',
        responsibilities: [
          'Teaching and educational instruction.',
          'Student engagement and mentoring.',
          'Classroom management.',
          'Lesson planning and educational development.',
          'Communication and interpersonal skills.',
          "Supporting students' academic progress.",
        ],
      },
      {
        id: 'exp-02',
        index: '02',
        position: 'Business Professional / Star Director',
        duration: 'Approximately 3 Years',
        sector: 'Business & Organizations',
        description:
          'Worked across different business organizations and professional environments, gaining experience in business development, team coordination, leadership, communication, and professional relationship management.',
        responsibilities: [
          'Business development.',
          'Team leadership and coordination.',
          'Professional networking.',
          'Communication and relationship building.',
          'Organizational development.',
          'Business growth initiatives.',
        ],
      },
    ],
  },

  education: {
    title: 'My Education',
    subtitle: 'Academic Foundation in Pedagogical Principles & Student Development',
    qualification: "Bachelor's Degree in Education",
    institution: 'Chitwan Balkumari College, Nepal.',
    graduationYear: '[GRADUATION YEAR]',
    description:
      'Completed undergraduate studies in Education, building an academic foundation in teaching, learning methodologies, educational principles, and student development.',
    highlights: [
      'Teaching & Learning Methodologies',
      'Educational Principles',
      'Student Development',
      'Academic Foundations',
    ],
  },

  skills: {
    title: 'Skills & Expertise',
    subtitle: 'Core Competencies Across Education, Leadership & Personal Excellence',
    categories: [
      {
        id: 'educational',
        title: 'Educational Skills',
        tagline: 'Pedagogy, classroom leadership & student growth',
        items: [
          { name: 'Teaching and Instruction', focus: 'Curriculum Delivery', proficiency: null },
          { name: 'Classroom Management', focus: 'Structured Learning', proficiency: null },
          { name: 'Student Mentoring', focus: 'Guidance & Support', proficiency: null },
          { name: 'Lesson Planning', focus: 'Academic Design', proficiency: null },
          { name: 'Educational Communication', focus: 'Clarity & Engagement', proficiency: null },
          { name: 'Learning Development', focus: 'Student Progress', proficiency: null },
        ],
      },
      {
        id: 'business',
        title: 'Business Skills',
        tagline: 'Strategic growth, team leadership & client trust',
        items: [
          { name: 'Leadership', focus: 'Star Director Experience', proficiency: null },
          { name: 'Business Development', focus: 'Growth Initiatives', proficiency: null },
          { name: 'Team Management', focus: 'Coordination & Alignment', proficiency: null },
          { name: 'Communication', focus: 'Executive & Interpersonal', proficiency: null },
          { name: 'Professional Networking', focus: 'Stakeholder Outreach', proficiency: null },
          { name: 'Relationship Management', focus: 'Long-Term Trust', proficiency: null },
        ],
      },
      {
        id: 'personal',
        title: 'Personal Skills',
        tagline: 'Mindset, resilience & lifelong development',
        items: [
          { name: 'Problem Solving', focus: 'Analytical Resolution', proficiency: null },
          { name: 'Adaptability', focus: 'Cross-Sector Agility', proficiency: null },
          { name: 'Time Management', focus: 'Structured Execution', proficiency: null },
          { name: 'Critical Thinking', focus: 'Reasoned Judgment', proficiency: null },
          { name: 'Continuous Learning', focus: 'Ongoing Growth', proficiency: null },
        ],
      },
    ],
  },

  achievements: {
    title: 'Achievements & Professional Highlights',
    subtitle: 'Key Milestones & Editable Recognition Slots',
    coreHighlights: [
      {
        id: 'hl-teaching',
        category: 'Teaching Tenure',
        title: 'Approximately Eight Years of Teaching Experience',
        description:
          'Sustained dedication to student instruction, academic development, classroom management, and mentoring.',
        metric: '8+ Years',
      },
      {
        id: 'hl-business',
        category: 'Business Tenure',
        title: 'Three Years of Additional Business Experience',
        description:
          'Applied commercial acumen across business operations, organizational development, and growth initiatives.',
        metric: '3 Years',
      },
      {
        id: 'hl-degree',
        category: 'Academic Qualification',
        title: "Bachelor's Degree in Education",
        description:
          'Earned undergraduate degree in Education from Chitwan Balkumari College, Nepal.',
        metric: 'B.Ed.',
      },
      {
        id: 'hl-leadership',
        category: 'Leadership Role',
        title: 'Professional Leadership Experience',
        description:
          'Served in a leadership capacity as Star Director, guiding teams, coordination, and relationship building.',
        metric: 'Star Director',
      },
      {
        id: 'hl-versatility',
        category: 'Cross-Industry Background',
        title: 'Experience Across Multiple Professional Environments',
        description:
          'Collaborated with different companies and business organizations while maintaining strong educational roots.',
        metric: 'Multi-Sector',
      },
    ],
    editableSlots: [
      {
        id: 'slot-award',
        type: 'Award / Recognition Placeholder',
        title: '[ADD AWARD OR RECOGNITION TITLE]',
        year: '[YEAR]',
        issuer: '[ISSUING INSTITUTION OR ORGANIZATION]',
        description:
          'Editable slot reserved for future honors, leadership awards, or academic recognitions. Update in src/data/portfolioData.js.',
        isPlaceholder: true,
      },
      {
        id: 'slot-certificate',
        type: 'Certification Placeholder',
        title: '[ADD CERTIFICATION OR TRAINING]',
        year: '[YEAR]',
        issuer: '[CERTIFYING BODY]',
        description:
          'Editable slot reserved for professional workshops, teaching credentials, or business leadership certifications.',
        isPlaceholder: true,
      },
      {
        id: 'slot-milestone',
        type: 'Milestone Placeholder',
        title: '[ADD KEY PROFESSIONAL MILESTONE]',
        year: '[YEAR]',
        issuer: '[PROGRAM OR ORGANIZATION]',
        description:
          'Editable slot reserved for notable initiatives, speaking engagements, or community impact milestones.',
        isPlaceholder: true,
      },
    ],
  },

  philosophy: {
    title: 'My Professional Philosophy',
    eyebrow: 'Guiding Principles',
    paragraphs: [
      'I believe that education is not simply about delivering knowledge; it is about inspiring individuals, developing confidence, encouraging critical thinking, and preparing people for a better future.',
      'I also believe that leadership, teamwork, dedication, and continuous learning are essential elements of professional success.',
      'My goal is to continue growing as an educator and professional while contributing positively to society and the organizations I work with.',
    ],
  },

  contact: {
    title: "Let's Connect",
    subtitle:
      'Have an opportunity, collaboration, or professional discussion in mind? I would be happy to connect.',
    email: '[YOUR EMAIL]',
    phone: '[YOUR PHONE NUMBER]',
    location: 'Nepal',
    linkedin: '[YOUR LINKEDIN URL]',
    facebook: '[YOUR FACEBOOK URL]',
    formEndpoint: '',
  },

  footer: {
    shortIntro:
      'Educator, Teaching Professional, Business Professional, and Star Director based in Nepal—combining ~8 years of teaching excellence with ~3 years of business leadership.',
    copyright: '© 2026 [YOUR NAME]. All Rights Reserved.',
  },
}

export function isPlaceholderValue(value) {
  if (!value || typeof value !== 'string') return true
  const trimmed = value.trim()
  return trimmed === '' || trimmed === '#' || /^\[YOUR\s+/i.test(trimmed) || /^\[.*\]$/.test(trimmed)
}
