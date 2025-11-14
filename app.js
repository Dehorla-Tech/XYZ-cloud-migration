// import { log, timeStamp } from "console";
import express from "express";
const app = express();

app.get("/", (req, res) => {
    res.json({
        message : "hello world",
        timeStamp: Math.floor(Date.now() / 1000)
    })
});

const port = process.env.PORT || 3000;
app.listen(port, ()=> console.log(`listening on ${port}`))