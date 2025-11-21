const { Resend } = require("resend");

const createContact = async (req, res) => {
  try {
    const { name, email, phoneNumber, companyname, description } = req.body;

    if (!name || !email || !phoneNumber || !companyname) {
      return res.status(400).json({ error: "All required fields must be filled" });
    }

    // 1️⃣ Create Resend client
    const resend = new Resend(process.env.RESEND_API_KEY);

    // 2️⃣ Send email only (NO DATABASE)
    const data = await resend.emails.send({
      from: "BURJ Tech Consultancy <noreply@btcglobal.info>", // Sender
      to: process.env.ADMIN_EMAIL, // Receiver (fixed)
      subject: `📩 New Contact Form Submission from ${name}`,
      html: `
        <h2>New Contact Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone Number:</strong> ${phoneNumber}</p>
        <p><strong>Company:</strong> ${companyname}</p>
        <p><strong>Description:</strong> ${description || "N/A"}</p>
      `,
    });


    return res.status(200).json({
      message: "✅ Email sent successfully",
      emailStatus: data,
    });

  } catch (error) {
    console.error("❌ Error sending contact email:", error);
    return res.status(500).json({ error: "Failed to send email" });
  }
};

module.exports = {createContact}
