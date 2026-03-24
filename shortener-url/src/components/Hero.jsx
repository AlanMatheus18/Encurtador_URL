import React from 'react'
import InputUrl from './InputUrl'
import Btn from './Btn'
import Result from './Result'
const Hero = () => {
    return (
        <>
            <section className='flex flex-col items-center text-center mt-20 px-4'>
                <h1 className='text-4xl font-bold text-white mb-4'>
                    Encurte seus links de forma rápida e fácil
                </h1>
                <hr className="w-[80%] max-w-4xl h-0.5 border-0 bg-gradient-to-r from-transparent via-white/50 to-transparent mb-6" />                <p className='text-2xl font-semibold text-white/90 mb-8'>
                    Cole sua URL longa abaixo para encurtar
                </p>

                <div className='flex flex-col bg-white p-6 rounded-lg shadow-lg w-full max-w-2xl'>
                    <div className=" flex gap-2">
                        <InputUrl/>
                        <Btn texto="Encurtar URL"/>
                    </div>
                    <Result url="https://encurta.ai/abc123" />
                </div>
            </section>

        </>
    )
}

export default Hero