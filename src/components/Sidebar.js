
import React from 'react';
import { Link } from 'react-router-dom';

export default function Sidebar(){
 return(
   <div className="sidebar">
     <h2>BlackPhone</h2>
     <div style={{marginTop:20}}>
       <Link to="/">Home</Link><br/><br/>
       <Link to="/search">Search</Link>
     </div>
   </div>
 );
}
