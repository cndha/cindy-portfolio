import Section from '../components/Section'
import SectionHeading from '../components/SectionHeading'
import Card from '../components/Card'

export default function WorkSection() {
  return (
    <Section id="work">
      <SectionHeading
        title="Work"
        tagline="Big platforms, quick launches, all shipped on time."
        size={42}
        color="#596818"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 lg:[&>*:nth-child(4)]:col-span-3 gap-4 lg:gap-6 lg:[&>*:nth-child(4)_img]:aspect-auto lg:[&>*:nth-child(4)_img]:h-[320px]">
        <Card
          img="src/assets/images/Work_Curationist.png"
          pretext="content platform"
          title="Curationist"
          description="A home for 4.4M+ museum artifacts, where anyone can curate their own art collections. I built the responsive React components behind the browsing experience."
          tags="React, TypeScript, Next.js"
          linktext="View Site"
          href="#"
        />
        <Card
          img="src/assets/images/Work_Fum.png"
          pretext="e-commerce platform"
          title="FÜM"
          description="Custom Shopify theme work for a DTC brand. Smoother shopping on mobile, a cleaner path to checkout, and content the team can update on their own."
          tags="Shopify, Liquid, E-commerce"
          linktext="View Site"
          href="#"
        />
        <Card
          img="src/assets/images/Work_Landinis.png"
          pretext="marketing sites"
          title="Landini's Group"
          description="The go-to web developer for a San Diego restaurant group: four sites, six locations, and a promo calendar that never slows down. Campaign pages, event launches, and click tracking to see what actually works."
          tags="WordPress, GA4, SEO"
          linktext="View Site"
          href="#"
        />
        <Card
          img="src/assets/images/Work_Landinis.png"
          pretext="Code"
          title="Component Library"
          description="Reusable marketing components (hero, promo banner, product card), each documented in Storybook. Content in, page out, no new code."
          tags="React, TypeScript, Storybook"
          linktext="View Example"
          href="#"
          featured={true}
        />
      </div>
    </Section>
  )
}