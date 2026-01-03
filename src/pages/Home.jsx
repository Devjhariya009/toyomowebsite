import React from 'react'
import TextScrollBanner from '../Home/TextScrollBanner'
import InstagramGallery from '../Home/InstagramGallery'
import ScrollingBanner from '../Home/ScrollingBanner'
import GreenguardSection from '../Home/GreenguardSection'
import HeroSlider from '../components/HeroSlider'
import Collections from './product/Collections'
import AllProductPage from '../Home/AllProductPage'


const Home = () => {
  return (
    <div>

      <HeroSlider />
      <TextScrollBanner />
      <AllProductPage />
      <GreenguardSection />
      <InstagramGallery />
      <ScrollingBanner />

    </div>
  )
}

export default Home




