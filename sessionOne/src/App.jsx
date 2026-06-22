import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Header from './components/Header'
import Hero from './components/Hero'
import Courses from './components/Courses'
import Footer from './components/Footer'
import { BrowserRouter, createBrowserRouter, Route, RouterProvider, Routes } from 'react-router-dom' ;
import Home from './pages/Home'
import im from "./assets/hero.png" ;
import CourseDetails from './pages/CourseDetails'
import About from './pages/About'
import NotFound from './pages/NotFound'
import CreateCourse from './pages/CreateCourse'
import CoursesLayout from './layouts/CoursesLayout'

function App() {
      const courses = [
          {
              id: 1,
              title: "React for Beginners",
              description: "Learn the basics of React and build interactive web applications.",
              duration: "4 weeks",
              status: "Available" ,
              image: im
  
          },
          {
              id: 2,
              title: "Advanced React",
              description: "Dive deeper into React and learn advanced concepts and patterns.",
              duration: "6 weeks",
              status: "Available" ,
              image: im
          },
          {
              id: 3,
              title: "Full-Stack Development with React",
              description: "Learn how to build full-stack applications using React and Node.js.",
              duration: "8 weeks",
              status: "Coming Soon" ,
              image: im
  
          },
      ];

  const routes = createBrowserRouter([
    {
      path: '/',
      element : <Home />
    },
    {
      path: '/courses',
      element : <Courses courses={courses} />
    } ,
    {
      path: '/courses/:id',
      element : <CourseDetails courses={courses} />
    }
  ]) ;

  

  return (
    <>
    <BrowserRouter>
     <Header />
       <Routes >
          <Route path='/' element={<Home />} />
          <Route path="/about" element={<About />}/>
          <Route path="*" element={<NotFound />}/>
          <Route path='/courses'  element={<CoursesLayout />}>
            <Route index element={<Courses />} />
            <Route path=':id' element={<CourseDetails courses={courses} />} />
            <Route path="add" element={<CreateCourse />}/>
          </Route>
       </Routes>
     <Footer />
     </BrowserRouter>
    </>
  )
}

export default App
