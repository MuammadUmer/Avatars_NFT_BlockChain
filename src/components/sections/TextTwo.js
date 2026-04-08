import React from 'react';


const TextTwo = () => {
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
                    }}> Think you’ve got what it takes to be the last one standing in an all-out Battle Royale? Join the All Stars
                    </span>
                </div>
                <div style={{ marginBottom: '25px' }}>
                    <span style={{
                        fontSize: '36px',
                        fontWeight: 'bolder',
                        color: '#9CA9B3',
                        fontFamily: 'dosis'
                    }}> Think you have an eye for the goal? Join the All Stars
                    </span>
                </div>
                <div style={{ marginBottom: '25px' }}>
                    <span style={{
                        fontSize: '36px',
                        fontWeight: 'bolder',
                        color: '#9CA9B3',
                        fontFamily: 'dosis'
                    }}> From Warzone to FIFA & GTA, we will have weekly & monthly events, challenges and tournaments across multiple games
                    </span>
                </div>
                <div style={{ marginBottom: '25px' }}>
                    <span style={{
                        fontSize: '36px',
                        fontWeight: 'bolder',
                        color: '#9CA9B3',
                        fontFamily: 'dosis'
                    }}> Winners of the tournaments will be eligible for cash prizes, in game moments as NFTs as well as exclusive 1/1 NFTs
                    </span>
                </div>
            </div>

        </div>
    )


}
export default TextTwo;