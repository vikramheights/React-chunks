import React from 'react'
import Card from './Components/Card'

const App = () => {
  const jobOpenings = [
  {
    companyLogo: "https://example.com/logos/google.png",
    companyName: "Google",
    jobPosted: "2 days ago",
    jobProfileName: "Frontend Developer",
    jobLevel: "Junior Level",
    payPerHour: "$25/hr",
    location: "Jaipur, India"
  },
  {
    companyLogo: "https://example.com/logos/microsoft.png",
    companyName: "Microsoft",
    jobPosted: "1 day ago",
    jobProfileName: "Full Stack Developer",
    jobLevel: "Mid Level",
    payPerHour: "$40/hr",
    location: "Bangalore, India"
  },
  {
    companyLogo: "https://example.com/logos/amazon.png",
    companyName: "Amazon",
    jobPosted: "3 days ago",
    jobProfileName: "React Developer",
    jobLevel: "Junior Level",
    payPerHour: "$30/hr",
    location: "Hyderabad, India"
  },
  {
    companyLogo: "https://example.com/logos/meta.png",
    companyName: "Meta",
    jobPosted: "5 days ago",
    jobProfileName: "Frontend Engineer",
    jobLevel: "Senior Level",
    payPerHour: "$60/hr",
    location: "Remote"
  },
  {
    companyLogo: "https://example.com/logos/netflix.png",
    companyName: "Netflix",
    jobPosted: "Today",
    jobProfileName: "UI Engineer",
    jobLevel: "Mid Level",
    payPerHour: "$55/hr",
    location: "Remote"
  },
  {
    companyLogo: "https://example.com/logos/infosys.png",
    companyName: "Infosys",
    jobPosted: "4 days ago",
    jobProfileName: "Web Developer",
    jobLevel: "Junior Level",
    payPerHour: "$18/hr",
    location: "Jaipur, India"
  },
  {
    companyLogo: "https://example.com/logos/tcs.png",
    companyName: "TCS",
    jobPosted: "6 days ago",
    jobProfileName: "Software Engineer",
    jobLevel: "Mid Level",
    payPerHour: "$22/hr",
    location: "Pune, India"
  },
  {
    companyLogo: "https://example.com/logos/accenture.png",
    companyName: "Accenture",
    jobPosted: "2 days ago",
    jobProfileName: "MERN Stack Developer",
    jobLevel: "Mid Level",
    payPerHour: "$35/hr",
    location: "Gurgaon, India"
  },
  {
    companyLogo: "https://example.com/logos/startup.png",
    companyName: "TechNova",
    jobPosted: "Today",
    jobProfileName: "Junior Full Stack Developer",
    jobLevel: "Junior Level",
    payPerHour: "$20/hr",
    location: "Jaipur, India"
  },
  {
    companyLogo: "https://example.com/logos/ibm.png",
    companyName: "IBM",
    jobPosted: "1 week ago",
    jobProfileName: "Frontend Consultant",
    jobLevel: "Senior Level",
    payPerHour: "$50/hr",
    location: "Bangalore, India"
  }
];

  return (

    <div>
      <div className="parent">
        {jobOpenings.map(function(elem){
          return <Card company={elem.companyName} post={elem.jobProfileName}/>})
        }
      </div>
    </div> 
  )
}

export default App
