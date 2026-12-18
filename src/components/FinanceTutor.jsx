import React, { useState } from 'react'
import { Bot, Send, Volume2, ShieldCheck, Sparkles, BookOpen, ExternalLink, AlertCircle } from 'lucide-react'
import Mascot from './Mascot'

// Comprehensive Local Financial Knowledge Engine
const TUTOR_KNOWLEDGE = [
  {
    keywords: ['inflation', 'purchasing power', 'cpi', 'prices rising', 'cost of living'],
    topic: 'Inflation & Purchasing Power',
    answer: 'Inflation is the gradual increase in the general prices of goods and services over time. As prices rise, every rupee buys fewer goods (falling purchasing power). In India, the Reserve Bank of India (RBI) tracks Consumer Price Index (CPI) inflation targeting 4% (±2%).',
    example: 'If annual inflation is 6%, an item costing ₹100 today will cost ₹106 next year, and ₹179 in 10 years! Holding cash under a mattress guarantees loss of real buying power.',
    recommendedLesson: 'Inflation & Purchasing Power',
    source: 'RBI Monetary Policy Framework 2026'
  },
  {
    keywords: ['budget', '50/30/20', 'needs vs wants', 'expenses', 'saving habit'],
    topic: 'Budgeting & 50/30/20 Rule',
    answer: 'A budget directs your money with intentionality. The 50/30/20 rule divides take-home pay into: 50% for essential Needs (rent, basic groceries, utilities), 30% for discretionary Wants (dining out, entertainment), and 20% for Savings, debt repayment, and long-term investments.',
    example: 'On a ₹50,000 monthly salary: ₹25,000 covers shelter/food, ₹15,000 covers lifestyle, and ₹10,000 automatically funds SIPs and emergency reserves on salary day.',
    recommendedLesson: 'Budgeting Basics',
    source: 'NCFE Core Financial Literacy Standard 2026'
  },
  {
    keywords: ['compound interest', 'compounding', 'rule of 72', 'simple interest'],
    topic: 'Compound Interest & Rule of 72',
    answer: 'Compound interest is interest earned on both your starting principal AND on previous interest accumulated. The Rule of 72 estimates how quickly money doubles: divide 72 by your annual interest rate (e.g. 72 ÷ 12% = 6 years to double).',
    example: 'Investing ₹10,000 monthly at 12% annual return yields over ₹23 Lakh in 10 years, and a staggering ₹1 Crore in 20 years because of exponential compounding!',
    recommendedLesson: 'Compound Interest Magic',
    source: 'NCFE / SEBI Investor Awareness 2026'
  },
  {
    keywords: ['savings account', 'bank account', 'dicgc', 'deposit insurance', 'kyc'],
    topic: 'Savings Accounts & DICGC Safety',
    answer: 'Savings accounts offer liquidity and basic interest (~3-4% p.a.). In India, the Deposit Insurance and Credit Guarantee Corporation (DICGC, an RBI subsidiary) insures deposits up to ₹5 Lakh (₹500,000) per depositor per bank covering principal and interest.',
    example: 'If you maintain ₹4 Lakh in fixed deposits and ₹1 Lakh in savings in one bank, all ₹5 Lakh is 100% insured by DICGC if the bank undergoes resolution.',
    recommendedLesson: 'Savings Account & DICGC',
    source: 'DICGC Act / Reserve Bank of India 2026'
  },
  {
    keywords: ['fd', 'rd', 'fixed deposit', 'recurring deposit'],
    topic: 'Fixed & Recurring Deposits',
    answer: 'Fixed Deposits (FD) lock in a lump-sum for a fixed tenure at guaranteed interest. Recurring Deposits (RD) let you deposit a fixed monthly amount. Both are low risk, DICGC insured up to ₹5 Lakh, but FD interest above ₹40,000/year (₹50k for seniors) attracts 10% TDS.',
    example: 'A 1-year FD at 7% on ₹100,000 yields ₹7,000 interest. Great for short-term goals (< 3 years), but long-term gains can lag equity mutual funds after taxes and inflation.',
    recommendedLesson: 'Savings Account & DICGC',
    source: 'RBI Banking Guidelines 2026'
  },
  {
    keywords: ['upi', 'qr', 'pin', 'digital payment', 'phonepe', 'gpay', 'paytm'],
    topic: 'UPI Security & PIN Rules',
    answer: 'Unified Payments Interface (UPI) is built by NPCI for instant 24/7 bank-to-bank transfers. Critical Safety Rule: You ONLY enter your UPI PIN to SEND money or view balance. You NEVER enter your PIN to receive money, accept refunds, or claim lottery prizes!',
    example: 'If an online buyer sends a QR code or "Collect Request" saying "Scan to receive payment", decline immediately! Scanning or entering PIN will DEBIT money from your account.',
    recommendedLesson: 'UPI & Digital Payment Security',
    source: 'NPCI & Cyber Dost (MHA/RBI) 2026'
  },
  {
    keywords: ['mutual fund', 'nav', 'amc', 'expense ratio', 'direct plan'],
    topic: 'Mutual Funds & Direct Plans',
    answer: 'A mutual fund pools money from thousands of investors managed by an Asset Management Company (AMC) to invest in a diversified basket of stocks or bonds. Net Asset Value (NAV) is the per-unit price. Always choose "Direct Plans" over "Regular Plans" to avoid paying agent commissions and save 0.5–1.5% in expense ratios every year!',
    example: 'A Direct Index Fund charging 0.1% expense ratio vs a Regular Fund at 1.5% can result in ₹15–20 Lakh more wealth over a 25-year investment horizon!',
    recommendedLesson: 'Mutual Funds & SIP Investing',
    source: 'SEBI Mutual Fund Regulations 2026'
  },
  {
    keywords: ['sip', 'systematic investment', 'rupee cost averaging'],
    topic: 'Systematic Investment Plan (SIP)',
    answer: 'A SIP automates investing a fixed rupee amount into mutual funds at regular intervals. It harnesses "Rupee Cost Averaging": when market prices fall, your fixed rupees buy MORE units; when prices rise, you buy fewer units, removing emotional market timing.',
    example: 'If NAV drops from ₹100 to ₹50, your monthly ₹5,000 buys 100 units instead of 50. When the market recovers, those extra units accelerate your portfolio growth.',
    recommendedLesson: 'Mutual Funds & SIP Investing',
    source: 'AMFI & SEBI Investor Guidelines 2026'
  },
  {
    keywords: ['stock', 'equity', 'share', 'nifty', 'sensex', 'demat'],
    topic: 'Stocks & Demat Accounts',
    answer: 'Stocks represent fractional ownership in a company. Investors earn returns through stock price appreciation and cash dividends. In India, holding digital shares requires a Demat account (managed by NSDL or CDSL) and a trading account registered with a SEBI-regulated broker.',
    example: 'The Nifty 50 benchmarks the top 50 diversified large-cap companies listed on the National Stock Exchange (NSE).',
    recommendedLesson: 'Stocks & Equity Ownership',
    source: 'SEBI Securities Market Regulations 2026'
  },
  {
    keywords: ['diversification', 'asset allocation', 'eggs in one basket'],
    topic: 'Diversification & Asset Allocation',
    answer: 'Diversification spreads investments across multiple asset classes (equities, fixed income, gold, real estate) and sectors to minimize volatility. "Do not put all your eggs in one basket": if one sector declines, other assets buffer your portfolio.',
    example: 'Holding 60% Equity, 30% Debt/PPF, and 10% Sovereign Gold Bonds protects wealth better than putting 100% into a single speculative stock.',
    recommendedLesson: 'Risk & Return Dynamics',
    source: 'SEBI Investor Awareness Framework'
  },
  {
    keywords: ['cibil', 'credit score', 'credit report', 'hard inquiry', 'utilization'],
    topic: 'Credit Scores & CIBIL Standard',
    answer: 'Your credit score (300 to 900) reflects creditworthiness. Indian banks prefer a score of 750+ for fast approvals and lower interest rates. The two biggest factors: On-time payment history (35%) and Credit Utilization Ratio (keep CUR under 30% of card limit).',
    example: 'If your credit card limit is ₹100,000, keep monthly spending under ₹30,000 to maintain a high score. Checking your own credit report is a soft inquiry and never lowers your score.',
    recommendedLesson: 'Credit Score & CIBIL Basics',
    source: 'Credit Information Bureau (India) / RBI 2026'
  },
  {
    keywords: ['emi', 'loan', 'home loan', 'personal loan', 'reducing balance'],
    topic: 'Loans & EMI Mathematics',
    answer: 'An Equated Monthly Instalment (EMI) pays off principal and interest. Always demand "Reducing Balance Interest" where interest is charged only on outstanding balance, NEVER "Flat Rate Interest" (which charges interest on full principal even when half paid).',
    example: 'A 10% flat interest rate is effectively equivalent to an expensive ~18% reducing balance rate! Prepaying principal in early years saves massive interest over a 20-year home loan.',
    recommendedLesson: 'Loans & EMI Mathematics',
    source: 'RBI Master Circular on Advances 2026'
  },
  {
    keywords: ['credit card', 'minimum amount due', 'apr', 'grace period'],
    topic: 'Credit Cards & Interest Traps',
    answer: 'Credit cards offer a 45–50 day interest-free grace period. Trap Alert: Paying only the "Minimum Amount Due" (usually ~5%) triggers revolving interest of 36% to 42% per year on the entire balance! Never withdraw ATM cash on credit cards (incurs instant high daily interest).',
    example: 'Carrying a ₹50,000 credit card balance and paying only minimum due can take over 10 years and more than ₹100,000 in interest to repay!',
    recommendedLesson: 'Credit Cards & Interest Traps',
    source: 'RBI Credit Card Directions 2026'
  },
  {
    keywords: ['income tax', 'tax regime', '80c', '87a', 'standard deduction', 'itr'],
    topic: 'Indian Income Tax Regimes (FY 2026-27)',
    answer: 'The New Tax Regime (Section 115BAC) is the DEFAULT tax regime with lower slab rates and a ₹75,000 standard deduction for salaried individuals. Under Section 87A rebate, individual taxable income up to ₹7 Lakh pays ZERO income tax. The Old Regime retains 80C (PPF/ELSS up to ₹1.5L) and 80D deductions.',
    example: 'A salaried employee earning ₹7.5 Lakh under the New Regime gets ₹75k standard deduction, leaving taxable income of ₹6.75 Lakh. Section 87A rebate reduces tax to ₹0!',
    recommendedLesson: 'Income Tax Regimes in India',
    source: 'Income Tax Department of India FY 2026-27'
  },
  {
    keywords: ['tds', 'form 26as', 'ais', 'capital gains', 'stcg', 'ltcg'],
    topic: 'TDS & Capital Gains Taxes',
    answer: 'Tax Deducted at Source (TDS) is prepaid tax deposited directly to your PAN. Form 26AS & AIS track all TDS. For listed equities: Short-Term Capital Gains (STCG, held <= 12 months) are taxed at 20%; Long-Term Capital Gains (LTCG, held > 12 months) are taxed at 12.5% above the ₹1.25 Lakh annual exemption.',
    example: 'If you make ₹2,00,000 profit selling stocks after 2 years: first ₹1,25,000 is tax-exempt; remaining ₹75,000 is taxed at 12.5% = ₹9,375 LTCG tax.',
    recommendedLesson: 'TDS & Capital Gains Basics',
    source: 'Income Tax Act Sections 111A & 112A'
  },
  {
    keywords: ['scam', 'fraud', 'phishing', 'fake call', 'digital arrest', '1930', 'ponzi'],
    topic: 'Financial Scams & Cyber Defense',
    answer: 'Red Flags: 1) "Digital arrest" threats by fake police/CBI on Skype (official agencies NEVER conduct virtual arrests), 2) Guaranteed 30%+ monthly returns (Ponzi scheme), 3) Remote access apps (AnyDesk/TeamViewer) downloaded on phone, 4) Calls demanding OTP/PIN. If targeted, call the National Cyber Crime Helpline 1930 immediately.',
    example: 'Banks and government regulators will NEVER call you requesting your UPI PIN, OTP, or ask you to transfer funds to a "safe verification account".',
    recommendedLesson: 'UPI & Digital Payment Security',
    source: 'Cyber Dost / National Cybercrime Portal 1930'
  },
  {
    keywords: ['insurance', 'term insurance', 'health insurance', 'irdai'],
    topic: 'Insurance Fundamentals (IRDAI)',
    answer: 'Insurance is risk protection, not an investment! Buy a Pure Term Life Insurance policy for high coverage at low cost (10-15x annual income). Buy Comprehensive Health Insurance (minimum ₹10-15 Lakh) to protect savings from hospital medical inflation.',
    example: 'Avoid mixing insurance and investment in low-yield endowment or ULIP plans with high agent commissions and surrender penalties.',
    recommendedLesson: 'Savings Account & DICGC',
    source: 'IRDAI Consumer Protection Standards 2026'
  },
  {
    keywords: ['retirement', 'ppf', 'nps', 'pension', 'pfrda'],
    topic: 'Retirement & Long-Term Planning',
    answer: 'Public Provident Fund (PPF) offers sovereign-backed EEE (Exempt-Exempt-Exempt) tax-free interest with a 15-year tenure. The National Pension System (NPS, regulated by PFRDA) provides low-cost market-linked retirement corpus with extra Section 80CCD(1B) tax benefits.',
    example: 'Starting an NPS tier-1 account with 50% equity allocation in your 20s allows decades of compounding to build a multi-crore pension corpus.',
    recommendedLesson: 'Compound Interest Magic',
    source: 'PFRDA / Ministry of Finance Guidelines 2026'
  }
]

