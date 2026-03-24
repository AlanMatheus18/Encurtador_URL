import React from 'react'

const Btn = ({texto}) => {
    return (
        <>
            <button className='text-amber-50  bg-gradient-to-b from-cyan-400 to-blue-500 hover:shadow-xl rounded-xl h-12 px-4 whitespace-nowrap'>
                {texto}
            </button>
        </>
    )
}

export default Btn