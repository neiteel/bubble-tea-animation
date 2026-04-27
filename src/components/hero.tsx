"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"

import { useLenis } from "lenis/react"

import { Flip, gsap, useGSAP } from "@/lib/gsap"

import OutlineText from "./outline-text"
import {
  Sticker1,
  Sticker1Taget,
  Sticker2,
  Sticker3,
  Sticker4,
  Sticker4Taget,
  Sticker5,
} from "./stickers"

function BackgroundCircle() {
  return (
    <div className="absolute bottom-0 left-1/2 h-[200vmax] w-[200vmax] -translate-x-1/2 translate-y-1/2 rounded-full bg-[#B2DB1E]">
      <div
        data-anime="bg-circle"
        className="absolute inset-0 rounded-full bg-[#F2EFE3]"
      />
      <div
        data-anime="bg-circle-2"
        className="absolute inset-0 rounded-full bg-[#F6CEA2]"
      />
    </div>
  )
}

function Circle() {
  return (
    <div
      data-anime="intro-circle"
      className="absolute bottom-[calc(-16*var(--fluid))]"
    >
      <svg
        width="1136"
        height="599"
        viewBox="0 0 1136 599"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <circle data-anime="circle1" cx="568" cy="568" r="568" fill="#C7FF00" />
        <circle data-anime="circle2" cx="568" cy="568" r="568" fill="#E9E5D6" />
        <circle data-anime="circle3" cx="568" cy="568" r="568" fill="#E8974A" />
        <circle data-anime="circle3-ref" cx="568" cy="568" r="568" />

        <path
          data-anime="circle4"
          d="M1120.06 511.963L1114.77 585.46C1105.45 714.974 994.809 813.587 865.079 808.008L211.276 779.89C110.967 775.576 26.8327 702.762 8.1688 604.11C6.08028 593.071 4.85559 581.885 4.50588 570.656L0.116508 429.708C-2.42911 347.965 36.8252 270.553 104.273 224.303L370.034 42.0665C432.071 -0.472694 510.462 -11.4663 581.807 12.3678L843.426 99.7671C893.434 116.473 936.549 149.182 966.11 192.841L1079.41 360.173C1109.61 404.774 1123.93 458.238 1120.06 511.963Z"
          fill="#E8974A"
        />
        <path
          data-anime="circle4-ref"
          d="M1120.06 511.963L1114.77 585.46C1105.45 714.974 994.809 813.587 865.079 808.008L211.276 779.89C110.967 775.576 26.8327 702.762 8.1688 604.11C6.08028 593.071 4.85559 581.885 4.50588 570.656L0.116508 429.708C-2.42911 347.965 36.8252 270.553 104.273 224.303L370.034 42.0665C432.071 -0.472694 510.462 -11.4663 581.807 12.3678L843.426 99.7671C893.434 116.473 936.549 149.182 966.11 192.841L1079.41 360.173C1109.61 404.774 1123.93 458.238 1120.06 511.963Z"
          fill="none"
        />

        {/* <svg
          width="1121"
          height="809"
          viewBox="0 0 1121 809"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M1120.06 511.963L1114.77 585.46C1105.45 714.974 994.809 813.587 865.079 808.008L211.276 779.89C110.967 775.576 26.8327 702.762 8.1688 604.11C6.08028 593.071 4.85559 581.885 4.50588 570.656L0.116508 429.708C-2.42911 347.965 36.8252 270.553 104.273 224.303L370.034 42.0665C432.071 -0.472694 510.462 -11.4663 581.807 12.3678L843.426 99.7671C893.434 116.473 936.549 149.182 966.11 192.841L1079.41 360.173C1109.61 404.774 1123.93 458.238 1120.06 511.963Z"
            fill="#E8974A"
          />
        </svg> */}
      </svg>
    </div>
  )
}

