import React from 'react';
// import PropTypes from 'prop-types';
// import classNames from 'classnames';
import yellowbk from '../../assets/images/sixpack/Yellow.png'

const BackgroundScroll = () =>{

return(
    <div className="container" style={{ marginBottom: "20px"}}>
        <div style={{ }}>
            <img src= {yellowbk} alt="Backgrounds" style={{
                width:'300px',
                height:'300px',
              }}/>
        </div>
    </div>
)

}

export default BackgroundScroll;