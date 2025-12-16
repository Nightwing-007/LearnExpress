const express = require("express");
const app = express();
const fs = require("fs");
app.use(express.json());

const jsonData = JSON.parse(fs.readFileSync("./Restaurant.json", "utf-8"));

const getAllRestaurants = (req, res) => {
    res.status(200).json({
        status: "Success",
        length: jsonData.length,
        data: jsonData
    });
}

const getRestaurant = (req,res) => {
    const id = req.params.id;

    const allItems = jsonData.flatMap(category => category.card.card.itemCards);
    const rest = allItems.find((item) => item.card.info.id === id);

    if(!rest){
        return res.status(404).json({
            status: "Not Found",
            message : "Enter valid title and id"
        });
    }

    return res.status(200).json({
        status: "Success",
        data : rest
    });
}

const createRestaurant = (req,res) => {
    const rest = Object.assign(req.body);
    jsonData.push(rest);
    fs.writeFile("./Restaurant.json", JSON.stringify(jsonData), (err) => {
        if(err){
            res.status(400).json({
                status: "Failed to write"
            });
        }

        res.status(200).json({
            status: "Success",
            data : req.body
        });
    });
}

app.get("/restaurant", getAllRestaurants);

app.get("/restaurant/:id", getRestaurant);

app.post("/restaurant", createRestaurant);

app.listen(8000, () => {
    console.log("Server started successfully");
});