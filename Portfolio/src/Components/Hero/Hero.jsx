import React from 'react'
import './Hero.css'
import profile_img from '../../assets/imagemy.jpg'
import AnchorLink from "react-anchor-link-smooth-scroll"

const Hero = () => {
  return (
    <div id='home' className='hero'>
      <img src={profile_img} alt="" />
      <h1><span>I am Yash Lakhwani</span> | Full-Stack Web Developer based in Jaipur (India)</h1>

      <p>Full-Stack Developer proficient in React and Django. Currently based in Jaipur, India, with proven algorithmic skills (100+ LeetCode problems).</p>

      <div className="hero-action">
        
        <div className="hero-main-actions">
        <div className="hero-connect"><AnchorLink className="anchor-link" offset={50} href="#contact">Connect with me</AnchorLink></div>
        <div><a href="/YashLakhwani_resume.pdf" download={'YashLakhwani_resume.pdf'} className="hero-resume">My Resume</a></div>
        </div>

        <div className="social-links">
          <a href={'https://github.com/YashLakhwani27'} target='_blank' rel= 'noopener noreferrer' className='social-btn git-btn'>Github</a>
          <a href={'https://www.linkedin.com/in/yash-lakhwani-109823293/'} target='_blank' rel= 'noopener noreferrer' className='social-btn linkedin-btn'>Linkedin</a>
        </div>
      </div>
    </div>
  )
}

export default Hero
