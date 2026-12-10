// 홈 첫 화면 인트로의 움직임.
// 움직임은 모두 브라우저에 미리 맡긴다(Web Animations). 위치(transform)와 투명도(opacity)만 바꾸므로
// 자바스크립트가 매 장면을 계산하지 않고, 페이지가 다른 일로 바빠도 브라우저가 혼자 부드럽게 돌린다.

/** 단계별 시간(ms). 전체 약 4.6초 */
const T = {
  start: 250, // 로고가 나타나기 시작
  logoIn: 800,
  sloganIn: 1300,
  hold: 300, // 슬로건이 다 나온 뒤 머무는 시간
  exit: 450, // 로고와 슬로건이 물러나는 시간
  exitLead: 180, // 로고는 고리보다 이만큼 먼저 물러나기 시작한다(둘이 같은 세기로 겹치지 않게)
  ringsIn: 1000, // 고리가 일어나 원을 이루는 시간
  ringStagger: 70,
  holeFrom: 550, // 고리 장면 시작 후 이만큼 지나 남색 화면이 걷히기 시작
  expand: 1100, // 원이 화면 밖까지 넓어지는 시간
  skipFade: 300, // 건너뛸 때 걷히는 시간
};
const LOGO_AT = T.start;
const SLOGAN_AT = LOGO_AT + T.logoIn - 100; // 로고가 자리 잡는 끝무렵에 겹쳐 시작
const RINGS_AT = SLOGAN_AT + T.sloganIn + T.hold;
const EXIT_AT = RINGS_AT - T.exitLead;
const EXPAND_AT = RINGS_AT + T.ringsIn;

const EASE = {
  enter: "cubic-bezier(.16,1,.3,1)", // 나타날 때: 빠르게 시작해 아주 천천히 자리 잡음
  slogan: "cubic-bezier(.22,1,.36,1)",
  exit: "cubic-bezier(.4,0,1,1)", // 물러날 때: 천천히 시작해 빠르게 사라짐
  move: "cubic-bezier(.65,0,.35,1)", // 화면 안에서 넓어질 때: 부드럽게 출발, 부드럽게 멈춤
};

/** 고리 4개. 반지름 비율, 처음 눕힌 각도, 처음 돌아간 각도를 조금씩 다르게 준다. */
export const RINGS = [
  { k: 1.0, tilt: 76, turn: -25, gradient: "a" },
  { k: 1.05, tilt: 68, turn: 40, gradient: "b" },
  { k: 0.96, tilt: 80, turn: 100, gradient: "b" },
  { k: 1.1, tilt: 62, turn: 150, gradient: "a" },
] as const;

/** 로고 그림(107×21)에서 실제 글씨와 기호가 차지하는 가로 비율 */
const LOGO_INK = 105.96 / 107;
/** 고리 빛 번짐 3겹의 크기(px) */
const GLOW_PX = [1.5, 5, 12];

type Callbacks = {
  /** 원이 넓어지며 히어로가 드러나기 시작할 때 */
  onReveal: () => void;
  /** 인트로가 끝났을 때(끝까지 봤거나 건너뛰었을 때) */
  onDone: () => void;
};

export type IntroController = {
  /** 지금 장면에서 멈추고 짧게 걷어 낸 뒤 끝낸다. */
  skip: () => void;
  /** 정리. 화면에서 내려갈 때 부른다. */
  cancel: () => void;
};

const part = <E extends Element>(root: Element, name: string) =>
  root.querySelector<E>(`[data-part="${name}"]`)!;
const parts = <E extends Element>(root: Element, name: string) =>
  Array.from(root.querySelectorAll<E>(`[data-part="${name}"]`));

