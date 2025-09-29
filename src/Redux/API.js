import React from 'react'

const API = () => {
     const apis=process.env.REACT_APP_ABOUT_KEY;
    const authapis=process.env.REACT_APP_AUTH_API_KEY;
    
  return (
    <>
    <div>
      
      <h1>Environment Variables</h1>
      <ul>
        <li>API Key:{apis}</li>
        <li>API Auth Key:{authapis}</li>
        
      </ul>
    </div>
    </>
  )
}

export default API
