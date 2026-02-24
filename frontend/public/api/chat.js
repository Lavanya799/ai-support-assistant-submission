export default async function handler(req, res) {
  if (req.method === "POST") {
    const { message } = req.body;

    // Your AI logic here
    const reply = "AI response here";

    res.status(200).json({ reply });
  } else {
    res.status(405).json({ message: "Method not allowed" });
  }
}