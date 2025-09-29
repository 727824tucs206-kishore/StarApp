// import React, { lazy } from 'react'
// import {BrowserRouter,  Link,  Route, Routes } from "react-router-dom"
// // import Home from './Home'
// // import Login from './Login'
// // import Register from './Register'
// const Login = lazy(()=>import("./Login"))
// const Register = lazy(()=>import("./Register"))
// const Home = lazy(()=>import("./Home"))
// const Manage = () => {
//   return (
//     <>
//       <BrowserRouter>
//       <Suspense fallback ={<h1>Loading....</h1>}>
//       <nav>
        
//         <Link to="/Register">Register</Link>
//         <Link to="/Home">Home</Link>
//         <Link to="/Login">Login</Link>
//       </nav>
//       </Suspense>

//       <Routes>
//         <Route path='/' element={<Home />} />
//         <Route path='/Login' element={<Login />} />
//         <Route path='/Register' element={<Register />} />
            
//       </Routes>
//       </BrowserRouter>
//     </>
//   )
// }

// export default Manage
import React, { lazy, Suspense } from 'react'
import { BrowserRouter, Link, Route, Routes } from "react-router-dom"

const Login = lazy(() => import("./Login"))
const Register = lazy(() => import("./Register"))
const Home = lazy(() => import("./Home"))

const Manage = () => {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/Register">Register</Link> |{" "}
        <Link to="/Home">Home</Link> |{" "}
        <Link to="/Login">Login</Link>
      </nav>

      {/* Wrap Routes with Suspense */}
      <Suspense fallback={<h1>Loading....</h1>}>
        <Routes>
          <Route path='/' element={<Home />} />
          <Route path='/Login' element={<Login />} />
          <Route path='/Register' element={<Register />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default Manage