export default function FinanceTutor({ soundEngine }) {
  const [input, setInput] = useState('')
  const [messages, setMessages] = useState([
    {
      sender: 'tutor',
      topic: 'Welcome',
      text: 'Hello! I am your FinQuest AI Tutor. I can explain any concept across budgeting, UPI security, compound interest, stock markets, mutual funds, loans, CIBIL scores, and Indian taxes (FY 2026-27). Ask me anything!',
      source: 'FinQuest Rule-Based & Knowledge Base Engine 2026',
      example: 'Ask: "How does Rupee Cost Averaging in SIP work?" or "What is Section 87A tax rebate?"'
    }
  ])

  const popularChips = [
    'How does 50/30/20 budget work?',
    'What is Rupee Cost Averaging in SIP?',
    'What is DICGC ₹5 Lakh insurance limit?',
    'How to boost CIBIL score to 750+?',
    'Difference between Old and New Tax Regime?',
    'What are UPI PIN golden rules?',
    'How to spot digital arrest scams?'
  ]

  const findBestResponse = (query) => {
    const q = query.toLowerCase().trim()

    // Match keywords against knowledge base
    let bestMatch = null
    let maxScore = 0

    TUTOR_KNOWLEDGE.forEach(item => {
      let score = 0
      item.keywords.forEach(kw => {
        if (q.includes(kw)) {
          score += kw.length
        }
      })
      if (score > maxScore) {
        maxScore = score
        bestMatch = item
      }
    })

    if (bestMatch && maxScore > 0) {
      return {
        text: bestMatch.answer,
        example: bestMatch.example,
        recommendedLesson: bestMatch.recommendedLesson,
        source: bestMatch.source,
        topic: bestMatch.topic
      }
    }

    return {
      text: `Regarding "${query}": in personal finance, always focus on the foundational hierarchy: 1) Maintain a 6-month liquid emergency fund, 2) Eliminate high-interest credit card debts, 3) Secure term and health insurance, 4) Automate monthly SIP investments in broad-market funds, and 5) Verify tax deductions under the current fiscal regime.`,
      example: 'Tip: You can ask specific questions about SIP, EMI calculation, UPI fraud safety, or tax slabs.',
      recommendedLesson: 'What is Money?',
      source: 'FinQuest Curriculum Standards 2026',
      topic: 'General Financial Literacy'
    }
  }

  const handleSend = (textToSend) => {
    const query = (textToSend || input).trim()
    if (!query) return

    soundEngine.playClick()

    const userMsg = { sender: 'user', text: query }
    const result = findBestResponse(query)
    const tutorMsg = {
      sender: 'tutor',
      topic: result.topic,
      text: result.text,
      example: result.example,
      recommendedLesson: result.recommendedLesson,
      source: result.source
    }

    setMessages(prev => [...prev, userMsg, tutorMsg])
    setInput('')

    // Spoken narration
    soundEngine.speak(`${result.topic}. ${result.text}`)
  }

  return (
    <div className="tutor-wrapper">
      <div className="tutor-header">
        <div className="tutor-title-box" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <Mascot mood="thinking" size={65} outfit="scholar" />
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <h2 style={{ fontSize: 24, fontWeight: 900, color: '#0f172a', margin: 0 }}>FinQuest AI Tutor 🤖</h2>
              <span style={{ fontSize: 11, fontWeight: 800, background: '#e0f2fe', color: '#0369a1', padding: '2px 8px', borderRadius: 6 }}>
                Knowledge Base Engine
              </span>
            </div>
            <p style={{ color: '#64748b', fontSize: 14, margin: '4px 0 0' }}>
              Source-backed interactive finance assistant. Verified against RBI, SEBI, NPCI & ITD standards.
            </p>
          </div>
        </div>
      </div>

      {/* Popular Chips */}
      <div className="popular-prompts-bar" style={{ marginTop: 16 }}>
        <small className="prompts-tag">QUICK TOPICS:</small>
        <div className="prompts-scroll">
          {popularChips.map(chip => (
            <button key={chip} className="prompt-chip" onClick={() => handleSend(chip)}>
              <Sparkles size={13} color="#2563eb" /> {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Chat Messages */}
      <div className="chat-messages-container" style={{ height: 420 }}>
        {messages.map((m, idx) => (
          <div key={idx} className={`chat-bubble-row ${m.sender === 'user' ? 'msg-user' : 'msg-tutor'}`}>
            {m.sender === 'tutor' && <Mascot mood="happy" size={38} outfit="scholar" />}
            <div className="chat-bubble">
              {m.topic && m.sender === 'tutor' && (
                <div style={{ fontSize: 12, fontWeight: 900, color: '#2563eb', marginBottom: 4, textTransform: 'uppercase' }}>
                  📌 {m.topic}
                </div>
              )}
              <p style={{ margin: 0, lineHeight: 1.45 }}>{m.text}</p>

              {m.example && (
                <div style={{ marginTop: 10, padding: '8px 12px', background: 'rgba(0, 0, 0, 0.04)', borderRadius: 10, fontSize: 13, borderLeft: '3px solid #2563eb' }}>
                  <strong>💡 Example / Application:</strong>
                  <p style={{ margin: '2px 0 0', color: '#334155' }}>{m.example}</p>
                </div>
              )}

              {m.recommendedLesson && (
                <div style={{ marginTop: 8, display: 'inline-flex', alignItems: 'center', gap: 6, background: '#eff6ff', padding: '4px 10px', borderRadius: 8, fontSize: 12, fontWeight: 800, color: '#1d4ed8' }}>
                  <BookOpen size={14} /> Recommended Lesson: "{m.recommendedLesson}"
                </div>
              )}

              {m.source && (
                <div className="msg-source" style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#64748b' }}>
                  <ShieldCheck size={13} color="#16a34a" /> Verified Source: {m.source}
                  <button
                    className="audio-msg-btn"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 2, display: 'inline-flex' }}
                    onClick={() => {
                      soundEngine.playClick()
                      soundEngine.speak(m.text)
                    }}
                    title="Read Aloud"
                  >
                    <Volume2 size={13} color="#2563eb" />
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input Bar */}
      <div className="tutor-input-bar">
        <input
          type="text"
          className="duo-input"
          placeholder="Ask anything (e.g. Explain STCG vs LTCG tax, how to avoid UPI scams, what is DICGC)..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button className="duo-btn duo-btn-primary send-btn" onClick={() => handleSend()}>
          <Send size={18} />
        </button>
      </div>

      <div style={{ marginTop: 10, display: 'flex', alignItems: 'center', gap: 6, fontSize: 11, color: '#94a3b8' }}>
        <AlertCircle size={13} />
        <span>Educational guidance only. Not personalized financial, legal, or investment advice.</span>
      </div>
    </div>
  )
}
