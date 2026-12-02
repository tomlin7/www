"use client";

export function BohemianBackdrop({ variant = "home" }: { variant?: "home" | "sub" }) {
  return (
    <div className="boho-backdrop-layer" aria-hidden="true">
      <img
        src="/boho/cutout-arches.png"
        alt=""
        className={`boho-float boho-float-arches${variant === "sub" ? " is-sub" : ""}`}
      />
      <img
        src="/boho/cutout-linocut.png"
        alt=""
        className="boho-float boho-float-linocut"
      />
      <img
        src="/boho/cutout-horizon-sun.png"
        alt=""
        className="boho-float boho-float-sun"
      />
    </div>
  );
}
