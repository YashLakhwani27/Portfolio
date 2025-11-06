import React from 'react'
import './Service.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import serives_data from '../../assets/services_data'
import arrow_icon from '../../assets/arrow_icon.svg'

const Services = () => {
  return (
    <div id='workArea' className='services'>
        <div className="service-title">
            <h1>My Work Area</h1>
            <img src={theme_pattern} alt="" />
        </div>
      <div className="service-container">
        {serives_data.map((service,index) => {
            return <div key={index} className="service-format">
                <h3>{service.s_no}</h3>
                <h2>{service.s_name}</h2>
                <p>{service.s_desc}</p>
            </div>
        })}
      </div>
    </div>
  )
}

export default Services
