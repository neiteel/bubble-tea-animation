import Image from "next/image"

type Props = {}
export default function OutlineText({}: Props) {
  return (
    <div
      data-anime="outlineText"
      className="pointer-events-none absolute inset-0 flex items-center justify-center"
    >
      <div className="absolute bottom-[25vh] left-0">
        <div className="relative">
          <Image
            data-anime="outline-text-choice"
            src="/images/text-choice.svg"
            width={585}
            height={539}
            alt="text-choice"
            className="h-auto w-[calc(585*var(--fluid))]"
          />
          <Image
            data-anime="outline-text-choice-dark"
            src="/images/text-choice-dark.svg"
            width={585}
            height={539}
            alt="text-choice"
            className="invisible absolute inset-0 h-auto w-[calc(585*var(--fluid))]"
          />
          <Image
            data-anime="outline-text-recommend"
            src="/images/text-recommend.svg"
            width={585}
            height={539}
            alt="text-choice"
            className="invisible absolute inset-0 h-auto w-[calc(585*var(--fluid))]"
          />
        </div>
      </div>

      <div className="absolute right-0 bottom-[25vh]">
        <div className="relative">
          <Image
            data-anime="outline-text-flavor"
            src="/images/text-flavor.svg"
            width={593}
            height={568}
            alt="text-flavor"
            className="h-auto w-[calc(593*var(--fluid))]"
          />
          <Image
            data-anime="outline-text-taste"
            src="/images/text-taste.svg"
            width={593}
            height={568}
            alt="text-taste"
            className="invisible absolute inset-0 h-auto w-[calc(593*var(--fluid))]"
          />
          <Image
            data-anime="outline-text-this-cup"
            src="/images/text-this-cup.svg"
            width={593}
            height={568}
            alt="text-taste"
            className="invisible absolute inset-0 h-auto w-[calc(593*var(--fluid))]"
          />
        </div>
      </div>
    </div>
  )
}
