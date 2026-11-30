import { ResumeView } from "@/components/resume-view";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Resume",
  "Dheeraj C. — experience, education, systems projects, research, and technical skills.",
  "/resume",
);

export default function ResumePage() {
  return <ResumeView />;
}
