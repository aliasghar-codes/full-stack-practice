import React from 'react';
import ReactDOM from 'react-dom/client';
import { Route, RouterProvider, createRoutesFromElements, createBrowserRouter } from "react-router-dom";
import "./style.css";
import { Layout, Accordian, Projects, Home, About, Contact, PasswordGenerator, StarRating, RandomColorGenerator, ImageContainer, ImageSlider } from "./index.js"

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout />}>
      <Route path='' element={<Home />} />
      <Route path="about" element={<About />} />
      <Route path="contact" element={<Contact />} />
      <Route path='project'>
        <Route path="" element={<Projects />} />
        <Route path="accordian" element={<Accordian />} />
        <Route path="password-generator" element={<PasswordGenerator />} />
        <Route path="star-rating" element={<StarRating />} />
        <Route path="random-color-generator" element={<RandomColorGenerator />} />
        <Route path="image-container" element={<ImageContainer />} />
        <Route path="image-Slider" element={<ImageSlider />} />
      </Route>
    </Route>
  )
)
const AppWrapper = () => {

  return (
      <RouterProvider router={router} />
  )
}

ReactDOM.createRoot(
  document.getElementById('app')).render(
    <React.StrictMode>
      <AppWrapper />
    </React.StrictMode>
  );