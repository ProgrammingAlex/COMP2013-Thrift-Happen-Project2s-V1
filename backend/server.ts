//Backend server for Thrift happenes online shop
//Import
import express, {response, type Express} from "express";
import mongoose from "mongoose";
import cors from "cors";
import "dotenv/config";
import ClothesItem from "./models/clothesItem";
import { request } from "node:http";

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

//POST route to add a clothing item to the database
server.post("/data", async(request, response) => {
    const{
        id, 
        name, 
        image, 
        fit, 
        category, 
        size, 
        color, 
        description, 
        price, 
        quantity, 
        itemQuantity,
    } = request.body;
    const newArticle = new ClothesItem({
        id, 
        name, 
        image, 
        fit, 
        category, 
        size, 
        color, 
        description, 
        price, 
        quantity, 
        itemQuantity,
    });
    try{
        await newArticle.save();
        response
            .status(201)
            .send({
                message: `The new item with id ${id} has been added successfully`
            })
    } catch (error) {
        console.log(error);
        response.status(500).send(error);
    }
})


//Delete route to delete one clothes article by id
server.delete("/data/:id", async (request, response) => {
    // because params will conver the id to a string, we have to reconvert it to a number
    // to abide by the model schema
    const id = Number(request.params.id);
    try{
        await ClothesItem.findOneAndDelete({ id });
        response.status(201).send({message: `Item with id ${id} has been successfully deleted`});
    } catch(error){
        console.log(error);
        response.status(500).send(error);
    }
});


//Patch route to edit one clothes article by id
server.patch("/data/:id", async (request, response) => {
    const id = Number(request.params.id);
    const clothesArticle = request.body;
    try{
        await ClothesItem.findOneAndUpdate({ id }, {...clothesArticle})
        response.status(201).send({message: `Item with id ${id} has been successfully edited`});
    }catch(error){
        console.log(error);
        response.status(500).send(error);
    }
})