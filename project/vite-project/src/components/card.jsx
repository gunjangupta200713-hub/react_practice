import React from 'react'
import { Bookmark } from "lucide-react"
const Card = (props) => {
  return (
     <div className="card">
      <div className="top">
        <img src='https://i.pinimg.com/736x/5a/12/f6/5a12f6c235b3613b07612b86730c64ec.jpg' ></img>
        <button><Bookmark size={20} /></button>
        </div>

        <div className="center">
     < h3>{props.name}<span> {props.size}</span></h3>
      <h2>senoir</h2><div><h4>part time </h4><h4>senoir level</h4></div>

        </div>
        
        <div className="bottom">
           <div><h3>pao</h3><p>{props.city}</p></div>
            <button>apply now</button>
        </div>
        
        </div> 
  )
}

export default Card