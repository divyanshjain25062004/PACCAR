const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// ─── Mock Parts Catalog ───────────────────────────────────────────────────────
const PARTS = [
  // ── Engine ──────────────────────────────────────────
  {
    partNumber: "3944525",
    description: "Fuel Injector – Cummins ISX15",
    category: "Fuel System",
    oem: "Cummins",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "Peterbilt 567"],
    price: 485.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 14, leadTimeDays: 2, warehouse: "Dallas, TX",
    weight: "2.3 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "4089583",
    description: "Oil Pressure Sensor – PACCAR MX-11",
    category: "Engine",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Peterbilt 579", "Peterbilt 567"],
    price: 94.25, currency: "USD", availability: "In Stock",
    quantityOnHand: 27, leadTimeDays: 1, warehouse: "Dallas, TX",
    weight: "0.3 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "4992017",
    description: "Coolant Temperature Sensor – PACCAR MX-13",
    category: "Engine",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579"],
    price: 56.75, currency: "USD", availability: "In Stock",
    quantityOnHand: 33, leadTimeDays: 1, warehouse: "Dallas, TX",
    weight: "0.2 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "1888766",
    description: "Turbocharger Assembly – Detroit DD15",
    category: "Engine",
    oem: "Detroit Diesel",
    compatibility: ["Freightliner Cascadia", "Western Star 5700XE"],
    price: 1240.00, currency: "USD", availability: "Limited Stock",
    quantityOnHand: 3, leadTimeDays: 3, warehouse: "Atlanta, GA",
    weight: "18.6 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "2981045",
    description: "Engine Oil Pan Gasket – Cummins X15",
    category: "Engine",
    oem: "Cummins",
    compatibility: ["Kenworth W990", "Peterbilt 389", "Peterbilt 579"],
    price: 38.90, currency: "USD", availability: "In Stock",
    quantityOnHand: 61, leadTimeDays: 1, warehouse: "Nashville, TN",
    weight: "0.4 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "3801297",
    description: "Crankshaft Position Sensor – PACCAR MX-13",
    category: "Engine",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "DAF XF"],
    price: 112.50, currency: "USD", availability: "In Stock",
    quantityOnHand: 19, leadTimeDays: 1, warehouse: "Dallas, TX",
    weight: "0.2 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "5109234",
    description: "Piston Ring Set – Volvo D13TC",
    category: "Engine",
    oem: "Volvo",
    compatibility: ["Volvo VNL 760", "Volvo VNL 860", "Mack Anthem"],
    price: 340.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 11, leadTimeDays: 2, warehouse: "Chicago, IL",
    weight: "3.1 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "6023817",
    description: "Valve Cover Gasket Set – Detroit DD13",
    category: "Engine",
    oem: "Detroit Diesel",
    compatibility: ["Freightliner Cascadia 113", "Western Star 4900"],
    price: 67.25, currency: "USD", availability: "In Stock",
    quantityOnHand: 44, leadTimeDays: 1, warehouse: "Atlanta, GA",
    weight: "0.8 lbs", partCondition: "New OEM"
  },

  // ── Air System ───────────────────────────────────────
  {
    partNumber: "4309452",
    description: "Air Filter Element – PACCAR MX-13",
    category: "Air System",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "DAF XF"],
    price: 78.50, currency: "USD", availability: "In Stock",
    quantityOnHand: 42, leadTimeDays: 1, warehouse: "Memphis, TN",
    weight: "1.1 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "4718823",
    description: "Air Dryer Cartridge – Bendix AD-IS",
    category: "Air System",
    oem: "Bendix",
    compatibility: ["Kenworth T680", "Peterbilt 579", "Volvo VNL 760", "Freightliner Cascadia"],
    price: 129.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 35, leadTimeDays: 1, warehouse: "Memphis, TN",
    weight: "2.4 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "3556091",
    description: "Charge Air Cooler – Cummins ISX12",
    category: "Air System",
    oem: "Cummins",
    compatibility: ["Kenworth T370", "Peterbilt 330", "International LT"],
    price: 895.00, currency: "USD", availability: "Limited Stock",
    quantityOnHand: 4, leadTimeDays: 5, warehouse: "Nashville, TN",
    weight: "22.0 lbs", partCondition: "New OEM"
  },

  // ── Emissions ────────────────────────────────────────
  {
    partNumber: "2199473",
    description: "EGR Cooler – Volvo D13",
    category: "Emissions",
    oem: "Volvo",
    compatibility: ["Volvo VNL 760", "Volvo VNL 860", "Mack Anthem"],
    price: 620.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 8, leadTimeDays: 2, warehouse: "Chicago, IL",
    weight: "9.4 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "5410892",
    description: "DPF Filter – Cummins X15",
    category: "Emissions",
    oem: "Cummins",
    compatibility: ["Kenworth T680", "Kenworth W990", "Peterbilt 579", "Peterbilt 389"],
    price: 2150.00, currency: "USD", availability: "Backordered",
    quantityOnHand: 0, leadTimeDays: 14, warehouse: "Nashville, TN",
    weight: "38.0 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "6234501",
    description: "SCR Catalyst – Detroit DD15",
    category: "Emissions",
    oem: "Detroit Diesel",
    compatibility: ["Freightliner Cascadia", "Western Star 5700XE"],
    price: 3200.00, currency: "USD", availability: "Limited Stock",
    quantityOnHand: 2, leadTimeDays: 7, warehouse: "Atlanta, GA",
    weight: "45.0 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "3712984",
    description: "DEF Dosing Pump – PACCAR MX-13",
    category: "Emissions",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579"],
    price: 418.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 9, leadTimeDays: 2, warehouse: "Dallas, TX",
    weight: "3.8 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "4501236",
    description: "EGR Valve – Cummins ISX15",
    category: "Emissions",
    oem: "Cummins",
    compatibility: ["Kenworth T680", "Peterbilt 579", "Peterbilt 389", "Kenworth W990"],
    price: 775.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 7, leadTimeDays: 3, warehouse: "Nashville, TN",
    weight: "6.2 lbs", partCondition: "New OEM"
  },

  // ── Drivetrain ───────────────────────────────────────
  {
    partNumber: "3893890",
    description: "Clutch Assembly – Eaton Fuller 18-Speed",
    category: "Drivetrain",
    oem: "Eaton",
    compatibility: ["Kenworth T680", "Peterbilt 389", "Freightliner Cascadia", "Volvo VNL 760"],
    price: 875.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 6, leadTimeDays: 2, warehouse: "Memphis, TN",
    weight: "42.0 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "5823047",
    description: "Driveshaft Universal Joint – Spicer 1810",
    category: "Drivetrain",
    oem: "Dana Spicer",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "Freightliner Cascadia"],
    price: 210.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 22, leadTimeDays: 2, warehouse: "Memphis, TN",
    weight: "5.6 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "6109834",
    description: "Transmission Filter Kit – Allison 4500",
    category: "Drivetrain",
    oem: "Allison",
    compatibility: ["Kenworth T370", "Peterbilt 330", "Freightliner M2 106"],
    price: 145.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 30, leadTimeDays: 1, warehouse: "Chicago, IL",
    weight: "1.9 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "2834710",
    description: "Rear Axle Seal Kit – Meritor RT-46",
    category: "Drivetrain",
    oem: "Meritor",
    compatibility: ["Kenworth T680", "Peterbilt 579", "Volvo VNL 860", "Mack Pinnacle"],
    price: 88.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 48, leadTimeDays: 1, warehouse: "Dallas, TX",
    weight: "0.7 lbs", partCondition: "New OEM"
  },

  // ── Brakes ───────────────────────────────────────────
  {
    partNumber: "7023561",
    description: "Brake Shoe Set – Meritor Q Plus 16.5\"",
    category: "Brakes",
    oem: "Meritor",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "Freightliner Cascadia"],
    price: 195.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 55, leadTimeDays: 1, warehouse: "Dallas, TX",
    weight: "14.0 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "6745023",
    description: "ABS Wheel Speed Sensor – Bendix",
    category: "Brakes",
    oem: "Bendix",
    compatibility: ["Kenworth T680", "Peterbilt 579", "Volvo VNL 760", "Freightliner Cascadia"],
    price: 72.50, currency: "USD", availability: "In Stock",
    quantityOnHand: 38, leadTimeDays: 1, warehouse: "Memphis, TN",
    weight: "0.4 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "5512398",
    description: "Slack Adjuster – Haldex Automatic",
    category: "Brakes",
    oem: "Haldex",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579", "Mack Anthem"],
    price: 115.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 26, leadTimeDays: 1, warehouse: "Chicago, IL",
    weight: "3.2 lbs", partCondition: "New OEM"
  },

  // ── Suspension ───────────────────────────────────────
  {
    partNumber: "4410987",
    description: "Shock Absorber – Peterbilt 579 Front",
    category: "Suspension",
    oem: "PACCAR",
    compatibility: ["Peterbilt 579", "Peterbilt 567", "Peterbilt 389"],
    price: 185.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 16, leadTimeDays: 2, warehouse: "Dallas, TX",
    weight: "6.8 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "3320145",
    description: "Leaf Spring Pack – Kenworth T880 Rear",
    category: "Suspension",
    oem: "PACCAR",
    compatibility: ["Kenworth T880", "Kenworth T800"],
    price: 540.00, currency: "USD", availability: "Limited Stock",
    quantityOnHand: 5, leadTimeDays: 4, warehouse: "Dallas, TX",
    weight: "68.0 lbs", partCondition: "New OEM"
  },

  // ── Electrical ───────────────────────────────────────
  {
    partNumber: "8012345",
    description: "Alternator – Kenworth T680 160A",
    category: "Electrical",
    oem: "PACCAR",
    compatibility: ["Kenworth T680", "Kenworth T880", "Peterbilt 579"],
    price: 420.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 12, leadTimeDays: 2, warehouse: "Dallas, TX",
    weight: "15.0 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "7834920",
    description: "Starter Motor – Cummins X15 24V",
    category: "Electrical",
    oem: "Cummins",
    compatibility: ["Kenworth W990", "Peterbilt 389", "Kenworth T680"],
    price: 380.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 9, leadTimeDays: 2, warehouse: "Nashville, TN",
    weight: "17.5 lbs", partCondition: "New OEM"
  },

  // ── Cooling ──────────────────────────────────────────
  {
    partNumber: "9023456",
    description: "Radiator Assembly – Kenworth T680",
    category: "Cooling",
    oem: "PACCAR",
    compatibility: ["Kenworth T680"],
    price: 1850.00, currency: "USD", availability: "Limited Stock",
    quantityOnHand: 2, leadTimeDays: 6, warehouse: "Dallas, TX",
    weight: "52.0 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "8756234",
    description: "Water Pump – Volvo D13",
    category: "Cooling",
    oem: "Volvo",
    compatibility: ["Volvo VNL 760", "Volvo VNL 860", "Mack Anthem", "Mack Pinnacle"],
    price: 310.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 14, leadTimeDays: 2, warehouse: "Chicago, IL",
    weight: "8.2 lbs", partCondition: "New OEM"
  },
  {
    partNumber: "7645891",
    description: "Thermostat Kit – Detroit DD15",
    category: "Cooling",
    oem: "Detroit Diesel",
    compatibility: ["Freightliner Cascadia", "Western Star 5700XE", "Western Star 4900"],
    price: 95.00, currency: "USD", availability: "In Stock",
    quantityOnHand: 31, leadTimeDays: 1, warehouse: "Atlanta, GA",
    weight: "1.2 lbs", partCondition: "New OEM"
  }
];

// ─── Helper: treat Refold's <nil> as absent ───────────────────────────────────
function param(val) {
  if (!val) return null;
  if (typeof val === 'string' && (val === '<nil>' || val === 'null' || val === 'undefined' || val.trim() === '')) return null;
  return val;
}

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
  const category    = param(req.query.category);
  const oem         = param(req.query.oem);
  const availability = param(req.query.availability);

  if (category)    results = results.filter(p => p.category.toLowerCase() === category.toLowerCase());
  if (oem)         results = results.filter(p => p.oem.toLowerCase() === oem.toLowerCase());
  if (availability) results = results.filter(p => p.availability.toLowerCase() === availability.toLowerCase());

  res.json({
    total: results.length,
    parts: results
  });
});

// Search parts
app.get('/parts/search', (req, res) => {
  const q        = param(req.query.q);
  const category = param(req.query.category);
  const oem      = param(req.query.oem);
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
