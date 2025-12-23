import { FcHome,FcAbout,FcGallery,FcContacts,FcBiotech } from "react-icons/fc";

const Navbar=()=>{
    
    return(
        <>
            <div className="navbar">
                <div className="brandLogo"><FcBiotech className="icon"/>CodingIsFun</div>
                    <div className="navItems">
                        <div className="items"><FcHome className="icon"/>Home</div>
                        <div className="items"><FcAbout className="icon"/>About</div>
                        <div className="items"><FcGallery className="icon"/>Gallery</div>
                        <div className="items"><FcContacts className="icon"/>Contact Us</div>
                    </div>
            </div>
        </>
    )
}
export default Navbar