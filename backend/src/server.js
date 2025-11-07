import express from "express";
import dotenv from "dotenv";
import cors from 'cors';
import path from "path";

import notesRoutes from "./routes/notesRoutes.js";
import { connectDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5001;
const __dirname = path.resolve();

// Endpoint: An endpoint is a combination of a URL + HTTP method that lets the client interact with a specific resource.
 
// This should be added before
// CORS = Cross-Origin Resource Sharing

// It’s a browser security mechanism that controls whether a web page (frontend) is allowed to request resources (like API data) from a different origin (backend).
// one of the most important in connecting your React frontend and Express backend.
//ONly needed in development

if(process.env.NODE_ENV !== "production") {
    app.use(
        cors({
            origin: "http://localhost:5173",
        })
    );
}
// Middleware
app.use(express.json()); // this middleware will parse JSON bodies: req.body

app.use(rateLimiter);
// This should be added before routes


// our simple custom middleware
// app.use((req, res, next) => {
//     console.log(`Req method is ${req.method} & Req URL is ${req.url}`);
//     next();
// })

app.use("/api/notes", notesRoutes);

// Only do this when it is under production
if(process.env.NODE_ENV === "production") {
    app.use(express.static(path.join(__dirname, "../frontend/dist")));

    app.get("*", (req, res) => {
        res.sendFile(path.join(__dirname,"../frontend", "dist", "index.html"))
    });
}

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log("Server started on PORT: ", PORT);
    });
});

// First connect the DB then start the server

