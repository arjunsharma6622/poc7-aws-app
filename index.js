const express = require("express");
const app = express();

const dotenv = require("dotenv");
dotenv.config();

const color = process.env.X;


app.get("/", (req, res) => {
    res.send(htmlMarkup);
})

const htmlMarkup = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>POC 7 - ${color}</title>
</head>
<body style="background-color: ${color};">
    <h1>POC 7 - ${color}</h1>
</body>
</html>
`

const PORT = process.env.PORT;

app.listen(PORT, (req, res) => {
    console.log(`POC7 Server Running on PORT ${PORT}`);
})