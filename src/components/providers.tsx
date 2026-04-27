"use client"

import type { LenisOptions } from "lenis"

import { useEffect, useRef } from "react"

import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import ScrollTrigger from "gsap/dist/ScrollTrigger"
import { useLenis } from "lenis/react"

import GsapConfig from "./gsap-config"
import Lenis from "./lenis"

gsap.registerPlugin(ScrollTrigger)

export function Providers({
  children,
  lenis = true,
  lenisOptions,
}: {
  children: React.ReactNode
  lenis?: boolean
  lenisOptions?: LenisOptions
}) {
  const scopeRef = useRef(null)
  useGSAP(
    () => {
      // Avoiding FOUC
      gsap.set(scopeRef.current, {
        autoAlpha: 1,
      })
    },
    { scope: scopeRef },
  )

  const lenisInstance = useLenis()
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual"
    }

    lenisInstance?.stop()

    lenisInstance?.scrollTo(0, { immediate: true })
  }, [lenisInstance])

  return (
    <>
      {lenis && <Lenis root options={{ syncTouch: true, ...lenisOptions }} />}
      {lenis && <GsapConfig />}
      <div ref={scopeRef} className="invisible relative z-10">
        {children}
      </div>
    </>
  )
}
