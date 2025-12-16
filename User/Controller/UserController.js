const fs = require("fs");

const jsonData = JSON.parse(fs.readFileSync("./data.json", "utf-8"));

//CRUD operations
//C - Create - Post
//R - Read - Get
//U - Update - Put/Patch
//D - Delete - Delete

exports.getAllUser = (req,res) => {
    res.status(200).json({
        status: "Success",
        length: jsonData.length,
        timeHitOfHit: req.requestTimeOfHit,
        msg: req.message,
        data: jsonData
    });
}

exports.getUser =  (req, res) => {
    const id = req.params.id;
    const user = jsonData.find((user) => user.id === Number(id));
    if (!user) {
        res.status(404).json({
            status: "Not Found",
            message: "No user found with this id"
        })
    }
    res.status(200).json({
        status: "Success",
        data: user
    });
}

exports.createUser = (req, res) => {
    const id = jsonData.length;
    const user = Object.assign({id: id}, req.body);
    jsonData.push(user);
    fs.writeFile("./data.json", JSON.stringify(jsonData), (err) => {
        if (err) {
            res.status(400).json({
                status: "Failed to write to file"
            });
        }
        res.status(200).json({
            status: "Success",
            data: req.body
        });
    });
    console.log(req.body);
}

exports.updateUser = (req, res) => {
    const id = req.params.id;
    const user = jsonData.find((user) => user.id === Number(id));
    if (!user) {
        res.status(404).json({
            status: "Not Found",
            message: "User not found with this id"
        });
    }

    res.status(200).json({
        status: "Success",
        data: user
    });
}

exports.deleteUser = (req, res) => {
    const id = req.params.id;
    const user = jsonData.find((user) => user.id === Number(id));
    if (!user) {
        res.status(404).json({
            status: "Not Found",
            message: "No user is found with this id"
        });
    }

    res.status(200).json({
        status: "Success",
        data: user
    })
}