import React from 'react';
import Card  from './components/card';

const App = () => {
  const jobsList = [
    {id:1, logo: "images/amazon_logo.png", company_name: "Amazon", role: "Senior UI/UX Designer", pay:20, location: "Hyderabad", job_type:['Part Time', 'Senior Level']},
    {id:2, logo: "images/google_logo.png", company_name: "Google", role: "Graphic Designer", pay:10, location: "Mumbai", job_type:['Part Time', 'Flexible Schedule']},
    {id:3, logo: "images/figma_logo.png", company_name: "Figma", role: "UX Designer", pay:15, location: "Chennai", job_type:['Contract', 'Remote']},
    {id:4, logo: "images/airbnb_logo.png", company_name: "Airbnb", role: "Junior UI/UX Designer", pay:5, location: "Bengaluru", job_type:['Full Time', 'In Office']},
    {id:5, logo: "images/dribble_logo.png", company_name: "Dribble", role: "Senior Motion Designer", pay:30, location: "Pune", job_type:['Contract', 'Remote']},
    {id:6, logo: "images/apple_logo.png", company_name: "Apple", role: "Graphic Designer", pay:10, location: "Hyderabad", job_type:['Full Time', 'Flexible Schedule']}
  ]

  return (
    <div className='bg-container'>
      <h1>List of Jobs</h1>
     <div className='parent'>
      {jobsList.map((job)=>(
        <Card 
          key = {job.id} 
          logo = {job.logo}
          company_name = {job.company_name}
          role = {job.role}
          pay = {job.pay}
          location = {job.location}
          job_type = {job.job_type}
        />
      ))}
      </div>
      
    </div>
  )
}

export default App
