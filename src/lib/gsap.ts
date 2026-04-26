import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import Flip from "gsap/Flip"
import MorphSVGPlugin from "gsap/MorphSVGPlugin"
import ScrollTrigger from "gsap/ScrollTrigger"

gsap.registerPlugin(Flip, MorphSVGPlugin, useGSAP, ScrollTrigger)

export { gsap, Flip, useGSAP }
