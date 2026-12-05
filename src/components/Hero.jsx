
import { useState } from "react";

function Hero() {
    const [darkMode, setDarkMode] = useState(true);
    console.log("darkMode", darkMode);
    console.log("setDarkMode", setDarkMode);


    const toggleTheme = () => {
        setDarkMode(!darkMode);
        // setDarkMode(false) darkMode = true     
        // setDarkMode(true) darkMode = false     
    };
    return (
        <div
            className={` h-screen w-full  ${darkMode
                ? "bg-gray-900 text-white "  /* if condition */
                : "bg-white text-black"  /* else condition */
                }`}>

            <button
                onClick={toggleTheme}
                className={`px-6 py-2 rounded-lg font-semibold ${darkMode
                    ? "bg-white text-black"    /* if condition */
                    : "bg-gray-900 text-white" /* else condition */
                    }`}
            >
                mode change
            </button>
        </div>

    );
}

export default Hero;
