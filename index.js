const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

app.post("/health", (req, res) => {
    console.log("req - ", req.body)
    res.send({
        health: "okay",
        payload: req.body.payload,
    });
});

app.listen(PORT, () => "App listening on port 3000");