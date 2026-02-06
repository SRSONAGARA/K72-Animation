import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const HomeBottom = () => {

    return (
        <div className='font-[font2] flex flex-col items-center justify-center gap-2 '>
         <div className='w-full flex justify-end'>
               <p className='lg:w-[20vw] w-64 lg:right-20 right-0 pb-6 font-[font1] lg:text-sm text-xs lg:leading-relaxed leading-tight'>
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; K72 est une agence qui pense chaque action pour nourrir la marque. Demain, dans 5 mois et dans 5 ans. On cherche la friction qui crée l’étincelle pour générer de l’émotion. Pour assurer une relation honnête, on est sans filtre, on dit ce qui doit être dit, on fait ce qui doit être fait.</p>
         </div>
           <div className='flex gap-4'>
             <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] items-center px-2 pt-2 lg:px-8 border-white rounded-full uppercase leading-none'>
                <Link className='flex items-center justify-center leading-none text-[6vw]' to='/projects'>Projects</Link>
            </div>
            <div className='lg:border-3 border-2 hover:border-[#D3FD50] hover:text-[#D3FD50] items-center px-2 pt-2 lg:px-8 border-white rounded-full uppercase leading-none'>
                <Link className='flex items-center justify-center leading-none text-[6vw]' to='/agence'>agence</Link>
            </div>
           </div>
        </div>
    )
}

export default HomeBottom