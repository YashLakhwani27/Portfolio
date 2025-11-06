import React from 'react'
import './Footer.css'
import footer_logo from '../../assets/yash_logo.png'
import user_icon from '../../assets/user_icon.svg'

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-top">

        <div className="footer-top-left">
            <img src={footer_logo} alt="" />
            <p>Built with care and always ready to connect.</p>
        </div>

      </div>
      <hr />
      <div className="footer-bottom">
        <p className='footer-bottom-left'>© 2025 Yash Lahwani. All rights reserved</p>
      </div>
    </div>
  )
}

export default Footer
