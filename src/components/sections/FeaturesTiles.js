import React from 'react';
import classNames from 'classnames';
import { SectionTilesProps } from '../../utils/SectionProps';
import Image from '../elements/Image';
import Image1 from './../../assets/images/sixpack/1.png'
import Image2 from './../../assets/images/sixpack/4.png'
import Image3 from './../../assets/images/sixpack/5.png'
import Image4 from './../../assets/images/sixpack/7.png'
import Image5 from './../../assets/images/sixpack/29.png'
import Image6 from './../../assets/images/sixpack/30.png'


const propTypes = {
  ...SectionTilesProps.types
}

const defaultProps = {
  ...SectionTilesProps.defaults
}
const FeaturesTiles = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  pushLeft,
  ...props
}) => {

  const outerClasses = classNames(
    'features-tiles section',
    topOuterDivider && 'has-top-divider',
    bottomOuterDivider && 'has-bottom-divider',
    hasBgColor && 'has-bg-color',
    invertColor && 'invert-color',
    className
  );

  const innerClasses = classNames(
    'features-tiles-inner section-inner pt-0',
    topDivider && 'has-top-divider',
    bottomDivider && 'has-bottom-divider'
  );

  const tilesClasses = classNames(
    'tiles-wrap center-content',
    pushLeft && 'push-left'
  );

  const sectionHeader = {
    title: 'All Stars is a collection of 9999 randomly generated avatars with over 200+ traits and varying rarities, which can be used as an entry ticket to gaming events, challenges & tournaments organized by us for multiple AAA rated titles.',
    paragraph: ''
  };

  return (
    <section
      {...props}
      className={outerClasses}
    >
      <div className="container has-top-divider" style={{ paddingTop: '50px' }}>
        <div className={innerClasses}>
          <div className={tilesClasses} style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }}>

            <div className="tiles-item reveal-from-left" style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }}>
              <Image
                src= {Image1}
                alt="Features tile icon 01"
                width={400}
                height={400} />
            </div>

            <div className="tiles-item reveal-from-bottom" style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }} data-reveal-delay="200">
              <div className="tiles-item-inner">
                <Image
                  src={Image2}
                  alt="Features tile icon 01"
                  width={400}
                  height={400} />
              </div>
            </div>

            <div className="tiles-item reveal-from-bottom" style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }} data-reveal-delay="400">
              <div className="tiles-item-inner">
                <Image
                  src={Image4}
                  alt="Features tile icon 01"
                  width={400}
                  height={400} />
              </div>
            </div>

            <div className="tiles-item reveal-from-bottom" style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }}>
              <div className="tiles-item-inner">
                <Image
                  src={Image3}
                  alt="Features tile icon 01"
                  width={400}
                  height={400} />
              </div>
            </div>

            <div className="tiles-item reveal-from-bottom" data-reveal-delay="200" style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }}>
              <div className="tiles-item-inner">
                <Image
                  src={Image5}
                  alt="Features tile icon 01"
                  width={400}
                  height={400} />
              </div>
            </div>

            <div className="tiles-item reveal-from-bottom" data-reveal-delay="400" style={{ marginTop: '0px', marginBottom: '0px', paddingTop: '0px', paddingBottom: '0px' }}>
              <div className="tiles-item-inner">
                <Image
                  src={Image6}
                  alt="Features tile icon 01"
                  width={400}
                  height={400} />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

FeaturesTiles.propTypes = propTypes;
FeaturesTiles.defaultProps = defaultProps;

export default FeaturesTiles;