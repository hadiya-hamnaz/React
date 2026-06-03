import "./hello.css"
import image from "../assets/hero.png"

function Hello (){

    const Biostyle ={
        color:"blue",
        fontSize:"20px"
    }

    const name="hafsa";
    const study="bca";

    
    return(
     <>

     <img src="https://store.storeimages.cdn-apple.com/1/as-images.apple.com/is/store-card-40-macbook-neo-202603?wid=800&hei=1000&fmt=jpeg&qlt=90&.v=MjhMcWJ2MGZwbXEwdnBkcUN6ZnhyMENkWWUxVnpsancwa2o0MWNIbE5maHFTRjNxbmh1UnU2R29ibGdpZUFXcy85S3R4M0M3WGhIQVNOK3lBdUI5K1FXa3hqWStLWVR2OTJXWDRleXhWMk1OZnVPWGRXSForVW95dWNpSkZQMzM" alt="" />
       <img src={image} alt="img" />
        <h1 style={{ backgroundColor:"green",colour:"white",fontSize:"16px"}}>my name is {name}</h1>
        <h2 style={Biostyle}>cource is {study}</h2>
       <p className="bio"> Lorem, ipsum dolor sit amet consectetur adipisicing elit. Natus quas ipsam dignissimos porro aut, saepe consequatur dicta eius perspiciatis eum dolorum unde numquam quo quidem voluptatum accusantium recusandae nobis fuga!</p>
        </>

    )
}
 
export default Hello