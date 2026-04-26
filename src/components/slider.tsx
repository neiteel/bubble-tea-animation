import Image from "next/image"

export default function Slider() {
  return (
    <div className="relative z-10 flex items-center justify-center overflow-hidden">
      <Image
        src={"/images/slider-bg.png"}
        alt="slider-bg"
        width={1440}
        height={1340}
      />
      <Image
        className="absolute"
        src={"/images/slider.png"}
        alt="slider"
        width={1440}
        height={1127}
      />
    </div>
  )
}
