const cron = require("node-cron");
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "ayshraj175@gmail.com",
        pass: "atwakljiyaovgpqk"
    }
});
``
let currentEmail = null;
function setEmail(email) {
    currentEmail = email;
}
 
function startEmailJob() {
    cron.schedule("*/5 * * * * *", async () => {
        if (!currentEmail) {
            console.log("No email set to send.");
            return;
        }
        try {
            await transporter.sendMail({
                from: "ayshraj175@gmail.com",
                to: currentEmail.to,
                subject: currentEmail.subject,
                text: currentEmail.body
            });
            console.log(`Email sent to ${currentEmail.to}`);
        } catch (err) {
            console.error("Error sending email:", err.message);
        }
    });
}

module.exports = { startEmailJob, setEmail };
