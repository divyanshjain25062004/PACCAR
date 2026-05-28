const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ─── Mock Parts Catalog ───────────────────────────────────────────────────────
const PARTS = [
  {
    partNumber: "3944525",
    description: "Fuel Injector – Cummins ISX15",
    category: "Fuel System",
    oem: "Cummins",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "Peterbilt 567"],
    price: 485.00,
    currency: "USD",
    availability: "In Stock",
    quantityOnHand: 14,
    leadTimeDays: 2,
    warehouse: "Dallas, TX",
    weight: "2.3 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "4309452",
    description: "Air Filter Element – PACCAR MX-13",
    category: "Air System",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "DAF XF"],
    price: 78.50,
    currency: "USD",
    availability: "In Stock",
    quantityOnHand: 42,
    leadTimeDays: 1,
    warehouse: "Memphis, TN",
    weight: "1.1 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "1888766",
    description: "Turbocharger Assembly – Detroit DD15",
    category: "Engine",
    oem: "Detroit Diesel",
    compatibility: ["Freightliner Cascadia", "Western Star 5700XE"],
    price: 1240.00,
    currency: "USD",
    availability: "Limited Stock",
    quantityOnHand: 3,
    leadTimeDays: 3,
    warehouse: "Atlanta, GA",
    weight: "18.6 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "2199473",
    description: "EGR Cooler – Volvo D13",
    category: "Emissions",
    oem: "Volvo",
    compatibility: ["Volvo VNL 760", "Volvo VNL 860", "Mack Anthem"],
    price: 620.00,
    currency: "USD",
    availability: "In Stock",
    quantityOnHand: 8,
    leadTimeDays: 2,
    warehouse: "Chicago, IL",
    weight: "9.4 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "4089583",
    description: "Oil Pressure Sensor – PACCAR MX-11",
    category: "Engine",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Peterbilt 579", "Peterbilt 567"],
    price: 94.25,
    currency: "USD",
    availability: "In Stock",
    quantityOnHand: 27,
    leadTimeDays: 1,
    warehouse: "Dallas, TX",
    weight: "0.3 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "5410892",
    description: "DPF Filter – Cummins X15",
    category: "Emissions",
    oem: "Cummins",
    compatibility: ["Kenworth T680", "Kenworth W990", "Peterbilt 579", "Peterbilt 389"],
    price: 2150.00,
    currency: "USD",
    availability: "Backordered",
    quantityOnHand: 0,
    leadTimeDays: 14,
    warehouse: "Nashville, TN",
    weight: "38.0 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "3893890",
    description: "Clutch Assembly – Eaton Fuller 18-Speed",
    category: "Drivetrain",
    oem: "Eaton",
    compatibility: ["Kenworth T680", "Peterbilt 389", "Freightliner Cascadia", "Volvo VNL 760"],
    price: 875.00,
    currency: "USD",
    availability: "In Stock",
    quantityOnHand: 6,
    leadTimeDays: 2,
    warehouse: "Memphis, TN",
    weight: "42.0 lbs",
    partCondition: "New OEM"
  },
  {
    partNumber: "4992017",
    description: "Coolant Temperature Sensor – PACCAR MX-13",
    category: "Engine",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579"],
    price: 56.75,
    currency: "USD",
    availability: "In Stock",
    quantityOnHand: 33,
    leadTimeDays: 1,
    warehouse: "Dallas, TX",
    weight: "0.2 lbs",
    partCondition: "New OEM"
  }
];

// ─── Routes ───────────────────────────────────────────────────────────────────

// Health check
app.get('/', (req, res) => {
  res.json({
    api: 'PACCAR Parts Catalog API',
    version: '1.0.0',
    status: 'operational',
    endpoints: [
      'GET /parts',
      'GET /parts/:partNumber',
      'GET /parts/search?q=&category=&oem='
    ]
  });
});

// GET all parts (with optional filters)
app.get('/parts', (req, res) => {
  let results = [...PARTS];
  const { category, oem, availability } = req.query;

  if (category) results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (oem) results = results.filter(p => p.oem.toLowerCase() === oem.toLowerCase());
  if (availability) results = results.filter(p => p.availability.toLowerCase() === availability.toLowerCase());

  res.json({
    total: results.length,
    parts: results
  });
});

// Search parts
app.get('/parts/search', (req, res) => {
  const { q, category, oem } = req.query;
  let results = [...PARTS];

  if (q) {
    const query = q.toLowerCase();
    results = results.filter(p =>
      p.partNumber.toLowerCase().includes(query) ||
      p.description.toLowerCase().includes(query) ||
      p.oem.toLowerCase().includes(query) ||
      p.compatibility.some(c => c.toLowerCase().includes(query))
    );
  }
  if (category) results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (oem) results = results.filter(p => p.oem.toLowerCase() === oem.toLowerCase());

  res.json({ total: results.length, parts: results });
});

// GET single part by part number
app.get('/parts/:partNumber', (req, res) => {
  const part = PARTS.find(p => p.partNumber === req.params.partNumber);
  if (!part) {
    return res.status(404).json({
      error: 'Part not found',
      partNumber: req.params.partNumber
    });
  }
  res.json(part);
});

// ─── Start ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => console.log(`PACCAR Parts API running on port ${PORT}`));
