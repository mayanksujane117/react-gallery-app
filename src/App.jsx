import React, { useState } from 'react'
import axios from 'axios'
function App() {

  const [userData,setuserData] = useState([])
  const getData = async() =>{

    const response = await axios.get('https://picsum.photos/v2/list?page=3&limit=50')
    setuserData(response.data)
    console.log(response.data)
  }
  let printUserData = 'no user Avaiable'

  if(userData.length > 0){
    printUserData = userData.map(function(elem, idx){

      return<div kry={idx} >
        <a href={elem.url} >
        <div className='h-40 w-44 overflow-hidden rounded-2xl object-cover bg-white '>
        <img className='h-full w-full' src={elem.download_url} alt="" />
      </div>
      <h2>{elem.author}</h2>
      </a>
      </div>
        
    })
  }
  return (
    <div className='bg-black h-screen  text-white '>
      <button
        onClick={getData}
        className='bg-green-600 active:scale-90 text-white m-4 px-5 py-2'>
        getdata
      </button>
      <div className='flex flex-wrap gap-4'>
        {printUserData}
      </div>
    </div>
  )
}

export default App
