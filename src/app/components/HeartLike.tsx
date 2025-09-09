'use client'
import { useState } from 'react'
import'./heartLike.css'

export default function heartLike ( {initialcount = 0}: { initialcount?: number }){ 
    const [count,setCount] =useState(initialcount);

    function contLike(){
        setCount(count + 1)
    }
    return(
        <button className = 'likeBubble'onClick={contLike} >
        <span> 🤍 </span>
        <span className='counter'> {count} </span>
        </button>
    );
}