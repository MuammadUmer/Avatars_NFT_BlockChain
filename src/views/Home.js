import React from 'react';
// import sections
import Hero from '../components/sections/Hero';
import FeaturesTiles from '../components/sections/FeaturesTiles';
import FeaturesSplit from '../components/sections/FeaturesSplit';
import Testimonial from '../components/sections/Testimonial';
import TextOne from '../components/sections/TextOne';
import TextTwo from '../components/sections/TextTwo';

const Home = () => {

  return (
    <>
      <Hero className="illustration-section-01" />
      <TextOne />
      <FeaturesTiles />
      <TextTwo />
      <FeaturesSplit invertMobile topDivider imageFill className="illustration-section-02" />
      <Testimonial topDivider />
    </>
  );
}

export default Home;