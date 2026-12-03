import React from 'react'
import Footer from './components/Footer' 
 

const App = () => {
  return (
    <div className=" h-screen ">
   
    <Footer 
    ContactUs={{ phone: "123-456-7890" ,email:"example@example.com" }} 
    SocialMedia={{ facebook: "https://www.facebook.com", 
    twitter: "https://www.twitter.com",
     instagram: "https://www.instagram.com" }}
     
     
     />
    </div>
  )
}     

export default App