export function playHeroIntro(root: HTMLElement, { onReveal, onDone }: Callbacks): IntroController {
  const W = window.innerWidth;
  const H = window.innerHeight;
  const anims: Animation[] = [];
  const add = (
    el: Element,
    keyframes: Keyframe[] | null,
    duration: number,
    delay = 0,
    easing = "linear",
    fill: FillMode = "both",
  ) => {
    const a = el.animate(keyframes, { duration, delay, easing, fill });
    anims.push(a);
    return a;
  };

  // 1. 로고: 미리 흐리게 그린 사본과 또렷한 원본을 겹쳐 두고 투명도만 바꿔, 흐릿하던 로고가 또렷해지는 것처럼 보이게 한다.
  const mark = part<HTMLElement>(root, "mark");
  const logo = part<HTMLElement>(root, "logo");
  const logoBlur = part<HTMLElement>(root, "logo-blur");
  add(
    logo,
    [
      { opacity: 0, transform: "scale(1.03)" },
      { opacity: 1, transform: "scale(1)" },
    ],
    T.logoIn,
    LOGO_AT,
    EASE.enter,
  );
  add(
    logoBlur,
    [
      { opacity: 0, transform: "scale(1.03)" },
      { opacity: 0.9, transform: "scale(1.0195)", offset: 0.35 },
      { opacity: 0, transform: "scale(1)" },
    ],
    T.logoIn,
    LOGO_AT,
    EASE.enter,
  );

  // 2. 슬로건: 자간을 계산해 로고와 같은 길이로 맞춘다. 자간은 마지막 글자 뒤에도 붙으므로 (글자 수 - 1)로 나누고,
  //    뒤에 붙은 만큼 반을 왼쪽으로 옮겨 가운데를 맞춘다.
  //    가림막(mask)이 오른쪽으로 지나가며 글자가 드러나고, 넓게 벌어져 있던 글자들이 제자리로 모인다.
  const slogan = part<HTMLElement>(root, "slogan");
  const sloganMask = part<HTMLElement>(root, "slogan-mask");
  const sloganText = part<HTMLElement>(root, "slogan-text");
  const chars = parts<HTMLElement>(root, "char");
  const n = chars.length;
  slogan.style.letterSpacing = "0px";
  const naturalWidth = sloganText.getBoundingClientRect().width;
  const fontPx = parseFloat(getComputedStyle(slogan).fontSize);
  const spacing = (mark.getBoundingClientRect().width * LOGO_INK - naturalWidth) / (n - 1);
  slogan.style.letterSpacing = `${spacing}px`;
  const box = sloganText.getBoundingClientRect();
  const sw = box.width;
  slogan.style.width = `${sw}px`;
  slogan.style.height = `${box.height}px`;
  slogan.style.transform = `translateX(calc(-50% + ${spacing / 2}px))`;
  sloganMask.style.left = `${-2 * sw}px`;
  sloganMask.style.width = `${3 * sw}px`;
  sloganText.style.left = `${2 * sw}px`;
  const spread = 0.12 * fontPx; // 처음에 더 벌어져 있는 글자 간격
  const lead = ((n - 1) / 2) * spread + 4; // 벌어진 첫 글자가 미리 보이지 않도록 경계를 그만큼 왼쪽에서 출발
  const travel = 1.35 * sw;
  add(
    sloganMask,
    [{ transform: `translateX(${-lead}px)` }, { transform: `translateX(${travel}px)` }],
    T.sloganIn,
    SLOGAN_AT,
    EASE.slogan,
  );
  add(
    sloganText,
    [{ transform: `translateX(${lead}px)` }, { transform: `translateX(${-travel}px)` }],
    T.sloganIn,
    SLOGAN_AT,
    EASE.slogan,
  );
  chars.forEach((c, i) => {
    const offset = (i - (n - 1) / 2) * spread;
    add(
      c,
      [{ transform: `translateX(${offset}px)` }, { transform: "translateX(0)" }],
      T.sloganIn,
      SLOGAN_AT,
      EASE.slogan,
    );
  });

  // 3. 로고와 슬로건이 물러난다. 이때도 흐린 사본 쪽으로 넘어가며 살짝 흐려진다.
  add(
    mark,
    [
      { opacity: 1, transform: "scale(1)" },
      { opacity: 0, transform: "scale(.98)" },
    ],
    T.exit,
    EXIT_AT,
    EASE.exit,
  );
  add(logo, [{ opacity: 1 }, { opacity: 0.25 }], T.exit, EXIT_AT, EASE.exit, "forwards");
  add(logoBlur, [{ opacity: 0 }, { opacity: 0.75 }], T.exit, EXIT_AT, EASE.exit, "forwards");

  // 4. 고리가 눕혀진 채 회전하며 일어나 원을 이룬다. 크기와 빛 번짐은 여기서 한 번만 정하고, 이후엔 그려 둔 그림을 옮기기만 한다.
  const r0 = Math.min(W, H) * 0.27; // 원의 기준 반지름
  const maxR = Math.hypot(W, H) / 2 + 40; // 화면 모서리 밖까지 닿는 반지름
  const ringWraps = parts<HTMLElement>(root, "ring-wrap");
  const ringEls = parts<SVGSVGElement>(root, "ring");
  const unit = 220 / (r0 * 2.2); // px를 고리 그림 단위로 바꾸는 비율
  parts<SVGFEGaussianBlurElement>(root, "glow").forEach((b, i) =>
    b.setAttribute("stdDeviation", (GLOW_PX[i] * unit).toFixed(3)),
  );
  const ringIn = T.ringsIn - 3 * T.ringStagger;
  RINGS.forEach((r, i) => {
    const el = ringEls[i];
    const size = r0 * r.k * 2.2;
    el.style.width = el.style.height = `${size}px`;
    el.style.marginLeft = el.style.marginTop = `${-size / 2}px`;
    const delay = RINGS_AT + i * T.ringStagger;
    add(
      el,
      [
        { transform: `perspective(1100px) rotateZ(${r.turn}deg) rotateX(${r.tilt}deg) scale(.35)` },
        { transform: `perspective(1100px) rotateZ(${r.turn + 110}deg) rotateX(0deg) scale(1)` },
      ],
      ringIn,
      delay,
      EASE.enter,
    );
    add(el, [{ opacity: 0 }, { opacity: 1 }], ringIn * 0.4, delay, EASE.enter);
    // 5. 원이 화면 밖까지 넓어지며 고리는 옅어진다.
    add(
      ringWraps[i],
      [
        { transform: "rotateZ(0deg) scale(1)", opacity: 1 },
        { transform: `rotateZ(35deg) scale(${maxR / r0})`, opacity: 0 },
      ],
      T.expand,
      EXPAND_AT,
      EASE.move,
    );
  });

  // 원 창: 가운데가 뚫린 남색 판. 남색 화면(cover)을 투명하게 하면 그 아래 깔린 원 창이 드러나 원 안으로 히어로가 보인다.
  // 판은 절반 크기로 그려 두고 2배로 키워 쓴다. 구멍의 안쪽 경계까지 화면 모서리 밖으로 나가야 남색 잔상이 남지 않는다.
  const port = part<HTMLElement>(root, "port");
  const cover = part<HTMLElement>(root, "cover");
  const soft = 18;
  const holeR = r0 * 0.96 - 6;
  const pct = (v: number) => `${((v / maxR) * 100).toFixed(3)}%`;
  port.style.width = port.style.height = `${maxR}px`;
  port.style.marginLeft = port.style.marginTop = `${-maxR / 2}px`;
  port.style.background = `radial-gradient(circle closest-side, transparent ${pct(holeR - soft)}, var(--intro-bg-1) ${pct(holeR)}, var(--intro-bg-2) ${pct(holeR + (maxR - holeR) * 0.55)}, var(--intro-bg-3) 100%)`;
  add(
    cover,
    [{ opacity: 1 }, { opacity: 0 }],
    T.ringsIn - T.holeFrom,
    RINGS_AT + T.holeFrom,
    EASE.enter,
  );
  const expand = add(
    port,
    [{ transform: "scale(2)" }, { transform: `scale(${2 * (maxR / (holeR - soft))})` }],
    T.expand,
    EXPAND_AT,
    EASE.move,
  );

  // 시점 알림. 빈 애니메이션으로 시간을 재면 브라우저가 매 장면 따로 처리하므로, 보통 타이머와 마지막 애니메이션을 쓴다.
  let finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    onDone();
  };
  const revealTimer = window.setTimeout(onReveal, EXPAND_AT);
  expand.finished.then(done, () => {});

  let skipping = false;
  return {
    skip() {
      if (skipping || finished) return;
      skipping = true;
      window.clearTimeout(revealTimer);
      anims.forEach((a) => a.pause());
      const fades = [cover, port, part<HTMLElement>(root, "rings")].map((el) =>
        add(
          el,
          [{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }],
          T.skipFade,
          0,
          "ease-out",
          "forwards",
        ),
      );
      onReveal();
      fades[0].finished.then(done, () => {});
    },
    cancel() {
      finished = true;
      window.clearTimeout(revealTimer);
      anims.forEach((a) => a.cancel());
    },
  };
}
