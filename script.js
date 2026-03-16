/* ===================================================
   Australia Cost of Living Calculator — Script 2025
=================================================== */

'use strict';

// ─────────────────────────────────────────────────────────────────────────────
// DATA: City defaults
// Rent figures = median weekly rent (Domain/REA 2025) × 52 / 12
// ─────────────────────────────────────────────────────────────────────────────

const CITY_DATA = {
  sydney: {
    name: 'Sydney',
    state: 'NSW',
    rentSingle:      2990,  // ~$690/wk unit
    rentCouple:      3250,  // ~$750/wk 2-bed
    rentFamily:      3890,  // ~$900/wk 3-bed house
    groceriesSingle:  600,
    groceriesCouple:  950,
    groceriesFamily: 1400,
    electricity:      160,
    gas:               60,
    water:             65,
    ptPass:           220,  // Opal weekly cap ~$54/wk × 4
    carFuel:          280,
    carRego:           80,  // ~$950/yr ÷ 12
    carInsurance:     130,
    carService:        80,
    internet:          89,
    phone:             55,
    healthSingle:     160,
    healthCouple:     310,
    healthFamily:     430,
    gym:               65,
    entertainment:    200,
    clothing:         150,
    childcarePerKid: 2200,  // Sydney childcare ~$140-160/day
    diningOut:        300,
    costIndex:        100,
    facts: {
      'Median House Price': '$1.45M',
      'Median Unit Rent/wk': '$690',
      'Population': '5.3M',
      'Unemployment Rate': '3.4%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$98,500/yr',
    },
  },
  melbourne: {
    name: 'Melbourne',
    state: 'VIC',
    rentSingle:      2250,  // ~$520/wk
    rentCouple:      2710,  // ~$625/wk
    rentFamily:      3250,  // ~$750/wk
    groceriesSingle:  570,
    groceriesCouple:  900,
    groceriesFamily: 1320,
    electricity:      140,
    gas:               75,
    water:             55,
    ptPass:           200,  // Myki monthly ~$200
    carFuel:          240,
    carRego:           75,
    carInsurance:     115,
    carService:        75,
    internet:          85,
    phone:             52,
    healthSingle:     150,
    healthCouple:     295,
    healthFamily:     410,
    gym:               60,
    entertainment:    185,
    clothing:         140,
    childcarePerKid: 1900,
    diningOut:        270,
    costIndex:         89,
    facts: {
      'Median House Price': '$920K',
      'Median Unit Rent/wk': '$520',
      'Population': '5.2M',
      'Unemployment Rate': '3.7%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$91,000/yr',
    },
  },
  brisbane: {
    name: 'Brisbane',
    state: 'QLD',
    rentSingle:      2340,  // ~$540/wk
    rentCouple:      2600,  // ~$600/wk
    rentFamily:      3120,  // ~$720/wk
    groceriesSingle:  550,
    groceriesCouple:  870,
    groceriesFamily: 1280,
    electricity:      160,  // QLD higher electricity
    gas:               40,
    water:             60,
    ptPass:           185,
    carFuel:          230,
    carRego:           65,  // QLD rego cheaper
    carInsurance:     110,
    carService:        70,
    internet:          85,
    phone:             50,
    healthSingle:     145,
    healthCouple:     285,
    healthFamily:     400,
    gym:               55,
    entertainment:    170,
    clothing:         130,
    childcarePerKid: 1700,
    diningOut:        240,
    costIndex:         87,
    facts: {
      'Median House Price': '$880K',
      'Median Unit Rent/wk': '$540',
      'Population': '2.7M',
      'Unemployment Rate': '3.5%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$88,000/yr',
    },
  },
  perth: {
    name: 'Perth',
    state: 'WA',
    rentSingle:      2860,  // ~$660/wk — surged due to boom
    rentCouple:      3120,  // ~$720/wk
    rentFamily:      3640,  // ~$840/wk
    groceriesSingle:  540,
    groceriesCouple:  855,
    groceriesFamily: 1250,
    electricity:      175,  // WA Synergy higher tariffs
    gas:               65,
    water:             70,
    ptPass:           170,
    carFuel:          260,
    carRego:           90,
    carInsurance:     120,
    carService:        75,
    internet:          85,
    phone:             50,
    healthSingle:     145,
    healthCouple:     285,
    healthFamily:     400,
    gym:               60,
    entertainment:    165,
    clothing:         130,
    childcarePerKid: 1600,
    diningOut:        225,
    costIndex:         91,
    facts: {
      'Median House Price': '$770K',
      'Median Unit Rent/wk': '$660',
      'Population': '2.2M',
      'Unemployment Rate': '3.2%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$95,000/yr',
    },
  },
  adelaide: {
    name: 'Adelaide',
    state: 'SA',
    rentSingle:      1820,  // ~$420/wk
    rentCouple:      2080,  // ~$480/wk
    rentFamily:      2470,  // ~$570/wk
    groceriesSingle:  520,
    groceriesCouple:  820,
    groceriesFamily: 1200,
    electricity:      165,  // SA highest electricity in world
    gas:               70,
    water:             60,
    ptPass:           110,
    carFuel:          210,
    carRego:           70,
    carInsurance:     105,
    carService:        65,
    internet:          80,
    phone:             48,
    healthSingle:     140,
    healthCouple:     275,
    healthFamily:     390,
    gym:               50,
    entertainment:    155,
    clothing:         120,
    childcarePerKid: 1500,
    diningOut:        200,
    costIndex:         77,
    facts: {
      'Median House Price': '$720K',
      'Median Unit Rent/wk': '$420',
      'Population': '1.4M',
      'Unemployment Rate': '4.0%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$83,000/yr',
    },
  },
  canberra: {
    name: 'Canberra',
    state: 'ACT',
    rentSingle:      2470,  // ~$570/wk
    rentCouple:      2860,  // ~$660/wk
    rentFamily:      3380,  // ~$780/wk
    groceriesSingle:  580,
    groceriesCouple:  910,
    groceriesFamily: 1340,
    electricity:      145,
    gas:               80,
    water:             70,
    ptPass:           175,
    carFuel:          250,
    carRego:           80,
    carInsurance:     120,
    carService:        75,
    internet:          85,
    phone:             52,
    healthSingle:     155,
    healthCouple:     300,
    healthFamily:     420,
    gym:               65,
    entertainment:    190,
    clothing:         145,
    childcarePerKid: 2000,
    diningOut:        260,
    costIndex:         92,
    facts: {
      'Median House Price': '$850K',
      'Median Unit Rent/wk': '$570',
      'Population': '470K',
      'Unemployment Rate': '2.9%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$105,000/yr',
    },
  },
  darwin: {
    name: 'Darwin',
    state: 'NT',
    rentSingle:      1950,  // ~$450/wk
    rentCouple:      2210,  // ~$510/wk
    rentFamily:      2600,  // ~$600/wk
    groceriesSingle:  600,  // Remote premium
    groceriesCouple:  950,
    groceriesFamily: 1400,
    electricity:      200,  // NT high — cooling costs
    gas:               30,
    water:             75,
    ptPass:            90,
    carFuel:          300,  // Higher fuel cost remoteness
    carRego:           85,
    carInsurance:     130,
    carService:        80,
    internet:          95,
    phone:             55,
    healthSingle:     145,
    healthCouple:     285,
    healthFamily:     400,
    gym:               60,
    entertainment:    160,
    clothing:         140,
    childcarePerKid: 1600,
    diningOut:        230,
    costIndex:         84,
    facts: {
      'Median House Price': '$480K',
      'Median Unit Rent/wk': '$450',
      'Population': '150K',
      'Unemployment Rate': '4.5%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$90,000/yr',
    },
  },
  hobart: {
    name: 'Hobart',
    state: 'TAS',
    rentSingle:      1820,  // ~$420/wk
    rentCouple:      2080,  // ~$480/wk
    rentFamily:      2470,  // ~$570/wk
    groceriesSingle:  540,
    groceriesCouple:  855,
    groceriesFamily: 1250,
    electricity:      155,
    gas:               65,
    water:             60,
    ptPass:            90,
    carFuel:          220,
    carRego:           70,
    carInsurance:     100,
    carService:        65,
    internet:          85,
    phone:             48,
    healthSingle:     135,
    healthCouple:     265,
    healthFamily:     375,
    gym:               48,
    entertainment:    150,
    clothing:         120,
    childcarePerKid: 1400,
    diningOut:        195,
    costIndex:         74,
    facts: {
      'Median House Price': '$620K',
      'Median Unit Rent/wk': '$420',
      'Population': '240K',
      'Unemployment Rate': '3.9%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$78,000/yr',
    },
  },
  goldcoast: {
    name: 'Gold Coast',
    state: 'QLD',
    rentSingle:      2470,  // ~$570/wk
    rentCouple:      2730,  // ~$630/wk
    rentFamily:      3250,  // ~$750/wk
    groceriesSingle:  550,
    groceriesCouple:  870,
    groceriesFamily: 1280,
    electricity:      155,
    gas:               40,
    water:             58,
    ptPass:            160,
    carFuel:          240,
    carRego:           65,
    carInsurance:     115,
    carService:        70,
    internet:          85,
    phone:             50,
    healthSingle:     145,
    healthCouple:     285,
    healthFamily:     400,
    gym:               60,
    entertainment:    180,
    clothing:         135,
    childcarePerKid: 1700,
    diningOut:        255,
    costIndex:         88,
    facts: {
      'Median House Price': '$875K',
      'Median Unit Rent/wk': '$570',
      'Population': '760K',
      'Unemployment Rate': '3.8%',
      'Min Wage (2025)': '$24.10/hr',
      'Average Salary': '$82,000/yr',
    },
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// ATO 2025-26 Income Tax Brackets (Resident)
// Stage 3 tax cuts now in effect
// ─────────────────────────────────────────────────────────────────────────────

const TAX_BRACKETS = [
  { min: 0,        max: 18200,   rate: 0.00, base: 0       },
  { min: 18201,    max: 45000,   rate: 0.19, base: 0       },
  { min: 45001,    max: 135000,  rate: 0.325,base: 5092    },
  { min: 135001,   max: 190000,  rate: 0.37, base: 34247   },
  { min: 190001,   max: Infinity,rate: 0.45, base: 54097   },
];

const MEDICARE_RATE = 0.02;
const MEDICARE_SHADE_IN_LOWER = 26000;
const MEDICARE_SHADE_IN_UPPER = 32500;
const LOW_INCOME_TAX_OFFSET_MAX = 700;
const LOW_INCOME_TAX_OFFSET_PHASE_END = 66667;

function calcIncomeTax(grossAnnual) {
  let tax = 0;
  for (const bracket of TAX_BRACKETS) {
    if (grossAnnual <= bracket.min) break;
    const taxable = Math.min(grossAnnual, bracket.max) - bracket.min;
    tax += taxable * bracket.rate;
  }
  // Low Income Tax Offset
  let lito = 0;
  if (grossAnnual <= 37500) {
    lito = LOW_INCOME_TAX_OFFSET_MAX;
  } else if (grossAnnual <= LOW_INCOME_TAX_OFFSET_PHASE_END) {
    lito = Math.max(0, LOW_INCOME_TAX_OFFSET_MAX - (grossAnnual - 37500) * 0.015);
  }
  tax = Math.max(0, tax - lito);
  return tax;
}

function calcMedicare(grossAnnual) {
  if (grossAnnual <= MEDICARE_SHADE_IN_LOWER) return 0;
  if (grossAnnual <= MEDICARE_SHADE_IN_UPPER) {
    return (grossAnnual - MEDICARE_SHADE_IN_LOWER) * 0.1;
  }
  return grossAnnual * MEDICARE_RATE;
}

// Binary search: given required net annual, find gross salary needed
function grossForNet(netAnnual) {
  let lo = netAnnual, hi = netAnnual * 2.5;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const tax = calcIncomeTax(mid);
    const medicare = calcMedicare(mid);
    const netMid = mid - tax - medicare;
    if (Math.abs(netMid - netAnnual) < 0.5) return mid;
    if (netMid < netAnnual) lo = mid; else hi = mid;
  }
  return (lo + hi) / 2;
}

// ─────────────────────────────────────────────────────────────────────────────
// Utility helpers
// ─────────────────────────────────────────────────────────────────────────────

function fmt(n) {
  if (n === undefined || n === null || isNaN(n)) return '$0';
  return '$' + Math.round(n).toLocaleString('en-AU');
}

function getVal(id) {
  const el = document.getElementById(id);
  if (!el) return 0;
  return parseFloat(el.value) || 0;
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el) el.value = val;
}

