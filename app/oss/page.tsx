import { OssView } from "@/components/oss-view";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata(
  "Open source",
  "Biscuit, Hiroshi, systems tools, research experiments, and open-source contributions.",
  "/oss",
);

export default function OssPage() {
  return <OssView />;
}
