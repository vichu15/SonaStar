import React from 'react'
import Hero from './Hero'
import OurChallanges from './OurChallanges'
import OurServices from './OurServices'
import InnovativeSolutions from './InnovativeSolutions'
import SectorExpertsPage from './SectorExpertsPage'
import GlobalPartnersPage from './GlobalPartnersPage'
import SonaStarFooter from './SonaStarFooter'

const Homepage = () => {
  return (
    <div>
      <Hero />
      <OurChallanges/>
      <OurServices/>
      <InnovativeSolutions/>
      <SectorExpertsPage/>
      <GlobalPartnersPage/>
      <SonaStarFooter/>
    </div>
  )
}

export default Homepage
