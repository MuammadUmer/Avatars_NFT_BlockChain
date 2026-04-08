import React, { useState } from 'react';
import classNames from 'classnames';
import { SectionProps } from '../../utils/SectionProps';
import MainImageFirst from './../../assets/images/maingif.gif'

const propTypes = {
  ...SectionProps.types
}

const defaultProps = {
  ...SectionProps.defaults
}

const Hero = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  ...props
}) => {

  const [videoModalActive, setVideomodalactive] = useState(false);

  const openModal = (e) => {
    e.preventDefault();
    setVideomodalactive(true);
  }

  const closeModal = (e) => {
    e.preventDefault();
    setVideomodalactive(false);
  }

  const outerClasses = classNames(
    'hero section center-content',
    topOuterDivider && 'has-top-divider',
    bottomOuterDivider && 'has-bottom-divider',
    hasBgColor && 'has-bg-color',
    invertColor && 'invert-color',
    className
  );

  const innerClasses = classNames(
    'hero-inner section-inner',
    topDivider && 'has-top-divider',
    bottomDivider && 'has-bottom-divider'
  );

  return (
    <section
      {...props}
      className={outerClasses}
    >
      <div className="container-sm" style={{marginTop: '45px'}}>
        <div className={innerClasses} style={{ alignContent: 'space-around', justifyContent: 'space-around' }}>
          <div className="hero-content">
            <h1 className="mt-0 mb-15 reveal-from-bottom" data-reveal-delay="300">
            <span className="text-color-primary" style={{ color: 'white', fontFamily: 'Dosis', fontSize: '80px'}}> Meet the Avatars</span>
            {/* <span className="text-color-primary" style={{ color: 'greenyellow'}}> Family</span>
            <span className="text-color-primary" style={{ color: 'yellow'}}> Of</span>
            <span className="text-color-primary"> 9876</span>
            <span className="text-color-primary" style={{ color: 'revert'}}> Avatars</span> */}
            </h1>
            {/* <div className="container-xs"> */}
              {/* <p className="m-0 mb-32 reveal-from-bottom" data-reveal-delay="400">
                Most Attractive And Diverse Personality Avatars
              </p> */}
              {/* <div className="reveal-from-bottom" data-reveal-delay="600">
                <ButtonGroup>
                  <Button tag="a" color="primary" wideMobile href="" style={{ "border-radius": "35%" }}>
                    Buy
                  </Button>
                  <Button tag="a" color="dark" wideMobile href="" style={{ "border-radius": "35%" }}>
                    Sold out : 1500
                  </Button>
                </ButtonGroup>
               </div> */}
            {/* </div> */}
          </div>
          <div className="hero-figure reveal-from-bottom illustration-element-01" style={{ marginTop: '0px', justifyContent: "space-around", alignContent: 'space-around'}} data-reveal-value="20px" data-reveal-delay="900">
            <img
              className="mainImageDiv has-shadow"
              // src={require('./../../assets/images/features-split-image-01.png')}
              src={MainImageFirst}
              alt="Hero"
              style={{
                width:'500px',
                height:'500px',
              }}
            />

          </div>
          {/* <Modal
            id="video-modal"
            show={videoModalActive}
            handleClose={closeModal}
            video="https://player.vimeo.com/video/174002812"
            videoTag="iframe" /> */}
        </div>
      </div>
    </section>
  );
}

Hero.propTypes = propTypes;
Hero.defaultProps = defaultProps;

export default Hero;