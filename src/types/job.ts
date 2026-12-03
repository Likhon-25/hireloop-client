// Every field the job form collects and sends to the backend.
export type JobFormData = {
  title: string;
  company: string;
  recruiterId: string;
  category: string;
  type: string;
  isRemote: boolean;
  location: string;
  deadline: string;
  minSalary: string;
  maxSalary: string;
  frequency: string;
  responsibilities: string;
  qualifications: string;
  // Comma separated tags shown as chips on the details page.
  skills: string;
  // One benefit per line.
  benefits: string;
};

// The table shows Active or Expired, worked out from the deadline.
export type JobStatus = "Active" | "Expired";

// A job saved in the database always has an _id.
export type Job = JobFormData & {
  _id: string;
  userId?: string;
  // Not stored by the job form yet, so they stay optional.
  applicants?: number;
  status?: JobStatus;
  posted?: string;
};
