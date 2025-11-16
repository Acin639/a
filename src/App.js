
import React from 'react';
import { Routes,Route } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import SearchPage from './components/SearchPage';
import MoviePage from './components/MoviePage';

export default function App(){
 return(
  <div className="container">
    <Sidebar/>
    <Routes>
      <Route path="/" element={<MoviePage/>}/>
      <Route path="/search" element={<SearchPage/>}/>
      <Route path="/movie/:id" element={<MoviePage/>}/>
    </Routes>
  </div>
 );
}
