// Vercel Serverless Function - Contact Form Handler
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  try {
    const { name, phone, message } = req.body || {};

    if (!name || !phone || !message) {
      return res.status(400).json({ success: false, error: 'Name, Phone, and Message are required.' });
    }

    console.log(`[New Contact Message] Name: ${name}, Phone: ${phone}`);

    return res.status(200).json({
      success: true,
      message: 'Contact enquiry recorded successfully.',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
};
