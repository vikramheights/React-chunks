import React from 'react'
import {Bookmark} from 'lucide-react'

const Card = (props) => {
    console.log(props);
    
  return (
   
    
    <div className="card">
    
              <div className="top">
                <img src="https://imgs.search.brave.com/mOhKkr2E43lqETY3Ker_NN8CdP_dE-lSssUvMWWdryI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzAyLzk0LzUxLzg5/LzM2MF9GXzI5NDUx/ODk0MF9GQmZ3Wncz/MEhuV0JWOXB6RHA2/RUV2OXUxODVKTDZY/US5qcGc" alt="" />
                <button>Save <Bookmark size={13} /></button>
              </div>
    
              <div className="center">
                <h3>{props.company} <span>5 days ago</span></h3>
                <h2>{props.post}</h2>
                <div className='tag'> 
                  <h4>Part Time</h4>
                  <h4>Senior Level</h4>
                </div>
              </div>
    
              <div className="bottom">
                
                  <div>
                    <h3>$120/hr</h3>
                    <p>Mumbai,India</p>
                  </div>
                  <button>Apply Now</button>
                </div>
    
              
    
            </div>
    
  )
}

export default Card
