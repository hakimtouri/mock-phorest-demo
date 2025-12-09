export default function handler(req, res) {
  if (req.method === "GET") {
    return res.status(200).json({
      bookings: [
        { id: "abc123", date: "2025-02-01", time: "14:00", name: "John Doe" },
        { id: "xyz789", date: "2025-02-02", time: "09:00", name: "Mary Smith" }
      ]
    });
  }

  if (req.method === "POST") {
    const newBooking = req.body;
    newBooking.id = Math.random().toString(36).substr(2, 9);

    return res.status(201).json(newBooking);
  }

  return res.status(405).json({ error: "Method not allowed" });
}
