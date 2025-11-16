
import React from 'react';

export default function VideoPlayer({src}){
 return(
  <div style={{marginBottom:20}}>
    <video controls style={{width:"100%",borderRadius:10}}>
      <source src={src} type="video/mp4"/>
    </video>
  </div>
 );
}
