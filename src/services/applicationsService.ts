import { postForm } from './api';

export interface ApplicationFormData {
  positionSlug: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  city: string;
  state: string;
  country: string;
  authorized: string;
  workArrangement: string;
  experience: string;
  coverLetter: string;
  portfolioUrl: string;
  availability: string;
  source: string;
  roleQuestion: string;
  consent: boolean;
  website: string; // honeypot
}

export interface SubmitApplicationResult {
  referenceId: string;
}

export function buildApplicationFormData(
  data: ApplicationFormData,
  resume: File | null,
  coverLetterFile: File | null,
): FormData {
  const form = new FormData();
  form.set('positionSlug', data.positionSlug);
  form.set('firstName', data.firstName);
  form.set('lastName', data.lastName);
  form.set('email', data.email);
  form.set('phone', data.phone);
  form.set('city', data.city);
  form.set('state', data.state);
  form.set('country', data.country);
  form.set('authorized', data.authorized);
  form.set('workArrangement', data.workArrangement);
  form.set('experience', data.experience);
  form.set('coverLetter', data.coverLetter);
  form.set('portfolioUrl', data.portfolioUrl);
  form.set('availability', data.availability);
  form.set('source', data.source);
  form.set('roleQuestion', data.roleQuestion);
  form.set('consent', String(data.consent));
  form.set('website', data.website);
  if (resume) form.set('resume', resume);
  if (coverLetterFile) form.set('coverLetterFile', coverLetterFile);
  return form;
}

export async function submitApplication(
  data: ApplicationFormData,
  resume: File | null,
  coverLetterFile: File | null,
) {
  const form = buildApplicationFormData(data, resume, coverLetterFile);
  return postForm<SubmitApplicationResult>('/api/applications', form);
}