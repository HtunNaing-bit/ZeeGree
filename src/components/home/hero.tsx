"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

const mobileSlides = [
  {
    href: "/search?browse=electronics&type=headphones",
    image: "/images/campaigns/audio.jpg",
    title: "soundTitle",
    body: "soundBody",
    action: "exploreAudio",
    tone: "dark",
  },
  {
    href: "/local-mart",
    image: "/images/campaigns/rakhine-longyi.jpg",
    title: "heroLocalTitle",
    body: "rakhineCampaignBody",
    action: "shop",
    tone: "dark",
  },
  {
    href: "/search?maxPrice=50000",
    image: "/images/campaigns/under-50000-campaign.jpg",
    title: "under50000",
    body: "underCampaignBody",
    action: "shop",
    tone: "light",
  },
] as const;

export function HomeHero() {
  const t = useTranslations("Home");
  const [index, setIndex] = useState(0);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const slide = mobileSlides[index] ?? mobileSlides[0];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((value) => (value + 1) % mobileSlides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <section className="bg-background">
      <div className="zg-container py-3 md:py-4">
        <div
          className="relative overflow-hidden rounded-[8px] md:hidden"
          onTouchStart={(event) => setTouchStart(event.changedTouches[0]?.clientX ?? null)}
          onTouchEnd={(event) => {
            if (touchStart == null) return;
            const delta = (event.changedTouches[0]?.clientX ?? touchStart) - touchStart;
            if (Math.abs(delta) > 40) {
              setIndex((value) =>
                delta < 0
                  ? (value + 1) % mobileSlides.length
                  : (value + mobileSlides.length - 1) % mobileSlides.length,
              );
            }
            setTouchStart(null);
          }}
        >
          <Link
            href={slide.href}
            className={cn("relative block h-[196px]", slide.tone === "light" ? "bg-[#ececec]" : "bg-[#cbb7a6]")}
          >
            <Image
              src={slide.image}
              alt=""
              fill
              preload
              className={cn(
                "zg-campaign-photo",
                slide.image.includes("rakhine")
                  ? "object-cover object-[center_28%]"
                  : slide.image.includes("audio")
                    ? "object-cover object-[62%_42%]"
                    : "object-contain object-right",
              )}
              sizes="100vw"
              quality={75}
            />
            <span
              className={cn(
                "absolute inset-0",
                slide.tone === "light"
                  ? "bg-gradient-to-r from-[#ececec] via-[#ececec]/80 to-transparent"
                  : "bg-gradient-to-r from-black/70 via-black/35 to-black/10",
              )}
            />
            <span
              className={cn(
                "relative flex h-full max-w-[62%] flex-col justify-end px-4 pb-8",
                slide.tone === "light" ? "text-charcoal" : "text-white",
              )}
            >
              <span className="text-[22px] font-semibold leading-7">{t(slide.title)}</span>
              <span className={cn("mt-1 text-[13px] leading-5", slide.tone === "light" ? "text-muted" : "text-white/90")}>
                {t(slide.body)}
              </span>
              <span
                className={cn(
                  "mt-3 inline-flex h-8 w-fit items-center rounded-[6px] px-3 text-[12px] font-medium",
                  slide.tone === "light" ? "bg-charcoal text-white" : "bg-white text-charcoal",
                )}
              >
                {t(slide.action)}
              </span>
            </span>
          </Link>
          <div className="absolute bottom-3 right-3 flex gap-1">
            {mobileSlides.map((item, slideIndex) => (
              <button
                key={item.href}
                type="button"
                aria-label={`${slideIndex + 1}`}
                className={cn(
                  "h-1.5 rounded-full",
                  slideIndex === index
                    ? item.tone === "light"
                      ? "w-4 bg-charcoal"
                      : "w-4 bg-white"
                    : item.tone === "light"
                      ? "w-1.5 bg-charcoal/35"
                      : "w-1.5 bg-white/50",
                )}
                onClick={() => setIndex(slideIndex)}
              />
            ))}
          </div>
        </div>

        <div className="hidden gap-3 md:grid lg:h-[360px] lg:grid-cols-[minmax(0,1.7fr)_minmax(0,0.8fr)]">
          <Link
            href="/search?browse=electronics&type=headphones"
            className="relative block h-[300px] overflow-hidden rounded-[8px] bg-[#3b2a22] lg:grid lg:h-full lg:grid-cols-[minmax(220px,0.42fr)_minmax(0,0.58fr)]"
          >
            <Image
              src="/images/campaigns/audio.jpg"
              alt=""
              fill
              preload
              className="zg-campaign-photo object-cover object-[62%_42%] lg:hidden"
              sizes="100vw"
              quality={75}
            />
            <span className="absolute inset-0 bg-gradient-to-r from-[#3b2a22]/82 via-[#3b2a22]/34 to-transparent lg:hidden" />
            <span className="relative z-10 flex h-full flex-col justify-center px-8 text-white lg:bg-[#3b2a22] lg:px-10">
              <h1 className="max-w-[12ch] text-[32px] font-semibold leading-[1.15] tracking-tight lg:max-w-none lg:text-[40px]">
                {t("soundTitle")}
              </h1>
              <p className="mt-3 max-w-[22ch] text-[15px] leading-6 text-white/90 lg:max-w-none">{t("soundBody")}</p>
              <span className="mt-6 inline-flex h-10 w-fit items-center rounded-[6px] bg-white px-4 text-sm font-medium text-charcoal">
                {t("exploreAudio")}
              </span>
            </span>
            <span className="relative hidden h-full lg:block">
              <Image
                src="/images/campaigns/audio.jpg"
                alt=""
                fill
                preload
                className="zg-campaign-photo object-cover object-[center_42%]"
                sizes="40vw"
                quality={75}
              />
            </span>
          </Link>
          <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2">
            <Link href="/local-mart" className="relative min-h-[160px] overflow-hidden rounded-[8px] lg:min-h-0">
              <Image
                src="/images/campaigns/rakhine-longyi.jpg"
                alt=""
                fill
                className="zg-campaign-photo object-cover object-[center_28%]"
                sizes="32vw"
                quality={75}
              />
              <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
              <span className="relative flex h-full flex-col justify-end p-4 text-white">
                <span className="text-[18px] font-semibold leading-6">{t("heroLocalTitle")}</span>
                <span className="mt-1 line-clamp-2 text-[12px] leading-4 text-white/90">{t("rakhineCampaignBody")}</span>
              </span>
            </Link>
            <Link href="/search?maxPrice=50000" className="relative min-h-[160px] overflow-hidden rounded-[8px] bg-[#ececec] lg:min-h-0">
              <Image
                src="/images/campaigns/under-50000-campaign.jpg"
                alt=""
                fill
                className="zg-campaign-photo object-contain object-right"
                sizes="32vw"
                quality={75}
              />
              <span className="absolute inset-0 bg-gradient-to-r from-[#ececec] via-[#ececec]/78 to-transparent" />
              <span className="relative flex h-full max-w-[62%] flex-col justify-center p-4 text-charcoal">
                <span className="text-[16px] font-semibold leading-5 lg:text-[18px] lg:leading-6">{t("under50000")}</span>
                <span className="mt-1 line-clamp-2 text-[12px] leading-4 text-muted">{t("underCampaignBody")}</span>
                <span className="mt-3 inline-flex h-8 w-fit items-center rounded-[6px] bg-charcoal px-3 text-[12px] font-medium text-white">
                  {t("shop")}
                </span>
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
