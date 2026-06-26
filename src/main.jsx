import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";

import App from "./App";
import { ApexProvider } from "./context/ApexContext";

import "./index.css";
import "./styles/glass.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>

      <ApexProvider>

        <App />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3000,
            style: {
              background: "rgba(30,41,59,0.9)",
              color: "#ffffff",
              border: "1px solid rgba(255,255,255,0.15)",
              borderRadius: "18px",
              backdropFilter: "blur(20px)",
            },
          }}
        />

      </ApexProvider>

    </BrowserRouter>
  </React.StrictMode>
);