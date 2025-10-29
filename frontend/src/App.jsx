import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useEffect } from 'react';

function App() {

  const[comments, setcomments] = useState([]);
  const[addcomments, setaddpomments] = useState('');
  let val = null;


  useEffect(()=>{
    fetch('https://jsonplaceholder.typicode.com/comments')
    .then((res)=>res.json())
    .then((data)=>{
      setcomments(data)
      console.log(data);
  })
    
  },[])

  const Jokecom = async () => {
    const res = await fetch('https://jsonplaceholder.typicode.com/comments');
    const data = await res.json();
   setcomments(data.jk);
   val = true;

  }
  return (
    <>
    {comments.map((rec)=>(
      <li key={rec.id}>
        <p>name: {rec.name}</p>
        <p>username:{rec.username}</p>
        <p>email:{rec.email}</p>
        <br></br>
      </li>
    ))}

    </>
  )
}

export default App;
