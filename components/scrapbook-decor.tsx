"use client";

export function ScrapbookDecor({ variant = "home" }: { variant?: "home" | "sub" }) {
  return (
    <div className="sb-decor-layer" aria-hidden="true">
      <img
        src="/scrapbook/figma/doodle-top-left.png"
        alt=""
        className="sb-decor sb-decor-tl"
      />
      <img
        src="/scrapbook/figma/star-confetti.webp"
        alt=""
        className="sb-decor sb-decor-stars"
      />
      <img
        src="/scrapbook/figma/heart-doodle.svg"
        alt=""
        className="sb-decor sb-decor-heart"
      />
      <img
        src="/scrapbook/figma/smiley-doodle.svg"
        alt=""
        className="sb-decor sb-decor-smiley"
      />
      <img
        src="/scrapbook/figma/coffee-stain.webp"
        alt=""
        className="sb-decor sb-decor-coffee"
      />
      <img
        src="/scrapbook/sticker-plane.png"
        alt=""
        className="sb-decor sb-decor-plane"
      />
      <img
        src="/scrapbook/sticker-megaphone.png"
        alt=""
        className="sb-decor sb-decor-megaphone"
      />
      {variant === "home" && (
        <>
          <img
            src="/scrapbook/figma/doodle-flower.png"
            alt=""
            className="sb-decor sb-decor-flower"
          />
          <img
            src="/scrapbook/figma/doodle-coil-2.png"
            alt=""
            className="sb-decor sb-decor-coil"
          />
          <img
            src="/scrapbook/figma/spring-doodle.svg"
            alt=""
            className="sb-decor sb-decor-spring"
          />
          <img
            src="/scrapbook/figma/doodle-star.png"
            alt=""
            className="sb-decor sb-decor-star"
          />
          <img
            src="/scrapbook/figma/pencil-shavings.png"
            alt=""
            className="sb-decor sb-decor-shavings"
          />
          <img
            src="/scrapbook/figma/pencils.webp"
            alt=""
            className="sb-decor sb-decor-pencils"
          />
          <img
            src="/scrapbook/figma/doodle-marker.png"
            alt=""
            className="sb-decor sb-decor-marker"
          />
        </>
      )}
    </div>
  );
}
