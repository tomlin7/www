"use client";

export function BohemianBackdrop({
  variant = "home",
}: {
  variant?: "home" | "sub";
}) {
  return (
    <div className="boho-backdrop-layer" data-variant={variant} aria-hidden="true">
      <img
        src="/boho/cutout-arches.png"
        alt=""
        className="boho-float boho-float-arches"
      />
      <img
        src="/boho/cutout-linocut.png"
        alt=""
        className="boho-float boho-float-linocut"
      />
    </div>
  );
}
