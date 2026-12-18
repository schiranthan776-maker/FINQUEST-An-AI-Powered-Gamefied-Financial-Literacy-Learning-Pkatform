import React from 'react'
import { ShieldCheck, Calendar, BookOpen, ExternalLink, X } from 'lucide-react'

export default function SourceRegistry({ isOpen, onClose }) {
  if (!isOpen) return null

  const sources = [
    {
      authority: 'Reserve Bank of India (RBI)',
      role: 'Banking Regulations, DICGC Deposit Insurance (₹5 Lakh cover), Digital Security & UPI Guidelines',
      version: 'Master Direction 2026',
      verifiedDate: 'September 2026'
    },
    {
      authority: 'Securities and Exchange Board of India (SEBI)',
      role: 'Investor Awareness Standards, Mutual Fund Expense Ratios, Equity Demat Mandates, Risk Disclosure',
      version: 'SEBI Circular 2026',
      verifiedDate: 'September 2026'
    },
    {
      authority: 'Income Tax Department of India',
      role: 'Direct Tax Regimes (Section 115BAC), Standard Deduction ₹75,000, Section 87A Rebate, Capital Gains Tax rates',
      version: 'Income Tax Act FY 2026-27',
      verifiedDate: 'September 2026'
    },
    {
      authority: 'National Payments Corporation of India (NPCI)',
      role: 'UPI Security Protocols, PIN Safety Guidelines, Cyber Crime Reporting (Helpline 1930)',
      version: 'NPCI Cyber Security Standard 2026',
      verifiedDate: 'September 2026'
    },
    {
      authority: 'National Centre for Financial Education (NCFE)',
      role: 'Core Financial Literacy Framework for India (50/30/20 Budgeting, Compound Math, Credit Scores)',
      version: 'NCFE Standard Curriculum 2026',
      verifiedDate: 'September 2026'
    },
    {
      authority: 'Insurance Regulatory and Development Authority of India (IRDAI)',
      role: 'Life & Health Insurance Standards, Claim Settlement Ratio (CSR) guidelines, Term Insurance rules',
      version: 'IRDAI Master Circular 2026',
      verifiedDate: 'September 2026'
    },
    {
      authority: 'Pension Fund Regulatory and Development Authority (PFRDA)',
      role: 'National Pension System (NPS), Atal Pension Yojana (APY), and Retirement Planning Regulations',
      version: 'PFRDA Pension Guidelines 2026',
      verifiedDate: 'September 2026'
    }
  ]

  return (
    <div className="source-modal-overlay" onClick={onClose}>
      <div className="source-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="source-modal-header">
          <div className="title-with-icon">
            <ShieldCheck size={28} color="#58cc02" />
            <h3>Source & Regulatory Verification Registry</h3>
          </div>
          <button className="modal-close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        <div className="source-modal-body">
          <p className="source-intro">
            FinQuest is built on source-backed financial education standards compliant with Indian regulatory authorities.
            All curriculum content is timestamped and updated.
          </p>

          <div className="sources-list">
            {sources.map((src, idx) => (
              <div key={idx} className="source-item">
                <div className="source-top">
                  <strong>{src.authority}</strong>
                  <span className="date-stamp">
                    <Calendar size={13} /> {src.verifiedDate}
                  </span>
                </div>
                <p className="source-role">{src.role}</p>
                <small className="source-version">Framework: {src.version}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