function city() { return document.getElementById('city').value; }
function household() { return document.getElementById('household').value; }
function kids() { return parseInt(document.getElementById('kids').value) || 1; }
function transportType() { return document.getElementById('transport-type').value; }

// ─────────────────────────────────────────────────────────────────────────────
// Event handlers
// ─────────────────────────────────────────────────────────────────────────────

function onCityChange() {
  loadCityDefaults();
  calculate();
  renderCityInfo();
}

function onHouseholdChange() {
  const h = household();
  document.getElementById('kids-row').style.display = h === 'family' ? 'flex' : 'none';
  document.getElementById('family-section').style.display = h === 'family' ? 'block' : 'none';
  loadCityDefaults();
  calculate();
}

function onTransportChange() {
  const t = transportType();
  document.getElementById('pt-fields').style.display = (t === 'pt' || t === 'both') ? 'block' : 'none';
  document.getElementById('car-fields').style.display = (t === 'car' || t === 'both') ? 'block' : 'none';
  loadCityDefaults();
  calculate();
}

function switchTab(name, btn) {
  document.querySelectorAll('.tab-panel').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.tab-btn').forEach(b => {
    b.classList.remove('active');
    b.setAttribute('aria-selected', 'false');
  });
  document.getElementById('tab-' + name).classList.add('active');
  btn.classList.add('active');
  btn.setAttribute('aria-selected', 'true');
  if (name === 'compare') renderComparison();
  if (name === 'index') renderCostIndex();
}

