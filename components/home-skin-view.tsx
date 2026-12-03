"use client";

import { useSkin } from "@/components/skin-provider";
import { BentoShowcase } from "@/components/bento-showcase";
import { RebusShowcase } from "@/components/rebus-showcase";
import { ScrapbookShowcase } from "@/components/scrapbook-showcase";
import { Ios16Showcase } from "@/components/ios16-showcase";

export function HomeSkinView() {
  const { skin } = useSkin();

  if (skin.id === "rebus") {
    return <RebusShowcase />;
  }

  if (skin.id === "scrapbook") {
    return <ScrapbookShowcase />;
  }

  if (skin.id === "ios16") {
    return <Ios16Showcase />;
  }

  return <BentoShowcase />;
}
