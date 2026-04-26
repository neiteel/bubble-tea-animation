"use client"

import type { LenisOptions } from "lenis"
import type { LenisRef, LenisProps as ReactLenisProps } from "lenis/react"

import { useEffect, useRef } from "react"

import gsap from "gsap"
import { ReactLenis } from "lenis/react"

interface LenisProps extends Omit<ReactLenisProps, "ref"> {
  root: boolean
  options?: LenisOptions
}

export default function Lenis({ root, options = {} }: LenisProps) {
  const lenisRef = useRef<LenisRef>(null)

  useEffect(() => {
    history.scrollRestoration = "manual"
    window.scrollTo(0, 0)
  }, [])

  useEffect(() => {
    function update(time: number) {
      lenisRef.current?.lenis?.raf(time * 1000)
    }

    gsap.ticker.add(update)

    return () => {
      gsap.ticker.remove(update)
    }
  }, [])

  return (
    <ReactLenis
      ref={lenisRef}
      root={root}
      options={{
        ...options,
        lerp: options?.lerp ?? 0.125,
        autoRaf: false,
        anchors: true,
      }}
    />
  )
}