function resetDefaults() {
  loadCityDefaults();
  calculate();
}

function copyAddr(id, btn) {
  const text = document.getElementById(id).textContent;
  navigator.clipboard.writeText(text).then(() => {
    const orig = btn.textContent;
    btn.textContent = 'Copied!';
    btn.classList.add('copied');
    setTimeout(() => {
      btn.textContent = orig;
      btn.classList.remove('copied');
    }, 2000);
  });
}

// ─────────────────────────────────────────────────────────────────────────────
// Load defaults for selected city + household
// ─────────────────────────────────────────────────────────────────────────────

function loadCityDefaults() {
  const d = CITY_DATA[city()];
  const h = household();
  const t = transportType();
  const kidsCount = h === 'family' ? kids() : 0;

  // Rent
  const rent = h === 'single' ? d.rentSingle : h === 'couple' ? d.rentCouple : d.rentFamily;
  setVal('rent', rent);
  document.getElementById('rent-hint').textContent =
    `(median ${d.name} ${h === 'single' ? '1-bed' : h === 'couple' ? '2-bed' : '3-bed'})`;

  // Groceries
  const groc = h === 'single' ? d.groceriesSingle : h === 'couple' ? d.groceriesCouple : d.groceriesFamily;
  setVal('groceries', groc);

  // Dining
  setVal('dining', d.diningOut);

  // Utilities
  setVal('electricity', d.electricity);
  setVal('gas', d.gas);
  setVal('water', d.water);

  // Transport
  setVal('pt-pass', d.ptPass);
  setVal('car-fuel', d.carFuel);
  setVal('car-rego', d.carRego);
  setVal('car-insurance', d.carInsurance);
  setVal('car-service', d.carService);

  // Comms
  setVal('internet', d.internet);
  setVal('phone', d.phone);

  // Health
  const health = h === 'single' ? d.healthSingle : h === 'couple' ? d.healthCouple : d.healthFamily;
  setVal('health', health);
  setVal('gym', d.gym);

  // Childcare
  setVal('childcare', kidsCount * d.childcarePerKid);

  // Lifestyle
  setVal('entertainment', d.entertainment);
  setVal('clothing', d.clothing);

  // Savings
  setVal('savings', 1000);
}

