import React from 'react'

const Navbar = () => {
    return (
        <nav className='bg-slate-800 flex justify-around items-center h-13 text-white '>
            <div className="logo font-bold text-xl">
                <span className='text-green-500'>&lt;</span>
                <span>Pass</span>
                <span className='text-green-500'>OP/&gt;</span>

            </div>
            <div className="github">
                <button className='cursor-pointer bg-green-600 rounded-2xl px-1.5 hover:ring-white hover:ring-1'>
                    <img className='w-9 invert inline' src="icons/github.svg" alt="" />
                    <span className='px-1.5'>GitHub</span>
                </button>
            </div>
        </nav>

    )
}

export default Navbar
