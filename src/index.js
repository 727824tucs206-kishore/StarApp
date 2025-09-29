import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
// import App from './App';
import reportWebVitals from './reportWebVitals';
import API from './Redux/API';
// import Files from './Management/Files';
// import Post from './Management/Post';
// import UI from './Redux/UI';
// import Other from './Test/Other';
// import Consumer from './Test/Consumer';
// import AuthProvider from './Test/Provider';
// import Files from './Management/Files';
// import Manage from './Management/Manage';
// import Reducer from './Management/Reducer';
// import Promise from './Management/Promise';
// import API from './Management/Promise';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    {/* <AuthProvider><Consumer /></AuthProvider> */}
    {/* <App /> */}
    {/* <Manage/> */}
    {/* <API /> */}
    {/* <Files/> */}
    {/* <Post/> */}
    {/* <Other/> */}
    {/* <Files /> */}
    {/* <Post /> */}
    {/* <UI /> */}
    <API />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
