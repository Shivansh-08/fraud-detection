// backend/utils/mockData.js

const getRandomElement = (arr) => arr[Math.floor(Math.random() * arr.length)];

// 1. Expanded Data Pools
const USERS = [
  { id: "USR_1001", name: "Alice Smith", home: "New York, USA", avgSpend: 50 },
  { id: "USR_1002", name: "Bob Jones", home: "London, UK", avgSpend: 60 },
  { id: "USR_1003", name: "Charlie Kim", home: "Seoul, South Korea", avgSpend: 40 },
  { id: "USR_1004", name: "Diana Prince", home: "Paris, France", avgSpend: 120 },
  { id: "USR_1005", name: "Evan Wright", home: "Toronto, Canada", avgSpend: 80 },
  { id: "USR_1006", name: "Fiona Gallagher", home: "Chicago, USA", avgSpend: 45 },
  { id: "USR_1007", name: "George Bluth", home: "Los Angeles, USA", avgSpend: 200 },
  { id: "USR_1008", name: "Hannah Lee", home: "Singapore", avgSpend: 90 },
  { id: "USR_1009", name: "Ivan Drago", home: "Moscow, Russia", avgSpend: 55 },
  { id: "USR_1010", name: "Jack Sparrow", home: "Caribbean", avgSpend: 15 }
];

const LOCATIONS = [
  "New York, USA", "London, UK", "Seoul, South Korea", "Paris, France", 
  "Toronto, Canada", "Chicago, USA", "Los Angeles, USA", "Singapore", 
  "Moscow, Russia", "Lagos, Nigeria", "Beijing, China", "Rio de Janeiro, Brazil", 
  "Sydney, Australia", "Berlin, Germany"
];

const MERCHANTS = [
  // Safe Merchants
  "Amazon", "Walmart", "Starbucks", "Uber", "Netflix", "Apple Store", 
  "Whole Foods", "Spotify", "Target", "McDonalds",
  // Suspicious/High Value Merchants
  "Rolex Official", "Crypto Exchange", "Unknown Vendor", "GambleBet.com", 
  "Luxury Jewelers", "Offshore Transfer"
];

const DEVICES = ["iPhone 13", "Samsung S21", "MacBook Pro", "Windows PC", "iPad Air", "Unknown Device"];

const generateMockTransaction = () => {
  const user = getRandomElement(USERS);
  
  // Decide if this specific transaction is suspicious (25% chance)
  const isSuspicious = Math.random() < 0.25;

  let amount, location, merchant, device;

  if (isSuspicious) {
    // --- CREATE A FRAUD PATTERN ---
    const fraudType = Math.floor(Math.random() * 3); // 0, 1, or 2

    if (fraudType === 0) {
      // Type 1: Location Mismatch
      location = getRandomElement(LOCATIONS.filter(l => l !== user.home));
      amount = (Math.random() * 200 + 50).toFixed(2); // Normal amount, wrong place
      merchant = getRandomElement(MERCHANTS.slice(0, 10)); // Normal merchant
    } else if (fraudType === 1) {
      // Type 2: Massive Amount Spike
      location = user.home;
      amount = (Math.random() * 5000 + 2000).toFixed(2); // $2000 - $7000
      merchant = getRandomElement(MERCHANTS);
    } else {
      // Type 3: High Risk Merchant
      location = user.home;
      amount = (Math.random() * 1000 + 100).toFixed(2);
      merchant = getRandomElement(MERCHANTS.slice(10)); // Pick from suspicious list
    }
    device = getRandomElement(DEVICES); // Could be any device

  } else {
    // --- NORMAL TRANSACTION ---
    location = user.home;
    // Amount is close to their average spend (plus/minus 20%)
    amount = (user.avgSpend * (0.8 + Math.random() * 0.4)).toFixed(2);
    merchant = getRandomElement(MERCHANTS.slice(0, 10)); // Pick from safe list
    device = getRandomElement(DEVICES.slice(0, 3)); // Usually uses common phones
  }

  return {
    transactionId: `TXN_${Date.now()}_${Math.floor(Math.random() * 1000)}`,
    userId: user.id,
    userName: user.name,
    userHome: user.home,
    amount: parseFloat(amount),
    currency: "USD",
    timestamp: new Date().toISOString(),
    merchant: merchant,
    location: location,
    ipAddress: `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
    device: device,
    type: isSuspicious ? "Suspicious" : "Normal" // Helper tag (optional for AI, but good for debugging)
  };
};

module.exports = generateMockTransaction;