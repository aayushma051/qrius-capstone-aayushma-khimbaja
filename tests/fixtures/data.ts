export const PREFIX = process.env.TEST_PREFIX || 'test_aayushma_';
export const PASSWORD = 'Test@123';

export const ACCOUNTS = {
  admin: { email: 'admin@daihireme.com', password: PASSWORD },
  employer: { email: 'sita@techcorp.com', password: PASSWORD },
  jobseeker: { email: 'ram@gmail.com', password: PASSWORD },
} as const;

export type Role = keyof typeof ACCOUNTS;

let counter = 0;
function uid(): string {
  counter += 1;
  return `${Date.now()}_${Math.floor(Math.random() * 1_000_000)}_${counter}`;
}

export interface NewUser {
  full_name: string;
  email: string;
  password: string;
  role: 'employer' | 'jobseeker';
  phone?: string;
  company?: string;
  bio?: string;
}

export function newUser(role: 'employer' | 'jobseeker' = 'jobseeker', overrides: Partial<NewUser> = {}): NewUser {
  const id = uid();
  return {
    full_name: `${PREFIX}user_${id}`,
    email: `${PREFIX}${id}@example.com`,
    password: PASSWORD,
    role,
    ...overrides,
  };
}

export interface NewJob {
  title: string;
  company: string;
  location: string;
  job_type: string;
  category: string;
  description: string;
  requirements: string;
  salary_min?: number;
  salary_max?: number;
  status?: string;
  deadline?: string;
  employer_id?: number;
}

export function newJob(overrides: Partial<NewJob> = {}): NewJob {
  const id = uid();
  return {
    title: `${PREFIX}job_${id}`,
    company: `${PREFIX}company`,
    location: 'Kathmandu',
    job_type: 'full-time',
    category: 'Quality Assurance',
    description: 'Automated test job description',
    requirements: 'Automated test requirements',
    salary_min: 30000,
    salary_max: 50000,
    status: 'open',
    ...overrides,
  };
}

export const SEED_ACCOUNTS: { email: string; role: string }[] = [
  { email: 'admin@daihireme.com', role: 'admin' },
  { email: 'sita@techcorp.com', role: 'employer' },
  { email: 'ramesh@leapfrog.com', role: 'employer' },
  { email: 'priya@daraz.com', role: 'employer' },
  { email: 'bikash@cotiviti.com', role: 'employer' },
  { email: 'ram@gmail.com', role: 'jobseeker' },
  { email: 'gita@gmail.com', role: 'jobseeker' },
  { email: 'hari@gmail.com', role: 'jobseeker' },
  { email: 'sunita@gmail.com', role: 'jobseeker' },
  { email: 'prakash@gmail.com', role: 'jobseeker' },
];