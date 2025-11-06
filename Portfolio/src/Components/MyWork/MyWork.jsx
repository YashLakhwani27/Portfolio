import React, { useState } from 'react'
import './MyWork.css'
import theme_pattern from '../../assets/theme_pattern.svg'
import mywork_data from '../../assets/mywork_data'
import arrow_icon from '../../assets/arrow_icon.svg'
import { set } from 'y'

const MyWork = () => {

    const [expandedIndex , setExpandedIndex] = useState(null)
    
    const toggleView = (index) => {
        setExpandedIndex(expandedIndex === index ? null : index);
    }
  return (
    <div id='work' className='mywork'>
        <div className="mywork-title">
            <h1>My Work</h1>
            <img src={theme_pattern} alt="" />
        </div>
        <div className='mywork-container'>
            {mywork_data.map((mywork,index) => {
                const isExpand = expandedIndex === index;

                return <div key={index} className={`mywork-format ${isExpand ? 'is-expand' : ''}`}>
                                <h3>{mywork.w_no}</h3>
                                <h2>{mywork.w_name}</h2>
                                <img src={mywork.w_img} alt="" />

                                {isExpand && (
                                    <p className='mywork-description'>
                                        {mywork.w_desc}
                                    </p>
                                )}
                                <div className='mywork-view' onClick={() => toggleView(index)}>
                                    <p>
                                        {isExpand ? 'Hide Details' : 'View'}
                                    </p>
                                    <img src={arrow_icon} alt="" />
                                </div>
                            </div>
            })}
        </div>
    </div>
  )
}

export default MyWork
