import React, { useState } from 'react'

const ResultUrl = ({ url }) => {
    const [copiado, setCopiado] = useState(false)

    const copiar = () => {
        navigator.clipboard.writeText(url)
        setCopiado(true)

        setTimeout(() => {
            setCopiado(false)
        }, 2000)
    }

    return (
        <div className='flex items-center gap-2 bg-white p-4 rounded-lg  w-full max-w-2xl mt-4'>
            
            <input
                type="text"
                value={url}
                readOnly
                className='flex-1 bg-gray-100 px-4 h-12 rounded-lg outline-none'
            />

            <button
                onClick={copiar}
                className=' bg-gradient-to-b from-cyan-400 to-blue-500 text-white px-4 h-12 rounded-lg whitespace-nowrap hover:opacity-90'
            >
                {copiado ? "Copiado!" : "Copiar"}
            </button>
        </div>
    )
}

export default ResultUrl