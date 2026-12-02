"use client";

import { useSkin } from "@/components/skin-provider";
import { BentoShowcase } from "@/components/bento-showcase";
import { RebusShowcase } from "@/components/rebus-showcase";
import { ScrapbookShowcase } from "@/components/scrapbook-showcase";
import { BohemianShowcase } from "@/components/bohemian-showcase";

export function HomeSkinView() {
  const { skin } = useSkin();

  if (skin.id === "rebus") {
    return <RebusShowcase />;
  }

  if (skin.id === "scrapbook") {
    return <ScrapbookShowcase />;
  }

  if (skin.id === "bohemian") {
    return <BohemianShowcase />;
  }

  return <BentoShowcase />;
}
