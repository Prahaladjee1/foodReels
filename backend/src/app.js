// create server
const express = require('express');
const cookieParser = require('cookie-parser');
const authRoutes = require('./routes/auth.routes');
const foodRoutes = require('./routes/food.routes');
const foodPartnerRoutes = require('./routes/food-partner.routes');
const cors = require('cors');

const app = express();
// app.use(cors({
//     origin: ["http://localhost:5173", "food-reels-final.vercel.app"],
//     credentials: true
// }));


app.use(cors({
  origin: (origin, callback) => {
    // allow requests without origin (Postman, mobile apps)
    if (!origin) return callback(null, true);

    // allow ALL localhost ports
    if (
      origin.startsWith("http://localhost") ||
      origin.startsWith("http://127.0.0.1")
    ) {
      return callback(null, true);
    }

    // allow production
    if (origin === "https://food-reels-final.vercel.app") {
      return callback(null, true);
    }

    callback(new Error("Not allowed by CORS"));
  },
  credentials: true
}));



app.use(cookieParser());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("Hello World");
})

app.use('/api/auth', authRoutes);
app.use('/api/food', foodRoutes);
app.use('/api/food-partner', foodPartnerRoutes);

module.exports = app;