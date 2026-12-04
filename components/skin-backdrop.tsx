"use client";

import { useSkin } from "@/components/skin-provider";

export function SkinBackdrop() {
  const { skin } = useSkin();
  const id = skin.id;

  if (id === "bento-box") {
    return null;
  }

  return (
    <div className="skin-backdrop" aria-hidden="true" data-skin-bg={id} />
  );
}
