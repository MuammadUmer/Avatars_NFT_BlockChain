import React from 'react';
import classNames from 'classnames';
import { Link } from 'react-router-dom';
import Image from '../../elements/Image';
import Logoimage from '../../../assets/images/AvatarLogoPic.png'
import Star from '../../../assets/images/star_2b50.png'

const Logo = ({
  className,
  ...props
}) => {

  const classes = classNames(
    'brand',
    className
  );

  return (
    <div
      {...props}
      className={classes}
      style={{ display: "inline-flex" }}
    >
      <h1 className="m-0" style={{ marginRight: "10px", marginTop: '3px' }}>
        <Link to="/">
          <Image //../../../assets/images/AvatarLogoPic.png
            src={Logoimage}
            alt="Open"
            width={60}
            height={60} />
        </Link>
      </h1>

     <div style={{display:'inline-flex'}}>
        <span className="text-color-primary" style={{ textAlign: "center", marginTop: "25px", marginLeft: "10px", fontWeight: "bolder", fontSize: "40px",fontFamily: 'dosis', color: 'wheat'  }}>All</span> 
        <img style={{width: '40px', height:'40px' ,marginTop: "16px", marginLeft:'10px'}} src={Star} alt='logostart'  /> 
        <span className="text-color-primary" style={{ textAlign: "center", marginTop: "25px", marginLeft: "10px", fontWeight: "bolder", fontSize: "40px", fontFamily: 'dosis', color: 'wheat' }}>Avatars</span>
     </div>
    </div>
  );
}

export default Logo;