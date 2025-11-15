import React from 'react';
import ReactDOM from 'react-dom';
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import Store from './Context/Store'
import './index.css';


const root = ReactDOM.createRoot(document.getElementById("root"));

root.render(
  <BrowserRouter>
  <ToastContainer position="top-center"/>
    <Store />
  </BrowserRouter>
);