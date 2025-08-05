import React, { useState } from 'react'
import { movies } from './data.js'

const Movies = () => {
    const [movieList, setMovieList] = useState(movies)

    const filter = (cat) => {


        setMovieList(movies.filter(movie => movie.category === cat))

    }

    return (
        <>
            <div style={{ width: "1000px", margin: "auto" }} className='my-3'>
                <div className='mx-auto text-center'>
                    <button className="btn btn-outline-primary mx-3" onClick={() => setMovieList(movies)}>ALL</button>
                    <button className="btn btn-outline-secondary mx-3" onClick={() => filter("Action")}>Action</button>
                    <button className="btn btn-outline-success mx-3" onClick={() => filter("Thriller")}>Thriller</button>
                    <button className="btn btn-outline-danger mx-3" onClick={() => filter("Animation")}>Animation</button>
                    <button className="btn btn-outline-warning" onClick={() => filter("Horror")}>Horror</button>
                    <button className="btn btn-outline-info mx-3" onClick={() => filter("Drama")}>Drama</button>
                    <button className="btn btn-outline-light mx-3" onClick={() => filter("Sci-Fi")}>Sci-Fi</button>
                </div>
            </div>

            <div style={{
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-around",
                alignItems: "center",
                padding: "2rem",
                textAlign: "center",
                marginTop: "1.5rem",
                width: "1200px",
                margin: "auto"
            }}>
                {movieList.map((data) => (
                    <div key={data.id} style={{ maxWidth: "230px" }}>
                        <div style={{ padding: "10px" }} className='hover-effect'>
                            <img
                                src={data.poster_path}
                                alt={data.title}
                                style={{ width: "210px", border: "1px solid yellow", borderRadius: "10px" }}
                            />
                        </div>
                        <h6>{data.title}</h6>
                        <p>{data.release_date}</p>
                    </div>
                ))}
            </div>
        </>
    )
}

export default Movies
