import React from 'react';


const TextOne = () => {
    //marginLeft: '170px' width: '750px' justifyContent: "space-around", alignContent: 'space-around',
    return (
        <div className="container has-top-divider reveal-from-top" style={{display: 'flex',justifyContent: "space-around",}}>
            <div id='textone' className='' style={{ width: '750px', paddingTop: '40px', paddingBottom: '40px', textAlign: 'center', textJustify: 'inter-word' }} data-reveal-delay="200">
                <span style={{
                    fontSize: '36px',
                    fontWeight: 'bolder',
                    color: '#9CA9B3',
                    fontFamily: 'dosis'
                }}> All Star Avatars is a collection of 9999 randomly generated avatars with over 200+ traits and varying rarities, which can be used as an entry ticket to gaming events, challenges & tournaments organized by us for multiple AAA rated titles.
                </span>
            </div>
        </div>
    )


}
export default TextOne;