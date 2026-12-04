import Section from "../components/Section";
import SectionHeading from "../components/SectionHeading";

export default function AboutSection() {
  return (
    <Section id="about">
      <SectionHeading
        title="About"
        tagline="Big hair and a bigger brain."
        size={37}
        color="#c98784"
      />
    </Section>
  )
}