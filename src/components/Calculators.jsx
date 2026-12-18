import React, { useState, useMemo } from 'react'
import {
  Calculator,
  PieChart,
  TrendingUp,
  Landmark,
  Flame,
  ShieldCheck,
  Scale,
  Sparkles,
  DollarSign,
  AlertCircle,
  CheckCircle2,
  HelpCircle
} from 'lucide-react'

export default function Calculators({ soundEngine }) {
  const [tab, setTab] = useState('budget')

  // 1. Budget Calculator State
  const [income, setIncome] = useState(60000)
  const [rentExpense, setRentExpense] = useState(18000)
  const [foodExpense, setFoodExpense] = useState(10000)
  const [utilitiesExpense, setUtilitiesExpense] = useState(4000)
  const [wantsExpense, setWantsExpense] = useState(12000)

  const budgetCalc = useMemo(() => {
    const totalNeeds = rentExpense + foodExpense + utilitiesExpense
    const totalWants = wantsExpense
    const totalExpenses = totalNeeds + totalWants
    const remainingSavings = Math.max(0, income - totalExpenses)
    const savingsRate = income > 0 ? Math.round((remainingSavings / income) * 100) : 0
    const needsPct = income > 0 ? Math.round((totalNeeds / income) * 100) : 0
    const wantsPct = income > 0 ? Math.round((totalWants / income) * 100) : 0

    return {
      totalNeeds,
      totalWants,
      totalExpenses,
      remainingSavings,
      savingsRate,
      needsPct,
      wantsPct
    }
  }, [income, rentExpense, foodExpense, utilitiesExpense, wantsExpense])

  // 2. SIP Calculator State
  const [sipAmount, setSipAmount] = useState(5000)
  const [sipYears, setSipYears] = useState(10)
  const [sipRate, setSipRate] = useState(12)

  const sipCalc = useMemo(() => {
    const i = sipRate / 12 / 100
    const n = sipYears * 12
    const totalInvested = sipAmount * n
    let futureValue = 0
    if (i === 0) {
      futureValue = totalInvested
    } else {
      futureValue = sipAmount * ((Math.pow(1 + i, n) - 1) / i) * (1 + i)
    }
    const totalGains = Math.max(0, Math.round(futureValue - totalInvested))
    return {
      invested: totalInvested,
      futureValue: Math.round(futureValue),
      gains: totalGains
    }
  }, [sipAmount, sipYears, sipRate])

  // 3. EMI Calculator State
  const [loanAmount, setLoanAmount] = useState(1000000)
  const [loanRate, setLoanRate] = useState(9.5)
  const [loanMonths, setLoanMonths] = useState(120)

  const emiCalc = useMemo(() => {
    const r = loanRate / 12 / 100
    const n = loanMonths
    if (!r || !n || loanAmount <= 0) return { emi: 0, totalRepayment: 0, totalInterest: 0 }
    const emi = (loanAmount * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
    const totalRepayment = emi * n
    const totalInterest = totalRepayment - loanAmount
    return {
      emi: Math.round(emi),
      totalRepayment: Math.round(totalRepayment),
      totalInterest: Math.round(totalInterest)
    }
  }, [loanAmount, loanRate, loanMonths])

  // 4. Compound Interest Calculator State
  const [ciPrincipal, setCiPrincipal] = useState(100000)
  const [ciRate, setCiRate] = useState(8)
  const [ciYears, setCiYears] = useState(5)
  const [ciFrequency, setCiFrequency] = useState(4) // 1: Annual, 2: Semi-annual, 4: Quarterly, 12: Monthly

  const ciCalc = useMemo(() => {
    const P = ciPrincipal
    const r = ciRate / 100
    const n = ciFrequency
    const t = ciYears
    const amount = P * Math.pow(1 + r / n, n * t)
    const interestEarned = amount - P
    return {
      maturityAmount: Math.round(amount),
      interestEarned: Math.round(interestEarned)
    }
  }, [ciPrincipal, ciRate, ciYears, ciFrequency])

  // 5. Inflation Calculator State
  const [currentCash, setCurrentCash] = useState(100000)
  const [inflationRate, setInflationRate] = useState(6)
  const [inflationYears, setInflationYears] = useState(10)

  const inflationCalc = useMemo(() => {
    const futureCost = Math.round(currentCash * Math.pow(1 + inflationRate / 100, inflationYears))
    const futureBuyingPower = Math.round(currentCash / Math.pow(1 + inflationRate / 100, inflationYears))
    const purchasingLoss = currentCash - futureBuyingPower
    return { futureCost, futureBuyingPower, purchasingLoss }
  }, [currentCash, inflationRate, inflationYears])

  // 6. Emergency Fund Calculator State
  const [monthlyEssential, setMonthlyEssential] = useState(30000)
  const [targetMonths, setTargetMonths] = useState(6)
  const [currentEmergencySavings, setCurrentEmergencySavings] = useState(90000)

  const emergencyCalc = useMemo(() => {
    const targetCorpus = monthlyEssential * targetMonths
    const gap = Math.max(0, targetCorpus - currentEmergencySavings)
    const fundedPct = targetCorpus > 0 ? Math.min(100, Math.round((currentEmergencySavings / targetCorpus) * 100)) : 100
    return { targetCorpus, gap, fundedPct }
  }, [monthlyEssential, targetMonths, currentEmergencySavings])

  // 7. Net Worth Calculator State
  const [nwCash, setNwcash] = useState(50000)
  const [nwDeposits, setNwDeposits] = useState(150000)
  const [nwInvestments, setNwInvestments] = useState(400000)
  const [nwPropertyGold, setNwPropertyGold] = useState(600000)
  const [nwHomeLoan, setNwHomeLoan] = useState(500000)
  const [nwPersonalLoan, setNwPersonalLoan] = useState(100000)
  const [nwCreditCardDebt, setNwCreditCardDebt] = useState(20000)

  const nwCalc = useMemo(() => {
    const totalAssets = nwCash + nwDeposits + nwInvestments + nwPropertyGold
    const totalLiabilities = nwHomeLoan + nwPersonalLoan + nwCreditCardDebt
    const netWorth = totalAssets - totalLiabilities
    const debtToAsset = totalAssets > 0 ? Math.round((totalLiabilities / totalAssets) * 100) : 0
    return { totalAssets, totalLiabilities, netWorth, debtToAsset }
  }, [nwCash, nwDeposits, nwInvestments, nwPropertyGold, nwHomeLoan, nwPersonalLoan, nwCreditCardDebt])

  const switchTab = (newTab) => {
    soundEngine.playClick()
    setTab(newTab)
  }

  return (
    <div className="calc-suite-wrapper">
      <div className="calc-header">
        <h2 style={{ fontSize: 28, fontWeight: 900, color: '#0f172a' }}>Financial Calculators Suite 🧮</h2>
        <p style={{ color: '#64748b', fontSize: 15, margin: '4px 0 0' }}>
          7 verified financial tools to plan budgets, compound investments, calculate EMIs, evaluate inflation, and assess net worth.
        </p>
      </div>

      {/* 7 Calculator Tabs */}
      <div className="calc-tabs-bar" style={{ marginTop: 20 }}>
        <button className={`calc-tab-btn ${tab === 'budget' ? 'tab-active' : ''}`} onClick={() => switchTab('budget')}>
          <PieChart size={17} /> 1. Budget
        </button>
        <button className={`calc-tab-btn ${tab === 'sip' ? 'tab-active' : ''}`} onClick={() => switchTab('sip')}>
          <TrendingUp size={17} /> 2. SIP Wealth
        </button>
        <button className={`calc-tab-btn ${tab === 'emi' ? 'tab-active' : ''}`} onClick={() => switchTab('emi')}>
          <Landmark size={17} /> 3. Loan EMI
        </button>
        <button className={`calc-tab-btn ${tab === 'ci' ? 'tab-active' : ''}`} onClick={() => switchTab('ci')}>
          <Sparkles size={17} /> 4. Compound Interest
        </button>
        <button className={`calc-tab-btn ${tab === 'inflation' ? 'tab-active' : ''}`} onClick={() => switchTab('inflation')}>
          <Flame size={17} /> 5. Inflation
        </button>
        <button className={`calc-tab-btn ${tab === 'emergency' ? 'tab-active' : ''}`} onClick={() => switchTab('emergency')}>
          <ShieldCheck size={17} /> 6. Emergency Fund
        </button>
        <button className={`calc-tab-btn ${tab === 'networth' ? 'tab-active' : ''}`} onClick={() => switchTab('networth')}>
          <Scale size={17} /> 7. Net Worth
        </button>
      </div>

      {/* 1. Budget Calculator */}
      {tab === 'budget' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Monthly Cash Flow & 50/30/20 Budget</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>NCFE Core Framework</small>
          </div>
          <div className="calc-inputs-grid-2">
            <div className="input-group">
              <label>Monthly Take-Home Income (₹)</label>
              <input
                type="number"
                className="duo-input"
                value={income}
                onChange={(e) => setIncome(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Housing & Rent (Needs) (₹)</label>
              <input
                type="number"
                className="duo-input"
                value={rentExpense}
                onChange={(e) => setRentExpense(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Groceries & Food (Needs) (₹)</label>
              <input
                type="number"
                className="duo-input"
                value={foodExpense}
                onChange={(e) => setFoodExpense(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Utilities & Transport (Needs) (₹)</label>
              <input
                type="number"
                className="duo-input"
                value={utilitiesExpense}
                onChange={(e) => setUtilitiesExpense(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group" style={{ gridColumn: 'span 2' }}>
              <label>Discretionary Wants (Dining, Shopping, Entertainment) (₹)</label>
              <input
                type="number"
                className="duo-input"
                value={wantsExpense}
                onChange={(e) => setWantsExpense(Math.max(0, Number(e.target.value)))}
              />
            </div>
          </div>

          <div className="budget-results-grid">
            <div className="b-card b-needs">
              <span className="b-tag">NEEDS ({budgetCalc.needsPct}% vs 50% target)</span>
              <h4>₹{budgetCalc.totalNeeds.toLocaleString()}</h4>
              <p>Rent, groceries, utilities, transport</p>
            </div>
            <div className="b-card b-wants">
              <span className="b-tag">WANTS ({budgetCalc.wantsPct}% vs 30% target)</span>
              <h4>₹{budgetCalc.totalWants.toLocaleString()}</h4>
              <p>Dining out, subscriptions, leisure</p>
            </div>
            <div className="b-card b-savings">
              <span className="b-tag">SAVINGS RATE ({budgetCalc.savingsRate}%)</span>
              <h4 style={{ color: '#16a34a' }}>₹{budgetCalc.remainingSavings.toLocaleString()}</h4>
              <p>Available surplus for SIPs & Emergency Fund</p>
            </div>
          </div>
        </div>
      )}

      {/* 2. SIP Wealth Calculator */}
      {tab === 'sip' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Systematic Investment Plan (SIP) Calculator</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>AMFI / SEBI Model</small>
          </div>
          <div className="calc-inputs-grid">
            <div className="input-group">
              <label>Monthly Contribution: ₹{sipAmount.toLocaleString()}</label>
              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                className="duo-slider"
                value={sipAmount}
                onChange={(e) => setSipAmount(Number(e.target.value))}
              />
            </div>
            <div className="input-group">
              <label>Investment Tenure: {sipYears} Years</label>
              <input
                type="range"
                min="1"
                max="35"
                className="duo-slider"
                value={sipYears}
                onChange={(e) => setSipYears(Number(e.target.value))}
              />
            </div>
            <div className="input-group">
              <label>Assumed Annual Growth: {sipRate}% p.a.</label>
              <input
                type="range"
                min="2"
                max="25"
                step="0.5"
                className="duo-slider"
                value={sipRate}
                onChange={(e) => setSipRate(Number(e.target.value))}
              />
            </div>
          </div>

          <div className="sip-summary-box" style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, marginTop: 24 }}>
            <div className="stat-card">
              <small style={{ color: '#64748b', fontWeight: 800 }}>Total Invested</small>
              <div className="stat-num">₹{sipCalc.invested.toLocaleString()}</div>
            </div>
            <div className="stat-card">
              <small style={{ color: '#16a34a', fontWeight: 800 }}>Estimated Wealth Gain</small>
              <div className="stat-num" style={{ color: '#16a34a' }}>+₹{sipCalc.gains.toLocaleString()}</div>
            </div>
            <div className="stat-card" style={{ background: '#eff6ff', borderColor: '#3b82f6' }}>
              <small style={{ color: '#1d4ed8', fontWeight: 800 }}>Total Future Value</small>
              <div className="stat-num" style={{ color: '#1d4ed8' }}>₹{sipCalc.futureValue.toLocaleString()}</div>
            </div>
          </div>
          <small style={{ display: 'block', marginTop: 12, color: '#94a3b8', fontStyle: 'italic', textAlign: 'center' }}>
            Disclaimer: Projections are illustrative. Mutual fund investments are subject to market risks.
          </small>
        </div>
      )}

      {/* 3. Loan EMI Calculator */}
      {tab === 'emi' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Reducing-Balance Loan EMI Calculator</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>RBI Banking Formula</small>
          </div>
          <div className="calc-inputs-grid">
            <div className="input-group">
              <label>Principal Loan Amount (₹): ₹{loanAmount.toLocaleString()}</label>
              <input
                type="number"
                className="duo-input"
                value={loanAmount}
                onChange={(e) => setLoanAmount(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Annual Interest Rate (%): {loanRate}%</label>
              <input
                type="number"
                step="0.1"
                className="duo-input"
                value={loanRate}
                onChange={(e) => setLoanRate(Math.max(0.1, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Tenure: {loanMonths} Months ({Math.round(loanMonths / 12)} Years)</label>
              <input
                type="range"
                min="6"
                max="360"
                step="6"
                className="duo-slider"
                value={loanMonths}
                onChange={(e) => setLoanMonths(Number(e.target.value))}
              />
            </div>
          </div>

          <div style={{ background: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: 18, padding: 20, marginTop: 20, textAlign: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 900, color: '#64748b', textTransform: 'uppercase' }}>Monthly EMI Payment</span>
            <h2 style={{ fontSize: 34, fontWeight: 900, color: '#2563eb', margin: '4px 0' }}>₹{emiCalc.emi.toLocaleString()}</h2>
            <div style={{ display: 'flex', justifyContent: 'space-around', marginTop: 14, borderTop: '1px solid #e2e8f0', paddingTop: 14 }}>
              <div>
                <small style={{ color: '#64748b', fontWeight: 800 }}>Total Interest Payable</small>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#dc2626' }}>₹{emiCalc.totalInterest.toLocaleString()}</div>
              </div>
              <div>
                <small style={{ color: '#64748b', fontWeight: 800 }}>Total Repayment</small>
                <div style={{ fontSize: 18, fontWeight: 900, color: '#0f172a' }}>₹{emiCalc.totalRepayment.toLocaleString()}</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Compound Interest Calculator */}
      {tab === 'ci' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Compound Interest Calculator</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>A = P(1 + r/n)^(nt)</small>
          </div>
          <div className="calc-inputs-grid-2">
            <div className="input-group">
              <label>Initial Principal (₹)</label>
              <input
                type="number"
                className="duo-input"
                value={ciPrincipal}
                onChange={(e) => setCiPrincipal(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Annual Interest Rate (%): {ciRate}%</label>
              <input
                type="number"
                step="0.1"
                className="duo-input"
                value={ciRate}
                onChange={(e) => setCiRate(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Duration: {ciYears} Years</label>
              <input
                type="range"
                min="1"
                max="30"
                className="duo-slider"
                value={ciYears}
                onChange={(e) => setCiYears(Number(e.target.value))}
              />
            </div>
            <div className="input-group">
              <label>Compounding Frequency</label>
              <select
                className="duo-input"
                value={ciFrequency}
                onChange={(e) => setCiFrequency(Number(e.target.value))}
              >
                <option value={1}>Annually (1x / year)</option>
                <option value={2}>Semi-Annually (2x / year)</option>
                <option value={4}>Quarterly (4x / year)</option>
                <option value={12}>Monthly (12x / year)</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginTop: 24 }}>
            <div className="stat-card">
              <small style={{ color: '#16a34a', fontWeight: 800 }}>Total Compound Interest Earned</small>
              <div className="stat-num" style={{ color: '#16a34a' }}>+₹{ciCalc.interestEarned.toLocaleString()}</div>
            </div>
            <div className="stat-card" style={{ background: '#f0fdf4', borderColor: '#86efac' }}>
              <small style={{ color: '#15803d', fontWeight: 800 }}>Final Maturity Value</small>
              <div className="stat-num" style={{ color: '#15803d' }}>₹{ciCalc.maturityAmount.toLocaleString()}</div>
            </div>
          </div>
        </div>
      )}

      {/* 5. Inflation Calculator */}
      {tab === 'inflation' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Inflation & Purchasing Power Impact</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>CPI Target Standard</small>
          </div>
          <div className="calc-inputs-grid">
            <div className="input-group">
              <label>Current Price / Cash: ₹{currentCash.toLocaleString()}</label>
              <input
                type="number"
                className="duo-input"
                value={currentCash}
                onChange={(e) => setCurrentCash(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Annual Inflation Rate: {inflationRate}%</label>
              <input
                type="range"
                min="1"
                max="15"
                step="0.5"
                className="duo-slider"
                value={inflationRate}
                onChange={(e) => setInflationRate(Number(e.target.value))}
              />
            </div>
            <div className="input-group">
              <label>Time Horizon: {inflationYears} Years</label>
              <input
                type="range"
                min="1"
                max="30"
                className="duo-slider"
                value={inflationYears}
                onChange={(e) => setInflationYears(Number(e.target.value))}
              />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14, marginTop: 24 }}>
            <div className="stat-card">
              <small style={{ color: '#ea580c', fontWeight: 800 }}>Cost of Same Item in {inflationYears} Years</small>
              <div className="stat-num" style={{ color: '#ea580c' }}>₹{inflationCalc.futureCost.toLocaleString()}</div>
            </div>
            <div className="stat-card">
              <small style={{ color: '#dc2626', fontWeight: 800 }}>Real Future Purchasing Power</small>
              <div className="stat-num" style={{ color: '#dc2626' }}>₹{inflationCalc.futureBuyingPower.toLocaleString()}</div>
            </div>
          </div>
        </div>
      )}

      {/* 6. Emergency Fund Calculator */}
      {tab === 'emergency' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Emergency Safety Corpus Planner</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>Liquid Reserve Buffer</small>
          </div>
          <div className="calc-inputs-grid">
            <div className="input-group">
              <label>Monthly Essential Expenses (Rent, Food, EMI): ₹{monthlyEssential.toLocaleString()}</label>
              <input
                type="number"
                className="duo-input"
                value={monthlyEssential}
                onChange={(e) => setMonthlyEssential(Math.max(0, Number(e.target.value)))}
              />
            </div>
            <div className="input-group">
              <label>Target Months of Safety Cushion: {targetMonths} Months</label>
              <input
                type="range"
                min="3"
                max="12"
                step="1"
                className="duo-slider"
                value={targetMonths}
                onChange={(e) => setTargetMonths(Number(e.target.value))}
              />
            </div>
            <div className="input-group">
              <label>Current Emergency Savings (₹): ₹{currentEmergencySavings.toLocaleString()}</label>
              <input
                type="number"
                className="duo-input"
                value={currentEmergencySavings}
                onChange={(e) => setCurrentEmergencySavings(Math.max(0, Number(e.target.value)))}
              />
            </div>
          </div>

          <div style={{ background: '#f8fafc', border: '2px solid #e2e8f0', borderRadius: 18, padding: 20, marginTop: 20 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <span style={{ fontWeight: 800, color: '#334155' }}>Emergency Target: ₹{emergencyCalc.targetCorpus.toLocaleString()}</span>
              <span style={{ fontWeight: 900, color: emergencyCalc.fundedPct >= 100 ? '#16a34a' : '#2563eb' }}>
                {emergencyCalc.fundedPct}% Funded
              </span>
            </div>
            <div className="duo-progress-track" style={{ margin: '8px 0 16px' }}>
              <div
                className="duo-progress-fill"
                style={{ width: `${emergencyCalc.fundedPct}%`, backgroundColor: emergencyCalc.fundedPct >= 100 ? '#16a34a' : '#3b82f6' }}
              />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14 }}>
              <span>Current Buffer: <strong>₹{currentEmergencySavings.toLocaleString()}</strong></span>
              <span style={{ color: emergencyCalc.gap > 0 ? '#dc2626' : '#16a34a' }}>
                {emergencyCalc.gap > 0 ? `Remaining Gap to Save: ₹${emergencyCalc.gap.toLocaleString()}` : '✓ Fully Funded!'}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* 7. Net Worth Calculator */}
      {tab === 'networth' && (
        <div className="calc-card-body">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: 20, fontWeight: 900, margin: 0 }}>Net Worth Statement (Assets − Liabilities)</h3>
            <small style={{ color: '#64748b', fontWeight: 800 }}>Total Balance Sheet</small>
          </div>
          <div className="calc-inputs-grid-2">
            <div>
              <h4 style={{ color: '#16a34a', marginBottom: 12 }}>💚 Assets (What You Own)</h4>
              <div className="input-group">
                <label>Cash & Savings (₹)</label>
                <input type="number" className="duo-input" value={nwCash} onChange={(e) => setNwcash(Number(e.target.value))} />
              </div>
              <div className="input-group" style={{ marginTop: 8 }}>
                <label>Fixed Deposits & Bonds (₹)</label>
                <input type="number" className="duo-input" value={nwDeposits} onChange={(e) => setNwDeposits(Number(e.target.value))} />
              </div>
              <div className="input-group" style={{ marginTop: 8 }}>
                <label>Mutual Funds & Stocks (₹)</label>
                <input type="number" className="duo-input" value={nwInvestments} onChange={(e) => setNwInvestments(Number(e.target.value))} />
              </div>
              <div className="input-group" style={{ marginTop: 8 }}>
                <label>Real Estate, Gold & PF (₹)</label>
                <input type="number" className="duo-input" value={nwPropertyGold} onChange={(e) => setNwPropertyGold(Number(e.target.value))} />
              </div>
            </div>

            <div>
              <h4 style={{ color: '#dc2626', marginBottom: 12 }}>🛑 Liabilities (What You Owe)</h4>
              <div className="input-group">
                <label>Home Loan Outstanding (₹)</label>
                <input type="number" className="duo-input" value={nwHomeLoan} onChange={(e) => setNwHomeLoan(Number(e.target.value))} />
              </div>
              <div className="input-group" style={{ marginTop: 8 }}>
                <label>Vehicle & Personal Loans (₹)</label>
                <input type="number" className="duo-input" value={nwPersonalLoan} onChange={(e) => setNwPersonalLoan(Number(e.target.value))} />
              </div>
              <div className="input-group" style={{ marginTop: 8 }}>
                <label>Credit Card & BNPL Debts (₹)</label>
                <input type="number" className="duo-input" value={nwCreditCardDebt} onChange={(e) => setNwCreditCardDebt(Number(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="calc-net-result">
            <small style={{ color: '#64748b', fontWeight: 800, textTransform: 'uppercase' }}>Net Wealth Position</small>
            <h2 style={{ fontSize: 36, fontWeight: 900, color: nwCalc.netWorth >= 0 ? '#16a34a' : '#dc2626', margin: '6px 0' }}>
              ₹{nwCalc.netWorth.toLocaleString()}
            </h2>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 24, fontSize: 14, marginTop: 8 }}>
              <span>Total Assets: <strong>₹{nwCalc.totalAssets.toLocaleString()}</strong></span>
              <span>Total Liabilities: <strong>₹{nwCalc.totalLiabilities.toLocaleString()}</strong></span>
            </div>
            <div className={`net-health-indicator ${nwCalc.debtToAsset < 40 ? 'net-healthy' : 'net-warning'}`}>
              Debt-to-Asset Ratio: {nwCalc.debtToAsset}% ({nwCalc.debtToAsset < 40 ? 'Strong Financial Health' : 'Consider Debt Payoff'})
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
