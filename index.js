const dotenv = require("dotenv");
dotenv.config();

const express = require("express");
const path = require("path");
const multer = require("multer");
const app = express();
const port = process.env.PORT || 3000;
const { connectDB } = require("./config/database.config");
connectDB();

app.use(require("./middlewares/cors.middleware"));
app.use(express.json());

app.use("/files", express.static(path.join(__dirname, "uploads")));

// Routes
app.use("/api/v1/auth", require("./routes/auth.router"));

app.use("/api/v1/user", require("./routes/user.route"));

app.use("/api/v1/category", require("./routes/category.router"));

app.use("/api/v1/subcategory", require("./routes/subcategory.router"));

app.use("/api/v1/contact", require("./routes/contact.router"));

app.use("/api/v1/faq", require("./routes/faq.router"));

app.use("/api/v1/ptc", require("./routes/ptc.router"));

app.use("/api/v1/products", require("./routes/product.router"));

app.use("/api/v1/testmonials", require("./routes/testmonials.router"));

app.use("/api/v1/cart", require("./routes/cart.router"));

app.use("/api/v1/order", require("./routes/order.router"));

app.use("/api/v1/report/", require("./routes/report.router"));

app.use("/api/v1/admin", require("./routes/admin.router"));

app.listen(port, (_) => console.log(`server started at port: ${port}`));
