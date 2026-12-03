/**
 * Open positions data.
 *
 * `responsibilities` are the three duties supplied verbatim. `summary` is a one
 * sentence overview written from those duties. `employmentType` and `location`
 * are placeholders (confirm before publishing). `requirements` and `benefits`
 * are intentionally empty and flagged for HR to complete.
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
  keywords: string[];
  roleCategory: RoleCategory;
}

const FULL_TIME = 'Full-time [confirm]';
const REMOTE_USA = 'Remote, USA [confirm]';

export const POSITIONS: Position[] = [
  {
    id: 1,
    slug: 'bookkeeper',
    title: 'Bookkeeper',
    department: 'Finance and Accounting',
    employmentType: FULL_TIME,
    location: REMOTE_USA,
    summary:
      'Keep our financial records accurate and current across payables, receivables, and payroll.',
    responsibilities: [
      'Manage financial records and accounts.',
      'Perform tasks such as accounts payable, accounts receivable, and payroll processing.',
      'Maintain accurate financial statements and reports.',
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
    location: REMOTE_USA,
    summary:
      'Maintain financial records and transactions with a focus on payables, receivables, and payroll.',
    responsibilities: [
      'Manage financial records, accounts, and transactions.',
      'Perform tasks such as accounts payable, accounts receivable, and payroll processing.',
      'Maintain accurate financial statements and reports.',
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
    location: REMOTE_USA,
    summary:
      'Support accounting operations and financial analysis across payables, receivables, and payroll.',
    responsibilities: [
      'Perform tasks such as accounts payable, accounts receivable, and payroll processing.',
      'Maintain accurate financial records and reports.',
      'Assist with budgeting, forecasting, and financial analysis.',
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
    location: REMOTE_USA,
    summary:
      'Process payroll accurately and on time while keeping benefits, deductions, and records compliant.',
    responsibilities: [
      'Process payroll accurately and timely.',
      'Manage employee benefits, deductions, and tax compliance.',
      'Ensure payroll records are accurate and up-to-date.',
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
    location: REMOTE_USA,
    summary:
      'Keep teams and executives organized with scheduling, travel, reporting, and correspondence support.',
    responsibilities: [
      'Provide administrative support to teams or executives.',
      'Manage schedules, coordinate travel, and prepare reports.',
      'Handle correspondence, emails, and phone calls.',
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
    location: REMOTE_USA,
    summary:
      'Be the welcoming first point of contact, managing visitors, calls, appointments, and records.',
    responsibilities: [
      'Greet visitors, answer phone calls, and respond to emails.',
      'Manage appointments, schedules, and records.',
      'Provide excellent customer service.',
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
    location: REMOTE_USA,
    summary:
      'Produce accurate documents and correspondence quickly while keeping physical and digital files in order.',
    responsibilities: [
      'Type documents, reports, and correspondence accurately and efficiently.',
      'Manage files, both physical and digital.',
      'Provide administrative support as needed.',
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
    location: REMOTE_USA,
    summary:
      'Deliver remote administrative support across schedules, email, research, data entry, and social media.',
    responsibilities: [
      'Provide administrative support remotely.',
      'Manage schedules, emails, and tasks.',
      'Assist with research, data entry, and social media management.',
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
    location: REMOTE_USA,
    summary:
      'Enter data quickly and accurately while protecting its quality, integrity, and security.',
    responsibilities: [
      'Enter data accurately and efficiently into databases or systems.',
      'Manage data quality, integrity, and security.',
      'Perform data entry tasks with attention to detail and speed.',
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
    location: REMOTE_USA,
    summary:
      'Convert audio and video into accurate written transcripts on time and to a high standard.',
    responsibilities: [
      'Transcribe audio and video files into written text.',
      'Ensure accuracy and efficiency in transcription.',
      'Meet deadlines and deliver high-quality transcripts.',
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
    location: REMOTE_USA,
    summary:
      'Generate leads, close deals, and build customer relationships to hit revenue targets.',
    responsibilities: [
      'Generate sales leads and close deals.',
      'Build relationships with customers and provide product information.',
      'Meet sales targets and achieve revenue goals.',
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
    location: REMOTE_USA,
    summary:
      'Help customers buy with confidence, share product information, and meet sales goals.',
    responsibilities: [
      'Assist customers with purchases and provide product information.',
      'Meet sales targets and achieve revenue goals.',
      'Maintain a positive and professional demeanor.',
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
    location: REMOTE_USA,
    summary:
      'Resolve customer inquiries and concerns with excellent service and thoughtful upselling.',
    responsibilities: [
      'Respond to customer inquiries and concerns.',
      'Resolve issues and provide excellent customer service.',
      'Upsell or cross-sell products or services as appropriate.',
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
    location: REMOTE_USA,
    summary:
      'Answer inbound calls, resolve queries, and support customers with a helpful, professional tone.',
    responsibilities: [
      'Answer inbound calls and provide customer support.',
      'Resolve customer queries and address concerns.',
      'Upsell or cross-sell products or services as appropriate.',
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
    location: REMOTE_USA,
    summary:
      'Plan and create content that drives traffic, generates leads, and builds brand awareness.',
    responsibilities: [
      'Develop and implement content marketing strategies.',
      'Create engaging content across various channels (blog posts, social media, email).',
      'Drive traffic, generate leads, and boost brand awareness.',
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
    location: REMOTE_USA,
    summary:
      'Build social strategies and create engaging content that grows reach and drives action.',
    responsibilities: [
      'Develop and implement social media marketing strategies.',
      'Create engaging content across various social media platforms.',
      'Drive traffic, generate leads, and boost brand awareness.',
    ],
    keywords: ['social media', 'content', 'strategy', 'community'],
    roleCategory: 'writer',
  },
  {
    id: 17,
    slug: 'freelance-writer',
    title: 'Freelance Writer',
    department: 'Marketing and Content',
    employmentType: 'Freelance [confirm]',
    location: REMOTE_USA,
    summary:
      'Write engaging, well-researched content for clients across industries and deliver on deadline.',
    responsibilities: [
      'Write engaging content for clients across various industries.',
      'Conduct research and interviews to gather information.',
      'Meet deadlines and deliver high-quality content.',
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
    location: REMOTE_USA,
    summary:
      'Craft compelling copy and concepts for ads, marketing materials, and websites in close collaboration with designers.',
    responsibilities: [
      'Write compelling copy for advertisements, marketing materials, and websites.',
      'Develop concepts, slogans, and taglines.',
      'Collaborate with designers, art directors, and clients.',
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
    location: REMOTE_USA,
    summary:
      'Lead projects from start to finish, managing plans, budgets, teams, and stakeholders.',
    responsibilities: [
      'Lead projects from initiation to delivery.',
      'Develop project plans, timelines, and budgets.',
      'Coordinate teams, resources, and stakeholders.',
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
    location: REMOTE_USA,
    summary:
      'Oversee daily operations and improve productivity through strong teams, processes, and strategy.',
    responsibilities: [
      'Oversee day-to-day operations and ensure efficiency.',
      'Manage teams, processes, and resources.',
      'Develop strategies to improve productivity and performance.',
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
    location: REMOTE_USA,
    summary:
      'Coordinate routes, schedules, and resources to keep deliveries on time and efficient.',
    responsibilities: [
      'Coordinate schedules, routes, and resources for logistics or transportation.',
      'Manage dispatch teams and ensure timely deliveries.',
      'Optimize routes and schedules for efficiency.',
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
    location: REMOTE_USA,
    summary:
      'Source, screen, and hire top talent while giving candidates a smooth, respectful experience.',
    responsibilities: [
      'Source and attract top talent for job openings.',
      'Screen resumes, conduct interviews, and make job offers.',
      'Ensure a smooth hiring process and maintain relationships with candidates.',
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
    location: REMOTE_USA,
    summary:
      'Turn data into clear insights through analysis, dashboards, and visualizations that guide decisions.',
    responsibilities: [
      'Collect, analyze, and interpret data to inform business decisions.',
      'Develop reports, dashboards, and visualizations to communicate insights.',
      'Identify trends, opportunities, and challenges.',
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
    location: REMOTE_USA,
    summary:
      'Assign accurate medical codes and ensure compliance while analyzing records for the right codes.',
    responsibilities: [
      'Assign accurate medical codes for diagnoses, procedures, and services.',
      'Ensure compliance with coding regulations and guidelines.',
      'Analyze medical records and assign appropriate codes.',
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