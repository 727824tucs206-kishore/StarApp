import React from 'react'

const UserCard = ({ name, age, email }) => {
  return (
    <div>
      <h1>Name: {name}</h1>
      <h1>Age: {age}</h1>
      <h1>Email: {email}</h1><br></br><br></br>
    </div>
  )
}

export default UserCard
