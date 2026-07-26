// Vercel Serverless Function - Admission Enquiry Handler
module.exports = async (req, res) => {
  // Set CORS headers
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
    const { parentName, studentName, grade, phone, email } = req.body || {};

    if (!parentName || !phone) {
      return res.status(400).json({ success: false, error: 'Parent Name and Phone are required.' });
    }

    console.log(`[New Admission Enquiry] Parent: ${parentName}, Student: ${studentName}, Grade: ${grade}, Phone: ${phone}`);

    // Return successful response
    return res.status(200).json({
      success: true,
      message: 'Admission enquiry recorded successfully.',
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    return res.status(500).json({ success: false, error: 'Internal Server Error' });
  }
};
