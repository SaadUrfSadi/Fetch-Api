import { useState, useEffect } from 'react'
import { getPost } from './api'
import './App.css';
import PostCard from './Components/PostCard';

function App() {
  const [data, setData] = useState(null);

  useEffect(()=>{
       getPost().then(posts=> setData(posts))
  },[])

  return (
    <>
       {
        data ? data.map((e)=> <PostCard title={e.title} body={e.body}/>) : <p>No data</p>
       }
    </>
  )
}

export default App
