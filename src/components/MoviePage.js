
import React,{useEffect,useState} from 'react';
import { useParams } from 'react-router-dom';
import VideoPlayer from './VideoPlayer';
import Suggestions from './Suggestions';

export default function MoviePage(){
 const {id}=useParams();
 const [movie,setMovie]=useState(null);
 const [similar,setSimilar]=useState([]);
 const API_KEY="f43ec82a5f24fe6190891894b7436c7a"; // replace

 useEffect(()=>{
   fetch(`https://api.themoviedb.org/3/movie/${id}?api_key=${API_KEY}`)
    .then(r=>r.json()).then(d=>setMovie(d));

   fetch(`https://api.themoviedb.org/3/movie/${id}/similar?api_key=${API_KEY}`)
    .then(r=>r.json()).then(d=>setSimilar(d.results||[]));
 },[id]);

 if(!movie) return <div className="main">Loading...</div>;

 return(
  <div className="main">
    <h1>{movie.title}</h1>

    <VideoPlayer src="https://samplelib.com/lib/preview/mp4/sample-5s.mp4"/>

    <p>{movie.overview}</p>

    <Suggestions list={similar}/>
  </div>
 );
}
