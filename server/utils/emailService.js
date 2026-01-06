import sgMail from '@sendgrid/mail';

// Initialiser SendGrid avec la clé API
if (process.env.SENDGRID_API_KEY) {
  sgMail.setApiKey(process.env.SENDGRID_API_KEY);
}

/**
 * Envoyer un email via SendGrid
 * @param {Object} options - Options de l'email
 * @param {string} options.to - Email du destinataire
 * @param {string} options.subject - Sujet de l'email
 * @param {string} options.text - Contenu texte
 * @param {string} options.html - Contenu HTML
 */
export async function sendEmail({ to, subject, text, html }) {
  try {
    const msg = {
      to,
      from: {
        email: process.env.SENDGRID_FROM_EMAIL || 'contact@amaktravel.com',
        name: 'AMAK Travel'
      },
      subject,
      text,
      html: html || text
    };

    await sgMail.send(msg);
    console.log(`Email envoyé avec succès à ${to}`);
    return { success: true };
  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    if (error.response) {
      console.error('Détails de l\'erreur:', error.response.body);
    }
    throw error;
  }
}

/**
 * Envoyer un email de bienvenue
 */
export async function sendWelcomeEmail(userEmail, userName) {
  const subject = 'Bienvenue chez AMAK Travel!';
  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #f8ea23 0%, #dcb941 100%); color: #313881; text-decoration: none; border-radius: 50px; font-weight: bold; margin: 20px 0; }
        .footer { text-align: center; margin-top: 20px; color: #666; font-size: 14px; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Bienvenue chez AMAK Travel!</h1>
        </div>
        <div class="content">
          <p>Bonjour ${userName},</p>
          <p>Merci d'avoir créé un compte chez AMAK Travel. Nous sommes ravis de vous accompagner dans vos voyages!</p>
          <p>Avec votre compte, vous pouvez:</p>
          <ul>
            <li>Réserver des vols vers plus de 500 destinations</li>
            <li>Accéder à des offres exclusives</li>
            <li>Gérer vos réservations</li>
            <li>Recevoir des recommandations personnalisées</li>
          </ul>
          <div style="text-align: center;">
            <a href="https://amaktravel.com" class="button">Commencer à explorer</a>
          </div>
          <p>Si vous avez des questions, n'hésitez pas à nous contacter.</p>
          <p>Bon voyage!<br>L'équipe AMAK Travel</p>
        </div>
        <div class="footer">
          <p>AMAK Travel - 25 ans d'excellence dans le voyage</p>
          <p>ABIDJAN-PLATEAU, Côte d'Ivoire</p>
          <p>📞 07 07 69 54 39 | 01 40 64 84 39</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: userEmail,
    subject,
    html,
    text: `Bonjour ${userName}, Merci d'avoir créé un compte chez AMAK Travel!`
  });
}

/**
 * Envoyer un email de réinitialisation de mot de passe
 */
export async function sendPasswordResetEmail(userEmail, resetToken) {
  const resetUrl = `https://amaktravel.com/reset-password?token=${resetToken}`;
  const subject = 'Réinitialisation de votre mot de passe - AMAK Travel';

  const html = `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
        .container { max-width: 600px; margin: 0 auto; padding: 20px; }
        .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
        .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
        .button { display: inline-block; padding: 12px 30px; background: linear-gradient(135deg, #f8ea23 0%, #dcb941 100%); color: #313881; text-decoration: none; border-radius: 50px; font-weight: bold; margin: 20px 0; }
        .warning { background: #fff3cd; border-left: 4px solid #ffc107; padding: 15px; margin: 20px 0; }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="header">
          <h1>Réinitialisation de mot de passe</h1>
        </div>
        <div class="content">
          <p>Bonjour,</p>
          <p>Vous avez demandé la réinitialisation de votre mot de passe AMAK Travel.</p>
          <p>Cliquez sur le bouton ci-dessous pour créer un nouveau mot de passe:</p>
          <div style="text-align: center;">
            <a href="${resetUrl}" class="button">Réinitialiser mon mot de passe</a>
          </div>
          <div class="warning">
            <strong>⚠️ Important:</strong> Ce lien est valide pendant 1 heure seulement.
          </div>
          <p>Si vous n'avez pas demandé cette réinitialisation, ignorez simplement cet email.</p>
          <p>Cordialement,<br>L'équipe AMAK Travel</p>
        </div>
      </div>
    </body>
    </html>
  `;

  await sendEmail({
    to: userEmail,
    subject,
    html,
    text: `Réinitialisez votre mot de passe en cliquant sur ce lien: ${resetUrl}`
  });
}

export default {
  sendEmail,
  sendWelcomeEmail,
  sendPasswordResetEmail
};
