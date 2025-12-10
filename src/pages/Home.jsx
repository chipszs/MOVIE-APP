
import '../css/Home.css'
import MovieCard from '../components/MovieCard'
import { getPopularMovies } from '../servcies/api'
import { useState, useEffect} from 'react'

function Home(){

    const [searchQuery, setSearchQuery] = useState("");


    const handleSearch = (e)=>{
        e.preventDefault();
        setSearchQuery("")
        alert("searching")
    }

    return(
        <div className="home">
            <form onSubmit={handleSearch} className='search'>
                <input value={searchQuery} onChange={(e)=> setSearchQuery(e.target.value)} className='search-bar' type="text" />
                <button className='search-button' type="submit">Search</button>
            </form>

            <div className="movies-grid">
                
            </div>
        </div>
    )
}

export default Home