// FinQuest Complete Multi-World Financial Curriculum Database
// Source-backed with RBI, SEBI, Income Tax Dept, NPCI, IRDAI, PFRDA & NCFE Core Guidelines 2026

export const CURRICULUM = {
  'Money Basics': {
    id: 'world-1',
    title: 'Money Basics & Budgeting',
    icon: '💵',
    color: '#58cc02',
    accent: '#46a302',
    description: 'Master cash flow, essential vs discretionary spending, inflation, emergency savings, and goal setting.',
    source: 'RBI Financial Education & NCFE Core Standard 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w1-l1',
        title: 'What is Money?',
        icon: '💵',
        category: 'Foundations',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Understand money as a medium of exchange, unit of account, and store of value',
          'Learn the difference between barter economies and modern fiat currency',
          'Explore legal tender backing by the Reserve Bank of India (RBI)'
        ],
        flashcards: [
          { term: 'Medium of Exchange', definition: 'An asset widely accepted to trade goods and services without bartering.', example: 'Paying ₹50 cash or via UPI for bread instead of swapping eggs.', takeaway: 'Eliminates the double coincidence of wants.', narration: 'Money acts as a universal medium of exchange.' },
          { term: 'Unit of Account', definition: 'A standard numerical measure of market value for goods, services, and debts.', example: 'Comparing ₹500 shoes vs ₹1,500 boots on the same price scale.', takeaway: 'Allows instant price comparisons.', narration: 'Unit of account lets you measure and compare values easily.' },
          { term: 'Store of Value', definition: 'An asset that maintains purchasing power into the future.', example: 'Saving ₹10,000 in a bank account for next year.', takeaway: 'Preserves purchasing capability over time.', narration: 'Store of value means your money holds worth into the future.' },
          { term: 'Fiat Currency', definition: 'Government-issued money not backed by a physical commodity like gold.', example: 'Indian Rupee (INR) issued and guaranteed by the Reserve Bank of India.', takeaway: 'Value derives from government decree and legal tender status.', narration: 'Fiat currency gets value from public trust and law.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: Origins', title: 'Why Barter Failed', speaker: 'Finny', dialogue: 'Imagine trying to trade 5 chickens for a shirt, but the tailor only wants wheat! Ancient barter required a perfect double coincidence of wants.', visualType: 'story', stat: 'Barter Inefficiency', keyPoint: 'Without common currency, trade is slow and difficult.' },
          { id: 2, badge: 'Scene 2: The Breakthrough', title: 'The Invention of Money', speaker: 'Finny', dialogue: 'Money solved barter by creating a universal medium of exchange that everyone accepts.', visualType: 'principle', stat: 'Universal Standard', keyPoint: 'Money frees individuals to specialize in productive work.' },
          { id: 3, badge: 'Scene 3: Modern Currency', title: 'The Indian Rupee', speaker: 'Finny', dialogue: 'The Reserve Bank of India issues the Rupee as legal tender. Its value is backed by government guarantee and economic trust.', visualType: 'dilemma', stat: 'RBI Guarantee', keyPoint: 'Fiat currency relies on central bank credibility.' },
          { id: 4, badge: 'Scene 4: Key Rule', title: 'Summary & Practice', speaker: 'Finny', dialogue: 'Money must hold purchasing power. Next, we will see how inflation challenges this function.', visualType: 'celebrate', stat: 'Core Function', keyPoint: 'Store of value is vital for long-term wealth.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the primary function of money in modern economic trade?',
            options: ['Medium of exchange', 'Decorative collector item', 'Government penalty only', 'Barter commodity'],
            correct: 0,
            explanation: 'Money primarily serves as a medium of exchange, eliminating the double coincidence of wants in barter.',
            source: 'RBI Financial Literacy Handbook 2026'
          },
          {
            type: 'tf',
            question: 'Fiat currency like the Indian Rupee is backed by physical gold reserves equal to 100% of all cash.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Fiat money is backed by government decree and legal tender guarantee, not 100% gold reserves.',
            source: 'RBI Currency Guidelines'
          },
          {
            type: 'word_bank',
            question: 'Complete the rule about money functions:',
            promptText: 'Money functions as a unit of account, store of value, and medium of __________.',
            words: ['exchange', 'debt', 'tax', 'loss'],
            correctAnswer: 'exchange',
            explanation: 'The three core functions of money are medium of exchange, unit of account, and store of value.',
            source: 'NCFE Framework'
          },
          {
            type: 'matching',
            question: 'Match the financial term with its definition:',
            pairs: [
              { item: 'Store of Value', match: 'Holds value into the future' },
              { item: 'Unit of Account', match: 'Measures price of items' },
              { item: 'Medium of Exchange', match: 'Used for buying goods' }
            ],
            explanation: 'Store of value preserves wealth, unit of account prices items, and medium of exchange facilitates buying.',
            source: 'NCFE Core Standard'
          },
          {
            type: 'mcq',
            question: 'Why is barter inefficient compared to using money?',
            options: ['Requires double coincidence of wants', 'Too easy to calculate', 'Always uses digital coins', 'No taxes exist'],
            correct: 0,
            explanation: 'Barter requires both parties to want exactly what the other person is offering, which is very difficult.',
            source: 'RBI Literacy Guide'
          }
        ]
      },
      {
        id: 'w1-l2',
        title: 'Needs vs Wants',
        icon: '🛍️',
        category: 'Cash Flow',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Differentiate essential survival needs from discretionary lifestyle wants',
          'Understand opportunity cost in daily spending choices',
          'Learn how the 50/30/20 budget framework structures personal income'
        ],
        flashcards: [
          { term: 'Needs', definition: 'Essential expenses required for basic survival and health.', example: 'House rent, basic groceries, electricity, essential medicines.', takeaway: 'Non-negotiable living expenses.', narration: 'Needs are essential living costs.' },
          { term: 'Wants', definition: 'Discretionary items that improve comfort or entertainment but are not essential.', example: 'Designer sneakers, daily dining out, luxury gadgets, subscriptions.', takeaway: 'Optional expenses that can be reduced if cash is tight.', narration: 'Wants bring enjoyment but can be paused.' },
          { term: 'Opportunity Cost', definition: 'The value of the next best alternative given up when making a financial decision.', example: 'Spending ₹3,000 on party clothes instead of investing in a high-yield SIP.', takeaway: 'Every rupee spent on a want cannot grow elsewhere.', narration: 'Opportunity cost measures what you give up.' },
          { term: '50/30/20 Rule', definition: 'A balanced budgeting guideline: 50% Needs, 30% Wants, 20% Savings/Debt.', example: 'On ₹50,000 income: ₹25k Needs, ₹15k Wants, ₹10k Savings.', takeaway: 'Simple guideline for balanced living and investing.', narration: 'The 50/30/20 rule keeps finances balanced.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: Salary Day', title: 'The Payday Temptation', speaker: 'Finny', dialogue: 'Your monthly salary arrives! A brand new phone was released today, but your current phone works perfectly. What is your smartest move?', visualType: 'story', stat: 'Discretionary Choice', keyPoint: 'Upgrading a working phone is a want, not a survival need.' },
          { id: 2, badge: 'Scene 2: The Trade-off', title: 'Calculating Opportunity Cost', speaker: 'Finny', dialogue: 'If you spend ₹60,000 on a phone upgrade, that ₹60,000 invested at 12% could have grown to over ₹1,80,000 in 10 years!', visualType: 'principle', stat: 'Opportunity Cost', keyPoint: 'Unconscious spending steals from your future freedom.' },
          { id: 3, badge: 'Scene 3: Balance', title: 'The 50/30/20 Framework', speaker: 'Finny', dialogue: 'You do not have to eliminate all fun! The 50/30/20 rule gives you permission to spend 30% on guilt-free wants while protecting 20% for savings.', visualType: 'dilemma', stat: '50/30/20 Rule', keyPoint: 'Balance current happiness with future security.' },
          { id: 4, badge: 'Scene 4: Wrap-up', title: 'Mastering the Rule', speaker: 'Finny', dialogue: 'Let us test your ability to separate needs from wants in the quick drill!', visualType: 'celebrate', stat: 'Financial Clarity', keyPoint: 'Identify needs first before committing to wants.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'Which of the following is categorized as an essential NEED?',
            options: ['Basic groceries & utilities', 'Weekend luxury resort trip', 'High-end gaming console', 'Gourmet dining out daily'],
            correct: 0,
            explanation: 'Groceries, utilities, basic shelter, and healthcare are essential survival needs.',
            source: 'NCFE Personal Finance Guide'
          },
          {
            type: 'tf',
            question: 'Under the 50/30/20 rule, 50% of your income should go toward discretionary lifestyle wants.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. 50% is allocated for essential Needs, 30% for Wants, and 20% for Savings.',
            source: 'NCFE Budget Framework'
          },
          {
            type: 'word_bank',
            question: 'Complete the financial principle:',
            promptText: 'Opportunity cost measures what you __________ when choosing one option over another.',
            words: ['give up', 'earn back', 'borrow', 'double'],
            correctAnswer: 'give up',
            explanation: 'Opportunity cost is the trade-off value lost when spending on a want instead of investing or saving.',
            source: 'SEBI Investor Awareness'
          },
          {
            type: 'mcq',
            question: 'If Rohan earns ₹40,000/month, how much should go to savings under 50/30/20?',
            options: ['₹8,000', '₹12,000', '₹20,000', '₹4,000'],
            correct: 0,
            explanation: '20% of ₹40,000 = ₹8,000 for savings and debt/goal allocation.',
            source: 'FinQuest Budget Engine'
          },
          {
            type: 'matching',
            question: 'Match the budget category to its typical item:',
            pairs: [
              { item: 'Need', match: 'House rent & essential food' },
              { item: 'Want', match: 'Concert tickets & cafes' },
              { item: 'Savings', match: 'Emergency fund contribution' }
            ],
            explanation: 'Needs cover shelter/food, wants cover entertainment, and savings build future security.',
            source: 'NCFE Framework'
          }
        ]
      },
      {
        id: 'w1-l3',
        title: 'Budgeting Basics',
        icon: '📊',
        category: 'Cash Flow',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Track income vs expenses using a cash flow statement',
          'Learn Zero-Based Budgeting and Pay-Yourself-First techniques',
          'Distinguish fixed expenses from variable expenses'
        ],
        flashcards: [
          { term: 'Cash Flow Statement', definition: 'A monthly log tracking money coming in versus money going out.', example: 'Tracking ₹40,000 salary vs ₹32,000 total living expenses.', takeaway: 'Cash flow visibility is the starting point of wealth.', narration: 'Cash flow tracking reveals spending habits.' },
          { term: 'Zero-Based Budgeting', definition: 'A method where every rupee of income is assigned a purpose until zero remains unallocated.', example: '₹40k Income − ₹20k Needs − ₹12k Wants − ₹8k Savings = ₹0.', takeaway: 'Prevents money from vanishing without purpose.', narration: 'Give every rupee a designated job.' },
          { term: 'Fixed vs Variable', definition: 'Fixed expenses stay constant (rent); variable expenses fluctuate (electricity, fuel).', example: 'Rent ₹12,000 (fixed) vs Groceries ₹4,000–6,000 (variable).', takeaway: 'Variable expenses are easiest to trim when saving.', narration: 'Variable costs can be adjusted dynamically.' },
          { term: 'Pay Yourself First', definition: 'Setting aside savings as soon as you get paid, before spending on anything else.', example: 'Auto-debiting ₹5,000 into a mutual fund SIP on salary day.', takeaway: 'Guarantees your savings targets are always met.', narration: 'Always save first before spending.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Cash Mystery', title: 'Where Did The Money Go?', speaker: 'Finny', dialogue: 'Most people spend money as it comes, and at the end of the month, wonder where it disappeared! Budgeting gives you full visibility.', visualType: 'story', stat: 'Cash Flow Awareness', keyPoint: 'Without a budget, money leaks out unconsciously.' },
          { id: 2, badge: 'Scene 2: Strategy', title: 'Pay Yourself First', speaker: 'Finny', dialogue: 'Traditional habit: Income − Spending = Savings (usually ₹0). The winning formula: Income − Savings = Spending!', visualType: 'principle', stat: 'Golden Rule', keyPoint: 'Automate your investments immediately on salary day.' },
          { id: 3, badge: 'Scene 3: Fixed vs Variable', title: 'Controlling Variable Expenses', speaker: 'Finny', dialogue: 'You cannot easily change your apartment rent tomorrow, but you can adjust dining out, online food delivery, and subscriptions.', visualType: 'dilemma', stat: 'Cost Levers', keyPoint: 'Trimming variable costs creates instant savings surplus.' },
          { id: 4, badge: 'Scene 4: Action', title: 'Budget Mastery', speaker: 'Finny', dialogue: 'A good budget does not restrict your life; it empowers you to spend on what truly matters!', visualType: 'celebrate', stat: 'Financial Freedom', keyPoint: 'Take control of your cash flow today.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the main purpose of creating a monthly budget?',
            options: ['Plan and control income, spending, and savings', 'Ban all leisure and entertainment', 'Pay extra taxes voluntarily', 'Get an automatic loan approval'],
            correct: 0,
            explanation: 'A budget gives you intentional control over your money so you direct where it goes.',
            source: 'RBI Financial Literacy 2026'
          },
          {
            type: 'tf',
            question: 'House rent is an example of a variable expense because it changes every single day.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. House rent is a fixed expense because it remains constant over contract terms.',
            source: 'NCFE Budget Standard'
          },
          {
            type: 'word_bank',
            question: 'Fill in the budgeting best practice:',
            promptText: 'To build consistent wealth, you should __________ yourself first on payday.',
            words: ['pay', 'borrow', 'tax', 'ignore'],
            correctAnswer: 'pay',
            explanation: 'Paying yourself first means moving savings out before discretionary spending starts.',
            source: 'SEBI Education'
          },
          {
            type: 'mcq',
            question: 'If Income = ₹50,000, Needs = ₹25,000, Wants = ₹15,000, and Savings = ₹5,000, what is the net surplus?',
            options: ['₹5,000', '₹0', '₹10,000', '₹2,500'],
            correct: 0,
            explanation: '₹50,000 − (25,000 + 15,000 + 5,000) = ₹5,000 surplus remaining.',
            source: 'FinQuest Calculator'
          },
          {
            type: 'matching',
            question: 'Match the expense type to its example:',
            pairs: [
              { item: 'Fixed Expense', match: 'Monthly Apartment Rent' },
              { item: 'Variable Expense', match: 'Electricity & Utility Bills' },
              { item: 'Discretionary Expense', match: 'Movie & Cafe Visits' }
            ],
            explanation: 'Rent is fixed, utilities fluctuate, and entertainment is optional.',
            source: 'NCFE Framework'
          }
        ]
      },
      {
        id: 'w1-l4',
        title: 'Inflation & Purchasing Power',
        icon: '🔥',
        category: 'Macroeconomics',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand inflation as the rising cost of goods and services',
          'Calculate purchasing power loss over time',
          'Learn the difference between nominal returns and real returns'
        ],
        flashcards: [
          { term: 'Inflation', definition: 'The rate at which the general level of prices for goods and services rises over time.', example: 'A movie ticket costing ₹120 five years ago now costs ₹220.', takeaway: 'Silently erodes the purchasing value of cash.', narration: 'Inflation reduces what your cash can purchase.' },
          { term: 'Purchasing Power', definition: 'The quantity of goods and services that one unit of currency can buy.', example: '₹1,000 buying 20 kg of rice today vs 14 kg after years of inflation.', takeaway: 'When inflation increases, purchasing power drops.', narration: 'Purchasing power measures real goods bought.' },
          { term: 'Consumer Price Index (CPI)', definition: 'An official statistical index tracking retail price changes of a basket of consumer goods in India.', example: 'RBI targets CPI retail inflation at 4% (±2%).', takeaway: 'Benchmark for central bank monetary interest rates.', narration: 'CPI tracks retail cost of living changes.' },
          { term: 'Real Rate of Return', definition: 'The actual growth in purchasing power after subtracting the inflation rate from investment returns.', example: '6.5% Fixed Deposit − 5.5% Inflation = 1.0% Real Return.', takeaway: 'Only real returns truly expand your wealth.', narration: 'Always calculate return minus inflation.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Cash Trap', title: 'The Mattress Illusion', speaker: 'Finny', dialogue: 'If you store ₹1,00,000 in cash under a mattress for 15 years, you will still have ₹1,00,000 in nominal notes. But what can that money buy?', visualType: 'story', stat: 'Cash Depreciation', keyPoint: 'Idle cash produces zero interest while inflation cuts its buying power.' },
          { id: 2, badge: 'Scene 2: Compounding Downward', title: 'The Silent Tax', speaker: 'Finny', dialogue: 'At 6% annual inflation, prices double every 12 years! That means in 12 years, your ₹1,00,000 cash will only buy what ₹50,000 buys today.', visualType: 'principle', stat: 'Rule of 72 Inflation', keyPoint: 'Inflation is a silent tax on idle cash.' },
          { id: 3, badge: 'Scene 3: Real Returns', title: 'Beating Inflation', speaker: 'Finny', dialogue: 'To grow real wealth, your investments must earn MORE than the inflation rate. That is why long-term investors allocate to diversified equity assets.', visualType: 'dilemma', stat: 'Real Growth', keyPoint: 'Real Return = Nominal Return − Inflation Rate.' },
          { id: 4, badge: 'Scene 4: Summary', title: 'Inflation Shield', speaker: 'Finny', dialogue: 'Let us test your understanding of inflation and real returns in the quiz challenge!', visualType: 'celebrate', stat: 'Inflation Awareness', keyPoint: 'Protect purchasing power with productive assets.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is inflation?',
            options: ['General increase in prices of goods & services over time', 'Drop in bank interest rate', 'A type of stock market order', 'Free money distributed by banks'],
            correct: 0,
            explanation: 'Inflation represents the gradual increase in prices, reducing money purchasing power.',
            source: 'RBI Monetary Policy Guidelines 2026'
          },
          {
            type: 'tf',
            question: 'If your savings account earns 3% interest and inflation is 6%, your real purchasing power is growing.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False! Real Return = 3% − 6% = −3%. Your money is effectively losing 3% buying power per year.',
            source: 'SEBI Investor Awareness'
          },
          {
            type: 'word_bank',
            question: 'Fill in the macro rule:',
            promptText: 'When inflation rises, the purchasing power of your money __________.',
            words: ['decreases', 'increases', 'doubles', 'freezes'],
            correctAnswer: 'decreases',
            explanation: 'Higher prices mean the same nominal rupees buy fewer real items.',
            source: 'RBI Literacy Guide'
          },
          {
            type: 'mcq',
            question: 'What index does the Reserve Bank of India (RBI) primary focus on for inflation targets?',
            options: ['Consumer Price Index (CPI)', 'Nifty 50 Index', 'Gold Spot Rate', 'Crypto Volatility Index'],
            correct: 0,
            explanation: 'RBI targets CPI retail inflation (typically around 4% ± 2%).',
            source: 'RBI Policy Review 2026'
          },
          {
            type: 'matching',
            question: 'Match the inflation concept:',
            pairs: [
              { item: 'Nominal Return', match: 'Return before inflation' },
              { item: 'Real Return', match: 'Return minus inflation rate' },
              { item: 'CPI', match: 'Retail basket price index' }
            ],
            explanation: 'Nominal is stated return, Real accounts for inflation, and CPI measures living costs.',
            source: 'RBI Handbook'
          }
        ]
      },
      {
        id: 'w1-l5',
        title: 'Emergency Funds',
        icon: '🛡️',
        category: 'Savings',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Calculate a target emergency fund corpus (3 to 6 months of essential living expenses)',
          'Identify suitable liquid instruments for emergency savings',
          'Understand why an emergency buffer prevents predatory debt traps'
        ],
        flashcards: [
          { term: 'Emergency Fund', definition: 'A dedicated safety buffer of liquid savings reserved strictly for unexpected life crises.', example: 'Covering hospital bills, urgent car repair, or sudden job loss without borrowing.', takeaway: 'Protects long-term investments from premature distress liquidation.', narration: 'An emergency fund is your financial shield.' },
          { term: '3–6 Months Rule', definition: 'Financial standard recommending storing 3 to 6 months of essential living expenses.', example: 'If essential expenses are ₹30,000/month, the target emergency corpus is ₹90,000 to ₹1,80,000.', takeaway: 'Single income earners or freelancers should aim for 6 to 9 months.', narration: 'Aim for 3 to 6 months of living expenses.' },
          { term: 'High Liquidity', definition: 'The ease with which an asset can be converted to cash instantly without loss of value.', example: 'Savings accounts, sweep-in fixed deposits, or liquid mutual funds.', takeaway: 'Safety and speed matter more than high returns.', narration: 'Emergency funds must be easily accessible.' },
          { term: 'Debt Shield', definition: 'Having cash on hand eliminates the need to take 36% interest credit card loans or predatory app debt.', example: 'Paying a ₹40,000 medical bill from savings instead of revolving credit cards.', takeaway: 'Breaks the cycle of debt traps.', narration: 'An emergency fund stops you from taking bad debt.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Crisis', title: 'When Life Happens', speaker: 'Finny', dialogue: 'Your laptop breaks down right before final project submissions, or your family faces an urgent medical emergency. Where does the money come from?', visualType: 'story', stat: 'Unforeseen Shocks', keyPoint: 'Emergencies will happen; being unprepared forces high-interest borrowing.' },
          { id: 2, badge: 'Scene 2: Sizing the Fund', title: 'How Much Is Enough?', speaker: 'Finny', dialogue: 'Calculate only your ESSENTIAL expenses (rent, groceries, EMIs, utilities, insurance). Multiply by 3 to 6 months. That is your emergency target!', visualType: 'principle', stat: '3 to 6 Months Buffer', keyPoint: 'Essential expenses only, not discretionary lifestyle wants.' },
          { id: 3, badge: 'Scene 3: Where To Park It', title: 'Liquidity Over Returns', speaker: 'Finny', dialogue: 'Never lock emergency funds in volatile stocks or illiquid real estate. Keep them in high-liquidity sweep-in FDs or liquid funds.', visualType: 'dilemma', stat: 'Liquid Safety', keyPoint: 'Safety and instant access outweigh high yield.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Financial Peace of Mind', speaker: 'Finny', dialogue: 'An emergency fund gives you sleep-at-night peace of mind. Let us test your knowledge!', visualType: 'celebrate', stat: 'Peace of Mind', keyPoint: 'Build your safety buffer before aggressive investing.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the recommended size of an emergency fund for an individual with stable employment?',
            options: ['3 to 6 months of essential living expenses', '1 week of salary only', '5 years of luxury lifestyle spending', 'Zero rupees if you have a credit card'],
            correct: 0,
            explanation: 'Financial regulators recommend maintaining 3 to 6 months of non-negotiable living expenses.',
            source: 'NCFE Financial Literacy Standards'
          },
          {
            type: 'tf',
            question: 'An emergency fund should be invested in high-risk small-cap stocks to maximize returns.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Emergency funds require capital safety and instant liquidity (sweep-in FDs, savings accounts), not market volatility.',
            source: 'SEBI Investor Awareness'
          },
          {
            type: 'word_bank',
            question: 'Complete the rule for emergency funds:',
            promptText: 'Emergency savings must prioritize safety and high __________ over speculative returns.',
            words: ['liquidity', 'volatility', 'debt', 'risk'],
            correctAnswer: 'liquidity',
            explanation: 'High liquidity ensures immediate cash access during an unexpected crisis.',
            source: 'NCFE Framework'
          },
          {
            type: 'mcq',
            question: 'If Anita essential monthly expenses are ₹25,000, what is her 6-month target emergency corpus?',
            options: ['₹1,50,000', '₹50,000', '₹3,00,000', '₹75,000'],
            correct: 0,
            explanation: '₹25,000 × 6 months = ₹1,50,000 emergency fund target.',
            source: 'FinQuest Calculator Engine'
          },
          {
            type: 'matching',
            question: 'Match the parking place to its suitability for emergency funds:',
            pairs: [
              { item: 'Sweep-in Fixed Deposit', match: 'Ideal (Safe & instant liquid access)' },
              { item: 'Cryptocurrency / Micro-caps', match: 'Unsuitable (High volatility & capital loss risk)' },
              { item: 'Real Estate Land', match: 'Unsuitable (Highly illiquid)' }
            ],
            explanation: 'Emergency money belongs in guaranteed liquid bank instruments.',
            source: 'RBI Financial Guidance'
          }
        ]
      }
    ]
  },
  'Saving & Banking': {
    id: 'world-2',
    title: 'Saving & Banking Systems',
    icon: '🏦',
    color: '#1cb0f6',
    accent: '#0090d0',
    description: 'Learn savings products, compound interest magic, UPI security, FDs, RDs, and banking safety rules.',
    source: 'RBI Banking Regulations & Deposit Insurance (DICGC) 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w2-l1',
        title: 'Savings Account & DICGC',
        icon: '🏦',
        category: 'Banking',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Understand how savings accounts operate and earn daily balance interest',
          'Learn the legal ₹5 Lakh DICGC deposit insurance protection in India',
          'Understand KYC verification and Minimum Average Balance (MAB) rules'
        ],
        flashcards: [
          { term: 'Savings Account', definition: 'A bank deposit account that provides liquidity, interest earnings, and digital payments.', example: 'Earning ~3-4% interest per annum with instant UPI access.', takeaway: 'Operational account for day-to-day transactions.', narration: 'Savings accounts keep operational cash safe and accessible.' },
          { term: 'DICGC Insurance', definition: 'Deposit Insurance and Credit Guarantee Corporation guarantees bank deposits up to ₹5 Lakh per depositor per bank in India.', example: 'If a bank fails, DICGC insures principal + interest up to ₹5,00,000.', takeaway: 'Statutory government protection covering 98%+ of bank depositors.', narration: 'DICGC insurance protects bank deposits up to 5 Lakh rupees.' },
          { term: 'Minimum Average Balance (MAB)', definition: 'The minimum balance required by a bank to avoid non-maintenance penalty fees.', example: 'Keeping ₹3,000 minimum daily average in an urban savings account.', takeaway: 'Use zero-balance BSBD accounts if you want to avoid MAB penalties.', narration: 'Check your MAB requirements to avoid surprise fees.' },
          { term: 'KYC (Know Your Customer)', definition: 'Mandatory identity verification process using PAN, Aadhaar, and biometric/photo verification.', example: 'Submitting Aadhaar e-KYC to open a bank account.', takeaway: 'Prevents money laundering and fraudulent ghost accounts.', narration: 'KYC prevents financial fraud and illegal accounts.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: Bank Safety', title: 'Are Your Bank Deposits Safe?', speaker: 'Finny', dialogue: 'When you deposit money in an Indian commercial bank, how safe is it if the bank faces financial distress?', visualType: 'story', stat: 'DICGC Cover', keyPoint: 'Every depositor is insured up to ₹5 Lakh per bank by DICGC (RBI subsidiary).' },
          { id: 2, badge: 'Scene 2: Account Types', title: 'Choosing The Right Account', speaker: 'Finny', dialogue: 'Regular savings accounts require maintaining Minimum Average Balance (MAB). If you cannot maintain it, opt for a Basic Savings Bank Deposit (BSBDA) account with zero minimum balance!', visualType: 'principle', stat: 'Zero Balance BSBDA', keyPoint: 'Avoid paying penalty charges on account balances.' },
          { id: 3, badge: 'Scene 3: Nominees', title: 'Always Add A Nominee', speaker: 'Finny', dialogue: 'Did you know billions of rupees sit unclaimed in Indian banks? Always register a clear Nominee on your bank accounts and deposits.', visualType: 'dilemma', stat: 'Claim Protection', keyPoint: 'Nominees ensure smooth asset transition to family without legal hurdles.' },
          { id: 4, badge: 'Scene 4: Review', title: 'Banking Rules Mastered', speaker: 'Finny', dialogue: 'Let us test your banking fundamentals in the practice challenge!', visualType: 'celebrate', stat: 'Banking Ready', keyPoint: 'Safe banking practices protect your hard-earned wealth.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the statutory limit of DICGC deposit insurance protection per depositor per bank in India?',
            options: ['₹5 Lakh', '₹10 Lakh', '₹1 Lakh', 'Unlimited'],
            correct: 0,
            explanation: 'DICGC (a wholly owned RBI subsidiary) insures deposits up to ₹5 Lakh per depositor per bank.',
            source: 'DICGC / RBI Rules 2026'
          },
          {
            type: 'tf',
            question: 'Savings accounts offer higher average returns than equity mutual funds over a 10-year period.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Savings accounts offer safety and liquidity with modest interest (~3-4%), while equity carries higher risk with higher potential long-term returns.',
            source: 'SEBI Literacy Guide'
          },
          {
            type: 'word_bank',
            question: 'Complete the banking requirement:',
            promptText: 'Banks conduct __________ verification using PAN and Aadhaar to prevent financial fraud.',
            words: ['KYC', 'UPI', 'FD', 'CIBIL'],
            correctAnswer: 'KYC',
            explanation: 'KYC (Know Your Customer) is mandatory for bank account onboarding.',
            source: 'RBI Master Direction 2026'
          },
          {
            type: 'mcq',
            question: 'Why do banks charge a penalty fee on certain savings accounts?',
            options: ['Failing to maintain Minimum Average Balance (MAB)', 'Logging in too often', 'Using debit card at ATMs', 'Receiving salary'],
            correct: 0,
            explanation: 'Banks enforce MAB rules and charge non-maintenance fees if average balance drops below required limit.',
            source: 'RBI Customer Protection Rules'
          },
          {
            type: 'matching',
            question: 'Match the banking feature:',
            pairs: [
              { item: 'DICGC Cover', match: 'Up to ₹5 Lakh deposit insurance' },
              { item: 'MAB', match: 'Minimum required monthly balance' },
              { item: 'KYC', match: 'Identity & address verification' }
            ],
            explanation: 'DICGC secures deposits, MAB sets balance limits, and KYC verifies identity.',
            source: 'RBI Regulations'
          }
        ]
      },
      {
        id: 'w2-l2',
        title: 'Compound Interest Magic',
        icon: '📈',
        category: 'Interest Mathematics',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Differentiate linear Simple Interest from exponential Compound Interest',
          'Use the Rule of 72 to estimate money doubling horizons',
          'Understand how compounding frequency (quarterly vs annual) affects returns'
        ],
        flashcards: [
          { term: 'Simple Interest', definition: 'Interest calculated solely on the original principal amount throughout the tenure.', example: '₹10,000 at 10% simple interest = ₹1,000 every year.', takeaway: 'Grows linearly without accelerating.', narration: 'Simple interest grows linearly.' },
          { term: 'Compound Interest', definition: 'Interest earned on both initial principal and previously accumulated interest.', example: 'Year 1: ₹10,000 + ₹1,000 = ₹11,000. Year 2: 10% on ₹11,000 = ₹1,100 interest!', takeaway: 'Produces exponential growth over longer horizons.', narration: 'Compounding accelerates growth over time.' },
          { term: 'Rule of 72', definition: 'A quick formula to estimate years required to double your money: 72 ÷ Annual Interest Rate.', example: 'At 12% return, money doubles in 72 ÷ 12 = 6 years!', takeaway: 'Quick mental calculation for investment growth.', narration: 'Rule of 72 helps calculate doubling time instantly.' },
          { term: 'Compounding Frequency', definition: 'How often interest is credited to principal (annually, semi-annually, quarterly, monthly).', example: 'Quarterly compounding in bank FDs yields slightly higher effective return than annual compounding.', takeaway: 'More frequent compounding increases effective annual yield.', narration: 'More frequent compounding generates higher effective returns.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Eighth Wonder', title: 'The Power of Compounding', speaker: 'Finny', dialogue: 'Albert Einstein reportedly called Compound Interest the eighth wonder of the world: he who understands it, earns it; he who does not, pays it!', visualType: 'story', stat: 'Exponential Curve', keyPoint: 'Time is the biggest multiplier of compound interest.' },
          { id: 2, badge: 'Scene 2: Doubling Rule', title: 'The Rule of 72 Shortcut', speaker: 'Finny', dialogue: 'Want to know when your money will double? Simply divide 72 by your interest rate. At 8%, it doubles in 9 years. At 12%, it doubles in just 6 years!', visualType: 'principle', stat: '72 / Rate = Years', keyPoint: 'Small percentage increases dramatically accelerate doubling time.' },
          { id: 3, badge: 'Scene 3: Starting Early', title: 'The Cost of Delay', speaker: 'Finny', dialogue: 'Someone who starts investing ₹5,000 monthly at age 22 accumulates almost DOUBLE the wealth of someone who starts at age 32, even if the late starter invests more money overall!', visualType: 'dilemma', stat: 'Early Advantage', keyPoint: 'Your 20s are the most powerful compounding years of your life.' },
          { id: 4, badge: 'Scene 4: Quiz Ready', title: 'Compounding Mastery', speaker: 'Finny', dialogue: 'Let us test your compounding math calculations in the quiz engine!', visualType: 'celebrate', stat: 'Math Power', keyPoint: 'Let compounding do the heavy lifting for your future.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'Using the Rule of 72, how long will it take to double your money at an 8% annual return?',
            options: ['9 years', '8 years', '12 years', '6 years'],
            correct: 0,
            explanation: '72 ÷ 8 = 9 years to double your investment.',
            source: 'NCFE Financial Mathematics'
          },
          {
            type: 'tf',
            question: 'Simple interest yields more money than compound interest over a 20-year period at the same rate.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Compound interest far outperforms simple interest due to exponential compounding.',
            source: 'NCFE Framework'
          },
          {
            type: 'word_bank',
            question: 'Complete the compounding formula rule:',
            promptText: 'The compound interest formula is A = P(1 + r/n)^(nt), where P stands for __________. ',
            words: ['principal', 'price', 'profit', 'penalty'],
            correctAnswer: 'principal',
            explanation: 'P represents the starting Principal amount invested.',
            source: 'NCFE Core Standard'
          },
          {
            type: 'mcq',
            question: 'If you invest ₹100,000 at 10% compound interest per year, what is the balance after Year 2?',
            options: ['₹121,000', '₹120,000', '₹110,000', '₹130,000'],
            correct: 0,
            explanation: 'Year 1 = ₹110,000. Year 2 = ₹110,000 + 10% (11,000) = ₹121,000.',
            source: 'FinQuest Compound Math'
          },
          {
            type: 'matching',
            question: 'Match the interest formula element:',
            pairs: [
              { item: 'P', match: 'Initial Principal Amount' },
              { item: 'Rule of 72', match: '72 / Rate = Doubling Years' },
              { item: 'n', match: 'Compounding frequency per year' }
            ],
            explanation: 'P is principal, Rule of 72 estimates doubling, n is compounding frequency.',
            source: 'NCFE Education'
          }
        ]
      },
      {
        id: 'w2-l3',
        title: 'UPI & Digital Payment Security',
        icon: '📲',
        category: 'Digital Payments',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Understand UPI architecture built by National Payments Corporation of India (NPCI)',
          'Learn the Golden Rule of UPI PIN: only needed to send money, never to receive',
          'Identify and avoid collect request scams, QR traps, and remote access scams'
        ],
        flashcards: [
          { term: 'UPI', definition: 'Unified Payments Interface: Instant real-time payment protocol connecting Indian bank accounts 24/7.', example: 'Scanning merchant QR code to pay ₹150 instantly using PhonePe, GPay, or Paytm.', takeaway: 'Enables instant zero-fee inter-bank settlement.', narration: 'UPI enables instant 24/7 money transfers.' },
          { term: 'UPI PIN Golden Rule', definition: 'A 4 or 6 digit secret PIN required ONLY when sending money or viewing balance, NEVER for receiving money!', example: 'Never entering PIN when a buyer says they are transferring money to your account.', takeaway: 'Entering your PIN authorises a debit from your bank account.', narration: 'Golden Rule: Enter UPI PIN only to send money, never to receive.' },
          { term: 'Collect Request Scam', definition: 'Fraudulent request sent via UPI app claiming to send you cash or a refund, but actually charging your account.', example: 'Scammer sending ₹5,000 collect request; approving and entering PIN debits YOUR balance!', takeaway: 'Always decline unsolicited collect requests.', narration: 'Decline suspicious collect requests immediately.' },
          { term: 'Cyber Helpline 1930', definition: 'National cybercrime reporting hotline operated by Indian Cyber Crime Coordination Centre (I4C).', example: 'Calling 1930 within the golden hour to freeze stolen digital funds.', takeaway: 'Report unauthorized transactions immediately.', narration: 'Call 1930 immediately if you face digital payment fraud.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Stranger', title: 'The QR Code Trap', speaker: 'Finny', dialogue: 'You listed a laptop for sale online. A buyer messages: "I sent you a QR code, scan it and enter your PIN to accept my payment!" What do you do?', visualType: 'story', stat: 'UPI Trap', keyPoint: 'Scanning a QR code or entering a PIN only ever PAYS money out!' },
          { id: 2, badge: 'Scene 2: The Golden Rule', title: 'Never Enter PIN To Receive', speaker: 'Finny', dialogue: 'Memorize this life rule: You NEVER need a UPI PIN, password, or OTP to receive money. When someone sends you money, it lands directly in your bank account!', visualType: 'principle', stat: 'Golden UPI Rule', keyPoint: 'Entering your PIN is giving bank permission to debit your funds.' },
          { id: 3, badge: 'Scene 3: Golden Hour Defense', title: 'What To Do If Scammed', speaker: 'Finny', dialogue: 'If you ever make a mistake or fall victim to fraud, call National Cybercrime Helpline 1930 immediately. Reporting within the golden hour allows police to freeze the receiving account!', visualType: 'dilemma', stat: 'Helpline 1930', keyPoint: 'Speed is everything in cyber crime fund recovery.' },
          { id: 4, badge: 'Scene 4: Quiz Ready', title: 'Security Certified', speaker: 'Finny', dialogue: 'Let us test your digital payment safety vigilance in the quiz!', visualType: 'celebrate', stat: 'Cyber Shield', keyPoint: 'Stay alert and protect your hard-earned savings.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'When is entering your UPI PIN required during a transaction?',
            options: ['Only when sending money or checking balance', 'When receiving a refund from a store', 'When accepting a gift from a friend', 'When scanning to view a restaurant menu'],
            correct: 0,
            explanation: 'UPI PIN is strictly required to authorise payments OUT or view balance. Receiving money needs zero PIN.',
            source: 'NPCI / Cyber Dost RBI Guidelines 2026'
          },
          {
            type: 'tf',
            question: 'Bank officers will regularly call you on phone asking for your 6-digit UPI PIN for system upgrades.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Genuine bank staff or NPCI will NEVER ask for PIN, OTP, or passwords.',
            source: 'RBI Cyber Security Advisory'
          },
          {
            type: 'word_bank',
            question: 'Fill in the digital safety rule:',
            promptText: 'NPCI developed __________ for instant 24/7 bank transfers in India.',
            words: ['UPI', 'FD', 'CIBIL', 'TDS'],
            correctAnswer: 'UPI',
            explanation: 'UPI stands for Unified Payments Interface created by National Payments Corporation of India.',
            source: 'NPCI Official Guidelines'
          },
          {
            type: 'mcq',
            question: 'What should you do if you fall victim to a digital payment fraud in India?',
            options: ['Report immediately on National Cyber Crime Portal (1930)', 'Delete your bank app and do nothing', 'Wait 6 months', 'Share PIN on social media'],
            correct: 0,
            explanation: 'Call National Cybercrime Helpline 1930 or visit cybercrime.gov.in within the golden hour.',
            source: 'RBI Fraud Helpline 1930'
          },
          {
            type: 'matching',
            question: 'Match the digital security term:',
            pairs: [
              { item: 'UPI PIN', match: 'Required ONLY to send money' },
              { item: '1930', match: 'Cyber crime Helpline number' },
              { item: 'NPCI', match: 'Operator of UPI network' }
            ],
            explanation: 'PIN sends money, 1930 reports cyber fraud, NPCI runs UPI.',
            source: 'NPCI Security Guidelines'
          }
        ]
      }
    ]
  },
  'Investing': {
    id: 'world-3',
    title: 'Investing & Wealth Creation',
    icon: '📊',
    color: '#ff9600',
    accent: '#e07b00',
    description: 'Understand risk vs return, stocks, mutual funds, SIPs, ETFs, diversification, and long-term compounding.',
    source: 'SEBI (Securities and Exchange Board of India) Investor Regulations 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w3-l1',
        title: 'Risk & Return Dynamics',
        icon: '⚖️',
        category: 'Investing Principles',
        difficulty: 'Intermediate',
        duration: '4 mins',
        objectives: [
          'Understand the foundational trade-off between risk and potential return',
          'Identify common asset classes from government bonds to equity equities',
          'Learn how SEBI regulates securities to protect retail investors'
        ],
        flashcards: [
          { term: 'Risk-Return Tradeoff', definition: 'The principle that potential return rises only with an increase in risk.', example: 'Government bonds offer lower risk and lower return; stocks offer higher potential return with higher volatility.', takeaway: 'Higher prospective returns require accepting higher volatility.', narration: 'Higher return potential requires accepting higher risk.' },
          { term: 'Volatility', definition: 'The degree of price fluctuation of an asset over time.', example: 'Daily swings of stock market indices like Nifty 50 or Sensex.', takeaway: 'Volatility is normal market variation, not permanent capital loss if held long term.', narration: 'Volatility measures short-term price fluctuations.' },
          { term: 'SEBI', definition: 'Securities and Exchange Board of India, statutory regulator of capital markets and mutual funds.', example: 'SEBI mandates strict disclosures, Demat accounts, and investor grievance redressal.', takeaway: 'Protects retail investors from market fraud and manipulation.', narration: 'SEBI regulates securities and protects investors.' },
          { term: 'Ponzi Warning', definition: 'Guaranteed high returns with zero risk do not exist in legitimate finance.', example: 'Any scheme promising 30% guaranteed monthly returns is a scam.', takeaway: 'If it sounds too good to be true, it is fraud.', narration: 'Guaranteed high returns are classic scam traps.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Promise', title: 'The Guaranteed Return Trap', speaker: 'Finny', dialogue: 'A friend forwards an invite: "Invest ₹10,000 and get guaranteed 25% return every month with zero risk!" Should you invest?', visualType: 'story', stat: 'Scam Detection', keyPoint: 'No legitimate investment can guarantee sky-high returns without risk.' },
          { id: 2, badge: 'Scene 2: Market Reality', title: 'The Risk-Return Spectrum', speaker: 'Finny', dialogue: 'Bank deposits and government bonds carry lower risk and modest returns. Stocks and mutual funds carry higher volatility but beat inflation over 10+ years.', visualType: 'principle', stat: 'Risk Spectrum', keyPoint: 'Match your investment choices to your time horizon and risk tolerance.' },
          { id: 3, badge: 'Scene 3: Regulation', title: 'SEBI Regulatory Umbrella', speaker: 'Finny', dialogue: 'Always verify that any investment platform, mutual fund, or broker is registered with SEBI in India. Unregulated schemes offer zero legal protection!', visualType: 'dilemma', stat: 'SEBI Verification', keyPoint: 'Invest only through authorized regulated financial entities.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Investing Foundation', speaker: 'Finny', dialogue: 'Let us test your understanding of investment risk and returns!', visualType: 'celebrate', stat: 'Investor Ready', keyPoint: 'Patience and risk management create lasting wealth.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the fundamental relationship between Risk and Potential Return?',
            options: ['Higher potential return generally requires accepting higher risk', 'Higher risk always guarantees higher returns', 'Low risk yields maximum returns', 'Risk has no connection to return'],
            correct: 0,
            explanation: 'In financial markets, potential returns are compensation for taking on risk; zero risk cannot yield high returns.',
            source: 'SEBI Investor Education 2026'
          },
          {
            type: 'tf',
            question: 'SEBI regulated equity mutual funds guarantee a fixed monthly income regardless of market performance.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Equity mutual funds are subject to market risks and do NOT guarantee fixed returns.',
            source: 'SEBI Mutual Fund Regulations'
          },
          {
            type: 'word_bank',
            question: 'Complete the core investing principle:',
            promptText: 'Short-term market price fluctuations are known as market __________.',
            words: ['volatility', 'guarantee', 'debt', 'dividend'],
            correctAnswer: 'volatility',
            explanation: 'Volatility measures price fluctuations in stocks and markets.',
            source: 'SEBI Guidelines'
          },
          {
            type: 'mcq',
            question: 'Which regulator oversees stock exchanges and mutual funds in India?',
            options: ['SEBI (Securities and Exchange Board of India)', 'RBI', 'IRDAI', 'PFRDA'],
            correct: 0,
            explanation: 'SEBI regulates securities markets, stock exchanges, and mutual funds in India.',
            source: 'SEBI Act'
          },
          {
            type: 'matching',
            question: 'Match the investment asset to its risk profile:',
            pairs: [
              { item: 'Government Bonds', match: 'Low credit risk, lower returns' },
              { item: 'Equity Stocks', match: 'Higher market risk, higher return potential' },
              { item: 'Savings Deposit', match: 'High liquidity, low yield' }
            ],
            explanation: 'Bonds are lower risk, stocks higher risk/return, savings liquid.',
            source: 'SEBI Framework'
          }
        ]
      },
      {
        id: 'w3-l2',
        title: 'Stocks & Equity Ownership',
        icon: '📈',
        category: 'Equities',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand equity shares as fractional business ownership',
          'Learn the role of Demat and Trading accounts via NSDL and CDSL',
          'Understand market indices like Nifty 50 and BSE Sensex'
        ],
        flashcards: [
          { term: 'Stock / Share', definition: 'A security representing fractional ownership in a corporation.', example: 'Owning shares of TCS, Infosys, or Reliance Industries.', takeaway: 'Gives you a share in company earnings and dividend payouts.', narration: 'Buying a stock makes you a part-owner of the company.' },
          { term: 'Demat Account', definition: 'An electronic account required in India to hold securities in dematerialized form.', example: 'Registered with central depositories NSDL or CDSL.', takeaway: 'Eliminates paper certificates and prevents forgery.', narration: 'Demat accounts hold your digital share certificates.' },
          { term: 'Nifty 50 & Sensex', definition: 'Benchmark indices tracking the performance of the largest companies in India.', example: 'Nifty 50 (top 50 on NSE) and Sensex (top 30 on BSE).', takeaway: 'Barometer of the overall Indian economy.', narration: 'Indices measure broader market performance.' },
          { term: 'Dividends', definition: 'Cash distributions of company profits paid directly to shareholders.', example: 'A company declaring ₹15 dividend per share held.', takeaway: 'Provides passive cash income while holding shares.', narration: 'Dividends provide cash income from stock ownership.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: Part-Ownership', title: 'What Is A Stock?', speaker: 'Finny', dialogue: 'When you buy 1 share of a company for ₹1,000, you are not lending money to the company. You are literally becoming a partial business owner!', visualType: 'story', stat: 'Equity Ownership', keyPoint: 'Stockholders share in business profits, innovation, and growth.' },
          { id: 2, badge: 'Scene 2: Demat Architecture', title: 'Demat & Depositories', speaker: 'Finny', dialogue: 'In India, you need a Trading account to buy/sell, and a Demat account to securely hold your shares with NSDL or CDSL.', visualType: 'principle', stat: 'NSDL & CDSL', keyPoint: 'Electronic shareholding is safe and transparent.' },
          { id: 3, badge: 'Scene 3: Market Indices', title: 'Nifty 50 & Sensex', speaker: 'Finny', dialogue: 'Instead of guessing individual stocks, looking at the Nifty 50 tells you how the top 50 diversified giants of India are performing as a group.', visualType: 'dilemma', stat: 'Index Benchmarks', keyPoint: 'Index funds offer low-cost diversified exposure to whole economies.' },
          { id: 4, badge: 'Scene 4: Quiz Ready', title: 'Equity Knowledge Check', speaker: 'Finny', dialogue: 'Let us test your stock market concepts in the quiz!', visualType: 'celebrate', stat: 'Market Ready', keyPoint: 'Invest with knowledge rather than speculation.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What type of account is mandatory in India to hold stocks electronically?',
            options: ['Demat Account', 'Fixed Deposit Account', 'Current Account', 'PPF Account'],
            correct: 0,
            explanation: 'A Demat (Dematerialized) account registered with NSDL/CDSL holds shares electronically.',
            source: 'SEBI Demat Regulations 2026'
          },
          {
            type: 'tf',
            question: 'Large-Cap companies (top 100 by market cap) generally carry lower volatility risk than Small-Cap companies.',
            options: ['True', 'False'],
            correct: 0,
            explanation: 'True. Large-cap companies have established business models and larger capital bases, generally making them less volatile than small-caps.',
            source: 'SEBI Categorization Rules'
          },
          {
            type: 'word_bank',
            question: 'Complete the stock term:',
            promptText: 'Cash profits paid out by companies directly to shareholders are called __________.',
            words: ['dividends', 'interest', 'EMIs', 'penalties'],
            correctAnswer: 'dividends',
            explanation: 'Dividends represent distributed profits to equity holders.',
            source: 'SEBI Investor Awareness'
          },
          {
            type: 'mcq',
            question: 'What are the two major stock exchanges in India?',
            options: ['NSE & BSE', 'NASDAQ & NYSE', 'RBI & SEBI', 'MCX & NCDEX'],
            correct: 0,
            explanation: 'National Stock Exchange (NSE) and Bombay Stock Exchange (BSE) are India primary exchanges.',
            source: 'SEBI Market Report 2026'
          },
          {
            type: 'matching',
            question: 'Match the equity term:',
            pairs: [
              { item: 'Nifty 50', match: 'Benchmark index of top 50 NSE stocks' },
              { item: 'Sensex', match: 'Benchmark index of top 30 BSE stocks' },
              { item: 'Demat', match: 'Account holding digital shares' }
            ],
            explanation: 'Nifty 50 tracks NSE, Sensex tracks BSE, Demat stores shares.',
            source: 'SEBI Education'
          }
        ]
      },
      {
        id: 'w3-l3',
        title: 'Mutual Funds & SIP Investing',
        icon: '🧺',
        category: 'Mutual Funds',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand how mutual funds pool money to provide instant diversification',
          'Learn the mechanics of Systematic Investment Plans (SIP) and Rupee Cost Averaging',
          'Compare Direct Plans versus Regular Plans and understand Expense Ratios'
        ],
        flashcards: [
          { term: 'Mutual Fund', definition: 'An investment vehicle pooling money from many investors to buy a diversified portfolio of stocks and bonds.', example: 'An index fund holding small fractions of 50 top companies.', takeaway: 'Instant diversification managed by professional fund managers.', narration: 'Mutual funds offer professional management and instant diversification.' },
          { term: 'Systematic Investment Plan (SIP)', definition: 'A facility allowing investors to invest a fixed sum at regular monthly intervals.', example: 'Auto-debiting ₹3,000 on the 5th of every month into an equity fund.', takeaway: 'Automates investing discipline and removes market timing stress.', narration: 'SIP instills disciplined investing and rupee cost averaging.' },
          { term: 'Rupee Cost Averaging', definition: 'Buying more units when market prices are low and fewer units when prices are high.', example: 'Fixed ₹5,000 buys 100 units when NAV is ₹50 vs 50 units when NAV is ₹100.', takeaway: 'Averages down your acquisition cost automatically.', narration: 'Rupee cost averaging eliminates the need to time the market.' },
          { term: 'Direct vs Regular Plans', definition: 'Direct plans have lower expense ratios because they eliminate distributor commissions.', example: 'Direct Index Fund at 0.1% fee vs Regular Fund at 1.5% fee.', takeaway: 'Direct plans can yield ₹15-20 Lakh more over 25 years.', narration: 'Direct plans save commissions and compound faster.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Basket', title: 'Why Mutual Funds?', speaker: 'Finny', dialogue: 'Buying shares of 50 different companies one by one requires huge capital and research. A mutual fund lets you own a slice of all 50 companies with as little as ₹500!', visualType: 'story', stat: 'Instant Diversification', keyPoint: 'Pool money to lower risk across entire industries.' },
          { id: 2, badge: 'Scene 2: Market Swings', title: 'Market Dips Are Sales', speaker: 'Finny', dialogue: 'When the market crashes 10%, untrained investors panic. But SIP investors smile because their monthly instalment buys MORE units on discount!', visualType: 'principle', stat: 'Rupee Cost Averaging', keyPoint: 'Disciplined automated investing beats emotional market timing.' },
          { id: 3, badge: 'Scene 3: Watch Fees', title: 'The Direct Plan Advantage', speaker: 'Finny', dialogue: 'Always select "Direct Plan" on your mutual fund app. Regular plans pay hidden trail commissions to middlemen that erode your long-term compounding.', visualType: 'dilemma', stat: 'Expense Ratio Savings', keyPoint: 'Lower fees mean more money compounding in your pocket.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'SIP Mastery', speaker: 'Finny', dialogue: 'Let us test your mutual fund and SIP mastery in the quiz!', visualType: 'celebrate', stat: 'SIP Mastery', keyPoint: 'Consistency and low costs build massive long-term wealth.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the main advantage of a Systematic Investment Plan (SIP)?',
            options: ['Disciplined investing & Rupee Cost Averaging', 'Guaranteed double returns in 1 year', 'Zero market risk', 'Exemption from all taxes forever'],
            correct: 0,
            explanation: 'SIP encourages regular saving habits and leverages rupee cost averaging across market cycles.',
            source: 'AMFI / SEBI Mutual Fund Guidelines 2026'
          },
          {
            type: 'tf',
            question: 'Direct Mutual Fund plans have lower expense ratios than Regular Mutual Fund plans because there are no distributor commissions.',
            options: ['True', 'False'],
            correct: 0,
            explanation: 'True. Direct plans eliminate agent commissions, resulting in lower expense ratios and higher long-term compounding.',
            source: 'SEBI Direct Plan Mandate'
          },
          {
            type: 'word_bank',
            question: 'Complete the mutual fund concept:',
            promptText: 'Net Asset Value (NAV) represents the per-unit price of a __________ fund.',
            words: ['mutual', 'loan', 'credit', 'tax'],
            correctAnswer: 'mutual',
            explanation: 'NAV measures the performance and price per unit of a mutual fund.',
            source: 'AMFI Guidelines'
          },
          {
            type: 'mcq',
            question: 'What does AMFI stand for in Indian mutual fund industry?',
            options: ['Association of Mutual Funds in India', 'All Mutual Fund Investments', 'Asset Management Fund Institute', 'American Financial Index'],
            correct: 0,
            explanation: 'AMFI is the dedicated industry association for mutual funds in India.',
            source: 'AMFI India 2026'
          },
          {
            type: 'matching',
            question: 'Match the SIP term:',
            pairs: [
              { item: 'SIP', match: 'Automated periodic investment' },
              { item: 'Expense Ratio', match: 'Annual management fee %' },
              { item: 'Direct Plan', match: 'No broker commission, lower fee' }
            ],
            explanation: 'SIP automates investing, Expense Ratio is management fee, Direct Plan saves commission.',
            source: 'SEBI Rules'
          }
        ]
      }
    ]
  },
  'Credit & Debt': {
    id: 'world-4',
    title: 'Credit & Debt Management',
    icon: '💳',
    color: '#ce82ff',
    accent: '#a040e0',
    description: 'Master credit scores, CIBIL reports, EMI calculations, interest trap avoidance, and smart borrowing strategies.',
    source: 'RBI Credit Information Companies Regulations & CIBIL Standard 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w4-l1',
        title: 'Credit Score & CIBIL Basics',
        icon: '⭐',
        category: 'Credit Bureau',
        difficulty: 'Intermediate',
        duration: '4 mins',
        objectives: [
          'Understand how the CIBIL score (300 to 900) is calculated',
          'Learn the 35% weight of on-time payment history and 30% credit utilization',
          'Differentiate between soft inquiries (self-checks) and hard inquiries (lender checks)'
        ],
        flashcards: [
          { term: 'CIBIL Credit Score', definition: 'A 3-digit numerical summary (300 to 900) measuring your repayment reliability.', example: 'A score of 750+ qualifies for prime low interest rates on home and car loans.', takeaway: 'Higher score equals cheaper interest and faster approvals.', narration: 'A 750+ credit score unlocks faster loan approvals and cheaper rates.' },
          { term: 'Payment History (35%)', definition: 'The single most influential factor: whether you pay credit card bills and EMIs on time.', example: 'Missing a single EMI date can drop your score by 40-70 points immediately.', takeaway: 'Always pay at least minimum due before the due date.', narration: 'Paying EMIs on time is the #1 way to build a high score.' },
          { term: 'Credit Utilization Ratio (CUR)', definition: 'The percentage of your total revolving credit limit currently being utilized.', example: 'Spending ₹30,000 on a card with ₹1,00,000 limit = 30% CUR.', takeaway: 'Keep CUR below 30% to demonstrate responsible credit usage.', narration: 'Keep CUR below 30% to protect your credit score.' },
          { term: 'Hard vs Soft Inquiries', definition: 'Checking your own report is a Soft inquiry (0 impact); applying for multiple loans triggers Hard inquiries.', example: 'Applying for 5 cards in one week lowers your score.', takeaway: 'Never spam loan applications across multiple banks simultaneously.', narration: 'Multiple hard inquiries in short time suggest credit hunger.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Score', title: 'Why Credit Scores Matter', speaker: 'Finny', dialogue: 'When you apply for a home loan, credit card, or vehicle loan, lenders check your 3-digit CIBIL score before deciding your interest rate.', visualType: 'story', stat: '750+ Prime Score', keyPoint: 'A good credit score can save you Lakhs of rupees in interest.' },
          { id: 2, badge: 'Scene 2: Score Drivers', title: 'How To Keep It High', speaker: 'Finny', dialogue: 'The two big rules: 1) Never miss a payment deadline (35% weight), and 2) Never utilize more than 30% of your credit card limit.', visualType: 'principle', stat: '30% CUR Limit', keyPoint: 'Treat credit cards like debit cards: only spend what you have in the bank.' },
          { id: 3, badge: 'Scene 3: Myth Buster', title: 'Checking Your Own Score', speaker: 'Finny', dialogue: 'Myth: "Checking my score lowers it!" Reality: Checking your own report once a year is a free soft inquiry and causes ZERO drop in score!', visualType: 'dilemma', stat: 'Soft Inquiry', keyPoint: 'Monitor your credit report regularly for unauthorized accounts.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Credit Champion', speaker: 'Finny', dialogue: 'Let us test your credit vigilance in the quiz challenge!', visualType: 'celebrate', stat: 'Credit Ready', keyPoint: 'Build a prime credit score before you need a major loan.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What credit score range is generally considered excellent by Indian banks for loan approvals?',
            options: ['750 to 900', '300 to 500', '100 to 300', '500 to 600'],
            correct: 0,
            explanation: 'A CIBIL score of 750 or above demonstrates strong creditworthiness and gets prime loan rates.',
            source: 'CIBIL / RBI Credit Guidelines 2026'
          },
          {
            type: 'tf',
            question: 'Checking your own free credit report once a year counts as a hard inquiry and lowers your score.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Checking your own report is a SOFT inquiry and does NOT impact your credit score.',
            source: 'RBI Credit Information Bureau Act'
          },
          {
            type: 'word_bank',
            question: 'Fill in the credit rule:',
            promptText: 'Financial experts recommend keeping your Credit Utilization Ratio under __________ percent.',
            words: ['30', '90', '100', '5'],
            correctAnswer: '30',
            explanation: 'Maintaining CUR under 30% signals prudent credit management.',
            source: 'CIBIL Guidelines'
          },
          {
            type: 'mcq',
            question: 'Which factor has the highest impact (35%) on calculating your CIBIL score?',
            options: ['On-time payment history', 'Your social media followers', 'Number of bank accounts', 'Your job designation'],
            correct: 0,
            explanation: 'On-time EMI and credit card bill payment history is the most critical score driver.',
            source: 'CIBIL Scoring Model'
          },
          {
            type: 'matching',
            question: 'Match the credit concept:',
            pairs: [
              { item: '750+ CIBIL', match: 'Prime credit rating for low interest' },
              { item: 'Soft Inquiry', match: 'Self credit report check (No score drop)' },
              { item: 'Hard Inquiry', match: 'Lender loan application check' }
            ],
            explanation: '750+ is prime score, Soft inquiry does not lower score, Hard inquiry is done by lenders.',
            source: 'RBI Bureau Rules'
          }
        ]
      },
      {
        id: 'w4-l2',
        title: 'Loans & EMI Mathematics',
        icon: '🧮',
        category: 'Debt Mechanics',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand Equated Monthly Instalments (EMI) and loan amortization',
          'Learn why reducing balance interest is far superior to flat rate loans',
          'Calculate total borrowing cost and the benefits of prepayment'
        ],
        flashcards: [
          { term: 'Equated Monthly Instalment (EMI)', definition: 'A fixed monthly repayment made by a borrower combining principal and interest.', example: 'Paying ₹12,500 monthly for a 5-year car loan.', takeaway: 'Early instalments pay primarily interest; later ones pay principal.', narration: 'EMI consists of both principal repayment and interest charges.' },
          { term: 'Reducing Balance Interest', definition: 'Interest charged only on the outstanding principal balance after previous payments.', example: 'As you repay principal, the monthly interest charge progressively drops.', takeaway: 'The statutory standard for fair loan calculations.', narration: 'Always choose reducing balance rate over flat rate loans.' },
          { term: 'Flat Interest Rate Trap', definition: 'A deceptive calculation where interest is charged on the original principal throughout the entire tenure.', example: 'A 10% flat rate equals nearly 18% effective reducing rate!', takeaway: 'Never agree to flat rate consumer loans without converting to APR.', narration: 'Flat rate loans cost almost double the advertised percentage.' },
          { term: 'Loan Prepayment', definition: 'Paying extra principal early to shorten the loan tenure and save interest.', example: 'Making 1 extra EMI payment per year on a 20-year home loan cuts tenure by over 3 years!', takeaway: 'RBI prohibits foreclosure penalties on floating-rate individual loans.', narration: 'Prepaying principal saves massive long-term interest.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Loan Offer', title: 'The Deceptive Flat Rate', speaker: 'Finny', dialogue: 'A dealer says: "We offer a 10% flat rate loan!" Another bank offers a "12% reducing balance loan". Which loan is actually cheaper?', visualType: 'story', stat: 'Flat vs Reducing', keyPoint: 'A 10% flat rate is effectively equivalent to ~18% reducing rate!' },
          { id: 2, badge: 'Scene 2: Amortization', title: 'How EMIs Work', speaker: 'Finny', dialogue: 'In the first few years of a long-term loan, almost 70% of your EMI goes toward interest. Principal barely moves! That is how amortization schedules work.', visualType: 'principle', stat: 'Front-loaded Interest', keyPoint: 'Principal repayment accelerates only in the later half of the tenure.' },
          { id: 3, badge: 'Scene 3: Prepayment Power', title: 'Crushing The Loan Early', speaker: 'Finny', dialogue: 'Under RBI regulations, banks cannot penalize you for prepaying floating-rate home loans. Paying extra principal early saves massive interest.', visualType: 'dilemma', stat: 'Zero Prepayment Penalty', keyPoint: 'Small regular prepayments save Lakhs of rupees in interest.' },
          { id: 4, badge: 'Scene 4: Quiz Ready', title: 'EMI Calculation Check', speaker: 'Finny', dialogue: 'Let us test your loan and EMI understanding in the quiz!', visualType: 'celebrate', stat: 'Debt Smart', keyPoint: 'Borrow responsibly and verify total borrowing cost.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What does EMI stand for in loan terms?',
            options: ['Equated Monthly Instalment', 'Easy Money Investment', 'Estimated Market Interest', 'Equal Monthly Income'],
            correct: 0,
            explanation: 'EMI stands for Equated Monthly Instalment paid to repay debt.',
            source: 'RBI Banking Terms 2026'
          },
          {
            type: 'tf',
            question: 'Under RBI rules, commercial banks cannot levy foreclosure penalties on floating-rate home loans for individual borrowers.',
            options: ['True', 'False'],
            correct: 0,
            explanation: 'True. RBI prohibits prepayment/foreclosure penalties on floating-rate individual home loans.',
            source: 'RBI Master Circular on Loans 2026'
          },
          {
            type: 'word_bank',
            question: 'Complete the loan principle:',
            promptText: 'Interest charged only on the remaining balance is called __________ balance interest.',
            words: ['reducing', 'flat', 'bonus', 'tax'],
            correctAnswer: 'reducing',
            explanation: 'Reducing balance interest recalculates charges on outstanding principal.',
            source: 'NCFE Framework'
          },
          {
            type: 'mcq',
            question: 'In the early years of a 20-year home loan, the majority of your monthly EMI goes toward...',
            options: ['Interest charges', 'Principal repayment', 'Bank profit tax', 'Loan insurance only'],
            correct: 0,
            explanation: 'Amortization schedules front-load interest payments in the early years of long-term loans.',
            source: 'RBI Banking Guide'
          },
          {
            type: 'matching',
            question: 'Match the loan term:',
            pairs: [
              { item: 'EMI', match: 'Fixed monthly loan repayment' },
              { item: 'Reducing Balance', match: 'Interest on remaining principal only' },
              { item: 'Prepayment', match: 'Paying principal early to save interest' }
            ],
            explanation: 'EMI is monthly payment, Reducing interest saves money, Prepayment cuts loan tenure.',
            source: 'RBI Regulations'
          }
        ]
      },
      {
        id: 'w4-l3',
        title: 'Credit Cards & Interest Traps',
        icon: '🚨',
        category: 'Credit Cards',
        difficulty: 'Intermediate',
        duration: '4 mins',
        objectives: [
          'Understand how the interest-free grace period works on credit cards',
          'Expose the Minimum Amount Due (MAD) trap and 36-42% revolving APR',
          'Understand cash advance fees and smart credit card usage rules'
        ],
        flashcards: [
          { term: 'Grace Period', definition: 'The interest-free period (usually 45 to 50 days) between purchase date and bill due date.', example: 'Purchasing on the 2nd with payment due on the 22nd of the next month.', takeaway: 'Pay 100% of Total Amount Due by due date to pay 0 interest.', narration: 'Pay full bill during grace period to pay 0 interest.' },
          { term: 'Minimum Amount Due (MAD) Trap', definition: 'Paying only ~5% minimum due rolls over remaining 95% balance at 36-42% annual interest!', example: 'Carrying ₹50,000 balance at 42% APR takes over 10 years to pay off!', takeaway: 'Always pay Total Amount Due, never just Minimum Amount Due.', narration: 'Paying only minimum due triggers credit card interest traps.' },
          { term: 'Cash Advance Fee', definition: 'Withdrawing cash from ATM using credit card incurs immediate 2.5-3% fee + high interest from day one.', example: 'Never withdraw ATM cash using credit cards!', takeaway: 'Cash withdrawals have zero grace period.', narration: 'Credit card cash withdrawals carry instant high fees.' },
          { term: 'Cashback & Rewards', definition: 'Perks earned on credit card spending when paid in full on time.', example: 'Earning 2-5% cashback on online groceries and utilities.', takeaway: 'Credit cards are lucrative rewards tools ONLY when paid in full.', narration: 'Credit cards are lucrative rewards tools ONLY when paid in full.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Bill', title: 'The Minimum Due Trap', speaker: 'Finny', dialogue: 'Your credit card bill arrives for ₹30,000. It says: "Minimum Amount Due: ₹1,500". If you pay only ₹1,500, what happens to the rest?', visualType: 'story', stat: '42% Revolving APR', keyPoint: 'The remaining ₹28,500 starts compounding at 3.5% per month (42% per year)!' },
          { id: 2, badge: 'Scene 2: Loss of Grace Period', title: 'The Cascading Interest', speaker: 'Finny', dialogue: 'Once you roll over a balance, you lose the interest-free grace period! Every new coffee or grocery purchase starts accumulating interest from day one.', visualType: 'principle', stat: 'Grace Period Lost', keyPoint: 'Never carry revolving debt on high-interest credit cards.' },
          { id: 3, badge: 'Scene 3: Smart Card Rules', title: 'Using Cards Like A Pro', speaker: 'Finny', dialogue: 'Rule 1: Always set Auto-Pay for the Total Amount Due. Rule 2: Keep utilization under 30%. Rule 3: Never withdraw ATM cash on credit cards.', visualType: 'dilemma', stat: 'Auto-Pay Strategy', keyPoint: 'Enjoy cashback and credit score points without paying 1 rupee of interest.' },
          { id: 4, badge: 'Scene 4: Quiz Ready', title: 'Credit Card Savvy', speaker: 'Finny', dialogue: 'Let us test your credit card knowledge in the quiz!', visualType: 'celebrate', stat: 'Card Smart', keyPoint: 'Master the card; never let the card master you.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What annual interest rate (APR) is typically charged on revolving credit card debt in India?',
            options: ['36% to 42%', '6% to 8%', '12% to 14%', '0% always'],
            correct: 0,
            explanation: 'Unpaid credit card balances attract high revolving interest rates of 3% to 3.5% monthly (36%–42% p.a.).',
            source: 'RBI Credit Card Guidelines 2026'
          },
          {
            type: 'tf',
            question: 'If you pay 100% of your credit card Total Amount Due by the due date, you pay zero interest.',
            options: ['True', 'False'],
            correct: 0,
            explanation: 'True. Paying full balance within the grace period results in 0% interest.',
            source: 'RBI Master Circular'
          },
          {
            type: 'word_bank',
            question: 'Fill in the credit card rule:',
            promptText: 'Paying only the Minimum Amount Due triggers expensive interest __________.',
            words: ['traps', 'refunds', 'bonuses', 'dividends'],
            correctAnswer: 'traps',
            explanation: 'Paying minimum due leaves balance compounding at 40%+ interest.',
            source: 'NCFE Advisory'
          },
          {
            type: 'mcq',
            question: 'Why should you NEVER use a credit card to withdraw cash from an ATM?',
            options: ['Attracts immediate cash advance fee + high daily interest from day 1', 'Card will be destroyed', 'ATM gives fake notes', 'CIBIL score deleted'],
            correct: 0,
            explanation: 'Cash withdrawals have zero grace period and charge instant fees + interest from day one.',
            source: 'RBI Credit Card Circular'
          },
          {
            type: 'matching',
            question: 'Match the credit card feature:',
            pairs: [
              { item: 'Total Amount Due', match: 'Pay 100% to avoid all interest' },
              { item: 'Minimum Amount Due', match: '5% payment that triggers heavy interest' },
              { item: 'Grace Period', match: '45-50 days interest-free window' }
            ],
            explanation: 'Total Amount Due avoids interest, Minimum Due triggers debt trap, Grace period is free window.',
            source: 'RBI Guidelines'
          }
        ]
      }
    ]
  },
  'Taxes & Laws': {
    id: 'world-5',
    title: 'Taxes & Financial Regulations',
    icon: '🧾',
    color: '#ff4b4b',
    accent: '#d03030',
    description: 'Learn income tax regimes, PAN/Aadhaar rules, TDS deductions, GST basics, capital gains, and tax filing rules.',
    source: 'Income Tax Department of India & CBIC Regulations 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w5-l1',
        title: 'Income Tax Regimes in India',
        icon: '🧾',
        category: 'Direct Taxation',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand the default New Tax Regime (Section 115BAC) and its concessional slabs',
          'Learn the ₹75,000 standard deduction and Section 87A rebate for income up to ₹7 Lakh',
          'Compare Old vs New Tax Regimes for salaried professionals'
        ],
        flashcards: [
          { term: 'New Tax Regime (Default)', definition: 'Concessional lower tax slabs with fewer exemptions/deductions (Section 115BAC).', example: 'Standard deduction of ₹75,000 available for salaried individuals in FY 2026-27.', takeaway: 'Simpler tax calculation with lower slab rates.', narration: 'New Tax Regime offers simple lower tax rates with default application.' },
          { term: 'Old Tax Regime', definition: 'Higher tax slab rates but allows deductions like 80C (PPF/ELSS), 80D (Health Insurance), and HRA.', example: 'Claiming up to ₹1.5 Lakh under Section 80C.', takeaway: 'Beneficial only for individuals with very high deductions & home loans.', narration: 'Old regime benefits those with heavy investments in 80C and HRA.' },
          { term: 'Standard Deduction', definition: 'A flat deduction subtracted from gross salary before calculating taxable income.', example: '₹75,000 standard deduction for salaried taxpayers in FY 2026-27.', takeaway: 'Directly lowers taxable salary without proof documents.', narration: 'Standard deduction reduces taxable salary income automatically.' },
          { term: 'Tax Rebate (Section 87A)', definition: 'Rebate offering zero effective tax liability up to specified income threshold.', example: 'Zero income tax up to ₹7 Lakh taxable income under New Regime.', takeaway: 'Eliminates tax burden for middle-income earners.', narration: 'Section 87A rebate eliminates tax for modest income earners.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Choice', title: 'Old vs New Tax Regime', speaker: 'Finny', dialogue: 'Every salaried individual in India must choose: Should I file under the default New Tax Regime or the Old Tax Regime?', visualType: 'story', stat: 'Default Regime', keyPoint: 'The New Regime has lower tax rates but no 80C deductions.' },
          { id: 2, badge: 'Scene 2: Zero Tax Threshold', title: 'The ₹7 Lakh Zero Tax Shield', speaker: 'Finny', dialogue: 'Under the New Regime, salaried individuals get a ₹75,000 standard deduction plus Section 87A rebate. If your income is up to ₹7.75 Lakh, you pay ZERO net income tax!', visualType: 'principle', stat: '₹0 Tax up to ₹7.75L', keyPoint: 'Section 87A rebate wipes out calculated tax up to ₹7 Lakh taxable income.' },
          { id: 3, badge: 'Scene 3: Who Wins Under Old?', title: 'When Does Old Regime Win?', speaker: 'Finny', dialogue: 'The Old Regime only wins if your combined deductions (80C ₹1.5L + 80D ₹25k + HRA + Home Loan Interest ₹2L) exceed ₹3.75 Lakh. Otherwise, the New Regime saves more money!', visualType: 'dilemma', stat: 'Breakeven Point', keyPoint: 'Calculate both regimes before choosing your annual tax declaration.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Tax Smart', speaker: 'Finny', dialogue: 'Let us test your understanding of Indian income tax slabs in the quiz!', visualType: 'celebrate', stat: 'Tax Ready', keyPoint: 'Plan taxes legitimately to maximize take-home income.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'Which tax regime is set as the DEFAULT regime in India for individual taxpayers?',
            options: ['New Tax Regime (Section 115BAC)', 'Old Tax Regime', 'Corporate Tax Regime', 'GST Regime'],
            correct: 0,
            explanation: 'The New Tax Regime is the default regime under Income Tax Act.',
            source: 'Income Tax Dept FY 2026-27 Guidelines'
          },
          {
            type: 'tf',
            question: 'Section 80C investments (like PPF, ELSS) can be claimed as deduction under the default New Tax Regime.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Chapter VI-A deductions like 80C are NOT available under the New Tax Regime.',
            source: 'Income Tax Act Section 115BAC'
          },
          {
            type: 'word_bank',
            question: 'Fill in the tax term:',
            promptText: 'Salaried taxpayers receive a flat standard __________ from gross salary.',
            words: ['deduction', 'penalty', 'interest', 'dividend'],
            correctAnswer: 'deduction',
            explanation: 'Standard deduction is subtracted directly from gross salary income.',
            source: 'Income Tax Rules 2026'
          },
          {
            type: 'mcq',
            question: 'What is Section 80D used for under the Old Tax Regime?',
            options: ['Health insurance premium deduction', 'Home loan principal deduction', 'FD interest deduction', 'Education donation'],
            correct: 0,
            explanation: 'Section 80D provides tax deductions for medical health insurance premiums paid for self and family.',
            source: 'Income Tax Act 80D'
          },
          {
            type: 'matching',
            question: 'Match the tax section:',
            pairs: [
              { item: 'Section 87A', match: 'Tax rebate for income up to threshold' },
              { item: 'Section 80C', match: '₹1.5 Lakh investment deduction (Old Regime)' },
              { item: 'Standard Deduction', match: 'Flat deduction for salaried employees' }
            ],
            explanation: '87A gives rebate, 80C covers 1.5L investments, Standard deduction reduces salary tax.',
            source: 'Income Tax Act'
          }
        ]
      },
      {
        id: 'w5-l2',
        title: 'TDS & Capital Gains Basics',
        icon: '📈',
        category: 'Tax Mechanics',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand Tax Deducted at Source (TDS) and Form 26AS / AIS reporting',
          'Learn the taxation of Short-Term Capital Gains (STCG, 20%) and Long-Term Capital Gains (LTCG, 12.5%)',
          'Know how to claim refunds for excess TDS deducted by filing an ITR'
        ],
        flashcards: [
          { term: 'Tax Deducted at Source (TDS)', definition: 'Tax deducted by the payer (employer/bank) at the time of paying income to the recipient.', example: 'Bank deducting 10% TDS on fixed deposit interest above ₹40,000.', takeaway: 'Prepaid tax credited to your PAN.', narration: 'TDS ensures tax is deposited directly with the government as income is earned.' },
          { term: 'Form 26AS & AIS', definition: 'Annual Information Statement showing all TDS, TCS, stock trades, and high-value transactions.', example: 'Checking AIS before filing Income Tax Return (ITR).', takeaway: 'Consolidated financial ledger linked to your PAN.', narration: 'AIS and 26AS display all income and tax deducted against your PAN.' },
          { term: 'Short-Term Capital Gains (STCG)', definition: 'Profit from selling listed equity assets held for less than or equal to 12 months.', example: 'Selling equity shares within 12 months (taxed at 20% STCG).', takeaway: 'Higher tax rate on short-term speculative trading.', narration: 'Short-term equity gains held under 1 year attract STCG tax.' },
          { term: 'Long-Term Capital Gains (LTCG)', definition: 'Profit from selling listed equity held for longer than 12 months.', example: 'Selling equity shares after 12 months (taxed at 12.5% LTCG above ₹1.25 Lakh exemption).', takeaway: 'Rewards long-term patient investing with lower rates and annual exemption.', narration: 'LTCG applies to long-term held equity investments.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Paycheck', title: 'Why Was TDS Deducted?', speaker: 'Finny', dialogue: 'You look at your salary slip or bank FD interest and notice a TDS deduction. Did the bank steal your money? No! They deposited prepaid tax against your PAN.', visualType: 'story', stat: 'Prepaid Tax', keyPoint: 'TDS is advance tax credited directly to your government tax ledger.' },
          { id: 2, badge: 'Scene 2: Capital Gains', title: 'Selling Stocks and Mutual Funds', speaker: 'Finny', dialogue: 'If you sell shares within 1 year, you pay 20% STCG tax. But if you hold for more than 1 year, your profits qualify for LTCG at only 12.5%, with the first ₹1.25 Lakh completely tax-free!', visualType: 'principle', stat: 'LTCG Incentive', keyPoint: 'The tax code rewards long-term investors over short-term traders.' },
          { id: 3, badge: 'Scene 3: Tax Refund', title: 'Claiming Your Money Back', speaker: 'Finny', dialogue: 'If your total income is below the taxable threshold but the bank deducted TDS on your FD, you can file an ITR and the government will refund 100% of that TDS directly to your bank account!', visualType: 'dilemma', stat: 'ITR Refund', keyPoint: 'Filing ITR recovers excess tax deducted at source.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Tax Literacy Complete', speaker: 'Finny', dialogue: 'Let us test your TDS and Capital Gains mastery in the quiz!', visualType: 'celebrate', stat: 'Tax Mastery', keyPoint: 'Always review your AIS ledger before filing your tax return.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What does TDS stand for in Indian tax terminology?',
            options: ['Tax Deducted at Source', 'Total Deposit System', 'Tax Savings System', 'Transfer Debit Statement'],
            correct: 0,
            explanation: 'TDS stands for Tax Deducted at Source.',
            source: 'Income Tax Dept 2026'
          },
          {
            type: 'tf',
            question: 'If tax deducted as TDS exceeds your actual calculated tax liability, you can claim a tax refund by filing ITR.',
            options: ['True', 'False'],
            correct: 0,
            explanation: 'True. Filing ITR allows you to claim a refund of excess TDS deposited.',
            source: 'Income Tax Filing Rules'
          },
          {
            type: 'word_bank',
            question: 'Complete the tax filing term:',
            promptText: 'Taxpayers check the Annual Information Statement (AIS) linked to their __________ before filing ITR.',
            words: ['PAN', 'UPI', 'EMI', 'CIBIL'],
            correctAnswer: 'PAN',
            explanation: 'AIS consolidates all financial transactions mapped to your PAN.',
            source: 'Income Tax Portal 2026'
          },
          {
            type: 'mcq',
            question: 'What holding period classifies equity shares/mutual funds as Long-Term Capital Assets in India?',
            options: ['More than 12 months', 'More than 36 months', 'More than 6 months', 'More than 5 years'],
            correct: 0,
            explanation: 'Listed equity shares and equity mutual funds held for > 12 months qualify for LTCG.',
            source: 'Income Tax Act Section 112A'
          },
          {
            type: 'matching',
            question: 'Match the capital gain term:',
            pairs: [
              { item: 'STCG Equity', match: 'Holding period <= 12 months' },
              { item: 'LTCG Equity', match: 'Holding period > 12 months' },
              { item: 'Form 26AS', match: 'Tax credit statement of TDS' }
            ],
            explanation: 'STCG is <= 12m, LTCG is > 12m, 26AS tracks TDS deductions.',
            source: 'Income Tax Guidelines'
          }
        ]
      }
    ]
  },
  'Insurance & Safety': {
    id: 'world-6',
    title: 'Insurance & Risk Defense',
    icon: '🛡️',
    color: '#3b82f6',
    accent: '#1d4ed8',
    description: 'Master life insurance, health insurance, claims process, and scam detection.',
    source: 'IRDAI (Insurance Regulatory and Development Authority of India) 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w6-l1',
        title: 'Life & Health Insurance Essentials',
        icon: '🏥',
        category: 'Insurance',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Understand pure term life insurance vs expensive investment-linked policies',
          'Learn the necessity of comprehensive health insurance against medical inflation',
          'Understand deductibles, copayments, and policy exclusions under IRDAI guidelines'
        ],
        flashcards: [
          { term: 'Term Life Insurance', definition: 'A pure risk protection policy that pays a sum assured to beneficiaries if the policyholder passes away during tenure.', example: 'A 25-year-old paying ~₹8,000/year for ₹1 Crore life cover.', takeaway: 'Highest coverage for the lowest premium; never mix insurance with investments.', narration: 'Term life insurance offers maximum family protection.' },
          { term: 'Health Insurance', definition: 'Policy covering hospitalization, daycare procedures, and medical treatment expenses.', example: 'A ₹10 Lakh family floater health insurance policy covering emergency surgery.', takeaway: 'Protects accumulated savings from being wiped out by healthcare costs.', narration: 'Health insurance shields your savings from hospital bills.' },
          { term: 'Deductible & Co-pay', definition: 'The portion of a claim you must pay out-of-pocket before insurance coverage kicks in.', example: 'A ₹25,000 deductible on a ₹2 Lakh hospital bill.', takeaway: 'Higher deductibles lower your annual premium.', narration: 'Deductibles are paid out-of-pocket before claims.' },
          { term: 'IRDAI', definition: 'Insurance Regulatory and Development Authority of India regulating all insurers.', example: 'IRDAI enforces fair claims settlement and consumer grievance redressal.', takeaway: 'Verify that your insurer has a 95%+ claim settlement ratio.', narration: 'IRDAI protects policyholder rights in India.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Hospital Shock', title: 'Why Health Insurance Is Non-Negotiable', speaker: 'Finny', dialogue: 'Medical inflation in India exceeds 12-14% annually. A single hospitalization can cost ₹4-5 Lakh, wiping out years of hard-earned savings if uninsured!', visualType: 'story', stat: 'Medical Inflation', keyPoint: 'Health insurance protects your balance sheet from catastrophic medical bills.' },
          { id: 2, badge: 'Scene 2: The Agent Trap', title: 'Insurance Is NOT An Investment', speaker: 'Finny', dialogue: 'Insurance agents often push "money-back" or ULIP plans promising returns. Reality check: They give poor 5% returns and meager life cover! Buy pure term insurance instead.', visualType: 'principle', stat: 'Term Insurance Power', keyPoint: 'Keep your insurance and investments strictly separated.' },
          { id: 3, badge: 'Scene 3: Claim Settlement', title: 'Checking The Insurer', speaker: 'Finny', dialogue: 'Always check the Claim Settlement Ratio (CSR) published annually by IRDAI. Choose reputable insurers with a CSR above 98%!', visualType: 'dilemma', stat: 'CSR > 98%', keyPoint: 'Declare all pre-existing health conditions honestly to prevent claim rejections.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Insurance Ready', speaker: 'Finny', dialogue: 'Let us test your insurance protection concepts in the quiz!', visualType: 'celebrate', stat: 'Risk Protected', keyPoint: 'Insure what you cannot afford to lose.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the most cost-effective type of life insurance for providing high coverage to dependents?',
            options: ['Pure Term Life Insurance', 'Endowment / Money-Back Policy', 'ULIP (Unit Linked Insurance Plan)', 'Whole Life Annuity'],
            correct: 0,
            explanation: 'Pure term life insurance provides maximum financial protection (e.g. ₹1 Crore) for the lowest annual premium.',
            source: 'IRDAI Consumer Guide 2026'
          },
          {
            type: 'tf',
            question: 'You should hide your pre-existing medical conditions from the insurance company to get cheaper premiums.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Non-disclosure of pre-existing diseases is the #1 reason insurance claims are legally rejected under IRDAI rules.',
            source: 'IRDAI Claim Guidelines'
          },
          {
            type: 'word_bank',
            question: 'Complete the insurance principle:',
            promptText: 'Insurance is designed for risk protection, not for speculative __________.',
            words: ['investment', 'penalty', 'tax', 'debt'],
            correctAnswer: 'investment',
            explanation: 'Separating insurance from investments yields higher cover and superior investment returns.',
            source: 'NCFE Framework'
          },
          {
            type: 'mcq',
            question: 'Which statutory regulator oversees all insurance companies in India?',
            options: ['IRDAI (Insurance Regulatory and Development Authority)', 'SEBI', 'RBI', 'PFRDA'],
            correct: 0,
            explanation: 'IRDAI regulates insurance companies and protects policyholders in India.',
            source: 'IRDAI Act'
          },
          {
            type: 'matching',
            question: 'Match the insurance term:',
            pairs: [
              { item: 'Term Insurance', match: 'Pure financial protection for family' },
              { item: 'Health Insurance', match: 'Hospitalization and medical cover' },
              { item: 'IRDAI', match: 'Insurance statutory regulator in India' }
            ],
            explanation: 'Term protects family, Health covers hospital costs, IRDAI regulates insurers.',
            source: 'IRDAI Guidelines'
          }
        ]
      }
    ]
  },
  'Retirement & Long-Term': {
    id: 'world-7',
    title: 'Retirement & Wealth Longevity',
    icon: '🏖️',
    color: '#059669',
    accent: '#047857',
    description: 'Master PPF, NPS, pension compounding, the 4% withdrawal rule, and inflation-adjusted retirement corpus sizing.',
    source: 'PFRDA (Pension Fund Regulatory and Development Authority) & RBI Guidelines 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w7-l1',
        title: 'PPF & National Pension System (NPS)',
        icon: '🪙',
        category: 'Retirement Vehicles',
        difficulty: 'Intermediate',
        duration: '5 mins',
        objectives: [
          'Understand Public Provident Fund (PPF) sovereign guarantee and EEE tax status',
          'Learn the National Pension System (NPS) Tier 1 structure regulated by PFRDA',
          'Understand equity vs debt asset choice in pension growth and annuity rules'
        ],
        flashcards: [
          { term: 'PPF (Public Provident Fund)', definition: 'A 15-year government savings scheme offering guaranteed interest backed by the Sovereign guarantee of India.', example: 'Investing ₹1.5 Lakh yearly at ~7.1% interest compounded annually.', takeaway: 'Complete capital safety with zero credit risk.', narration: 'PPF is a 15-year sovereign-backed long-term savings scheme.' },
          { term: 'EEE Tax Status', definition: 'Exempt-Exempt-Exempt: Deposit is tax exempt, interest earned is tax exempt, and maturity amount is tax exempt.', example: 'PPF returns are 100% tax-free under Section 10(11).', takeaway: 'The most tax-efficient savings classification in Indian law.', narration: 'EEE status means your deposits, interest, and maturity are completely tax free.' },
          { term: 'National Pension System (NPS)', definition: 'A voluntary, low-cost pension scheme regulated by PFRDA designed for systematic retirement accumulation.', example: 'Allocating 75% equity (Scheme E) and 25% corporate debt (Scheme C).', takeaway: 'Ultra-low fund management cost (~0.09%) maximizes long-term compounding.', narration: 'NPS offers low-cost market-linked pension accumulation.' },
          { term: 'PFRDA', definition: 'Pension Fund Regulatory and Development Authority, the statutory regulator overseeing all pension funds in India.', example: 'PFRDA mandates that at least 40% of NPS corpus at retirement is converted to an annuity pension.', takeaway: 'Ensures guaranteed monthly income throughout old age.', narration: 'PFRDA regulates pension funds and protects subscribers.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Distant Horizon', title: 'Why Start Retirement in Your 20s?', speaker: 'Finny', dialogue: 'Retirement feels decades away, but compounding needs time! A 23-year-old investing ₹5,000 monthly can retire with over ₹3 Crore, while starting at 35 requires triple the monthly investment.', visualType: 'story', stat: 'Decade Advantage', keyPoint: 'Time in the market is your greatest wealth asset.' },
          { id: 2, badge: 'Scene 2: EEE Powerhouse', title: 'The PPF Golden Nest Egg', speaker: 'Finny', dialogue: 'PPF enjoys rare EEE status. Not only is your deposit safe with the Government of India, but every rupee of interest and final maturity is 100% income-tax free!', visualType: 'principle', stat: 'EEE Tax Status', keyPoint: 'Zero tax drag allows compounding to work at maximum speed.' },
          { id: 3, badge: 'Scene 3: Market Pension', title: 'NPS Tier 1 Engine', speaker: 'Finny', dialogue: 'Under NPS, your money is professionally managed at a fraction of typical mutual fund fees. Plus, salaried individuals get an exclusive ₹50,000 extra tax deduction under Section 80CCD(1B)!', visualType: 'dilemma', stat: 'PFRDA Low Cost', keyPoint: 'Combine PPF for guaranteed safety with NPS for equity growth.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Retirement Champion', speaker: 'Finny', dialogue: 'Let us test your retirement vehicles knowledge in the quiz!', visualType: 'celebrate', stat: 'Retirement Ready', keyPoint: 'Build your post-work independence early.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What does the EEE tax status of PPF stand for?',
            options: ['Exempt (deposit), Exempt (interest), Exempt (maturity)', 'Easy, Early, Equal', 'Equity, Exchange, Earnings', 'Extra Expense Exemption'],
            correct: 0,
            explanation: 'EEE means the initial contribution, accumulated interest, and final maturity withdrawal are all exempt from income tax.',
            source: 'Income Tax Act / Ministry of Finance 2026'
          },
          {
            type: 'tf',
            question: 'National Pension System (NPS) is regulated by SEBI instead of PFRDA.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. NPS is regulated by PFRDA (Pension Fund Regulatory and Development Authority).',
            source: 'PFRDA Act'
          },
          {
            type: 'word_bank',
            question: 'Complete the pension rule:',
            promptText: 'At retirement, at least 40% of NPS corpus must be utilized to purchase an __________ for lifetime pension.',
            words: ['annuity', 'equity', 'crypto', 'loan'],
            correctAnswer: 'annuity',
            explanation: 'PFRDA mandates minimum 40% annuity purchase to ensure guaranteed monthly cash flow.',
            source: 'PFRDA Exit Guidelines'
          },
          {
            type: 'mcq',
            question: 'What is the standard initial lock-in period for a Public Provident Fund (PPF) account?',
            options: ['15 Years', '3 Years', '1 Year', '25 Years'],
            correct: 0,
            explanation: 'PPF has a mandatory 15-year maturity period, extendable in blocks of 5 years.',
            source: 'PPF Scheme Rules'
          },
          {
            type: 'matching',
            question: 'Match the retirement scheme:',
            pairs: [
              { item: 'PPF', match: '15-year sovereign guaranteed EEE scheme' },
              { item: 'NPS', match: 'Market-linked low-cost pension under PFRDA' },
              { item: 'Annuity', match: 'Regular monthly pension payment in old age' }
            ],
            explanation: 'PPF is sovereign EEE, NPS is market-linked pension, Annuity pays monthly income.',
            source: 'NCFE Retirement Guide'
          }
        ]
      }
    ]
  },
  'Safety & Scam Defense': {
    id: 'world-8',
    title: 'Financial Safety & Scam Defense',
    icon: '🛡️',
    color: '#ef4444',
    accent: '#dc2626',
    description: 'Protect against digital arrest scams, predatory loan apps, phishing attacks, and report cyber fraud safely via 1930.',
    source: 'I4C (Indian Cyber Crime Coordination Centre) & RBI Cyber Security Guidelines 2026',
    verifiedDate: 'September 2026',
    lessons: [
      {
        id: 'w8-l1',
        title: 'Digital Arrest & Phishing Shield',
        icon: '🚨',
        category: 'Cyber Safety',
        difficulty: 'Beginner',
        duration: '4 mins',
        objectives: [
          'Identify and dismantle psychological tactics used in Digital Arrest scams',
          'Learn why Indian law enforcement NEVER conducts trials or arrests over Skype/WhatsApp video calls',
          'Learn the Golden Hour protocol: Freezing stolen funds by calling 1930 immediately'
        ],
        flashcards: [
          { term: 'Digital Arrest Scam', definition: 'A psychological extortion scam where fraudsters impersonate CBI, Police, or Customs officers over video calls claiming your Aadhaar is linked to illegal contraband.', example: 'A fraudster in police uniform on a WhatsApp video call threatening arrest unless you transfer funds to a "government verification account".', takeaway: 'There is NO provision for "Digital Arrest" under Indian law. Law enforcement never arrests via video calls.', narration: 'Digital arrest is completely fake; police never conduct arrests or trials over video calls.' },
          { term: 'Golden Hour Protocol', definition: 'The critical first 2-3 hours after cyber fraud when funds can be frozen before being laundered through mule accounts.', example: 'Dialing 1930 within 30 minutes of fraudulent debit.', takeaway: 'Rapid reporting enables I4C and banks to reverse unauthorized fund movements.', narration: 'Call 1930 immediately within the golden hour to freeze stolen money.' },
          { term: 'Fake Customer Care Numbers', definition: 'Search engine ad results displaying scammer phone numbers for airlines, banks, or couriers.', example: 'Calling a fake FedEx customer care number found on Google that tells you to install AnyDesk.', takeaway: 'Always verify support numbers directly from official apps or statements, never random search snippets.', narration: 'Never search customer care numbers on public web search; use official apps.' },
          { term: 'Remote Access App Trap', definition: 'Scammers tricking victims into downloading screen-sharing software (AnyDesk, TeamViewer) to capture OTPs and banking passwords.', example: 'Never share a 9-digit remote access code with anyone claiming to fix an app error.', takeaway: 'Remote access gives criminals complete control of your smartphone.', narration: 'Never download screen sharing apps on instructions from unknown callers.' }
        ],
        videoScenes: [
          { id: 1, badge: 'Scene 1: The Scary Call', title: 'The Fake Customs Officer', speaker: 'Finny', dialogue: 'A caller claiming to be from Mumbai Customs says: "A parcel containing narcotics was booked with your Aadhaar! You are placed under Digital Arrest on Skype!" What should you do?', visualType: 'story', stat: 'Zero Legal Validity', keyPoint: 'Disconnect immediately! Real police never call or hold court sessions on video calls.' },
          { id: 2, badge: 'Scene 2: Government Advisory', title: 'Digital Arrest Is 100% Fake', speaker: 'Finny', dialogue: 'Prime Minister Narendra Modi and the Indian Cyber Crime Coordination Centre (I4C) issued a clear national warning: Indian law has NO legal provision called Digital Arrest!', visualType: 'principle', stat: 'I4C Advisory', keyPoint: 'Do not panic, do not transfer funds, and report the caller number to Chakshu / 1930.' },
          { id: 3, badge: 'Scene 3: The Golden Hour', title: 'Freezing Stolen Funds', speaker: 'Finny', dialogue: 'If anyone you know falls victim, dial 1930 immediately or log in to cybercrime.gov.in. Speed is vital to intercept the funds before fraudsters withdraw them at ATMs.', visualType: 'dilemma', stat: 'Dial 1930 Fast', keyPoint: 'The faster you report, the higher the recovery probability.' },
          { id: 4, badge: 'Scene 4: Ready', title: 'Scam Defended', speaker: 'Finny', dialogue: 'Let us test your scam defense awareness in the quiz challenge!', visualType: 'celebrate', stat: 'Cyber Shield', keyPoint: 'Vigilance and skepticism are your best digital armor.' }
        ],
        questions: [
          {
            type: 'mcq',
            question: 'What is the official legal reality regarding "Digital Arrest" under Indian Law?',
            options: ['There is NO legal concept of Digital Arrest; police never arrest via video calls', 'It is a real procedure for speeding up trials', 'Only CBI can do digital arrests', 'It applies only for online banking disputes'],
            correct: 0,
            explanation: 'Indian law has no provision for "Digital Arrest". Real police send physical notices under Section 41A CrPC/BNSS; they never arrest or demand money via video calls.',
            source: 'I4C / Ministry of Home Affairs Advisory 2026'
          },
          {
            type: 'tf',
            question: 'Legitimate bank customer support will ask you to install AnyDesk or TeamViewer to verify your KYC details.',
            options: ['True', 'False'],
            correct: 1,
            explanation: 'False. Genuine bank staff will NEVER ask you to install screen-sharing software or reveal remote access codes.',
            source: 'RBI Cyber Security Warning'
          },
          {
            type: 'word_bank',
            question: 'Complete the national cyber safety helpline number:',
            promptText: 'Victims of financial cyber fraud in India should immediately call __________ to freeze stolen funds.',
            words: ['1930', '100', '108', '1947'],
            correctAnswer: '1930',
            explanation: '1930 is the Citizen Financial Cyber Fraud Reporting System hotline operated by I4C.',
            source: 'Cyber Dost / MHA India 2026'
          },
          {
            type: 'mcq',
            question: 'What should you do if an unknown caller threatens you with arrest and orders you to stay on video call?',
            options: ['Disconnect immediately and report the number on 1930 / cybercrime.gov.in', 'Transfer money to prove innocence', 'Stay on call for 8 hours', 'Send photo of credit card'],
            correct: 0,
            explanation: 'Disconnect immediately. It is an extortion scam. Report the number to police and cybercrime helpline 1930.',
            source: 'I4C Advisory'
          },
          {
            type: 'matching',
            question: 'Match the cyber threat to its countermeasure:',
            pairs: [
              { item: 'Digital Arrest Threat', match: 'Disconnect immediately (100% fake)' },
              { item: '1930 Helpline', match: 'Report within golden hour to freeze funds' },
              { item: 'Screen Sharing App', match: 'Never install on unknown caller orders' }
            ],
            explanation: 'Digital arrest is fake, 1930 freezes money, screen sharing exposes passwords.',
            source: 'Cyber Dost Guidelines'
          }
        ]
      }
    ]
  }
}
