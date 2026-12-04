import { MiscView } from "@/components/misc-view";
import { pageMetadata } from "@/lib/site";

export const metadata = pageMetadata("Misc", "Tools and music.", "/misc");

export default function MiscPage() {
  return <MiscView />;
}
