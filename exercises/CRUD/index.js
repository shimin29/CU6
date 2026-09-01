const express = require("express");
const app = express();
const productRouter = require("./routes/products");

app.use("/products", productRouter);

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
