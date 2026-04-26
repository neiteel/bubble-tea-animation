import gsap from "gsap"
import ScrollTrigger from "gsap/ScrollTrigger"
import { useLenis } from "lenis/react"
import { useEffect } from "react"

gsap.registerPlugin(ScrollTrigger)
gsap.ticker.lagSmoothing(0)

export default function GsapConfig() {
  const lenis = useLenis()
  useEffect(() => {
    if (!lenis) return

    lenis.on("scroll", ScrollTrigger.update)

    return () => lenis.off("scroll", ScrollTrigger.update)
  }, [lenis])
  return null
}
