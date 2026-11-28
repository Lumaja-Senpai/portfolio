import React from 'react'

/* Componet */
import Header from '../../components/Header/Header';
import Footer from '../../components/Footer/Footer';
import Main from '../../components/Main';
import Content from '../../components/Content/Content';
import ParticleHeaderBg from '../../components/ParticlesBg/ParticlesHeader/ParticleHeaderBg';
import ScrollToTop from '../../components/ScrollToTop/ScrollToTop';

const Home = () => {
  return (
    <div>

      <Header />

      {/* ParticleBackground removed so logos appear only in header */}
      <ParticleHeaderBg />

      <Content />

      <Main />

      <ScrollToTop />

      <Footer />

    </div>
  )
}
export default Home;