import express from "express";

const server = express()

server.get("/", (req, res) => {
    // res.end("Hello, this is express server");
    res.send("Hello, this is express server");
    
});

server.get("/users", (req, res) => {
    res.json({name: "arvind", age: 23})
})

server.listen(8000 , () => {
    console.log("server is running on port", 8000);
    
});