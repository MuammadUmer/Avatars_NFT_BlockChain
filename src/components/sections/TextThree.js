import React from 'react';


const TextThree = () => {
    //marginLeft: '170px' width: '750px' justifyContent: "space-around", alignContent: 'space-around',
    return (
        <div className="container has-top-divider" style={{ display: 'flex', justifyContent: "space-around", paddingTop: '40px', paddingBottom: '40px' }}>

            <div className='reveal-from-top' style={{ width: '750px', marginTop: '40px', textAlign: 'center', textJustify: 'inter-word' }} data-reveal-delay="200">
                <div style={{ marginBottom: '25px' }}>
                    <span style={{
                        fontSize: '36px',
                        fontWeight: 'bolder',
                        color: '#9CA9B3',
                        fontFamily: 'dosis',
                    }}> Some of the other things we want to commit to work on for our community include limited Avatar merch drops, eSports teams for multiple titles from within the community as well as LAN events for major titles and championships organised completely by us.
                    </span>
                </div>
            </div>

        </div>
    )


}
export default TextThree;