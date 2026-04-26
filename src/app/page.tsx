import Header from "@/components/header"
import Hero from "@/components/hero"
import { Providers } from "@/components/providers"
import Slider from "@/components/slider"

export default function Home() {
  return (
    <main className="mx-auto max-w-360">
      <Providers>
        <Hero />
        <Slider />
        <Header />
      </Providers>
    </main>
  )
}