// ─────────────────────────────────────────────────────────────────────────────
// Main calculation
// ─────────────────────────────────────────────────────────────────────────────

function calculate() {
  const h = household();
  const t = transportType();

  const rent        = getVal('rent');
  const groceries   = getVal('groceries');
  const dining      = getVal('dining');
  const electricity = getVal('electricity');
  const gas         = getVal('gas');
  const water       = getVal('water');
  const internet    = getVal('internet');
  const phone       = getVal('phone');
  const health      = getVal('health');
  const gym         = getVal('gym');
  const childcare   = h === 'family' ? getVal('childcare') : 0;
  const entertainment = getVal('entertainment');
  const clothing    = getVal('clothing');
  const savings     = getVal('savings');

  // Transport
  let transport = 0;
  if (t === 'pt' || t === 'both') transport += getVal('pt-pass');
  if (t === 'car' || t === 'both') {
    transport += getVal('car-fuel') + getVal('car-rego') + getVal('car-insurance') + getVal('car-service');
  }

  const breakdown = [
    { label: 'Rent / Mortgage',       value: rent        },
    { label: 'Groceries',             value: groceries   },
    { label: 'Dining Out / Takeaway', value: dining      },
    { label: 'Electricity',           value: electricity },
    { label: 'Gas',                   value: gas         },
    { label: 'Water / Council',       value: water       },
    { label: 'Transport',             value: transport   },
    { label: 'Internet / NBN',        value: internet    },
    { label: 'Mobile Phone',          value: phone       },
    { label: 'Private Health',        value: health      },
    { label: 'Gym / Activities',      value: gym         },
    h === 'family' ? { label: 'Childcare / Education', value: childcare } : null,
    { label: 'Entertainment',         value: entertainment },
    { label: 'Clothing / Personal',   value: clothing    },
    { label: 'Savings Goal',          value: savings     },
  ].filter(Boolean);

  const totalMonthly = breakdown.reduce((s, r) => s + r.value, 0);
  const totalAnnual  = totalMonthly * 12;

  // Salary calculation
  const grossAnnual  = grossForNet(totalAnnual);
  const tax          = calcIncomeTax(grossAnnual);
  const medicare     = calcMedicare(grossAnnual);
  const netAnnual    = grossAnnual - tax - medicare;
  const netMonthly   = netAnnual / 12;

  // Render breakdown
  const maxVal = Math.max(...breakdown.map(r => r.value), 1);
  const list = document.getElementById('breakdown-list');
  list.innerHTML = breakdown.map(row => `
    <div class="breakdown-row">
      <span class="breakdown-label">${row.label}</span>
      <div class="breakdown-bar-wrap">
        <div class="breakdown-bar" style="width:${Math.round((row.value / maxVal) * 100)}%"></div>
      </div>
      <span class="breakdown-amount">${fmt(row.value)}</span>
    </div>
  `).join('');

  document.getElementById('monthly-total').textContent = fmt(totalMonthly);
  document.getElementById('annual-total').textContent  = fmt(totalAnnual);

  // Salary panel
  document.getElementById('gross-salary').textContent = fmt(grossAnnual);
  document.getElementById('sb-gross').textContent     = fmt(grossAnnual);
  document.getElementById('sb-tax').textContent       = '-' + fmt(tax);
  document.getElementById('sb-medicare').textContent  = '-' + fmt(medicare);
  document.getElementById('sb-net').textContent       = fmt(netAnnual);
  document.getElementById('sb-net-monthly').textContent = fmt(netMonthly);
}

