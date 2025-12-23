import { useState } from "react";
import { AiOutlineLike, AiOutlineDislike } from "react-icons/ai";

const MovieCard = ({ movieposter,
    moviename, rating, summary }) => {
    const [count, setCount] = useState(0)
    const [count2, setCount2] = useState(0)
    const [flag, setFlag] = useState(false)
    // const [show, setShow] = useState(false)

    const styleCard = {
        // border:'2px solid black',
        height: '450px',
        width: '250px',
    }
    const styleImg = {
        height: '300px',
        width: '100%',
    }
    const pStyle = {
        // border:'2px solid black',
        padding: '5px',
        fontSize: '15px',
        textAlign: 'justify',
        height:'60px',
        overflow:'scroll',
        display: flag ? 'block' : 'none'
    }
    const ratingStyle = {
        fontSize: '15px',
        color: rating <= 8 ? 'red' : 'green',
    }
    const movieName = {
        // border:'1px solid black',
        fontSize: '17px'
    }
    const btn = {
        // border:'1px solid black',

    }
    const likeFunction = () => {
        setCount(count + 1)
    }
    const dislikeFunction = () => {
        setCount2(count2 + 1)
    }
    const toggle = () => {
        setFlag(!flag)
    }
    // const newToggle = () => {
    //     setShow(!show)
    // }


    return (
        <>
            <div style={styleCard}>
                <img style={styleImg} src={movieposter} alt="" />
                <h1 style={movieName}>{moviename}</h1>
                <h5 style={ratingStyle}>{rating}</h5>
                <div style={btn}>
                    <button onClick={likeFunction}><AiOutlineLike /> {count}</button>&nbsp;
                    <button onClick={dislikeFunction}><AiOutlineDislike /> {count2}</button>&nbsp;
                    <button onClick={toggle}>Toggle</button>
                </div>
                <p style={pStyle}>{summary}</p>
                {/* <button onClick={newToggle}>newToggle</button>
                        {
                            show&&<p>{summary}</p>
                        } */}
            </div>
        </>
    )
}
export default MovieCard