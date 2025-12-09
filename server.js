// server.js - Express mock API
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(bodyParser.json());

const mockServices = [
  { id: "svc1", name: "Women's Haircut", duration: 45 },
  { id: "svc2", name: "Hair Colour", duration: 90 },
  { id: "svc3", name: "Balayage", duration: 120 }
];

const mockStaff = [
  { id: "stylist1", name: "Jessica" },
  { id: "stylist2", name: "Marlene" },
  { id: "stylist3", name: "Nadia" }
];

const mockSlots = [
  "2025-12-01T10:00:00-05:00",
  "2025-12-01T11:00:00-05:00",
  "2025-12-01T13:00:00-05:00",
  "2025-12-01T15:00:00-05:00"
];

app.post('/api/phorest', (req, res) => {
  const body = req.body || {};
  const action = body.action;
  if (!action) return res.status(400).json({ success: false, error: 'Missing action' });

  switch(action) {
    case 'createBooking': {
      const bookingId = 'demo-' + Math.floor(Math.random()*1000000);
      return res.json({
        success: true,
        bookingId,
        message: 'Booking created (demo)',
        data: { customerName: body.customerName, serviceId: body.serviceId, staffId: body.staffId, startTime: body.startTime }
      });
    }
    case 'cancelBooking': {
      return res.json({ success: true, message: `Booking ${body.bookingId} cancelled (demo)` });
    }
    case 'rescheduleBooking': {
      return res.json({ success: true, message: `Booking ${body.bookingId} rescheduled (demo)`, newTime: body.startTime });
    }
    case 'getServices': {
      return res.json({ success: true, services: mockServices });
    }
    case 'getStaff': {
      return res.json({ success: true, staff: mockStaff });
    }
    case 'getTimeslots': {
      return res.json({ success: true, timeslots: mockSlots });
    }
    default:
      return res.status(400).json({ success: false, error: 'Unknown action' });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Mock Phorest API running on port ${PORT}`));