// ─────────────────────────────────────────────────────────────────────────────
// City info panel
// ─────────────────────────────────────────────────────────────────────────────

function renderCityInfo() {
  const d = CITY_DATA[city()];
  document.getElementById('city-info-title').textContent = `${d.name} — City Overview`;
  const el = document.getElementById('city-facts');
  el.innerHTML = Object.entries(d.facts).map(([k, v]) => `
    <div class="city-fact">
      <div class="city-fact-label">${k}</div>
      <div class="city-fact-value">${v}</div>
    </div>
  `).join('');
}

// ─────────────────────────────────────────────────────────────────────────────
// City Comparison table
// ─────────────────────────────────────────────────────────────────────────────

function getCityMonthlyTotal(cityKey, householdType) {
  const d = CITY_DATA[cityKey];
  const h = householdType;
  const rent = h === 'single' ? d.rentSingle : h === 'couple' ? d.rentCouple : d.rentFamily;
  const groc = h === 'single' ? d.groceriesSingle : h === 'couple' ? d.groceriesCouple : d.groceriesFamily;
  const health = h === 'single' ? d.healthSingle : h === 'couple' ? d.healthCouple : d.healthFamily;
  return {
    rent,
    groceries: groc + d.diningOut,
    utilities: d.electricity + d.gas + d.water,
    transport: d.ptPass,
    comms: d.internet + d.phone,
    health: health + d.gym,
    lifestyle: d.entertainment + d.clothing,
    savings: 1000,
  };
}

