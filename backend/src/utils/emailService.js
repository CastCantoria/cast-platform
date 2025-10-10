import nodemailer from 'nodemailer';

// Configuration du transporteur Outlook
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'smtp-mail.outlook.com',
  port: process.env.SMTP_PORT || 587,
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS
  },
  tls: {
    ciphers: 'SSLv3'
  }
});

export const sendEmail = async (to, subject, html, text = '') => {
  try {
    const mailOptions = {
      from: `"${process.env.ADMIN_NAME}" <${process.env.ADMIN_EMAIL}>`,
      to,
      subject: `[C.A.S.T. Cantoria] ${subject}`,
      text,
      html
    };

    const result = await transporter.sendMail(mailOptions);
    console.log('📧 Email envoyé:', result.messageId);
    return { success: true, messageId: result.messageId };
  } catch (error) {
    console.error('❌ Erreur envoi email:', error);
    return { success: false, error: error.message };
  }
};

// Templates d'emails
export const emailTemplates = {
  welcome: (user) => ({
    subject: 'Bienvenue à C.A.S.T. Cantoria',
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2E8B57;">Bienvenue à C.A.S.T. Cantoria !</h2>
        <p>Cher(e) ${user.firstName} ${user.lastName},</p>
        <p>Votre compte a été créé avec succès.</p>
        <p>Vous pouvez maintenant accéder à votre espace membre.</p>
        <div style="background: #f4f4f4; padding: 15px; border-radius: 5px; margin: 20px 0;">
          <p><strong>Email:</strong> ${user.email}</p>
          <p><strong>Rôle:</strong> ${user.role}</p>
        </div>
        <p>Cordialement,<br>L'équipe C.A.S.T. Cantoria</p>
      </div>
    `
  })
};