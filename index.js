export default function handler(req, res) {
  const API_KEY = "suryaX_9f3kL2pQ7z";

  const { apikey } = req.query;

  if (apikey !== API_KEY) {
    return res.status(403).json({
      status: false,
      message: "Invalid API Key"
    });
  }

  if (req.url.includes('/anime')) {
    return res.status(200).json({
      status: true,
      result: "Naruto 😎"
    });
  }

  return res.status(200).json({
    status: true,
    message: "API Working 🚀"
  });
}