function Cup() {
  return (
    <div
      data-anime="intro-cup"
      className="relative flex h-177 w-110 items-center justify-center"
    >
      <Image
        className="absolute"
        data-anime="bubble-tea"
        src={"/images/bubble-tea.png"}
        width={368}
        height={774}
        alt="bubble-tea"
      />

      <Image
        className="invisible absolute"
        data-anime="cup-milk"
        src={"/images/cup-milk.png"}
        width={440}
        height={708}
        alt="cup-ice"
      />

      <Image
        className="absolute"
        data-anime="cup-ice"
        src={"/images/cup-ice.png"}
        width={440}
        height={708}
        alt="cup-ice"
      />

      <div
        data-anime="sticker1-target"
        className="absolute top-[calc(45*var(--fluid))] left-[calc(45*var(--fluid))] opacity-0"
      >
        <Sticker1Taget />
      </div>

      <div
        data-anime="sticker4-target"
        className="absolute top-[calc(260*var(--fluid))] left-[calc(210*var(--fluid))] opacity-0"
      >
        <Sticker4Taget />
      </div>

      <svg
        data-anime="cup-text"
        className="absolute top-[calc(141*var(--fluid))]"
        width="74"
        height="299"
        viewBox="0 0 74 299"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M0.976561 18.0176L0.976562 5.5664L11.8652 5.66406L11.8652 18.0176C11.8652 21.6309 12.5163 24.4792 13.8184 26.5625C15.153 28.6784 17.2201 30.1758 20.0195 31.0547C22.819 31.9661 26.4323 32.4219 30.8594 32.4219L42.2363 32.4219C45.6217 32.4219 48.5026 32.1777 50.8789 31.6895C53.2878 31.2012 55.2409 30.4036 56.7383 29.2969C58.2357 28.1901 59.3424 26.7415 60.0586 24.9512C60.7747 23.1608 61.1328 20.9473 61.1328 18.3105L61.1328 5.32226L72.0703 5.32227L72.0703 18.3105C72.0703 22.4121 71.403 26.123 70.0684 29.4434C68.7663 32.7637 66.8457 35.612 64.3066 37.9883C61.7676 40.3971 58.6263 42.2363 54.8828 43.5059C51.1719 44.7754 46.9238 45.4102 42.1387 45.4102L30.8594 45.4102C26.0742 45.4102 21.8262 44.7754 18.1152 43.5059C14.4043 42.2363 11.2793 40.3971 8.74023 37.9883C6.20117 35.612 4.26432 32.7311 2.92969 29.3457C1.6276 25.9928 0.976561 22.2168 0.976561 18.0176ZM72.0703 13.0859L0.976562 13.0859L0.976562 -3.67176e-06L72.0703 -5.6415e-07L72.0703 13.0859ZM72.0703 56.6895L72.0703 78.8086C72.0703 83.5286 71.2565 87.5488 69.6289 90.8691C68.0013 94.1895 65.5924 96.7122 62.4023 98.4375C59.2122 100.195 55.2897 101.074 50.6348 101.074C46.9238 101.074 43.7012 100.537 40.9668 99.4629C38.265 98.4212 36.0026 96.9238 34.1797 94.9707C32.3568 93.0501 30.9408 90.7227 29.9316 87.9883L27.6855 84.0332L27.6855 65.7227L38.5742 65.6738L38.5742 78.5156C38.5742 80.6315 39.0462 82.3893 39.9902 83.7891C40.9342 85.2214 42.2363 86.2793 43.8965 86.9629C45.5892 87.679 47.526 88.0371 49.707 88.0371C52.0833 88.0371 54.1178 87.7116 55.8105 87.0605C57.5358 86.4421 58.8542 85.4492 59.7656 84.082C60.6771 82.7474 61.1328 80.9896 61.1328 78.8086L61.1328 69.7754L0.976559 69.7754L0.97656 56.6894L72.0703 56.6895ZM0.976558 89.4043L32.8125 76.0742L32.8125 89.7949L1.66015 103.369L0.976558 103.369L0.976558 89.4043ZM72.0703 125.098L0.976557 125.098L0.976557 112.109L72.0703 112.109L72.0703 125.098ZM72.0703 187.061L0.976554 187.061L0.976555 174.316L47.8027 150.586L0.976556 150.586L0.976556 138.086L72.0703 138.086L72.0703 150.635L24.8047 174.561L72.0703 174.561L72.0703 187.061ZM72.0703 212.598L0.976553 212.598L0.976554 199.512L72.0703 199.512L72.0703 212.598ZM72.0703 247.998L37.2558 224.609L19.7266 210.449L33.1055 208.008L47.998 217.432L72.0703 232.129L72.0703 247.998ZM0.976552 233.203L34.082 216.455L42.9687 225.781L0.976551 248.682L0.976552 233.203ZM19.4824 285.01C20.8821 285.01 22.1191 284.863 23.1933 284.57C24.3001 284.31 25.3092 283.789 26.2207 283.008C27.1321 282.227 28.0273 281.104 28.9062 279.639C29.8177 278.174 30.7454 276.286 31.6894 273.975C32.7962 271.24 33.9681 268.652 35.2051 266.211C36.4746 263.77 37.9394 261.589 39.5996 259.668C41.2598 257.747 43.2129 256.234 45.459 255.127C47.7051 254.053 50.3255 253.516 53.3203 253.516C56.25 253.516 58.9193 254.036 61.3281 255.078C63.7695 256.152 65.8529 257.666 67.5781 259.619C69.3359 261.572 70.6868 263.883 71.6308 266.553C72.5749 269.255 73.0469 272.233 73.0469 275.488C73.0469 280.078 72.0866 284.017 70.166 287.305C68.2454 290.592 65.6413 293.132 62.3535 294.922C59.0657 296.712 55.3548 297.607 51.2207 297.607L51.2207 284.57C53.3691 284.57 55.2734 284.245 56.9336 283.594C58.6263 282.975 59.9446 281.982 60.8887 280.615C61.8327 279.248 62.3047 277.49 62.3047 275.342C62.3047 273.324 61.8978 271.663 61.084 270.361C60.3027 269.059 59.2285 268.099 57.8613 267.48C56.5267 266.862 54.9967 266.553 53.2715 266.553C52.0345 266.553 50.9114 266.829 49.9023 267.383C48.9258 267.969 48.0306 268.766 47.2168 269.775C46.403 270.785 45.6217 272.005 44.873 273.437C44.1569 274.902 43.457 276.53 42.7734 278.32C41.5364 281.608 40.1693 284.489 38.6719 286.963C37.207 289.437 35.5469 291.488 33.6914 293.115C31.8685 294.775 29.8014 296.012 27.4902 296.826C25.179 297.64 22.5423 298.047 19.5801 298.047C16.6504 298.047 13.9811 297.542 11.5723 296.533C9.1634 295.524 7.09634 294.059 5.37108 292.139C3.64582 290.218 2.31119 287.891 1.36717 285.156C0.455717 282.454 -1.24859e-05 279.443 -1.23408e-05 276.123C-1.22013e-05 272.933 0.455717 269.889 1.36718 266.992C2.31119 264.128 3.7272 261.589 5.61522 259.375C7.50324 257.161 9.87955 255.42 12.7441 254.15C15.6413 252.881 19.043 252.246 22.9492 252.246L22.9492 265.283C20.7682 265.283 18.8802 265.527 17.2851 266.016C15.7226 266.504 14.4531 267.236 13.4766 268.213C12.5325 269.189 11.8327 270.361 11.3769 271.729C10.9538 273.096 10.7422 274.642 10.7422 276.367C10.7422 278.418 11.1165 280.078 11.8652 281.348C12.6139 282.617 13.6393 283.545 14.9414 284.131C16.276 284.717 17.7897 285.01 19.4824 285.01Z"
          fill="#FFFDF6"
        />
      </svg>
    </div>
  )
}

