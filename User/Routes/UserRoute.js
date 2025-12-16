const userController = require("../Controller/UserController");
const express = require("express");

//Route
const routes = express.Router();

/*
app.get("/user", getAllUser);
app.get("/user/:id", getUser);
app.post("/user", createUser);
app.put("/user/:id", updateUser);
app.delete("/user/:id", deleteUser);
*/

routes.route("/").get(userController.getAllUser).post(userController.createUser);
routes.route("/:id").put(userController.updateUser).get(userController.getUser).delete(userController.deleteUser);

module.exports = routes;