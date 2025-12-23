import MovieCard from "./MovieCard";

const AllMovieCard=({movie})=>{
    
    const movieCard={
        display:'flex',
        flexWrap:'wrap',
        gap:'5px',
        textAlign:'center',
        justifyContent:'space-evenly',
    }

    return(
        <>
            <div style={movieCard}>
                {
                    movie.map((element)=><MovieCard
                    movieposter={element.movieposter}
                    moviename={element.moviename}
                    rating={element.rating}
                    summary={element.summary}
                    />)
                }
            </div>
        </>
    )
}
export default AllMovieCard