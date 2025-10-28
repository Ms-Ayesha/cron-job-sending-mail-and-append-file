const express = require("express");
const mongoose = require("mongoose");
const { startEmailJob, setEmail } = require("./emailjob");
const Email = require("./models/email");

const app = express();
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/cronjob")
    .then(() => {
        console.log("Mongodb connected successfully");
        startEmailJob();
    })
    .catch(err => console.log("Database connection failed"));

app.post("/cronjob-email", async (req, res) => {
    const { to, subject, body } = req.body;
    setEmail({ to, subject, body });

    try {
        const email = new Email({ to, subject, body });
        await email.save();

        res.status(200).json({ message: "Email scheduled successfully!" });
    } catch (error) {
        res.status(500).json({ error: "Failed to schedule email." });
    }
});                                                                                                                                                                                                                                                                 

const PORT = 2000;
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});

