import { sendEmail } from "./email.js";

const htmlContent = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Email from Subhasis</title>
  <style>
    body {
      font-family: 'Segoe UI', Arial, sans-serif;
      background-color: #f4f4f4;
      margin: 0;
      padding: 0;
    }
    .container {
      max-width: 600px;
      margin: 30px auto;
      background: #ffffff;
      border-radius: 10px;
      overflow: hidden;
      box-shadow: 0 4px 12px rgba(0,0,0,0.1);
    }
    .header {
      background-color: #007bff;
      color: white;
      text-align: center;
      padding: 20px;
    }
    .header h1 {
      margin: 0;
      font-size: 24px;
    }
    .content {
      padding: 25px;
      color: #333;
      line-height: 1.6;
    }
    .content h2 {
      color: #007bff;
      margin-bottom: 10px;
    }
    .content p {
      margin-bottom: 15px;
    }
    .button {
      display: inline-block;
      padding: 12px 20px;
      margin-top: 15px;
      background-color: #007bff;
      color: white !important;
      text-decoration: none;
      border-radius: 5px;
    }
    .footer {
      background-color: #f0f0f0;
      text-align: center;
      padding: 15px;
      font-size: 13px;
      color: #777;
    }
  </style>
</head>
<body>
  <div class="container">
    <div class="header">
      <h1>Hello Subhasis 👋</h1>
    </div>
    <div class="content">
      <h2>Welcome to Our Email Test</h2>
      <p>This is a <b>test email</b> sent using <b>Nodemailer</b> in your Node.js project. It supports full HTML formatting, so you can add headings, buttons, and even images.</p>
      <p>Feel free to modify this template to include your project’s branding, such as your logo, footer links, and custom colors.</p>
      <a href="https://yourwebsite.com" class="button">Visit Website</a>
    </div>
    <div class="footer">
      <p>© 2025 Your Company Name. All rights reserved.<br>
      You received this email because you’re testing Nodemailer setup.</p>
    </div>
  </div>
</body>
</html>
`;

sendEmail(
  "subhasisrout00@gmail.com",
  "🚀 Test Email - Nodemailer Setup Successful",
  "This is a test email with HTML content",
  htmlContent
);
