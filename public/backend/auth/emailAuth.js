// backend/auth/emailAuth.js
const nodemailer = require("nodemailer");

// Configure transporter (Gmail + App Password)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: "vihasakapuellage@gmail.com",
    pass: "siyz hgzw eawj qtzx",
  },
});

// Generate 6-digit code
function generateCode() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

// Send verification code
function sendVerificationCode(email, code) {
  const mailOptions = {
    from: "vihasakapuellage@gmail.com",
    to: email,
    subject: "Verification Code",
    text: `Your verification code is: ${code}`,
  };

  return new Promise((resolve, reject) => {
    transporter.sendMail(mailOptions, (err, info) => {
      if (err) reject(err);
      else resolve(info);
    });
  });
}

module.exports = { generateCode, sendVerificationCode };
