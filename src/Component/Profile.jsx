import { useState } from "react"

const Profile = () => {

    const [like1, SetLike1] = useState("like")
    const [dislike1, SetDislike1] = useState("dislike")

    const styleDiv1 = {
        margin: '5px',
        marginBottom:'20px',
        padding:'5px',
        gap:'100px',
        textAlign: 'center',
        display:'flex'
    }
    const styleProfileImg = {
        margin: '5px',
        padding: '5px',
        height: '200px',
        borderRadius: '50%',
    }
    const styleBtn = {
        padding: '5px',
        margin: '5px',
        width: '70px'
    }
    const stylePara={
        border:'2px solid black',
        textAlign:'justify'
    }

    return (
        <>
            <div style={styleDiv1}>
                <div>
                    <img style={styleProfileImg} src="https://images.rawpixel.com/image_png_800/cHJpdmF0ZS9sci9pbWFnZXMvd2Vic2l0ZS8yMDIyLTA4L2pvYjEwMzQtZWxlbWVudC0wNi0zOTcucG5n.png" alt="" /> <br />
                    <button style={styleBtn}><i className="fa-regular fa-thumbs-up"></i>{like1}</button>
                    <button style={styleBtn}><i className="fa-regular fa-thumbs-down"></i>{dislike1}</button>
                </div>
                <div style={stylePara}>
                    <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam sed cum eaque sint voluptate autem cumque sit,
                        id inventore earum incidunt iure dolore officia natus aliquid enim rem accusamus ad eligendi quod consectetur in optio veritatis nisi. 
                        Tempora incidunt ipsam sequi fugiat vitae, voluptates praesentium possimus minima eligendi doloremque distinctio, fuga reiciendis dolorum id dolore aut? 
                        Officiis dolorum quidem sapiente doloribus deleniti quasi, aliquid tempore aspernatur facere enim quaerat vel soluta quae saepe molestias laboriosam, repudiandae minima at ullam nulla eaque. 
                        Eveniet nihil provident nobis ea repellendus saepe minus cupiditate impedit illo eaque, tempora sapiente perspiciatis perferendis, consectetur rerum explicabo.
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Totam sed cum eaque sint voluptate autem cumque sit,
                        id inventore earum incidunt iure dolore officia natus aliquid enim rem accusamus ad eligendi quod consectetur in optio veritatis nisi. 
                        Tempora incidunt ipsam sequi fugiat vitae, voluptates praesentium possimus minima eligendi doloremque distinctio, fuga reiciendis dolorum id dolore aut? 
                        Officiis dolorum quidem sapiente doloribus deleniti quasi, aliquid tempore aspernatur facere enim quaerat vel soluta quae saepe molestias laboriosam, repudiandae minima at ullam nulla eaque. 
                        Eveniet nihil provident nobis ea repellendus saepe minus cupiditate impedit illo eaque, tempora sapiente perspiciatis perferendis, consectetur rerum explicabo.
                    </p>
                </div>
            </div>
        </>
    )
}
export default Profile