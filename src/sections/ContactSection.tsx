import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";
import VoiceMemo from "../components/VoiceMemo";

export default function ContactSection() {
  return (
    <Section id="contact" className="mb-10 lg:mb-14">
      <SectionHeading
        title="Hello"
        tagline="Say hi! I don't bite."
        size={43.5}
        color="#678a92"
      />
      <div>
        <VoiceMemo
          text={`"Hey, it's Cindy. If your team needs someone who makes the internet a little less frustrating, let's talk. I'm one email away."`}
          duration={7}
        />

        <div className="mt-8 flex flex-wrap gap-3">
          <a href="mailto:cindyhaa@gmail.com" className="rounded-full bg-[#6E8891] px-5 py-2.5 text-white">
            cindyhaa@gmail.com
          </a>
          <a href="https://www.linkedin.com/in/ha-cindy" target="_blank" rel="noopener noreferrer"
            className="rounded-full border border-[#6E8891] px-5 py-2.5">LinkedIn</a>
          <a href="https://github.com/cndha" target="_blank" rel="noopener noreferrer"
            className="rounded-full border border-[#6E8891] px-5 py-2.5">GitHub</a>
          <a href="/Cindy-Ha-Resume.pdf" download
            className="rounded-full border border-[#6E8891] px-5 py-2.5">Resume ↓</a>
        </div>
      </div>
    </Section>
  )
}