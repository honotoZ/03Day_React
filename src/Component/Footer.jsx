
const Footer=()=>{

    const footer={
        backgroundColor:'rgb(1,1,54)',
        height:'400px',
        color:'white',
        marginTop:'30px',
        padding:'30px'
    }
    const styleFooter={
        display:'flex',
        justifyContent:'space-around',
        marginTop:'30px',
    }

    const listFooter={
        listStyleType:'none',
    }
    const footerHead={
        display:'flex',
        justifyContent:'space-around',
        // border:'1px solid white',
    }
    const styleH2={
        width:'30%',
        fontSize:'25px',
        textAlign:'center',
        // border:'2px solid red',
    }
    // const fontFooter={
    //     display:'flex',
    //     width:'50%',
    //     // border:'2px solid red',
    // }

    return(
        <>
            <div style={footer}>
                <div style={footerHead}>
                    <div style={styleH2}>
                        <h2>Footer</h2>
                    </div>
                    {/* <div style={fontFooter}>
                        <div><FaFacebook /></div>        
                        <div><FaInstagram /></div>
                        <div><FaTwitter /></div>
                        <div><FaLinkedin /></div>
                    </div> */}
                </div>
                
                <div style={styleFooter}>
                    <div>
                        <h4>Resources</h4>
                        <ul style={listFooter}>
                            <li>Application</li>
                            <li>Documentation</li>
                            <li>Systems</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Pricing</h4>
                        <ul style={listFooter}>
                            <li>Overview</li>
                            <li>Premium plans</li>
                            <li>Affiliate program</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Company</h4>
                        <ul style={listFooter}>
                            <li>About Us</li>
                            <li>Blog</li>
                            <li>Partnerships</li>
                        </ul>
                    </div>
                    <div>
                        <h4>Social</h4>
                        <ul style={listFooter}>
                            <li>Facebook</li>
                            <li>Twitter</li>
                            <li>Instagram</li>
                        </ul>
                    </div>
                </div>
            </div>
        </>
    )
}
export default Footer