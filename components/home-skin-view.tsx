"use client";

import { useSkin } from "@/components/skin-provider";
import { BentoShowcase } from "@/components/bento-showcase";
import { RebusShowcase } from "@/components/rebus-showcase";

export function HomeSkinView() {
  const { skin } = useSkin();

  if (skin.id === "rebus") {
    return <RebusShowcase />;
  }

  return <BentoShowcase />;
}
