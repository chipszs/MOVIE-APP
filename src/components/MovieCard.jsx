
import '../css/MovieCard.css'

function MovieCard(){
    return(
        <div className="MovieCard">
            <div className="poster">
                <img src="https://placehold.co/250x250" alt="" />
            </div>
            <div className="movie-info">
                <h3 className="title">Title</h3>
                <p className="release-date">2025</p>
            </div>
        </div>
    )
}

export default MovieCard