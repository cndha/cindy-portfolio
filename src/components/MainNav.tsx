import TextLink from "./TextLink"

export default function MainNav() {
  return (
    <nav className="hidden sm:flex justify-center justify-items-center items-center gap-[3em] lg:gap-[6em] xl:gap-[10em] mt-4">
      <div className="flex gap-10">
        <TextLink word="WORK" target="/#work" />
        <TextLink word="SKILLS" target="/#skills" />
      </div>
      <h1 className="font-display text-[24px] text-[#2b272e] uppercase">C.H.</h1>
      <div className="flex gap-10">
        <TextLink word="ABOUT" target="/#about" />
        <TextLink word="CONTACT" target="/#contact" />
      </div>
    </nav>
  )

}