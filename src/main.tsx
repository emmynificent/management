// import { createRoot } from "react-dom/client";
// import App from "./App.tsx"; 
// import "./index.css";
// import { AuthProvider } from "@/contexts/AuthContext.tsx";
// import React from "react";
// import { BrowserRouter } from "react-router-dom";

// createRoot(document.getElementById("root")!).render(
//     <React.StrictMode>
//         <BrowserRouter>
//             <AuthProvider>
//                 <App />
//             </AuthProvider>
            
//         </BrowserRouter>
//     </React.StrictMode>
// );
import { createRoot } from "react-dom/client";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext.tsx";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(
    <React.StrictMode>
        <BrowserRouter>
            <AuthProvider>
                <App />
            </AuthProvider>
        </BrowserRouter>
    </React.StrictMode>
);