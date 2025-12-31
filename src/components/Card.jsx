import React from 'react'

function Card  (props){
  return (
      <div className='card'>
        <div className='card-img-bg-div'>
          <div className='card-img-div'>
            <img src={props.logo} alt='image' />
          </div>
          <button className='card-save-btn'>
            <span>Save</span>
            <i class="fa-regular fa-bookmark"></i>
          </button>
        </div>
        <h2>{props.company_name} <span>5 days ago</span></h2>
        <h3>{props.role}</h3>
        <div className='job-type-div'>
          {props.job_type.map((each)=>(
            <button>{each}</button>
          ))}
          
        </div>
        <div className='job-pay-location-div'>
          <p>₹ {props.pay} LPA
            <br/>
            <span>{props.location}</span>
          </p>
          <button>Apply now</button>
        </div>
      </div>
    )
}

export default Card
