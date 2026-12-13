"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import InlineScript from "@/components/ui/InlineScript";
import { company } from "@/content/company";
import { hero } from "@/content/home";
import { HERO_INTRO_ID } from "@/lib/afterIntro";
import { prefersReducedMotion, REDUCED_MOTION } from "@/lib/motion";
import { playHeroIntro, RINGS } from "./heroIntroMotion";

// 누르면 인트로를 건너뛰는 키. 나머지 스크롤 키는 재생 중에 막힌다(html에 overflow: hidden).
// Tab은 건너뛰면서 원래 하던 일(본문 바로가기로 이동)도 그대로 하게 둔다.
const SKIP_KEYS = new Set(["Escape", " ", "Enter", "Tab"]);

// 인트로는 페이지를 새로 열 때(새로고침, 주소 입력, 바깥 링크)만 재생한다. 사이트 안에서 메뉴로 홈에 돌아올 때는 재생하지 않는다.
// 이 스크립트는 페이지를 새로 열 때만 실행되므로, 실행되었다는 표시(data-play)로 둘을 구분한다.
// 움직임 줄이기를 켠 방문자에게는 화면이 그려지기 전에 인트로를 숨긴다.
const MARK_BEFORE_PAINT = `try{var e=document.getElementById(${JSON.stringify(HERO_INTRO_ID)});if(matchMedia(${JSON.stringify(REDUCED_MOTION)}).matches)e.hidden=true;else e.dataset.play=""}catch(e){}`;

/** 페이지를 새로 열어 위 스크립트가 재생 표시를 남겼으면 재생한다. 사이트 안 이동에서는 인트로가 아직 화면에 없어 재생하지 않는다. */
function shouldPlayIntro() {
  const el = document.getElementById(HERO_INTRO_ID);
  return el !== null && "play" in el.dataset && !prefersReducedMotion();
}

