import React from 'react';
import classNames from 'classnames';
import { SectionTilesProps } from '../../utils/SectionProps';
import SectionHeader from './partials/SectionHeader';

const propTypes = {
  ...SectionTilesProps.types
}

const defaultProps = {
  ...SectionTilesProps.defaults
}

const Testimonial = ({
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
    'testimonial section',
    topOuterDivider && 'has-top-divider',
    bottomOuterDivider && 'has-bottom-divider',
    hasBgColor && 'has-bg-color',
    invertColor && 'invert-color',
    className
  );

  const innerClasses = classNames(
    'testimonial-inner section-inner',
    topDivider && 'has-top-divider',
    bottomDivider && 'has-bottom-divider'
  );

  const tilesClasses = classNames(
    'tiles-wrap',
    pushLeft && 'push-left'
  );

  const sectionHeader = {
    title: 'Frequently Asked Questions',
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
          <div className={tilesClasses}>

            <div className="reveal-from-right" data-reveal-delay="200">
              <div className='' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>Where can I buy an Avatar?</span>
                <br />
                <span>You can buy an Avatar on this website when minting goes live or from a marketplace after minting is complete </span>
              </div>
              <div className='has-top-divider' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>How many Avatars can I mint?</span>
                <br />
                <span>You can mint however many Avatars you want, but one per transaction. You will not need to refresh, just click a second time to open a second transaction.  </span>
              </div>

              <div className='has-top-divider' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>I am not a gamer, why would I want to buy this? </span>
                <br />
                <span>Because the gaming events won’t be limited to hardcore console / PC gamers. We also plan to have events for mobile gamers as well. The Avatars will have varying levels of rarities as well, so you can buy to try and get the rare Avatars as well, and if all that isn’t convincing enough for you, then you can buy simply because they look cool. </span>
              </div>

              <div className='has-top-divider' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>What secondary market will the Avatars be on?</span>
                <br />
                <span>For more information regarding the secondary market, please follow us on Twitter or join our Discord (links can be found at the top or bottom of the website)
                </span>
              </div>

              <div className='has-top-divider' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>Do I own the Avatar after purchasing? </span>
                <br />
                <span>Once you buy one of the Avatars you own all rights to that Avatar</span>
              </div>

              <div className='has-top-divider' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>Will there be a community fund? </span>
                <br />
                <span>Yes, we will be placing 5% of the total sale and 50% of secondary market royalties towards a “community fund” which will be used for various things, with most of it going towards cash prizes to tournament winners and giveaways</span>
              </div>

              <div className='has-top-divider' style={{ padding: '10px' }}>
                <span style={{ fontWeight: 'bolder', fontSize: '25px', color: '#D7D1E0' }}>Are there any secondary sale royalties?</span>
                <br />
                <span>Yes, the royalties will be set at 5%. We will be contributing 50% of this back into the community fund to be used for prizes, giveaways and future expansion </span>
              </div>

              {/* <div className="tiles-item-inner">
                <div className="testimonial-item-content">
                  <p className="text-sm mb-0">
                    — Road Map or Faq can be added here, adding three question is enough but we can add more on demand and supply.
                      </p>
                </div>
                <div className="testimonial-item-footer text-xs mt-32 mb-0 has-top-divider">
                  <span className="testimonial-item-name text-color-high">Roman Level</span>
                  <span className="text-color-low"> / </span>
                  <span className="testimonial-item-link">
                    <a href="#0">AppName</a>
                  </span>
                </div>
              </div> */}
            </div>


          </div>
        </div>
      </div>
    </section>
  );
}

Testimonial.propTypes = propTypes;
Testimonial.defaultProps = defaultProps;

export default Testimonial;