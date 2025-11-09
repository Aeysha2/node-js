const nodemailer = require("nodemailer");

async function sendEmail() {
  const transporter = nodemailer.createTransport({
    service: "gmail", 
    auth: {
      user: "@gmail.com", 
      pass: "",   
    },
  });

  const mailOptions = {
    from: "@gmail.com",
    to: "@gmail.com",
    subject: "Test Node.js",
    text: "Ceci est un test d’envoi d’e-mail avec Node.js 🚀",
  };

  try {
    const info = await transporter.sendMail(mailOptions);
    console.log("E-mail envoyé :", info.response);
  } catch (error) {
    console.error("Erreur d’envoi :", error);
  }
}

sendEmail();
