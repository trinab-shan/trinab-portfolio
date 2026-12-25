export type VerificationStatus = "verified-by-provided-brief" | "needs-review";

export type Achievement = {
  id: string;
  title: string;
  organization: string | null;
  awardCategory: string;
  description: string;
  certificatePaths: readonly string[];
  year: number | null;
  verificationStatus: VerificationStatus;
  verificationNote: string | null;
};
