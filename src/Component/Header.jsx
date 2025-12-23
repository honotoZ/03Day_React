const Header=()=>{
    
    const Imgstyle={
        // color:'#f7797d',
        color:"#ffa700",
        textAlign:'center',
        paddingTop:'130px',
        fontFamily:'sans-serif',
        fontSize:'70px',
        width:'50%',
        margin:'0 25%',
        height:'800px'
    }
    return(
        <>
            <div className="imgHeader">
                <h1 style={Imgstyle}>Unlimited movies, TV shows and more</h1>
            </div>
        </>
    )
}
export default Header