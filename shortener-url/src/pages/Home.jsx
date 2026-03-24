import React from 'react'
import Header from '../components/Header'
import Hero from '../components/Hero'
const Home = () => {
    return (
        <>
            <div className="bg-[url('https://i.imgur.com/LyhJNd9.png')] bg-cover bg-center min-h-screen">
                <Header />
                <main>
                    <Hero />
                </main >
                <footer>
                    
                </footer>
            </div>
        </>
    )
}

export default Home