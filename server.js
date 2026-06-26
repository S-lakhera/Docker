import dotenv from "dotenv";
dotenv.config();
import app from './src/app.js'

let port = process.env.PORT;

async function startServer() {
    app.listen(port,() => {
        console.log("Server is listening at",port);
    })
}

startServer()