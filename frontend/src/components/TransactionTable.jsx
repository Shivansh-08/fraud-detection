import React from 'react';
import { useSelector } from 'react-redux';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, ShieldCheck, MapPin, CreditCard, Download, FileText } from 'lucide-react';
import jsPDF from 'jspdf';

const TransactionTable = () => {
  const transactions = useSelector((state) => state.data.transactions);

  // --- 1. SINGLE INCIDENT REPORT (Existing) ---
  const generatePDF = (tx) => {
    const doc = new jsPDF();
    // ... (Keep your existing single report logic here if you want, or I can include the simplified version below) ...
    
    // Quick Re-implementation of Single Report for safety:
    const color = tx.riskScore > 80 ? [220, 38, 38] : [16, 185, 129];
    doc.setFillColor(...color);
    doc.rect(0, 0, 210, 20, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.text("TRANSACTION REPORT", 105, 13, { align: "center" });
    doc.setTextColor(0, 0, 0);
    doc.setFontSize(12);
    doc.text(`ID: ${tx.transactionId}`, 20, 40);
    doc.text(`Amount: $${tx.amount}`, 20, 50);
    doc.text(`Risk Score: ${tx.riskScore}`, 20, 60);
    doc.text(`Reason: ${tx.riskReason}`, 20, 70);
    doc.save(`Report_${tx.transactionId}.pdf`);
  };

  // --- 2. FULL AUDIT LOG (New Feature) ---
  const generateAuditLog = () => {
    const doc = new jsPDF();
    const frauds = transactions.filter(t => t.riskScore > 80);

    if (frauds.length === 0) {
      alert("No fraud detected yet to report!");
      return;
    }

    // -- Cover Page --
    doc.setFillColor(220, 38, 38); // Red Background
    doc.rect(0, 0, 210, 40, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(22);
    doc.setFont("helvetica", "bold");
    doc.text("FRAUD AUDIT LOG", 105, 20, { align: "center" });
    
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated: ${new Date().toLocaleString()}`, 105, 32, { align: "center" });

    doc.setTextColor(0, 0, 0);
    doc.setFontSize(14);
    doc.text(`Total Incidents Found: ${frauds.length}`, 20, 60);

    // -- List Loop --
    let y = 80; // Start vertical position

    frauds.forEach((tx, index) => {
      // Check if we need a new page (if near bottom)
      if (y > 270) {
        doc.addPage();
        y = 20; // Reset to top
      }

      doc.setDrawColor(200, 200, 200);
      doc.line(20, y, 190, y); // Top separator
      y += 10;

      doc.setFontSize(12);
      doc.setFont("helvetica", "bold");
      doc.text(`#${index + 1} - ${tx.transactionId}`, 20, y);
      doc.text(`$${tx.amount.toFixed(2)}`, 160, y, { align: "right" });
      
      y += 7;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(10);
      doc.text(`User: ${tx.userId} | Location: ${tx.location}`, 20, y);
      
      y += 7;
      doc.setTextColor(220, 38, 38); // Red text for reason
      doc.text(`Risk: ${tx.riskReason} (Score: ${tx.riskScore})`, 20, y);
      doc.setTextColor(0, 0, 0);

      y += 15; // Space for next item
    });

    // Footer
    const pageCount = doc.internal.getNumberOfPages();
    for(let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(10);
        doc.text('Confidential Security Audit', 105, 290, { align: "center" });
    }

    doc.save("Full_Fraud_Audit_Log.pdf");
  };

  return (
    <div className="bg-slate-800 rounded-xl border border-slate-700 shadow-lg overflow-hidden flex flex-col h-[600px]"> {/* Increased Height for easier reading */}
      
      {/* HEADER */}
      <div className="p-4 border-b border-slate-700 bg-slate-800/50 backdrop-blur-sm z-10 flex justify-between items-center">
        <h3 className="text-xl font-bold text-white flex items-center gap-2">
          <CreditCard className="text-blue-400" />
          Live Transactions
        </h3>
        
        {/* NEW BUTTON: Audit Log */}
        <button 
          onClick={generateAuditLog}
          className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white text-sm font-bold rounded-lg transition-all shadow-lg hover:shadow-red-500/20"
        >
          <FileText size={16} />
          Export Audit Log
        </button>
      </div>

      <div className="overflow-y-auto flex-1 p-2 custom-scrollbar">
        <table className="w-full text-left border-collapse">
          <thead className="text-slate-400 text-xs uppercase bg-slate-900/50 sticky top-0 z-0">
            <tr>
              <th className="p-3 font-semibold">Status</th>
              <th className="p-3 font-semibold">User & ID</th>
              <th className="p-3 font-semibold">Location</th>
              <th className="p-3 font-semibold">Amount</th>
              <th className="p-3 font-semibold">Risk Reason</th>
              <th className="p-3 font-semibold text-center">Action</th>
            </tr>
          </thead>
          <tbody className="text-sm">
            <AnimatePresence initial={false}>
              {transactions.map((tx) => (
                <motion.tr
                  key={tx.transactionId}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className={`border-b border-slate-700/50 hover:bg-slate-700/30 transition-colors ${
                    tx.riskScore > 80 ? 'bg-red-500/5' : ''
                  }`}
                >
                  <td className="p-3">
                    {tx.riskScore > 80 ? (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-red-500/20 text-red-400 text-xs font-bold border border-red-500/30">
                        <ShieldAlert size={12} /> FRAUD ({tx.riskScore})
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-xs font-bold border border-emerald-500/30">
                        <ShieldCheck size={12} /> SAFE ({tx.riskScore})
                      </span>
                    )}
                  </td>
                  <td className="p-3">
                    <div className="font-medium text-white">{tx.userId}</div>
                    <div className="text-xs text-slate-500 font-mono">{tx.transactionId}</div>
                  </td>
                  <td className="p-3 text-slate-300">
                    <div className="flex items-center gap-1">
                      <MapPin size={12} className="text-slate-500" />
                      {tx.location}
                    </div>
                  </td>
                  <td className="p-3 font-bold text-white">
                    ${tx.amount.toFixed(2)}
                  </td>
                  <td className="p-3 text-slate-400 max-w-none" title={tx.riskReason}>
                    {tx.riskReason}
                  </td>
                  <td className="p-3 text-center">
                    <button 
                      onClick={() => generatePDF(tx)}
                      className="p-2 bg-slate-700 hover:bg-blue-600 text-slate-300 hover:text-white rounded-lg transition-colors"
                      title="Download Single Report"
                    >
                      <Download size={16} />
                    </button>
                  </td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;