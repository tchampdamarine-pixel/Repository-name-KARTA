import { createContext, useContext, useEffect, useState } from "react";


const ThemeContext = createContext();


export function ThemeProvider({ children }) {

    const [darkMode, setDarkMode] = useState(() => {

        const savedTheme =
            localStorage.getItem("theme");

        return savedTheme === "dark";

    });


    useEffect(() => {

        if (darkMode) {

            document.body.classList.add("dark-mode");

            localStorage.setItem(
                "theme",
                "dark"
            );

        } else {

            document.body.classList.remove(
                "dark-mode"
            );

            localStorage.setItem(
                "theme",
                "light"
            );

        }

    }, [darkMode]);


    const toggleDarkMode = () => {

        setDarkMode((previous) => !previous);

    };


    return (

        <ThemeContext.Provider
            value={{
                darkMode,
                toggleDarkMode
            }}
        >

            {children}

        </ThemeContext.Provider>

    );

}


export function useTheme() {

    return useContext(ThemeContext);

}