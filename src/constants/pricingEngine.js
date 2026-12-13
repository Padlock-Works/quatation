// This file encapsulates the pricing logic and data for different services.
// Moving this to a structured object makes it easier to add new services
// without touching the core UI components.

export const SERVICES = {
  web_dev: {
    title: "Business Website",
    currency: "KES ",
    roi_statement: "A clear website helps customers understand your offer and contact your business.",
    labels: {
      types: { landing: "One-page website", corporate: "Business website", ecommerce: "Online store", webapp: "Custom business tool" },
      scale: "Website size",
      scaleOptions: { "1": "1 page", "5": "Up to 5 pages", "10": "Up to 10 pages", "20": "Up to 20 pages" },
      features: {
        blog: "News and updates section",
        contact: "Enquiry form",
        seo: "Google search setup",
        payment_gateway: "M-Pesa payments",
        user_auth: "Customer accounts",
        cms: "Edit website content",
      },
      infrastructure: { hosting: "Hosting", support: "Ongoing support" },
      infrastructureOptions: {
        hosting: { shared: "Basic hosting", vps: "Business hosting", cloud: "Cloud hosting" },
        support: { none: "No support", basic: "Basic support", premium: "Priority support", enterprise: "Business support" },
      },
      monthly: { hosting: "Monthly hosting", support: "Monthly support" },
      monthlyOptions: {
        hosting: { shared: "Basic hosting", vps: "Business hosting", cloud: "Cloud hosting" },
        support: { none: "No support", basic: "Basic support", premium: "Priority support", enterprise: "Business support" },
      },
    },
    basePrices: {
      landing: { price: 15000, sample: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400", desc: "A focused, one-page website that explains your services and helps customers get in touch." },
      corporate: { price: 25000, sample: "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&q=80&w=400", desc: "A multi-page website for businesses that need room to explain their services and share useful information." },
      ecommerce: { price: 45000, sample: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?auto=format&fit=crop&q=80&w=400", desc: "An online shop where customers can browse products and pay using M-Pesa." },
      webapp: { price: 90000, sample: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400", desc: "A custom online tool designed around the way your business works." },
    },
    multipliers: {
      pages: { "1": 1, "5": 1.15, "10": 1.35, "20": 1.7 } // gentler scaling
    },
    features: {
      blog: 5000,
      contact: 1500,
      seo: 8000,
      payment_gateway: 7000, // Affordable M-Pesa setup
      user_auth: 15000,
      cms: 8000,
    },
    infrastructure: {
      hosting: { shared: 3500, vps: 10000, cloud: 25000 },
      support: { none: 0, basic: 2500, premium: 8000, enterprise: 20000 }
    },
    monthly: {
      hosting: { shared: 1000, vps: 2500, cloud: 7000 },
      support: { none: 0, basic: 1500, premium: 5000, enterprise: 15000 }
    }
  },
  cybersecurity: {
    title: "Business Security Review",
    currency: "KES ",
    roi_statement: "A practical security review helps you understand risks and decide what to improve first.",
    labels: {
      types: { audit: "Security review", pentest: "Website security test", compliance: "Data protection review", training: "Staff security training" },
      scale: "Systems covered",
      scaleOptions: { "10": "Up to 10 devices or systems", "50": "Up to 50 devices or systems", "200": "Up to 200 devices or systems", "500": "Up to 500 devices or systems" },
      features: {
        vulnerability_scan: "Check for common security gaps",
        phishing_simulation: "Staff email safety exercise",
        incident_response_plan: "Plan for handling security issues",
        encryption_setup: "Protect stored information",
        firewall_config: "Set up network protection",
        siem_integration: "Ongoing security monitoring",
      },
      infrastructure: { setup: "Where the service runs", reporting: "Report detail" },
      infrastructureOptions: {
        setup: { cloud: "Online service", onprem: "Your own computers", hybrid: "A mix of both" },
        reporting: { standard: "Summary report", executive: "Management report", regulatory: "Compliance report" },
      },
      monthly: { monitoring: "Ongoing checks", support: "Ongoing advice" },
      monthlyOptions: {
        monitoring: { none: "No ongoing checks", basic: "Regular checks", "24/7": "24-hour checks" },
        support: { basic: "Basic advice", retainer: "Monthly advisory" },
      },
    },
    basePrices: {
      audit: { price: 15000, sample: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400", desc: "A review of your current security, with clear suggestions for what to improve next." },
      pentest: { price: 45000, sample: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=400", desc: "A controlled check of your website to find weaknesses before they cause problems." },
      compliance: { price: 30000, sample: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=400", desc: "Practical help preparing for data protection requirements and relevant standards." },
      training: { price: 15000, sample: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=400", desc: "Practical sessions to help staff spot common online scams and protect work accounts." },
    },
    multipliers: {
      assets: { "10": 1, "50": 1.25, "200": 1.6, "500": 2.5 }
    },
    features: {
      vulnerability_scan: 10000,
      phishing_simulation: 15000,
      incident_response_plan: 20000,
      encryption_setup: 15000,
      firewall_config: 10000,
      siem_integration: 45000,
    },
    infrastructure: {
      setup: { cloud: 5000, onprem: 15000, hybrid: 10000 },
      reporting: { standard: 0, executive: 5000, regulatory: 15000 }
    },
    monthly: {
      monitoring: { none: 0, basic: 5000, "24/7": 25000 },
      support: { basic: 4000, retainer: 15000 }
    }
  },
  lodging_bms: {
    title: "Hotel & Guesthouse Booking System",
    currency: "KES ",
    roi_statement: "Keeping reservations and room availability in one place can save staff time and help prevent booking mix-ups.",
    labels: {
      types: { guesthouse: "Guesthouse", hotel: "Hotel", lodge: "Lodge", hostel: "Hostel", resort: "Resort" },
      scale: "Number of rooms",
      scaleOptions: { "5": "Up to 5 rooms", "15": "Up to 15 rooms", "30": "Up to 30 rooms", "50": "Up to 50 rooms", "80": "Up to 80 rooms" },
      features: {
        bms: "Reservations and guest records",
        web: "Business website",
        online_booking: "Online reservations",
        payment_integration: "M-Pesa payments",
      },
      infrastructure: { deployment: "System setup" },
      infrastructureOptions: { deployment: { local: "On-site computer", shared: "Basic online hosting", vps: "Business online hosting" } },
      monthly: { hosting: "Monthly hosting", support: "Monthly support" },
      monthlyOptions: {
        hosting: { local: "On-site computer", shared: "Basic online hosting", vps: "Business online hosting" },
        support: { none: "No support", basic: "Basic support", premium: "Priority support" },
      },
    },
    basePrices: {
      guesthouse: { price: 0, sample: "https://images.unsplash.com/photo-1549294413-26f195200c16?auto=format&fit=crop&q=80&w=400", desc: "A simple way for a guesthouse or Airbnb to keep reservations and room availability in one place." },
      hotel: { price: 0, sample: "https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&q=80&w=400", desc: "A booking system to help hotels manage guest stays and room availability." },
      lodge: { price: 0, sample: "https://images.unsplash.com/photo-1449156001935-d25a91bb5653?auto=format&fit=crop&q=80&w=400", desc: "Booking and guest-management tools suited to safari and nature lodges." },
      hostel: { price: 0, sample: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=400", desc: "A way to manage dorm beds, bookings, and guest details in one place." },
      resort: { price: 0, sample: "https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&q=80&w=400", desc: "Booking and room-management tools for resorts with multiple services." }
    },
    multipliers: {
      rooms: { "5": 0.8, "15": 1, "30": 1.3, "50": 1.6, "80": 2.0 } // 0.8 mult for very small 1-5 room places
    },
    features: {
      bms: { guesthouse: 15000, hotel: 30000, lodge: 25000, hostel: 18000, resort: 40000 },
      web: { guesthouse: 10000, hotel: 20000, lodge: 15000, hostel: 12000, resort: 25000 },
      online_booking: { guesthouse: 8000, hotel: 15000, lodge: 12000, hostel: 8000, resort: 20000 },
      payment_integration: 5000
    },
    infrastructure: {
      deployment: { local: 2500, shared: 5000, vps: 12000 }
    },
    monthly: {
      hosting: { local: 0, shared: 1500, vps: 3500 },
      support: { none: 0, basic: 1500, premium: 5000 }
    }
  }
};

/**
 * Encapsulated calculation engine
 * Keeps UI state separate from service data and quote calculations.
 */
export const calculateServiceQuote = (serviceKey, config) => {
  const service = SERVICES[serviceKey];
  if (!service) return null;

  let dev = 0;
  let breakdown = [];
  const safeConfig = config || {};
  const selectedFeatures = safeConfig.features || {};
  const selectedInfrastructure = safeConfig.infrastructure || {};
  const selectedMonthly = safeConfig.monthly || {};

  // 1. Base Price + Multiplier
  const baseData = service.basePrices[safeConfig.type] || { price: 0 };
  const base = baseData.price;
  const multKey = Object.keys(service.multipliers)[0];
  const mult = service.multipliers[multKey][safeConfig.multiplierValue] || 1;
  const initialCost = Number.isFinite(base * mult) ? base * mult : 0;
  dev += initialCost;
  
  if (initialCost > 0) {
    breakdown.push({ name: service.labels.types[safeConfig.type] || service.title, price: initialCost });
  }

  // 2. Features
  Object.keys(selectedFeatures).forEach(f => {
    if (selectedFeatures[f] && Object.prototype.hasOwnProperty.call(service.features, f)) {
      let price = 0;
      const fData = service.features[f];
      
      if (typeof fData === 'object' && fData !== null && safeConfig.type in fData) {
        price = fData[safeConfig.type] * mult;
      } else {
        price = fData * mult;
      }

      const safePrice = Number.isFinite(price) ? price : 0;
      dev += safePrice;
      if (safePrice > 0) breakdown.push({ name: service.labels.features[f] || f.replace(/_/g, " "), price: safePrice });
    }
  });

  if (dev < 15000) {
    breakdown.push({ name: "Minimum project fee", price: 15000 - dev });
    dev = 15000;
  }

  // 3. Infrastructure / Setup (one-off)
  let setup = 0;
  let setupBreakdown = [];
  Object.keys(service.infrastructure).forEach(infraKey => {
    const selection = selectedInfrastructure[infraKey];
    const price = service.infrastructure[infraKey]?.[selection] || 0;
    const safePrice = Number.isFinite(price) ? price : 0;
    setup += safePrice;
    if (safePrice > 0) {
      const category = service.labels.infrastructure[infraKey] || infraKey;
      const option = service.labels.infrastructureOptions[infraKey]?.[selection] || selection;
      setupBreakdown.push({ name: `${category}: ${option}`, price: safePrice });
    }
  });

  // 4. Monthly Recurring
  let monthly = 0;
  let monthlyBreakdown = [];
  Object.keys(service.monthly).forEach(monthlyKey => {
    const selection = selectedMonthly[monthlyKey];
    const price = service.monthly[monthlyKey]?.[selection] || 0;
    const safePrice = Number.isFinite(price) ? price : 0;
    monthly += safePrice;
    if (safePrice > 0) {
      const category = service.labels.monthly[monthlyKey] || monthlyKey;
      const option = service.labels.monthlyOptions[monthlyKey]?.[selection] || selection;
      monthlyBreakdown.push({ name: `${category}: ${option}`, price: safePrice });
    }
  });

  const total = dev + setup + (monthly * 12);

  return {
    dev,
    setup,
    totalOnceOff: dev + setup,
    monthly,
    total,
    breakdown,        // Project Implementation items
    setupBreakdown,   // Setup & Onboarding items
    monthlyBreakdown, // Monthly recurring items
    currency: service.currency,
    roi_statement: service.roi_statement
  };
};
