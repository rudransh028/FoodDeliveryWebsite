const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());
app.use(express.static("public"));

mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

const visitorSchema = new mongoose.Schema({
    timestamp: {
        type: Date,
        default: Date.now
    },
    browser: String,
    ip: String
});

const Visitor = mongoose.model("Visitor", visitorSchema);

app.post("/api/visit", async (req, res) => {

    const visitor = new Visitor({
        browser: req.headers["user-agent"],
        ip: req.ip
    });

    await visitor.save();

    res.json({
        message: "Visitor Logged"
    });

});

app.get("/api/visits", async (req, res) => {

    const total = await Visitor.countDocuments();

    const recent = await Visitor.find()
        .sort({ timestamp: -1 })
        .limit(5);

    res.json({
        totalVisits: total,
        recentVisits: recent
    });

});

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Server Working");
});

app.listen(PORT, () => {
    console.log("Server Running on Port " + PORT);
});