const express = require("express");
const routes = require("./routes/routes");
const calcularJuros = require("./Utils/calcularJuros");
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use("/api/v1", routes)


app.get("/", (req, res) => {
    res.send("<h1>Hello World</h1>")
})


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});

console.log(calcularJuros(1000, "2025-03-01"));