export default function Hero() {
  const [stuck, setStuck] = useState(false)
  const [stuck4, setStuck4] = useState(false)
  const [introComplete, setIntroComplete] = useState(false)
  const introCompleteRef = useRef(false)

  const scopeRef = useRef<HTMLDivElement>(null)
  const { contextSafe } = useGSAP(
    () => {
      // init layout
      gsap.set('[data-anime="circle2"]', {
        scale: 0,
        transformOrigin: "center",
      })
      gsap.set('[data-anime="circle3"]', {
        scale: 0,
        transformOrigin: "center",
      })
      gsap.set('[data-anime="bg-circle"]', {
        scale: 0,
        transformOrigin: "center",
      })
      gsap.set('[data-anime="bg-circle-2"]', {
        scale: 0,
        transformOrigin: "center",
      })
      gsap.set('[data-anime="bubble-tea"]', { autoAlpha: 0 })

      gsap.set(
        '[data-anime="sticker1"], [data-anime="intro-sticker2"], [data-anime="intro-sticker3"], [data-anime="sticker4"], [data-anime="intro-sticker5"]',
        { scale: 0, transformOrigin: "center" },
      )

      gsap.set('[data-anime="circle3-ref"]', { autoAlpha: 0 })
      gsap.set('[data-anime="circle4-ref"]', { autoAlpha: 0 })
      gsap.set('[data-anime="circle4"]', {
        autoAlpha: 0,
        morphSVG: '[data-anime="circle3-ref"]',
      })

      // intro animation
      const timeline = gsap.timeline({
        defaults: { ease: "power3.out" },
        onComplete() {
          gsap.set(
            '[data-anime="sticker1"], [data-anime="intro-sticker2"], [data-anime="intro-sticker3"], [data-anime="sticker4"], [data-anime="intro-sticker5"]',
            { clearProps: "scale,transformOrigin" },
          )
          gsap.set('[data-anime="outlineText"]', { clearProps: "rotate" })
          introCompleteRef.current = true
          setIntroComplete(true)
        },
      })
      timeline
        .from(
          '[data-anime="intro-circle"]',
          {
            scale: 0,
            duration: 0.8,
            transformOrigin: "bottom",
          },
          "0",
        )
        .from(
          '[data-anime="intro-cup"]',
          {
            autoAlpha: 0,
            y: 100,
          },
          "0.2",
        )
        .from(
          '[data-anime="hero-text"]',
          {
            autoAlpha: 0,
            y: 100,
          },
          "0.4",
        )
        .to(
          '[data-anime="sticker1"], [data-anime="intro-sticker5"], [data-anime="intro-sticker3"], [data-anime="sticker4"], [data-anime="intro-sticker2"]',
          {
            scale: 1,
            stagger: 0.1,
            duration: 0.5,
            ease: "back.out(1.4)",
          },
          "0.5",
        )
        .from(
          '[data-anime="outlineText"]',
          {
            rotate: 180,
            transformOrigin: "bottom",
            duration: 1,
          },
          "0.5",
        )
    },
    { scope: scopeRef },
  )

  // eslint-disable-next-line react-hooks/refs
  const handleSticker1Click = contextSafe(() => {
    if (!introCompleteRef.current || stuck) return

    setStuck(true)

    const timeline = gsap.timeline()
    const state = Flip.getState('[data-anime="sticker1"]')
    Flip.fit('[data-anime="sticker1"]', '[data-anime="sticker1-target"]', {
      scale: true,
    })

    timeline
      .add(
        Flip.from(state, {
          duration: 0.5,
          ease: "back.out(1.4)",
          rotate: "-20deg",
          onComplete() {
            gsap.set('[data-anime="sticker1"]', { rotate: "-20deg" })
          },
        }),
        "0",
      )
      .to(
        '[data-anime="hero-text"]',
        {
          autoAlpha: 0,
        },
        "0",
      )
      .to(
        '[data-anime="outlineText"]',
        {
          rotate: -180,
          transformOrigin: "bottom",
          onComplete() {
            gsap.set(
              '[data-anime="outline-text-flavor"], [data-anime="outline-text-choice"]',
              { autoAlpha: 0 },
            )
            gsap.set(
              '[data-anime="outline-text-taste"], [data-anime="outline-text-choice-dark"]',
              { autoAlpha: 1 },
            )
          },
        },
        "0",
      )
      // Avoid the boundary line
      .set(
        '[data-anime="cup-milk"]',
        {
          autoAlpha: 1,
        },
        "<",
      )
      .fromTo(
        '[data-anime="cup-ice"]',
        {
          clipPath: `inset(0% 0% 0% 0%)`,
        },
        {
          clipPath: `inset(0% 0% 100% 0%)`,
          ease: "power3.out",
          duration: 0.6,
        },
        "<0.3",
      )
      .to(
        '[data-anime="circle2"]',
        {
          scale: 1,
          transformOrigin: "center",
          ease: "power3.out",
          duration: 0.6,
        },
        "<",
      )
      .to(
        '[data-anime="bg-circle"]',
        {
          scale: 1,
          transformOrigin: "center",
          ease: "power3.out",
          duration: 0.6,
        },
        "<0.3",
      )
      .to(
        '[data-anime="outlineText"]',
        {
          rotate: -360,
          transformOrigin: "bottom",
          ease: "power3.out",
        },
        "<0.2",
      )
  })

  const lenis = useLenis()

  // eslint-disable-next-line react-hooks/refs
  const handleSticker4Click = contextSafe(() => {
    if (!introCompleteRef.current || !stuck || stuck4) return

    setStuck4(true)

    const timeline = gsap.timeline()
    const state = Flip.getState('[data-anime="sticker4"]')
    Flip.fit('[data-anime="sticker4"]', '[data-anime="sticker4-target"]', {
      scale: true,
    })

    timeline
      .add(
        Flip.from(state, {
          duration: 0.5,
          ease: "back.out(1.4)",
          rotate: "12deg",
          onComplete() {
            gsap.set('[data-anime="sticker4"]', { rotate: "12deg" })
          },
        }),
        "0",
      )
      .to(
        '[data-anime="outlineText"]',
        {
          rotate: -540,
          transformOrigin: "bottom",
          onComplete() {
            gsap.set(
              '[data-anime="outline-text-choice-dark"], [data-anime="outline-text-taste"]',
              { autoAlpha: 0 },
            )
            gsap.set(
              '[data-anime="outline-text-recommend"], [data-anime="outline-text-this-cup"]',
              { autoAlpha: 1 },
            )
          },
        },
        "0",
      )
      .to(
        '[data-anime="circle3"]',
        {
          scale: 1,
          transformOrigin: "center",
          ease: "power3.out",
          duration: 0.6,
        },
        "<",
      )
      .to(
        '[data-anime="bg-circle-2"]',
        {
          scale: 1,
          transformOrigin: "center",
          ease: "power3.out",
          duration: 0.6,
        },
        "<0.3",
      )
      .to(
        '[data-anime="outlineText"]',
        {
          rotate: -720,
          transformOrigin: "bottom",
          ease: "power3.out",
        },
        "<0.2",
      )
      .to(
        '[data-anime="cup-milk"], [data-anime="cup-text"], [data-anime="sticker1"], [data-anime="sticker4"]',
        { autoAlpha: 0 },
        "<0.2",
      )
      .to('[data-anime="bubble-tea"]', { autoAlpha: 1 }, "<")
      .to(
        '[data-anime="bubble-tea"]',
        {
          keyframes: {
            rotation: [0, 10, -8, 6, -5, 3, -1, 0],
            ease: "power3.inOut",
          },
          duration: 4,
          repeat: -1,
          yoyo: true,
        },
        "<0.2",
      )
      .set(
        '[data-anime="circle3"]',
        {
          autoAlpha: 0,
          ease: "power2.out",
        },
        "<",
      )
      .set(
        '[data-anime="circle1"], [data-anime="circle2"]',
        { autoAlpha: 0 },
        "<",
      )
      .set('[data-anime="circle4"]', { autoAlpha: 1 }, "<")
      .to('[data-anime="circle4"]', {
        morphSVG: '[data-anime="circle4-ref"]',
        duration: 0.8,
        ease: "sine.inOut",
      })
      .add(() => {
        gsap.to('[data-anime="circle4"]', {
          morphSVG: '[data-anime="circle3-ref"]',
          duration: 1.8,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        })
      })
      .add(() => {
        lenis?.start()
        lenis?.scrollTo(100)
      })
  })

  return (
    <section
      ref={scopeRef}
      data-anime="hero"
      className="sticky top-0 flex h-svh items-center justify-center overflow-hidden"
    >
      <BackgroundCircle />
      <Circle />
      <OutlineText />

      <div
        data-anime="intro-cup"
        className="absolute bottom-[calc(-24*var(--fluid))]"
      >
        <Cup />
      </div>

      {/* Sticker 1 — orange blob, upper-left — click to stick on cup */}
      <div
        data-anime="sticker1"
        onClick={handleSticker1Click}
        className={`absolute top-[calc(240*var(--fluid))] left-[calc(290*var(--fluid))] -rotate-12 ${introComplete && !stuck ? "group cursor-pointer" : ""}`}
      >
        <div className="group-hover:animate-shake">
          <Sticker1 />
        </div>
      </div>

      {/* Sticker 5 — yellow banner 果感強烈, mid-left */}
      <div
        data-anime="intro-sticker5"
        className="absolute top-[calc(420*var(--fluid))] left-[calc(40*var(--fluid))] -rotate-5"
      >
        <Sticker5 />
      </div>

      {/* Sticker 3 — blue square GOOD Drinks, lower-center-left */}
      <div
        data-anime="intro-sticker3"
        className="absolute top-[calc(550*var(--fluid))] left-[calc(340*var(--fluid))] rotate-10"
      >
        <Sticker3 />
      </div>

      {/* Sticker 4 — lime blob 100%, lower-left — click to stick on cup */}
      <div
        data-anime="sticker4"
        onClick={handleSticker4Click}
        className={`absolute bottom-[calc(10*var(--fluid))] left-[calc(80*var(--fluid))] rotate-12 ${introComplete && stuck && !stuck4 ? "group cursor-pointer" : ""}`}
      >
        <div className="group-hover:animate-shake">
          <Sticker4 />
        </div>
      </div>

      {/* Sticker 2 — dark green oval 茶味重, right */}
      <div
        data-anime="intro-sticker2"
        className="absolute top-[calc(600*var(--fluid))] right-[calc(180*var(--fluid))] -rotate-6"
      >
        <Sticker2 />
      </div>

      <div
        data-anime="hero-text"
        className="relative rotate-[-5.83deg] pt-[calc(120*var(--fluid))]"
      >
        <h2 className="text-[54px] leading-none font-semibold tracking-[1.39px] text-[#4B3626]">
          ：哈囉！今天想喝什麼呢？
        </h2>
      </div>
    </section>
  )
}
