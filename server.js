// const dotenv = require('dotenv')
// const cors = require('cors')
// const express = require('express')
// const consultantRoute = require('./routes/consultantRoutes')
// const contactRoute = require('./routes/contactRoutes')
// const sequelize = require('./config/db')

// dotenv.config()

// const app = express()

// app.use(cors())
// app.use(express.json())
// app.use(express.urlencoded({ extended: true }));

// app.use('/api/consult',consultantRoute)
// app.use('/api/contact',contactRoute)

// const PORT = process.env.PORT || 3007

// sequelize
//     .sync({alter:false})
//     .then(() =>{
//         console.log("✅ Database connected & synced");
//     app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
//   })
//   .catch((err) => {
//     console.error("❌ DB connection failed:", err);
//   });


require("dotenv").config();
const cors = require("cors");
const express = require("express");

const consultantRoute = require("./routes/consultantRoutes");
const contactRoute = require("./routes/contactRoutes");

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/consult", consultantRoute);
app.use("/api/contact", contactRoute);

// Start server
const PORT = process.env.PORT || 3007;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
