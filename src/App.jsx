
import { useState } from 'react';
import Footer from './components/Footer'
import Header from './components/Header'
// import Hero from './components/Hero'
import { MdLightMode, MdOutlineLightMode } from "react-icons/md";
import { CiLight } from "react-icons/ci";

const App = () => {
  const [darkMode, setDarkMode] = useState(true);
  console.log("darkMode", darkMode);
  console.log("setDarkMode", setDarkMode);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
    // setDarkMode(false) darkMode = true     
    // setDarkMode(true) darkMode = false     
  };
  let data = ["https://plus.unsplash.com/premium_photo-1795499001866-512e70063cf1?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"

  ]
  return (

    <div
      className={` h-screen w-full  ${darkMode
        ? "bg-gray-900 text-white "  /* if condition */
        : "bg-white text-black"  /* else condition */
        }`}>

      <button
        onClick={toggleTheme}
        className={`px-6 py-2 rounded-lg font-semibold ${darkMode
          ? `bg-white text-black  `  /* if condition */
          : `bg-gray-900 text-white   `/* else condition */
          }`}
      >
     {   darkMode ? <CiLight /> : <MdOutlineLightMode /> }
      </button>

      <div className=" h-screen ">


        <Header />
        {/* <Hero/> */}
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
    </div>

  )
}

export default App
