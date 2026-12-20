import React from 'react'

const Name= (props) => {
  return (
    <div className='card'>
        <img src='https://i.pinimg.com/736x/24/e0/6e/24e06e050c1739d90662334c68c0af35.jpg'></img>
        <h1>{props.x}</h1>
        <p>this is my profile</p>
    </div>
  )
}

export default Name