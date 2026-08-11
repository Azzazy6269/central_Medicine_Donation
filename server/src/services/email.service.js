const nodemailer = require('nodemailer');

class EmailService {
  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT) || 587,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendEmail({ toEmail, subject, html }) {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log(`Email sent to ${toEmail} with subject: ${subject}`);
      return;
    }

    const mailOptions = {
      from: process.env.EMAIL_FROM || process.env.SMTP_USER,
      to: toEmail,
      subject: subject,
      html: html,
    };

    await this.transporter.sendMail(mailOptions);
  }

  async sendRejectionEmail({ toEmail, donorName, medicineName, reasons }) {
    if (!process.env.EMAIL_USER) {
      console.log(`[Rejection email sent to ${toEmail} for medicine: ${medicineName}`);
      return;
    }

      const html =`
        <h3>Hello ${donorName},</h3>
        <p>Thank you for submitting a donation for <strong>${medicineName}</strong>.</p>
        <p>Unfortunately, we cannot accept this donation due to the following reason(s):</p>
        <ul style="color: red;">
          ${reasons.map((r) => `<li>${r}</li>`).join('')}
        </ul>
        <p>Thank you for your willingness to help.</p>
      `;

        await this.sendEmail({
        toEmail,
        subject: `Donation Rejection for ${medicineName}`,
        html,
        });

  }
}

module.exports = new EmailService();