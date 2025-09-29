import React, { useReducer } from 'react'

const Dragon = () => {
    const [state,dispatch] = useReducer(reducer,0);

  return (
    <div>
      <button onClick={}>Increment</button>
      <button onClick={}>Decrement</button>
    </div>
  )
}

export default Dragon
