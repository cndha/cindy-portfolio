import TextLink from "./TextLink"

export default function MobileNav() {
  return (
    <nav className="sm:hidden my-4 mx-4 flex justify-between">
      <h1 className="font-display text-[24px] text-[#2b272e] uppercase">C.H.</h1>
      <div className="flex flex-col gap-1 text-right">
        <TextLink word="WORK" target="/#work" />
        <TextLink word="SKILLS" target="/#skills" />
        <TextLink word="ABOUT" target="/#about" />
        <TextLink word="CONTACT" target="/#contact" />
      </div>
    </nav>
  )
}