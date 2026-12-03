/**
 * Open positions data.
 *
 * `responsibilities` are the three duties supplied verbatim. `summary` is a one
 * sentence overview written from those duties. `requirements` are the typical
 * requirements for each role. `employmentType` and `location` apply to all roles.
 */

export type RoleCategory =
  | 'general'
  | 'writer'
  | 'dispatcher'
  | 'medical-coder'
  | 'call-agent';

export type Department =
  | 'Finance and Accounting'
  | 'Administration and Support'
  | 'Sales and Customer Service'
  | 'Marketing and Content'
  | 'Operations and Logistics'
  | 'People and Talent'
  | 'Data and Specialist';

export interface Position {
  id: number;
  slug: string;
  title: string;
  department: Department;
  employmentType: string;
  location: string;
  summary: string;
  responsibilities: [string, string, string];
  requirements: string[];
  keywords: string[];
  roleCategory: RoleCategory;
}

const FULL_TIME = 'Full-time · Hourly pay';
const LOCATION = 'Hybrid, On-site, or Online';

export const POSITIONS: Position[] = [
  {
    id: 1,
    slug: 'bookkeeper',
    title: 'Bookkeeper',
    department: 'Finance and Accounting',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Keep our financial records accurate and current across payables, receivables, and payroll.',
    responsibilities: [
      'Manage financial records and accounts.',
      'Perform tasks such as accounts payable, accounts receivable, and payroll processing.',
      'Maintain accurate financial statements and reports.',
    ],
    requirements: [
      'High school diploma or equivalent; associate’s or bachelor’s in accounting preferred.',
      'Proven experience in bookkeeping or accounting.',
      'Proficiency with accounting software and spreadsheets.',
      'Strong attention to detail and accuracy.',
    ],
    keywords: ['finance', 'accounting', 'payables', 'receivables', 'payroll'],
    roleCategory: 'general',
  },
  {
    id: 2,
    slug: 'bookkeeping-clerk',
    title: 'Bookkeeping Clerk',
    department: 'Finance and Accounting',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Maintain financial records and transactions with a focus on payables, receivables, and payroll.',
    responsibilities: [
      'Manage financial records, accounts, and transactions.',
      'Perform tasks such as accounts payable, accounts receivable, and payroll processing.',
      'Maintain accurate financial statements and reports.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Basic understanding of accounting principles.',
      'Experience with data entry and spreadsheets.',
      'Accurate, organized, and comfortable working with numbers.',
    ],
    keywords: ['finance', 'bookkeeping', 'transactions', 'payroll'],
    roleCategory: 'general',
  },
  {
    id: 3,
    slug: 'accounting-clerk',
    title: 'Accounting Clerk',
    department: 'Finance and Accounting',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Support accounting operations and financial analysis across payables, receivables, and payroll.',
    responsibilities: [
      'Perform tasks such as accounts payable, accounts receivable, and payroll processing.',
      'Maintain accurate financial records and reports.',
      'Assist with budgeting, forecasting, and financial analysis.',
    ],
    requirements: [
      'Associate’s or bachelor’s degree in accounting or a related field.',
      'Experience with accounts payable and accounts receivable.',
      'Proficiency in Excel and accounting systems.',
      'Strong analytical and organizational skills.',
    ],
    keywords: ['accounting', 'budgeting', 'forecasting', 'analysis'],
    roleCategory: 'general',
  },
  {
    id: 4,
    slug: 'payroll-clerk',
    title: 'Payroll Clerk',
    department: 'Finance and Accounting',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Process payroll accurately and on time while keeping benefits, deductions, and records compliant.',
    responsibilities: [
      'Process payroll accurately and timely.',
      'Manage employee benefits, deductions, and tax compliance.',
      'Ensure payroll records are accurate and up-to-date.',
    ],
    requirements: [
      'Experience processing payroll.',
      'Knowledge of payroll regulations and tax compliance.',
      'Strong attention to detail and confidentiality.',
      'Proficiency with payroll software.',
    ],
    keywords: ['payroll', 'benefits', 'tax', 'compliance'],
    roleCategory: 'general',
  },
  {
    id: 5,
    slug: 'administrative-assistant',
    title: 'Administrative Assistant',
    department: 'Administration and Support',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Keep teams and executives organized with scheduling, travel, reporting, and correspondence support.',
    responsibilities: [
      'Provide administrative support to teams or executives.',
      'Manage schedules, coordinate travel, and prepare reports.',
      'Handle correspondence, emails, and phone calls.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Strong organizational and time-management skills.',
      'Proficiency with office software and email/calendar tools.',
      'Excellent written and verbal communication.',
    ],
    keywords: ['administrative', 'scheduling', 'travel', 'correspondence'],
    roleCategory: 'general',
  },
  {
    id: 6,
    slug: 'front-desk-clerk',
    title: 'Front Desk Clerk',
    department: 'Administration and Support',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Be the welcoming first point of contact, managing visitors, calls, appointments, and records.',
    responsibilities: [
      'Greet visitors, answer phone calls, and respond to emails.',
      'Manage appointments, schedules, and records.',
      'Provide excellent customer service.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Customer service experience preferred.',
      'Friendly, professional demeanor.',
      'Basic computer and scheduling software skills.',
    ],
    keywords: ['front desk', 'reception', 'customer service', 'appointments'],
    roleCategory: 'general',
  },
  {
    id: 7,
    slug: 'typist-clerk',
    title: 'Typist Clerk',
    department: 'Administration and Support',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Produce accurate documents and correspondence quickly while keeping physical and digital files in order.',
    responsibilities: [
      'Type documents, reports, and correspondence accurately and efficiently.',
      'Manage files, both physical and digital.',
      'Provide administrative support as needed.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Fast, accurate typing (a typing test may be required).',
      'Proficiency with word processing and file management.',
      'Strong attention to detail.',
    ],
    keywords: ['typing', 'documents', 'files', 'administrative'],
    roleCategory: 'general',
  },
  {
    id: 8,
    slug: 'virtual-assistant',
    title: 'Virtual Assistant',
    department: 'Administration and Support',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Deliver remote administrative support across schedules, email, research, data entry, and social media.',
    responsibilities: [
      'Provide administrative support remotely.',
      'Manage schedules, emails, and tasks.',
      'Assist with research, data entry, and social media management.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Reliable internet connection and a quiet workspace.',
      'Strong time management and self-organization.',
      'Experience with scheduling, email, and online collaboration tools.',
    ],
    keywords: ['virtual assistant', 'remote', 'scheduling', 'data entry'],
    roleCategory: 'general',
  },
  {
    id: 9,
    slug: 'data-entry-clerk',
    title: 'Data Entry Clerk',
    department: 'Administration and Support',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Enter data quickly and accurately while protecting its quality, integrity, and security.',
    responsibilities: [
      'Enter data accurately and efficiently into databases or systems.',
      'Manage data quality, integrity, and security.',
      'Perform data entry tasks with attention to detail and speed.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Fast, accurate data entry skills.',
      'Proficiency with spreadsheets or databases.',
      'High attention to detail.',
    ],
    keywords: ['data entry', 'databases', 'accuracy', 'quality'],
    roleCategory: 'general',
  },
  {
    id: 10,
    slug: 'transcriptionist',
    title: 'Transcriptionist',
    department: 'Administration and Support',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Convert audio and video into accurate written transcripts on time and to a high standard.',
    responsibilities: [
      'Transcribe audio and video files into written text.',
      'Ensure accuracy and efficiency in transcription.',
      'Meet deadlines and deliver high-quality transcripts.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Excellent listening and typing skills.',
      'Strong grammar and punctuation.',
      'Ability to meet deadlines independently.',
    ],
    keywords: ['transcription', 'audio', 'video', 'accuracy'],
    roleCategory: 'general',
  },
  {
    id: 11,
    slug: 'sales-representative',
    title: 'Sales Representative',
    department: 'Sales and Customer Service',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Generate leads, close deals, and build customer relationships to hit revenue targets.',
    responsibilities: [
      'Generate sales leads and close deals.',
      'Build relationships with customers and provide product information.',
      'Meet sales targets and achieve revenue goals.',
    ],
    requirements: [
      'Proven sales experience preferred.',
      'Strong communication and negotiation skills.',
      'Self-motivated and goal-oriented.',
      'Familiarity with CRM tools.',
    ],
    keywords: ['sales', 'leads', 'revenue', 'relationships'],
    roleCategory: 'general',
  },
  {
    id: 12,
    slug: 'sales-associate',
    title: 'Sales Associate',
    department: 'Sales and Customer Service',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Help customers buy with confidence, share product information, and meet sales goals.',
    responsibilities: [
      'Assist customers with purchases and provide product information.',
      'Meet sales targets and achieve revenue goals.',
      'Maintain a positive and professional demeanor.',
    ],
    requirements: [
      'Customer service or retail experience preferred.',
      'Friendly, professional demeanor.',
      'Basic product knowledge and sales skills.',
      'Flexible schedule availability.',
    ],
    keywords: ['sales', 'customer', 'targets', 'retail'],
    roleCategory: 'general',
  },
  {
    id: 13,
    slug: 'customer-service-representative',
    title: 'Customer Service Representative',
    department: 'Sales and Customer Service',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Resolve customer inquiries and concerns with excellent service and thoughtful upselling.',
    responsibilities: [
      'Respond to customer inquiries and concerns.',
      'Resolve issues and provide excellent customer service.',
      'Upsell or cross-sell products or services as appropriate.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Strong communication and problem-solving skills.',
      'Patience and empathy with customers.',
      'Basic computer skills.',
    ],
    keywords: ['customer service', 'support', 'inquiries', 'upsell'],
    roleCategory: 'call-agent',
  },
  {
    id: 14,
    slug: 'inbound-call-agent',
    title: 'Inbound Call Agent',
    department: 'Sales and Customer Service',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Answer inbound calls, resolve queries, and support customers with a helpful, professional tone.',
    responsibilities: [
      'Answer inbound calls and provide customer support.',
      'Resolve customer queries and address concerns.',
      'Upsell or cross-sell products or services as appropriate.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Clear verbal communication.',
      'Comfortable using a headset and CRM software.',
      'Typing proficiency (a typing test may be required).',
    ],
    keywords: ['call center', 'inbound', 'support', 'headset'],
    roleCategory: 'call-agent',
  },
  {
    id: 15,
    slug: 'content-marketer',
    title: 'Content Marketer',
    department: 'Marketing and Content',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Plan and create content that drives traffic, generates leads, and builds brand awareness.',
    responsibilities: [
      'Develop and implement content marketing strategies.',
      'Create engaging content across various channels (blog posts, social media, email).',
      'Drive traffic, generate leads, and boost brand awareness.',
    ],
    requirements: [
      'Bachelor’s degree in marketing, communications, or a related field.',
      'Proven content marketing experience.',
      'Strong writing and editing skills.',
      'A portfolio of published work.',
    ],
    keywords: ['content', 'marketing', 'blog', 'seo', 'email'],
    roleCategory: 'writer',
  },
  {
    id: 16,
    slug: 'social-media-manager',
    title: 'Social Media Manager',
    department: 'Marketing and Content',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Build social strategies and create engaging content that grows reach and drives action.',
    responsibilities: [
      'Develop and implement social media marketing strategies.',
      'Create engaging content across various social media platforms.',
      'Drive traffic, generate leads, and boost brand awareness.',
    ],
    requirements: [
      'Experience managing social media accounts.',
      'Strong writing and visual content skills.',
      'Familiarity with scheduling and analytics tools.',
      'A data-driven mindset.',
    ],
    keywords: ['social media', 'content', 'strategy', 'community'],
    roleCategory: 'writer',
  },
  {
    id: 17,
    slug: 'freelance-writer',
    title: 'Freelance Writer',
    department: 'Marketing and Content',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Write engaging, well-researched content for clients across industries and deliver on deadline.',
    responsibilities: [
      'Write engaging content for clients across various industries.',
      'Conduct research and interviews to gather information.',
      'Meet deadlines and deliver high-quality content.',
    ],
    requirements: [
      'A portfolio of writing samples across industries.',
      'Strong research and interviewing skills.',
      'Ability to meet deadlines independently.',
      'Excellent command of written English.',
    ],
    keywords: ['writer', 'freelance', 'research', 'content'],
    roleCategory: 'writer',
  },
  {
    id: 18,
    slug: 'copywriter',
    title: 'Copywriter',
    department: 'Marketing and Content',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Craft compelling copy and concepts for ads, marketing materials, and websites in close collaboration with designers.',
    responsibilities: [
      'Write compelling copy for advertisements, marketing materials, and websites.',
      'Develop concepts, slogans, and taglines.',
      'Collaborate with designers, art directors, and clients.',
    ],
    requirements: [
      'A portfolio of copywriting work.',
      'Strong conceptual and writing skills.',
      'Experience with ads, web, and marketing materials.',
      'Comfortable collaborating with designers and clients.',
    ],
    keywords: ['copywriting', 'ads', 'slogans', 'creative'],
    roleCategory: 'writer',
  },
  {
    id: 19,
    slug: 'project-manager',
    title: 'Project Manager',
    department: 'Operations and Logistics',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Lead projects from start to finish, managing plans, budgets, teams, and stakeholders.',
    responsibilities: [
      'Lead projects from initiation to delivery.',
      'Develop project plans, timelines, and budgets.',
      'Coordinate teams, resources, and stakeholders.',
    ],
    requirements: [
      'Bachelor’s degree in business or a related field.',
      'Proven project management experience.',
      'Strong leadership and organizational skills.',
      'PMP or similar certification is a plus.',
    ],
    keywords: ['project management', 'planning', 'budgets', 'leadership'],
    roleCategory: 'general',
  },
  {
    id: 20,
    slug: 'operations-manager',
    title: 'Operations Manager',
    department: 'Operations and Logistics',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Oversee daily operations and improve productivity through strong teams, processes, and strategy.',
    responsibilities: [
      'Oversee day-to-day operations and ensure efficiency.',
      'Manage teams, processes, and resources.',
      'Develop strategies to improve productivity and performance.',
    ],
    requirements: [
      'Bachelor’s degree in operations, logistics, or business.',
      'Experience managing teams and processes.',
      'Strong analytical and problem-solving skills.',
      'A process-improvement mindset.',
    ],
    keywords: ['operations', 'efficiency', 'strategy', 'management'],
    roleCategory: 'general',
  },
  {
    id: 21,
    slug: 'dispatcher',
    title: 'Dispatcher',
    department: 'Operations and Logistics',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Coordinate routes, schedules, and resources to keep deliveries on time and efficient.',
    responsibilities: [
      'Coordinate schedules, routes, and resources for logistics or transportation.',
      'Manage dispatch teams and ensure timely deliveries.',
      'Optimize routes and schedules for efficiency.',
    ],
    requirements: [
      'High school diploma or equivalent.',
      'Experience with dispatch or logistics coordination.',
      'Familiarity with TMS or routing software.',
      'Strong multitasking and communication skills.',
    ],
    keywords: ['dispatch', 'logistics', 'routes', 'scheduling', 'tms'],
    roleCategory: 'dispatcher',
  },
  {
    id: 22,
    slug: 'recruiter',
    title: 'Recruiter',
    department: 'People and Talent',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Source, screen, and hire top talent while giving candidates a smooth, respectful experience.',
    responsibilities: [
      'Source and attract top talent for job openings.',
      'Screen resumes, conduct interviews, and make job offers.',
      'Ensure a smooth hiring process and maintain relationships with candidates.',
    ],
    requirements: [
      'Bachelor’s degree in HR, business, or a related field.',
      'Experience sourcing and screening candidates.',
      'Strong interpersonal and communication skills.',
      'Familiarity with applicant tracking systems and interview best practices.',
    ],
    keywords: ['recruiting', 'talent', 'sourcing', 'interviews'],
    roleCategory: 'general',
  },
  {
    id: 23,
    slug: 'data-analyst',
    title: 'Data Analyst',
    department: 'Data and Specialist',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Turn data into clear insights through analysis, dashboards, and visualizations that guide decisions.',
    responsibilities: [
      'Collect, analyze, and interpret data to inform business decisions.',
      'Develop reports, dashboards, and visualizations to communicate insights.',
      'Identify trends, opportunities, and challenges.',
    ],
    requirements: [
      'Bachelor’s degree in data science, statistics, or a related field.',
      'Proficiency in SQL and data visualization tools.',
      'Strong analytical and problem-solving skills.',
      'Experience building dashboards and reports.',
    ],
    keywords: ['data analyst', 'dashboards', 'visualization', 'insights'],
    roleCategory: 'general',
  },
  {
    id: 24,
    slug: 'medical-coder',
    title: 'Medical Coder',
    department: 'Data and Specialist',
    employmentType: FULL_TIME,
    location: LOCATION,
    summary:
      'Assign accurate medical codes and ensure compliance while analyzing records for the right codes.',
    responsibilities: [
      'Assign accurate medical codes for diagnoses, procedures, and services.',
      'Ensure compliance with coding regulations and guidelines.',
      'Analyze medical records and assign appropriate codes.',
    ],
    requirements: [
      'CPC or CCS certification (or eligibility).',
      'Knowledge of medical coding guidelines (ICD-10, CPT).',
      'Strong attention to detail and compliance.',
      'Experience working with medical records.',
    ],
    keywords: ['medical coding', 'cpc', 'ccs', 'compliance', 'healthcare'],
    roleCategory: 'medical-coder',
  },
];

export const DEPARTMENTS: Department[] = [
  'Finance and Accounting',
  'Administration and Support',
  'Sales and Customer Service',
  'Marketing and Content',
  'Operations and Logistics',
  'People and Talent',
  'Data and Specialist',
];

export function getPositionBySlug(slug: string): Position | undefined {
  return POSITIONS.find((p) => p.slug === slug);
}

/** Short role-specific question shown on the application form. */
export const ROLE_QUESTIONS: Record<RoleCategory, string> = {
  general: 'Why are you interested in this role at FastPercel?',
  writer: 'Please share a link to your portfolio or writing samples.',
  dispatcher: 'Have you used TMS or routing software before? Which ones?',
  'medical-coder': 'Do you hold a CPC or CCS certification?',
  'call-agent': 'What is your typing speed, and are you comfortable using a headset?',
};