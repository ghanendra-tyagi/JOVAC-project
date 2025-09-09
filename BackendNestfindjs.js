const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Example search route
app.post("/search", (req, res) => {
  const { city, locality, type, bhk, availability } = req.body;

  // For now, return dummy data
  res.json({
    success: true,
    message: `Results for ${type} in ${locality}, ${city}`,
    data: [
      { property: "2 BHK Flat in " + city, price: "₹15,000/month" },
      { property: "1 BHK PG in " + city, price: "₹7,000/month" }
    ]
  });
});

app.listen(PORT, () => {
  console.log(`Nestfind backend running on http://localhost:${PORT}`);
});
