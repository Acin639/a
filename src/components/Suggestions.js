
import React from 'react';

export default function Suggestions({list}){
 return(
  <div>
    <h3>More Like This</h3>
    <div className="grid">
      {list.map(m=>(
        <div className="card" key={m.id}>
          <img className="poster" src={"https://image.tmdb.org/t/p/w300"+m.poster_path}/>
          <div>{m.title}</div>
        </div>
      ))}
    </div>
  </div>
 );
}
