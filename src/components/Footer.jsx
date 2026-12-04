

const Footer = ({ContactUs ,SocialMedia, ashish}) => {
    // console.log("   ashish", ashish);
    
  return (
    <div className="flex bg-gray-300 justify-evenly justify-items-end mb-4 h-40 items-center">
      
      <div className="text-center">
        <h1>Contact Us</h1>
        <p className="my-2">Phone:9359094888 </p>
        <p className="my-2">Email: </p>
        <p className="my-2">Address: </p>
      </div>
      <div className="text-center">
        <h1>Social Media</h1>
        <p className="my-2"> <a href={SocialMedia.facebook}  >Facebook</a></p>
        <p className="my-2">Twitter</p>
        <p className="my-2">Instagram</p>
      </div>
      <div className="text-center">
        <h1 >image</h1>
      <img src={ashish[0]} alt=" footer image 1" className="h-32 w-32 rounded-full cover "/>
      </div>
    </div>
  )
}

export default Footer
