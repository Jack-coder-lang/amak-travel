import express from 'express';
import nodemailer from 'nodemailer';

const router = express.Router();

// Configure nodemailer with cPanel SMTP
const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST || 'mail.amaktravel.com', // Serveur SMTP cPanel
  port: process.env.SMTP_PORT || 465, // Port SSL
  secure: true, // Utiliser SSL
  auth: {
    user: process.env.SMTP_USER || 'noreply@amaktravel.com',
    pass: process.env.SMTP_PASS
  },
  tls: {
    rejectUnauthorized: false // Pour éviter les erreurs de certificat
  }
});

const FROM_EMAIL = process.env.SMTP_USER || 'noreply@amaktravel.com';

// Route pour planifier un voyage
router.post('/plan-travel', async (req, res) => {
  try {
    const {
      name,
      email,
      phone,
      service,
      destination,
      departureDate,
      returnDate,
      passengers,
      message,
      recipientEmail
    } = req.body;

    // Validation
    if (!name || !email || !phone || !service || !destination || !departureDate || !passengers) {
      return res.status(400).json({
        success: false,
        message: 'Tous les champs obligatoires doivent être remplis'
      });
    }

    // Prepare email content
    const serviceNames = {
      vol: 'Réservation de vols',
      croisiere: 'Croisières',
      train: 'Billets de train',
      voiture: 'Location de voiture',
      package: 'Package complet'
    };

    const emailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .field { margin-bottom: 15px; padding: 10px; background: white; border-radius: 5px; }
          .field-label { font-weight: bold; color: #667eea; }
          .field-value { margin-top: 5px; }
          .footer { text-align: center; margin-top: 20px; padding: 20px; color: #666; font-size: 0.9rem; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>📅 Nouvelle Demande de Planification de Voyage</h1>
          </div>
          <div class="content">
            <div class="field">
              <div class="field-label">👤 Nom complet</div>
              <div class="field-value">${name}</div>
            </div>

            <div class="field">
              <div class="field-label">📧 Email</div>
              <div class="field-value">${email}</div>
            </div>

            <div class="field">
              <div class="field-label">📞 Téléphone</div>
              <div class="field-value">${phone}</div>
            </div>

            <div class="field">
              <div class="field-label">🎯 Service souhaité</div>
              <div class="field-value">${serviceNames[service] || service}</div>
            </div>

            <div class="field">
              <div class="field-label">🌍 Destination</div>
              <div class="field-value">${destination}</div>
            </div>

            <div class="field">
              <div class="field-label">📅 Date de départ</div>
              <div class="field-value">${new Date(departureDate).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>

            ${returnDate ? `
            <div class="field">
              <div class="field-label">📅 Date de retour</div>
              <div class="field-value">${new Date(returnDate).toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</div>
            </div>
            ` : ''}

            <div class="field">
              <div class="field-label">👥 Nombre de passagers</div>
              <div class="field-value">${passengers}</div>
            </div>

            ${message ? `
            <div class="field">
              <div class="field-label">💬 Message / Besoins spécifiques</div>
              <div class="field-value">${message.replace(/\n/g, '<br>')}</div>
            </div>
            ` : ''}
          </div>
          <div class="footer">
            <p>Cette demande a été soumise via le formulaire de planification de voyage sur amaktravel.com</p>
            <p>© ${new Date().getFullYear()} AMAK Travel Agency - Tous droits réservés</p>
          </div>
        </div>
      </body>
      </html>
    `;

    // Send email to agent
    const mailToAgent = {
      from: `"AMAK Travel - Planification Voyage" <${FROM_EMAIL}>`,
      to: recipientEmail || 'luciedana@amaktravel.com',
      replyTo: email,
      subject: `Nouvelle demande de voyage - ${name} - ${destination}`,
      html: emailHTML
    };

    await transporter.sendMail(mailToAgent);

    // Send confirmation email to client
    const clientEmailHTML = `
      <!DOCTYPE html>
      <html>
      <head>
        <style>
          body { font-family: Arial, sans-serif; line-height: 1.6; color: #333; }
          .container { max-width: 600px; margin: 0 auto; padding: 20px; }
          .header { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; padding: 30px; text-align: center; border-radius: 10px 10px 0 0; }
          .content { background: #f9f9f9; padding: 30px; border-radius: 0 0 10px 10px; }
          .message { background: white; padding: 20px; border-radius: 5px; margin-bottom: 20px; }
          .footer { text-align: center; margin-top: 20px; padding: 20px; color: #666; font-size: 0.9rem; }
          .contact-info { background: white; padding: 15px; border-radius: 5px; margin-top: 20px; }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1>✅ Demande bien reçue !</h1>
          </div>
          <div class="content">
            <div class="message">
              <h2 style="color: #667eea;">Bonjour ${name},</h2>
              <p>Nous avons bien reçu votre demande de planification de voyage pour <strong>${destination}</strong>.</p>
              <p>Notre équipe va étudier votre demande et vous contacter très prochainement pour finaliser les détails de votre voyage.</p>
              <p><strong>Récapitulatif de votre demande :</strong></p>
              <ul>
                <li>Service : ${serviceNames[service] || service}</li>
                <li>Destination : ${destination}</li>
                <li>Date de départ : ${new Date(departureDate).toLocaleDateString('fr-FR')}</li>
                ${returnDate ? `<li>Date de retour : ${new Date(returnDate).toLocaleDateString('fr-FR')}</li>` : ''}
                <li>Nombre de passagers : ${passengers}</li>
              </ul>
            </div>

            <div class="contact-info">
              <h3 style="color: #667eea;">En attendant, vous pouvez nous contacter :</h3>
              <p>📞 <strong>Téléphone :</strong> 07 07 69 54 39 / 01 40 64 84 39</p>
              <p>💬 <strong>WhatsApp :</strong> +225 07 07 69 54 39</p>
              <p>📧 <strong>Email :</strong> contact@amaktravel.com</p>
            </div>
          </div>
          <div class="footer">
            <p>Merci de faire confiance à AMAK Travel Agency</p>
            <p>© ${new Date().getFullYear()} AMAK Travel Agency - Tous droits réservés</p>
          </div>
        </div>
      </body>
      </html>
    `;

    const mailToClient = {
      from: `"AMAK Travel Agency" <${FROM_EMAIL}>`,
      to: email,
      subject: 'Confirmation de votre demande de voyage - AMAK Travel',
      html: clientEmailHTML
    };

    await transporter.sendMail(mailToClient);

    res.status(200).json({
      success: true,
      message: 'Votre demande a été envoyée avec succès !'
    });

  } catch (error) {
    console.error('Erreur lors de l\'envoi de l\'email:', error);
    res.status(500).json({
      success: false,
      message: 'Une erreur est survenue lors de l\'envoi de votre demande'
    });
  }
});

export default router;
