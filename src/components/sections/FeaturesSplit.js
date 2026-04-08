import React from 'react';
import classNames from 'classnames';
import { SectionSplitProps } from '../../utils/SectionProps';
import SectionHeader from './partials/SectionHeader';

const propTypes = {
  ...SectionSplitProps.types
}

const defaultProps = {
  ...SectionSplitProps.defaults
}

const FeaturesSplit = ({
  className,
  topOuterDivider,
  bottomOuterDivider,
  topDivider,
  bottomDivider,
  hasBgColor,
  invertColor,
  invertMobile,
  invertDesktop,
  alignTop,
  imageFill,
  ...props
}) => {

  const outerClasses = classNames(
    'features-split section',
    topOuterDivider && 'has-top-divider',
    bottomOuterDivider && 'has-bottom-divider',
    hasBgColor && 'has-bg-color',
    invertColor && 'invert-color',
    className
  );

  const innerClasses = classNames(
    'features-split-inner section-inner',
    topDivider && 'has-top-divider',
    bottomDivider && 'has-bottom-divider'
  );

  const splitClasses = classNames(
    'split-wrap',
    invertMobile && 'invert-mobile',
    invertDesktop && 'invert-desktop',
    alignTop && 'align-top'
  );

  const sectionHeader = {
    title: 'Roadmap',
    paragraph: ''
  };

  return (
    <section
      {...props}
      className={outerClasses}
    >
      <div className="container">
        <div className={innerClasses}>
          <SectionHeader data={sectionHeader} className="center-content" />
          <div className={splitClasses} >

            <div className="split-item splitDiv" style={{}} >
              <div className="split-item-content center-content-mobile reveal-from-left" data-reveal-container=".split-item">
                <div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}>Hold tournaments & events for AAA rated titles such as FIFA, Madden, NBA, COD Warzone, GTA etc</p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}>Drop Avatar companions </p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}>Start work on automated platform for Tournaments</p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}>Partner with Gaming Influencers and Twitch Streamers</p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}>Introduce a community support program where we support community members with their NFT / gaming related projects by helping with image generation, smart contract, minting and marketing</p>
                  </div>
                </div>

              </div>
              <div className={
                classNames(
                  'split-item-image center-content-mobile reveal-from-bottom',
                  imageFill && 'split-item-image-fill'
                )}
                data-reveal-container=".split-item"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}
              >

                <div style={{
                  borderWidth: '20px', borderColor: '#5658dd', borderRadius: '100%', borderStyle: 'groove',
                  width: '200px',
                  height: '200px',
                  backgroundColor: '#151719',
                  alignContent: 'center',
                  paddingTop: '65px',
                  textAlign: 'center',
                }}>
                  <span style={{ color: '#FFFF', fontFamily: 'dosis', fontWeight: 'bolder', fontSize: '30px' }}>
                    Phase 1
                  </span>

                </div>
              </div>
            </div>

            <div className="split-item splitDiv" style={{ display: 'inline-flex' }}>
              <div className="split-item-content center-content-mobile reveal-from-right" data-reveal-container=".split-item">
                <div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> Introduce Mobile Gaming Events, Challenges and Tournaments </p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> Develop a Mobile game for iOS & Android </p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> Introduce 2 Tier Tournaments to separate lower from higher level players </p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> Website update with additional features </p>
                  </div>
                </div>
              </div>
              <div className={
                classNames(
                  'split-item-image center-content-mobile reveal-from-bottom',
                  imageFill && 'split-item-image-fill'
                )}
                data-reveal-container=".split-item"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}
              >
                <div style={{
                  borderWidth: '20px', borderColor: '#5658dd', borderRadius: '100%', borderStyle: 'groove',
                  width: '200px',
                  height: '200px',
                  backgroundColor: '#151719',
                  paddingTop: '65px',
                  textAlign: 'center',
                }}>
                  <span style={{ color: '#FFFF', fontFamily: 'dosis', fontWeight: 'bolder', fontSize: '30px' }}>
                    Phase 2
                  </span>

                </div>
              </div>
            </div>

            <div className="split-item splitDiv" style={{}}>
              <div className="split-item-content center-content-mobile reveal-from-right" data-reveal-container=".split-item">
                <div style={{}}>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> Automated platform ready to go  </p>
                  </div>

                  {/* Airdrop cool outfits / hairstyles / hats etc to tournament participants, that can be used to generate new and cool custom avatars. */}
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> Airdrop cool outfits / hairstyles / hats etc to tournament participants, that can be used to generate new and cool custom avatars.</p>
                  </div>
                  <div style={{ display: 'inline-flex' }}>
                    <span style={{ color: 'white' }}> ~ </span>
                    <p style={{ marginBottom: '0px' }}> 3D Avatars? In House FPS Game? In House marketplace? Stay tuned for further information </p>
                  </div>
                </div>
              </div>
              <div className={
                classNames(
                  'split-item-image center-content-mobile reveal-from-bottom',
                  imageFill && 'split-item-image-fill'
                )}
                data-reveal-container=".split-item"
                style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-around' }}
              >
                <div style={{
                  borderWidth: '20px', borderColor: '#5658dd', borderRadius: '100%', borderStyle: 'groove',
                  width: '200px',
                  height: '200px',
                  backgroundColor: '#151719',
                  alignContent: 'center',
                  paddingTop: '65px',
                  textAlign: 'center',
                }}>
                  <span style={{ color: '#FFFF', fontFamily: 'dosis', fontWeight: 'bolder', fontSize: '30px' }}>
                    Phase 3
                  </span>

                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

FeaturesSplit.propTypes = propTypes;
FeaturesSplit.defaultProps = defaultProps;

export default FeaturesSplit;