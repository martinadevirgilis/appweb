import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import MoviePage from './pages/MoviePage';
import About from './pages/About';
import NotFound from './pages/NotFound';
import MovieDetails from './pages/MovieDetails';
import ProfilePage from './pages/ProfilePage';
import MyListsPage from './pages/MyListsPage';
import Logo from './assets/images/logo.png';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import { MovieListsProvider } from './context/MovieListsContext';

function App() {

  const nav = [
    {url: "/", text:"HOME"},
    {url: "/movies", text:"MOVIES"},
    {url: "/my-lists", text:"MY LISTS"},
    {url: "/about", text:"ABOUT"}
  ];

  return (
    <BrowserRouter>
    <MovieListsProvider>
    <Layout 
      footerCourseLink="https://www.unimib.it/"
      navItems={nav} 
      logo={Logo}
    >
       
       <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<About />} />
        
        <Route path="/movies" element={<MoviePage />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        
        <Route 
          path="/my-lists" 
          element={
            <ProtectedRoute>
              <MyListsPage />
            </ProtectedRoute>
          }
        />
        
        <Route 
          path="/profile" 
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<NotFound />} />
      </Routes>
    
    </Layout>
    </MovieListsProvider>
    </BrowserRouter>
  );
}

export default App;