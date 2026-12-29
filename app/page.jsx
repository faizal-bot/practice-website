import { AfterLaunch, Sample, Services } from '../src/sections/Offer.jsx'
import { Faq, Fit, Ready, Team } from '../src/sections/Closing.jsx'
import Hero from '../src/sections/Hero.jsx'
import { Method, Outcomes } from '../src/sections/Method.jsx'
import { CaseStudies, Problems, Testimonials } from '../src/sections/Proof.jsx'

export default function Home() {
  return (
    <>
      <Hero />
      <Problems />
      <CaseStudies />
      <Testimonials />
      <Method />
      <Sample />
      <Outcomes />
      <Services />
      <AfterLaunch />
      <Fit />
      <Team />
      <Faq />
      <Ready />
    </>
  )
}
