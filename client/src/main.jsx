import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

import App from "./App.jsx";

import "./styles/global.css";

// 🌍 Configuration de la traduction
import "./i18n/index.js";

// 🌙 Gestion du Dark Mode
import { ThemeProvider } from "./context/ThemeContext.jsx";


ReactDOM.createRoot(
    document.getElementById("root")
).render(

    <React.StrictMode>

        <BrowserRouter>

            <ThemeProvider>

                <App />

            </ThemeProvider>

        </BrowserRouter>

    </React.StrictMode>

);

