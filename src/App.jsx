
import Footer from './components/Footer'
import Header from './components/Header'


const App = () => {
 let data= ["https://plus.unsplash.com/premium_photo-1795499001866-512e70063cf1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

 ]
  return (
    <div className=" h-screen ">


<Header/>

      <Footer
        ContactUs={{
          phone: "123-456-7890",
          email: "example@example.com"
        }}
        SocialMedia={{
          facebook: "https://www.facebook.com",
          twitter: "https://www.twitter.com",
          instagram: "https://www.instagram.com"
        }}

        ashish={data}


      />

    </div>
  )
}

export default App