/** 홈 첫 화면 인트로. 히어로 위를 덮고 있다가, 고리가 만든 원 창이 넓어지며 히어로를 드러낸다. */
export default function HeroIntro() {
  const rootRef = useRef<HTMLDivElement>(null);
  // 서버에서는 보여 주는 쪽으로 그리고, 브라우저에서는 위 스크립트가 남긴 표시를 본다.
  // 스크립트가 바꿔 둔 속성(hidden, data-play)은 그대로 둔다(suppressHydrationWarning).
  const [playing, setPlaying] = useState(() => typeof window === "undefined" || shouldPlayIntro());

  useEffect(() => {
    const root = rootRef.current;
    if (!playing || !root) return;
    // 스크립트가 너무 늦게 준비되어 안전장치(CSS)가 이미 인트로를 걷어 냈다면 재생하지 않는다.
    if (getComputedStyle(root).visibility === "hidden") return;
    // 재생을 시작했다는 표시. CSS의 안전장치(6초 뒤 걷어 내기)를 끈다. React가 값을 넣지 않는 속성이라 직접 붙인다.
    root.dataset.running = "";
    window.scrollTo(0, 0);

    const intro = playHeroIntro(root, { onDone: () => setPlaying(false) });

    const handleKey = (e: KeyboardEvent) => {
      if (!SKIP_KEYS.has(e.key)) return;
      if (e.key !== "Tab") e.preventDefault();
      intro.skip();
    };
    // 스크롤하려고 휠을 굴리거나 화면을 쓸어도 건너뛴다. 재생 중에는 스크롤이 막혀 있어 기다리게 하지 않는다.
    // 재생 중에 창 크기가 바뀌면 고리 크기가 어긋나므로 바로 걷어 낸다.
    const skipEvents = ["wheel", "touchmove", "resize"] as const;
    root.addEventListener("click", intro.skip);
    document.addEventListener("keydown", handleKey);
    skipEvents.forEach((type) => window.addEventListener(type, intro.skip, { passive: true }));

    return () => {
      root.removeEventListener("click", intro.skip);
      document.removeEventListener("keydown", handleKey);
      skipEvents.forEach((type) => window.removeEventListener(type, intro.skip));
      intro.cancel();
    };
  }, [playing]);

  return (
    <>
      <div
        ref={rootRef}
        id={HERO_INTRO_ID}
        className="hero-intro"
        hidden={!playing}
        aria-hidden="true"
        suppressHydrationWarning
      >
        <div className="hero-intro-cover" data-part="cover">
          <div className="hero-intro-mark" data-part="mark">
            <Image
              src={company.logoFull}
              alt=""
              width={107}
              height={21}
              loading="eager"
              className="hero-intro-logo"
              data-part="logo"
            />
            <Image
              src={company.logoFull}
              alt=""
              width={107}
              height={21}
              loading="eager"
              className="hero-intro-logo hero-intro-logo-blur"
              data-part="logo-blur"
            />
            <p className="hero-intro-slogan" data-part="slogan">
              <span className="hero-intro-slogan-mask" data-part="slogan-mask">
                <span className="hero-intro-slogan-text" data-part="slogan-text">
                  {Array.from(hero.introSlogan, (ch, i) => (
                    <span key={i} data-part="char">
                      {ch}
                    </span>
                  ))}
                </span>
              </span>
            </p>
          </div>
        </div>

        <div className="hero-intro-port" data-part="port" />

        <div className="hero-intro-rings" data-part="rings">
          <svg width="0" height="0" className="absolute">
            <defs>
              {/* 고리 빛 번짐. 그림 안에 한 번만 그려 두어, 움직이는 동안 다시 계산하지 않는다. 크기는 화면에 맞춰 정한다. */}
              <filter
                id="hero-intro-glow"
                x="-25%"
                y="-25%"
                width="150%"
                height="150%"
                colorInterpolationFilters="sRGB"
              >
                <feGaussianBlur in="SourceAlpha" data-part="glow" result="b1" />
                <feFlood style={{ floodColor: "var(--intro-glow-core)" }} floodOpacity=".9" />
                <feComposite in2="b1" operator="in" result="g1" />
                <feGaussianBlur in="SourceAlpha" data-part="glow" result="b2" />
                <feFlood style={{ floodColor: "var(--intro-blue)" }} floodOpacity=".85" />
                <feComposite in2="b2" operator="in" result="g2" />
                <feGaussianBlur in="SourceAlpha" data-part="glow" result="b3" />
                <feFlood style={{ floodColor: "var(--intro-blue)" }} floodOpacity=".45" />
                <feComposite in2="b3" operator="in" result="g3" />
                <feMerge>
                  <feMergeNode in="g3" />
                  <feMergeNode in="g3" />
                  <feMergeNode in="g2" />
                  <feMergeNode in="g2" />
                  <feMergeNode in="g1" />
                  <feMergeNode in="g1" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
              <linearGradient id="hero-intro-ring-a" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" style={{ stopColor: "var(--intro-blue)" }} />
                <stop offset=".45" style={{ stopColor: "var(--intro-ring-mid)" }} />
                <stop offset=".6" style={{ stopColor: "var(--intro-ring-light)" }} />
                <stop offset="1" style={{ stopColor: "var(--intro-blue)" }} stopOpacity=".35" />
              </linearGradient>
              <linearGradient id="hero-intro-ring-b" x1="1" y1="0" x2="0" y2="1">
                <stop offset="0" style={{ stopColor: "var(--intro-ring-light)" }} />
                <stop offset=".35" style={{ stopColor: "var(--intro-ring-soft)" }} />
                <stop offset="1" style={{ stopColor: "var(--intro-navy)" }} stopOpacity=".4" />
              </linearGradient>
            </defs>
          </svg>
          {/* 바깥 상자는 넓어지는 움직임, 안쪽 고리는 일어나 원을 이루는 움직임을 맡는다. */}
          {RINGS.map((r, i) => (
            <div key={i} className="hero-intro-ring-wrap" data-part="ring-wrap">
              <svg className="hero-intro-ring" viewBox="-110 -110 220 220" data-part="ring">
                <g filter="url(#hero-intro-glow)">
                  <circle
                    r="100"
                    fill="none"
                    stroke={`url(#hero-intro-ring-${r.gradient})`}
                    strokeWidth="3"
                    vectorEffect="non-scaling-stroke"
                  />
                  <circle
                    r="100"
                    fill="none"
                    stroke="white"
                    strokeWidth="1"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              </svg>
            </div>
          ))}
        </div>
      </div>
      <InlineScript html={MARK_BEFORE_PAINT} />
    </>
  );
}
