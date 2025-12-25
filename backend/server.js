require('dotenv').config();
const express = require('express');
const http = require('http');
const mongoose = require('mongoose');
const { Server } = require('socket.io');
const cors = require('cors');
const { GoogleGenerativeAI } = require("@google/generative-ai");

const Transaction = require('./models/Transaction');
const generateMockTransaction = require('./utils/mockData');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*", methods: ["GET", "POST"] }
});

// Load Routes
const authRoute = require('./routes/auth');

app.use(cors());
app.use(express.json());
app.use('/api/auth', authRoute);

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB Connected'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Gemini Setup
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

// --- GLOBAL SYSTEM STATE ---
let isSystemLocked = false; // <--- THE KILL SWITCH VARIABLE

// --- BATCH ANALYSIS FUNCTION ---
const analyzeBatch = async (transactions) => {
  const simplifiedData = transactions.map(t => ({
    id: t.transactionId,
    amount: t.amount,
    home: t.userHome,
    loc: t.location,
    merchant: t.merchant
  }));

  const prompt = `
    Analyze these ${transactions.length} transactions for fraud.
    Data: ${JSON.stringify(simplifiedData)}
    
    CRITICAL: Return a JSON Array with exactly ${transactions.length} objects.
    Format: [{"id": "...", "riskScore": <0-100>, "riskReason": "..."}]
    Do not use Markdown formatting. Just raw JSON.
  `;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    let text = response.text().replace(/```json/g, "").replace(/```/g, "").trim();
    return JSON.parse(text);
  } catch (error) {
    console.error("⚠️ Batch AI Failed:", error.message);
    return null; 
  }
};

// --- FALLBACK LOGIC ---
const getFallbackScore = (t) => {
  let score = 10;
  let reason = "Safe: Normal transaction pattern.";
  if (t.amount > 2000) { score = 85; reason = "High Risk: Large amount."; }
  else if (t.location !== t.userHome) { score = 90; reason = "High Risk: Location mismatch."; }
  return { riskScore: score, riskReason: reason };
};

// --- SOCKET CONNECTION ---
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);
  
  // Send current lock status to new user immediately
  socket.emit('lockdownStatus', isSystemLocked);

  // LISTEN FOR KILL SWITCH COMMAND ⛔
  socket.on('toggleLockdown', (status) => {
    isSystemLocked = status;
    console.log(status ? "⛔ SYSTEM LOCKED DOWN - HALTING TRANSACTIONS" : "✅ SYSTEM UNLOCKED - RESUMING");
    
    // Tell everyone (Frontend) to turn Red/Green
    io.emit('lockdownStatus', isSystemLocked);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected');
  });
});

// --- SMART HYBRID LOOP ---
let ticks = 0;

setInterval(async () => {
  // CRITICAL: IF LOCKED, STOP EVERYTHING HERE!
  if (isSystemLocked) {
    return; 
  }

  ticks++;
  
  // Logic: Run every 5s. Use Real AI every 12th time (60s).
  const useRealAI = (ticks % 12 === 0); 

  console.log(`\n📦 Processing Batch... ${useRealAI ? "✨ (Connecting to Gemini AI)" : "⚡ (Using Local Logic)"}`);

  // 1. Generate 4 mock transactions
  const currentBatch = [];
  for(let i=0; i<4; i++) {
    currentBatch.push(generateMockTransaction());
  }

  let aiResults = null;

  // 2. Decide: Call Google OR Use Local?
  if (useRealAI) {
    try {
      aiResults = await analyzeBatch(currentBatch);
    } catch (err) {
      console.log("⚠️ AI busy, skipping to local...");
    }
  }

  // 3. Process Results
  for (let i = 0; i < currentBatch.length; i++) {
    const rawTx = currentBatch[i];
    let analysis;

    if (aiResults && Array.isArray(aiResults)) {
      const found = aiResults.find(r => r.id === rawTx.transactionId);
      if (found) analysis = found;
    }

    if (!analysis) {
      analysis = getFallbackScore(rawTx);
    }

    // Log the result type
    if (useRealAI && analysis.riskReason.includes("Fallback")) {
       process.stdout.write("."); 
    } else if (useRealAI) {
       console.log(`   🤖 AI Verdict: ${analysis.riskScore}`);
    } else {
       process.stdout.write(".");
    }

    // Save & Emit
    const transactionToSave = new Transaction({
      ...rawTx,
      riskScore: analysis.riskScore,
      riskReason: analysis.riskReason,
      isFraud: analysis.riskScore > 80 
    });

    await transactionToSave.save();
    
    setTimeout(() => {
      // Only emit if still unlocked (edge case)
      if(!isSystemLocked) io.emit('newTransaction', transactionToSave);
    }, i * 1000);
  }
}, 5000); 

// --- SERVER START ---
app.get('/', (req, res) => {
  res.send('Fraud Detection API is Running...');
});

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});