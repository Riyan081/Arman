import Footer from '@/components/Home/Footer'
import WorkPortfolio from '@/components/Work/WorkPortfolio'
import React from 'react'

const page = () => {
  return (
    <div className=" bg-[#EDF1E8] text-black font-sans p-0">
    <WorkPortfolio/>
    <Footer/>
    </div>
  )
}

export default page