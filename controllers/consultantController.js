const { escape } = require('sequelize/lib/sql-string');
const Consultant = require('../models/Consultant')
const {Resend} = require('resend')

const resend = new Resend(process.env.RESEND_API_KEY);

const createConsultant = async(req,res) =>{
    try{
        const {
            consultationType,
            fullname,
            email,
            phone,
            product,
            service,
            message
        } = req.body;

        if (!consultationType || !fullname || !email || !phone) {
            return res.status(400).json({ error: "some field is missing" });
        }


        function display(value) {
            return value && value.trim() !== "" ? value : "-";
        }


        const htmlContent = `
            <!doctype html>
            <html>
            <body style="margin:0;padding:20px;font-family:Arial,Helvetica,sans-serif;background-color:#f8fafc;color:#111;">
                <h1 style="color:#1d4ed8;font-size:28px;">BTC- Consultation Request</h1>

                <p style="font-size:16px;line-height:1.6;color:#374151;">
                Hello Balaji,<br><br>
                You have a <span style="color:#16a34a;font-weight:bold;">Consultation request</span>.
                </p>

                <p style="font-size:15px;color:#111827;">
                <strong>Name:</strong> <span style="color:#dc2626;">${escapeHtml(fullname)}</span><br>
                <strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color:#2563eb;text-decoration:none;">${escapeHtml(email)}</a><br>
                <strong>Consultation Type:</strong> ${escapeHtml(consultationType)}<br>
                <strong>Product:</strong> ${escapeHtml(display(product))}<br>
                <strong>Service:</strong> ${escapeHtml(display(service))}<br>
                <strong>Phone :</strong> ${escapeHtml(phone)}<br>
                <strong>Message:</strong> ${escapeHtml(message)}<br>
                </p>

                <hr style="margin:30px 0;border:0;border-top:2px dashed #e5e7eb;">

                <p style="font-size:12px;color:#9ca3af;text-align:center;">
                — Sent from <span style="color:#2563eb;">BURJ Tech Consultancy</span> —
                </p>
            </body>
            </html>
        `;

        const textContent = `Somebody Contacted
            Name:${fullname},
            Email:${email},
            ConsultationType:${consultationType},
            Product:${product},
            Service:${service},
            Phone: ${phone},
            Message:${message}
        `;

        const emailOptions = {
            from: "BURJ Tech Consultancy <noreply@btcglobal.info>", // works without domain verification
            to: process.env.ADMIN_EMAIL,
            reply_to: email,
            subject: `Consultation Request by - ${fullname}}`,
            html: htmlContent,
            text: textContent,
        };

        const dat = await resend.emails.send(emailOptions);


        return res.status(200).json({
            message: "Consult sent Successfully",
            dat
        });

    } catch(err) {
        console.error(err);
        return res.status(500).json({ error: "Internal Server Error"})
    }
}

function escapeHtml(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}



module.exports = {createConsultant}