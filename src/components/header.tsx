import Image from "next/image"

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 mx-0 flex justify-center">
      <Image src={"/images/header.svg"} alt="header" width={1200} height={60} />
    </header>
  )
}
