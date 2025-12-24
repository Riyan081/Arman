"use client"
import React from 'react'
import gsap from "gsap";
import _ScrollTrigger, { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
gsap.registerPlugin(ScrollTrigger);


const BottomText = () => {
      useGSAP(()=>{
        gsap.from(".upper",{
          y:100,
          opacity:0,
          duration:0.7,
          ease:"ease",
          stagger:0.2,
          
        })
      },[])

  return (
    <div className="flex justify-between w-full items-center ">
          <h1 className="upper font-cool  text-8xl font-extrabold">Arman</h1>
          <h1 className="upper text-8xl font-extrabold">ARMAN</h1>
           </div>
        
     
  )
}

export default BottomText