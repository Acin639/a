
import React, {useState} from 'react';
import { Link } from 'react-router-dom';

export default function SearchPage(){
 const [q,setQ]=useState("");
 const [res,setRes]=useState([]);

 const API_KEY = "f43ec82a5f24fe6190891894b7436c7a"; // replace

 const search=()=>{
   fetch(`https://api.themoviedb.org/3/search/movie?api_key=${API_KEY}&query=${q}`)
   .then(r=>r.json()).then(d=>setRes(d.results||[]));
 };

 return(
  <div className="main">
    <h1>Search</h1>
    <input value={q} onChange={e=>setQ(e.target.value)} style={{padding:8,width:"70%"}}/>
    <button onClick={search} style={{padding:8,marginLeft:10}}>Go</button>

    <div className="grid" style={{marginTop:20}}>
      {res.map(m=>(
        <Link key={m.id} to={"/movie/"+m.id}>
         <div className="card">
           <img className="poster" src={"https://image.tmdb.org/t/p/w300"+m.poster_path}/>
           <div>{m.title}</div>
         </div>
        </Link>
      ))}
    </div>
  </div>
 );
}
