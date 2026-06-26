import express from "express";

const app = express()

app.get("/", (req, res) => {
    console.log("Request found at '/'");
    
    res.json({
        message: "I am server."
    })
})

app.get("/test", (req, res) => {
    console.log("Request found at test route");
    
    res.json({
        message: "I am test route."
    })
})

app.get("/health", (req, res) => {
    console.log("health route is working");
    
    res.json({
        message: "I am health route."
    })
})

export default app;