function renderComparison() {
  const cityA = document.getElementById('compare-city-a').value;
  const cityB = document.getElementById('compare-city-b').value;
  const h = 'single'; // comparison uses single-person baseline
  const dA = CITY_DATA[cityA];
  const dB = CITY_DATA[cityB];
  const mA = getCityMonthlyTotal(cityA, h);
  const mB = getCityMonthlyTotal(cityB, h);

  const rows = [
    { label: 'Rent (1-bed unit)', kA: mA.rent, kB: mB.rent },
    { label: 'Food & Dining', kA: mA.groceries, kB: mB.groceries },
    { label: 'Utilities', kA: mA.utilities, kB: mB.utilities },
    { label: 'Public Transport', kA: mA.transport, kB: mB.transport },
    { label: 'Internet & Phone', kA: mA.comms, kB: mB.comms },
    { label: 'Health & Fitness', kA: mA.health, kB: mB.health },
    { label: 'Lifestyle', kA: mA.lifestyle, kB: mB.lifestyle },
    { label: 'Savings Goal', kA: mA.savings, kB: mB.savings },
  ];

  const totalA = Object.values(mA).reduce((s, v) => s + v, 0);
  const totalB = Object.values(mB).reduce((s, v) => s + v, 0);
  const grossA = grossForNet(totalA * 12);
  const grossB = grossForNet(totalB * 12);

  function diffChip(a, b) {
    if (a === b) return '';
    const pct = Math.round(Math.abs(a - b) / Math.max(a, b) * 100);
    if (b < a) return `<span class="compare-diff-chip chip-cheaper">−${pct}%</span>`;
    return `<span class="compare-diff-chip chip-pricier">+${pct}%</span>`;
  }

  const tableRows = rows.map(r => `
    <tr>
      <td>${r.label}</td>
      <td>${fmt(r.kA)}</td>
      <td class="${r.kB < r.kA ? 'cheaper' : r.kB > r.kA ? 'pricier' : ''}">${fmt(r.kB)}${diffChip(r.kA, r.kB)}</td>
    </tr>
  `).join('');

  const html = `
    <div style="overflow-x:auto">
    <table class="compare-table">
      <thead>
        <tr>
          <th>Category</th>
          <th>${dA.name}, ${dA.state}</th>
          <th>${dB.name}, ${dB.state}</th>
        </tr>
      </thead>
      <tbody>
        ${tableRows}
        <tr class="total-row">
          <td>Total Monthly</td>
          <td>${fmt(totalA)}</td>
          <td class="${totalB < totalA ? 'cheaper' : totalB > totalA ? 'pricier' : ''}">${fmt(totalB)}${diffChip(totalA, totalB)}</td>
        </tr>
        <tr class="total-row">
          <td>Total Annual</td>
          <td>${fmt(totalA * 12)}</td>
          <td class="${totalB < totalA ? 'cheaper' : totalB > totalA ? 'pricier' : ''}">${fmt(totalB * 12)}</td>
        </tr>
        <tr class="total-row">
          <td>Required Gross Salary</td>
          <td>${fmt(grossA)}/yr</td>
          <td class="${grossB < grossA ? 'cheaper' : grossB > grossA ? 'pricier' : ''}">${fmt(grossB)}/yr</td>
        </tr>
        <tr>
          <td>Cost Index (Sydney=100)</td>
          <td>${dA.costIndex}</td>
          <td class="${dB.costIndex < dA.costIndex ? 'cheaper' : dB.costIndex > dA.costIndex ? 'pricier' : ''}">${dB.costIndex}</td>
        </tr>
      </tbody>
    </table>
    </div>
  `;

  document.getElementById('comparison-table-wrap').innerHTML = html;
}

// ─────────────────────────────────────────────────────────────────────────────
// Cost Index table
// ─────────────────────────────────────────────────────────────────────────────

function renderCostIndex() {
  const sorted = Object.entries(CITY_DATA)
    .map(([key, d]) => ({ key, name: d.name, state: d.state, index: d.costIndex }))
    .sort((a, b) => b.index - a.index);

  const maxIndex = sorted[0].index;

  // Color scale: most expensive = red → green for cheapest
  function barColor(index) {
    if (index >= 95) return '#ef4444';
    if (index >= 88) return '#fb923c';
    if (index >= 80) return '#fbbf24';
    return '#22c55e';
  }

  const html = sorted.map((city, i) => `
    <div class="index-item">
      <span class="index-rank">#${i + 1}</span>
      <span class="index-city">${city.name}, ${city.state}</span>
      <div class="index-bar-wrap">
        <div class="index-bar" style="width:${Math.round((city.index / maxIndex) * 100)}%;background:${barColor(city.index)}"></div>
      </div>
      <span class="index-score" style="color:${barColor(city.index)}">${city.index}</span>
    </div>
  `).join('');

  document.getElementById('cost-index-list').innerHTML = html;
}

// ─────────────────────────────────────────────────────────────────────────────
// Init
// ─────────────────────────────────────────────────────────────────────────────

function init() {
  // Show/hide fields for initial state
  document.getElementById('car-fields').style.display = 'none';
  document.getElementById('kids-row').style.display = 'none';
  document.getElementById('family-section').style.display = 'none';

  loadCityDefaults();
  calculate();
  renderCityInfo();
}

document.addEventListener('DOMContentLoaded', init);
