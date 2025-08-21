const express = require("express");
const dotenv = require("dotenv");
const bodyParser = require("body-parser");
const schoolRoutes = require("./routes/schoolRoutes");
const cors = require("cors");



dotenv.config();
const app = express();
app.use(bodyParser.json());
app.use(cors());
app.use("/api/schools", schoolRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
