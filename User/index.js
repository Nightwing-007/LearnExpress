const express = require("express");
const app = express();
const userRouter = require("./Routes/UserRoute");

app.use(express.json());

app.use((req, res, next) => {
    const now = new Date();
    req.requestTimeOfHit = now.toLocaleString();
    next();
});

app.use((req, res, next) => {
    req.message = "hi";
    next();
});

app.use("/user", userRouter);

const PORT_NO = 9000;
app.listen(PORT_NO, () => {
    console.log("Server started successfully");
});