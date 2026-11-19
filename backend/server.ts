//Backend server for Thrift happenes online shop
//Import
import express, {type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";

//Constants Variables
const server: Express = express();
const port: Number = 3000;
const {MONGO_URI} = process.env;

//Middleware
server.use(express.urlencoded({extended: true}));
server.use(express.json());
server.use(cors());

//Connect to DB and start the server
if(!MONGO_URI){
    throw new Error("Mongo URI is not found in .env file")
}
mongoose
    .connect(MONGO_URI)
    .then(() => server.listen(port, () => {
        console.log(`Connected to DB \nServer Is listening on port ${port}`)
        console.log("Database:", mongoose.connection.name, "| Collection:", ClothesItem.collection.name)
    }),
    )
.catch((error) => console.log(error));

//Routes
server.get("/", (request, response) => {
    response.send("Server is Live");
})

//GET data API route
server.get("/data", async (request, response) => {
    try{
        const data = await ClothesItem.find();
        response.status(200).send(data);
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})