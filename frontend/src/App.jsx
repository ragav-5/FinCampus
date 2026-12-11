import { useEffect, useMemo, useState } from 'react'
import './App.css'

const API = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'

const lessons = [
  { id: 1, title: 'Basics of Money', category: 'Finance Basics', description: 'Understand income, expenses, needs and wants.', icon: '💵', points: 50 },
  { id: 2, title: 'Budgeting', category: 'Finance Basics', description: 'Learn to create and manage a monthly budget.', icon: '📒', points: 50 },
  { id: 3, title: 'Banking & Savings', category: 'Banking', description: 'Explore savings accounts, deposits and interest.', icon: '🏦', points: 75 },
  { id: 4, title: 'Stock Market Basics', category: 'Investing', description: 'Understand shares, stocks and market movements.', icon: '📊', points: 100 },
  { id: 5, title: 'Mutual Funds', category: 'Investing', description: 'Discover mutual funds and SIP investments.', icon: '📈', points: 100 },
  { id: 6, title: 'Credit & Loans', category: 'Banking', description: 'Understand credit scores, loans and borrowing.', icon: '💳', points: 75 }
]

const lessonContent = {
  1: {
    introduction: 'Money is an important part of everyday life. Understanding how money works helps you make better financial decisions, plan your future and avoid unnecessary financial stress.',
    sections: [
      {
        heading: '1. What is Money?',
        text: 'Money is a medium of exchange used to buy goods and services. It also acts as a store of value and a unit for measuring prices. In India, the Indian Rupee (₹) is the official currency.',
        example: 'If a notebook costs ₹50, you can exchange ₹50 for that notebook instead of exchanging another product.'
      },
      {
        heading: '2. Understanding Income',
        text: 'Income is the money you receive. It may come from a salary, business, part-time work, freelancing, interest or other sources.',
        example: 'A student earning ₹3,000 per month from a part-time job has a monthly income of ₹3,000.'
      },
      {
        heading: '3. Understanding Expenses',
        text: 'Expenses are the amounts you spend on goods and services. Expenses can be fixed, such as rent, or variable, such as food and entertainment.',
        example: 'If you spend ₹500 on travel and ₹1,000 on food in a month, your total expenses are ₹1,500.'
      },
      {
        heading: '4. Needs vs Wants',
        text: 'Needs are essential things required for living, such as food, education and basic healthcare. Wants are things that improve comfort or enjoyment but are not essential.',
        example: 'Buying textbooks is generally a need. Buying an expensive gaming accessory is generally a want.'
      },
      {
        heading: '5. Saving Money',
        text: 'Saving means keeping a portion of your income instead of spending all of it. Regular saving helps you prepare for emergencies and future goals.',
        example: 'If you receive ₹2,000 and save ₹400, you have saved 20% of your income.'
      }
    ],
    takeaway: 'Spend thoughtfully, understand the difference between needs and wants, and make saving a regular habit.'
  },
  2: {
    introduction: 'A budget is a simple plan for managing your money. It helps you understand where your money goes and ensures that you save for your future goals.',
    sections: [
      {
        heading: '1. What is Budgeting?',
        text: 'Budgeting is the process of planning your income and expenses over a specific period, usually a month. It helps you avoid unnecessary spending.',
        example: 'If your monthly allowance is ₹5,000, you can divide it between food, travel, education and savings.'
      },
      {
        heading: '2. Track Your Expenses',
        text: 'Record your spending regularly. You can use a notebook, spreadsheet or budgeting application. Tracking helps identify where you may be spending too much.',
        example: 'Write down every purchase, including small expenses such as snacks and online subscriptions.'
      },
      {
        heading: '3. The 50-30-20 Rule',
        text: 'A popular budgeting guideline divides income into 50% for needs, 30% for wants and 20% for savings or debt repayment. These percentages can be adjusted to suit your situation.',
        example: 'For ₹10,000 income: ₹5,000 for needs, ₹3,000 for wants and ₹2,000 for savings.'
      },
      {
        heading: '4. Set Financial Goals',
        text: 'Financial goals give your savings a purpose. Goals may be short-term, such as buying a book, or long-term, such as building an emergency fund.',
        example: 'Saving ₹500 every month for six months gives you ₹3,000 before any interest.'
      },
      {
        heading: '5. Review Your Budget',
        text: 'Review your budget regularly. If your income or expenses change, update your plan. A budget should be realistic and flexible.',
        example: 'If your travel costs increase, adjust another spending category instead of ignoring the change.'
      }
    ],
    takeaway: 'Plan your spending before the month begins, track expenses and save consistently.'
  },
  3: {
    introduction: 'Banks help people store money, make payments, save for the future and access financial services. Understanding banking is an important step towards financial independence.',
    sections: [
      {
        heading: '1. What is a Bank?',
        text: 'A bank is a financial institution that accepts deposits, provides loans and offers payment services. Banks help individuals and businesses manage money.',
        example: 'You can deposit your salary or allowance into a bank account and use a debit card to make payments.'
      },
      {
        heading: '2. Savings Accounts',
        text: 'A savings account allows you to deposit money and earn interest. It also provides access to your funds through services such as ATMs, UPI and online banking.',
        example: 'If you keep ₹10,000 in an account that pays interest, the bank may add interest according to its applicable terms.'
      },
      {
        heading: '3. Fixed Deposits',
        text: 'A Fixed Deposit (FD) allows you to deposit a lump sum for a chosen period at an agreed interest rate. Early withdrawal may involve conditions or penalties.',
        example: 'You may place ₹20,000 in an FD for one year and receive the principal plus applicable interest at maturity.'
      },
      {
        heading: '4. Recurring Deposits',
        text: 'A Recurring Deposit (RD) allows you to deposit a fixed amount regularly, usually every month, for a selected period.',
        example: 'Depositing ₹1,000 every month for 12 months means you contribute ₹12,000, excluding interest.'
      },
      {
        heading: '5. Digital Banking Safety',
        text: 'Never share your ATM PIN, UPI PIN, OTP or banking password. Use official banking applications and avoid suspicious links or calls.',
        example: 'A genuine bank representative should never ask you to disclose your UPI PIN to receive money.'
      }
    ],
    takeaway: 'Choose banking services carefully and protect your account credentials and personal financial information.'
  },
  4: {
    introduction: 'The stock market is a place where shares of publicly listed companies are bought and sold. Learning its basic concepts helps you understand how businesses raise money and how investors participate in their growth.',
    sections: [
      {
        heading: '1. What is a Share?',
        text: 'A share represents a unit of ownership in a company. When you own shares, you become a shareholder and may benefit if the company performs well. Share prices can also fall.',
        example: 'If a company has 1,000 shares and you own 10, you own 1% of those shares.'
      },
      {
        heading: '2. What is the Stock Market?',
        text: 'The stock market provides a regulated platform for buying and selling shares. In India, major stock exchanges include the National Stock Exchange (NSE) and Bombay Stock Exchange (BSE).',
        example: 'An investor can use a registered stockbroker to buy shares listed on an exchange.'
      },
      {
        heading: '3. How Share Prices Change',
        text: 'Share prices move because of factors such as company performance, demand and supply, economic conditions, industry developments and investor expectations.',
        example: 'If more investors want to buy a share than sell it, its price may increase. This is not guaranteed.'
      },
      {
        heading: '4. Risk and Return',
        text: 'Investing in shares involves risk. You may earn returns if prices rise or receive dividends when declared, but you may also lose money if prices fall.',
        example: 'A share purchased for ₹100 may rise to ₹120 or fall to ₹80.'
      },
      {
        heading: '5. Long-Term Thinking',
        text: 'Investors often study a company, understand its business and consider their financial goals before investing. Short-term market movements can be unpredictable.',
        example: 'Before considering a company, study its products, financial performance, competition and risks.'
      }
    ],
    takeaway: 'Understand the company and the risks before investing. Stock market returns are never guaranteed.'
  },
  5: {
    introduction: 'Mutual funds collect money from multiple investors and invest it in a portfolio of assets such as shares, bonds or money market instruments. They offer a way to access a diversified portfolio.',
    sections: [
      {
        heading: '1. What is a Mutual Fund?',
        text: 'A mutual fund pools money from investors. A professional fund manager follows the fund’s investment objective and manages its portfolio.',
        example: 'A mutual fund may collect money from many investors and invest across shares of different companies.'
      },
      {
        heading: '2. What is an SIP?',
        text: 'A Systematic Investment Plan (SIP) is a method of investing a fixed amount at regular intervals in a mutual fund. SIP is a way of investing, not a separate type of mutual fund.',
        example: 'An investor may choose to invest ₹500 every month through an SIP.'
      },
      {
        heading: '3. Types of Mutual Funds',
        text: 'Equity funds mainly invest in shares, debt funds mainly invest in fixed-income instruments, and hybrid funds combine different asset classes. Each category has different risks.',
        example: 'An equity fund may be more exposed to stock market movements than a short-duration debt fund.'
      },
      {
        heading: '4. Diversification',
        text: 'Diversification means spreading investments across different assets or companies. It can reduce the impact of poor performance in one investment, but it cannot eliminate all risk.',
        example: 'A fund investing across several industries is less dependent on a single company than a fund holding only one company’s shares.'
      },
      {
        heading: '5. Understand Costs and Risks',
        text: 'Mutual funds may charge expenses, and their values can rise or fall. Read the Scheme Information Document, Riskometer and other official scheme documents before investing.',
        example: 'Two funds with similar objectives may have different costs, investment strategies and risk levels.'
      }
    ],
    takeaway: 'Understand a mutual fund’s objective, costs, risks and investment horizon before choosing one.'
  },
  6: {
    introduction: 'Credit allows people to borrow money and repay it later, often with interest. Loans and credit cards can be useful financial tools when managed responsibly.',
    sections: [
      {
        heading: '1. What is Credit?',
        text: 'Credit is the ability to borrow money or obtain goods and services with an agreement to pay later. Borrowed money usually has repayment conditions and may involve interest.',
        example: 'A bank may provide an education loan that the borrower must repay according to agreed terms.'
      },
      {
        heading: '2. What is a Credit Score?',
        text: 'A credit score is a numerical summary of credit history calculated by a credit information company. Lenders may use it as one factor when evaluating loan applications.',
        example: 'A history of timely repayments and responsible credit use can help build a positive credit record.'
      },
      {
        heading: '3. Understanding Loans',
        text: 'A loan is borrowed money that must be repaid, usually through instalments. Common examples include education loans, home loans, vehicle loans and personal loans.',
        example: 'A borrower may repay a vehicle loan every month over an agreed repayment period.'
      },
      {
        heading: '4. What is EMI?',
        text: 'Equated Monthly Instalment (EMI) is a fixed periodic payment towards a loan. It generally includes both principal repayment and interest.',
        example: 'If your loan agreement specifies an EMI of ₹5,000, you pay that amount each month according to the repayment schedule.'
      },
      {
        heading: '5. Responsible Borrowing',
        text: 'Borrow only what you can reasonably repay. Compare interest rates, fees, repayment periods and penalties. Always read the loan agreement before accepting credit.',
        example: 'Before taking a loan, calculate whether the EMI fits comfortably within your monthly budget.'
      }
    ],
    takeaway: 'Borrow carefully, pay on time and understand the full cost of credit before accepting a loan.'
  }
}
const questions = [
  { question: 'What is a budget?', options: ['A type of bank account', 'A plan for income and expenses', 'A type of loan', 'A stock market index'], answer: 1, explanation: 'A budget is a plan that helps you manage your income and expenses.' },
  { question: 'What does SIP stand for?', options: ['Savings Investment Plan', 'Systematic Investment Plan', 'Stock Income Policy', 'Standard Interest Payment'], answer: 1, explanation: 'SIP stands for Systematic Investment Plan.' },
  { question: 'What is an emergency fund?', options: ['Money reserved for unexpected expenses', 'Money spent on shopping', 'A business loan', 'A credit card limit'], answer: 0, explanation: 'An emergency fund provides money for unexpected situations.' },
  { question: 'What is diversification in investing?', options: ['Investing everything in one company', 'Avoiding all investments', 'Spreading investments across different assets', 'Borrowing money to invest'], answer: 2, explanation: 'Diversification spreads risk across different investments.' },
  { question: 'What does inflation mean?', options: ['A fall in prices', 'A general increase in prices over time', 'An increase in salary only', 'A reduction in bank accounts'], answer: 1, explanation: 'Inflation is the general increase in prices over time.' }
]

const assets = [
  { symbol: 'TECH', name: 'Technology Fund', price: 120 },
  { symbol: 'BANK', name: 'Banking Fund', price: 85 },
  { symbol: 'GREEN', name: 'Green Energy Fund', price: 150 },
  { symbol: 'AUTO', name: 'Automobile Fund', price: 100 }
]

const menuItems = [
  { name: 'Dashboard', icon: '⌂' },
  { name: 'Learn Finance', icon: '📚' },
  { name: 'Daily Quiz', icon: '🧠' },
  { name: 'Investment Sandbox', icon: '📈' },
  { name: 'Leaderboard', icon: '🏆' },
  { name: 'Achievements', icon: '🎖️' },
  { name: 'My Profile', icon: '👤' },
  { name: 'Settings', icon: '⚙️' },
  { name: 'Help & Support', icon: '❔' }
]

const achievementDefinitions = [
  { id: 'first-lesson', title: 'First Steps', description: 'Complete your first finance lesson.', icon: '🌱', test: ({ lessonsDone }) => lessonsDone >= 1 },
  { id: 'three-lessons', title: 'Quick Learner', description: 'Complete three finance lessons.', icon: '📚', test: ({ lessonsDone }) => lessonsDone >= 3 },
  { id: 'all-lessons', title: 'Finance Scholar', description: 'Complete all six finance lessons.', icon: '🎓', test: ({ lessonsDone }) => lessonsDone >= lessons.length },
  { id: 'first-quiz', title: 'Quiz Starter', description: 'Complete your first quiz.', icon: '🧠', test: ({ quizCount }) => quizCount >= 1 },
  { id: 'five-quizzes', title: 'Quiz Champion', description: 'Complete five quizzes.', icon: '🏅', test: ({ quizCount }) => quizCount >= 5 },
  { id: 'score-300', title: 'Rising Star', description: 'Reach 300 FinIQ points.', icon: '⭐', test: ({ score }) => score >= 300 },
  { id: 'score-500', title: 'Finance Pro', description: 'Reach 500 FinIQ points.', icon: '💎', test: ({ score }) => score >= 500 },
  { id: 'streak-3', title: 'Consistency Counts', description: 'Build a three-day learning streak.', icon: '🔥', test: ({ streak }) => streak >= 3 }
]

const money = value => `₹${Number(value || 0).toLocaleString('en-IN', { maximumFractionDigits: 2 })}`

function readStoredBoolean(key, fallback) {
  const value = localStorage.getItem(key)
  return value === null ? fallback : value === 'true'
}

function App() {
  const [isLogin, setIsLogin] = useState(true)
  const [student, setStudent] = useState(() => {
    try {
      const savedStudent = localStorage.getItem('fincampus-student')
      return savedStudent ? JSON.parse(savedStudent) : null
    } catch {
      localStorage.removeItem('fincampus-student')
      return null
    }
  })
  const [form, setForm] = useState({ fullName: '', email: '', password: '', collegeName: '' })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [activePage, setActivePage] = useState('Dashboard')
  const [selectedLesson, setSelectedLesson] = useState(null)

  const [completedLessons, setCompletedLessons] = useState([])
  const [progressPoints, setProgressPoints] = useState(0)
  const [progressLoading, setProgressLoading] = useState(false)
  const [progressError, setProgressError] = useState('')

  const [leaderboard, setLeaderboard] = useState([])
  const [leaderboardLoading, setLeaderboardLoading] = useState(false)
  const [leaderboardError, setLeaderboardError] = useState('')

  const [quizStarted, setQuizStarted] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizAnswers, setQuizAnswers] = useState([])
  const [quizHistory, setQuizHistory] = useState([])
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)
  const [quizSaving, setQuizSaving] = useState(false)
  const [quizSaveMessage, setQuizSaveMessage] = useState('')

  const [cash, setCash] = useState(100000)
  const [portfolio, setPortfolio] = useState({})
  const [transactions, setTransactions] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [investmentLoading, setInvestmentLoading] = useState(false)
  const [investmentError, setInvestmentError] = useState('')

  const [notificationsEnabled, setNotificationsEnabled] = useState(() => readStoredBoolean('fincampus-notifications', true))
  const [compactMode, setCompactMode] = useState(() => readStoredBoolean('fincampus-compact', false))
  const [settingsMessage, setSettingsMessage] = useState('')

  const [supportSubject, setSupportSubject] = useState('')
  const [supportMessage, setSupportMessage] = useState('')
  const [supportStatus, setSupportStatus] = useState('')
  const [supportTickets, setSupportTickets] = useState([])
  const [profileName, setProfileName] = useState('')
  const [profileCollege, setProfileCollege] = useState('')
  const [profileSaving, setProfileSaving] = useState(false)
  const [profileMessage, setProfileMessage] = useState('')

  const [streak, setStreak] = useState(0)
  const [longestStreak, setLongestStreak] = useState(0)
  const [lastActiveDate, setLastActiveDate] = useState('')
  const [showAllAchievements, setShowAllAchievements] = useState(true)

  const finIQ = progressPoints + quizScore
  const investedValue = assets.reduce((sum, asset) => sum + (portfolio[asset.symbol] || 0) * asset.price, 0)
  const portfolioValue = cash + investedValue
  const progressPercentage = Math.round((completedLessons.length / lessons.length) * 100)
  const quizAccuracy = quizHistory.length
      ? Math.round((Number(quizHistory[0].score) / Number(quizHistory[0].totalQuestions || 1)) * 100)
      : 0

  const achievements = useMemo(() => {
    const stats = { lessonsDone: completedLessons.length, quizCount: quizHistory.length, score: finIQ, streak }
    return achievementDefinitions.map(item => ({ ...item, unlocked: item.test(stats) }))
  }, [completedLessons.length, quizHistory.length, finIQ, streak])

  const unlockedCount = achievements.filter(item => item.unlocked).length
  const xpLevel = Math.floor(finIQ / 100) + 1
  const nextLevelPoints = xpLevel * 100
  const levelProgress = Math.min(100, Math.round((finIQ % 100)))

  const updateLearningStreak = async studentId => {
    try {
      const response = await fetch(`${API}/activity/${studentId}/check-in`, { method: 'POST' })
      if (!response.ok) throw new Error('Could not update learning streak.')
      const data = await response.json()
      setStreak(Number(data.currentStreak || 0))
      setLongestStreak(Number(data.longestStreak || 0))
      setLastActiveDate(data.lastActiveDate || '')
    } catch (error) {
      console.error(error.message)
      const today = new Date().toLocaleDateString('en-CA')
      setLastActiveDate(today)
    }
  }

  const loadSupportTickets = async studentId => {
    try {
      const response = await fetch(`${API}/support/${studentId}`)
      if (!response.ok) throw new Error('Could not load support requests.')
      const data = await response.json()
      setSupportTickets(Array.isArray(data) ? data : [])
    } catch (error) {
      console.error(error.message)
    }
  }

  const saveProfile = async event => {
    event.preventDefault()
    if (!profileName.trim()) {
      setProfileMessage('Please enter your full name.')
      return
    }
    setProfileSaving(true)
    setProfileMessage('')
    try {
      const response = await fetch(`${API}/students/${student.id}/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ fullName: profileName.trim(), collegeName: profileCollege.trim() })
      })
      const data = await response.json()
      if (!response.ok) throw new Error(data.message || 'Unable to update your profile.')
      const updatedStudent = {
        id: data.id,
        fullName: data.fullName,
        email: data.email,
        collegeName: data.collegeName
      }
      localStorage.setItem('fincampus-student', JSON.stringify(updatedStudent))
      setStudent(updatedStudent)
      setProfileMessage('Your profile has been updated successfully.')
    } catch (error) {
      setProfileMessage(error.message || 'Unable to update your profile.')
    } finally {
      setProfileSaving(false)
    }
  }

  const loadLeaderboard = async () => {
    setLeaderboardLoading(true)
    setLeaderboardError('')
    try {
      const response = await fetch(`${API}/leaderboard`)
      if (!response.ok) throw new Error('Could not load leaderboard.')
      const data = await response.json()
      setLeaderboard(Array.isArray(data) ? data : [])
    } catch (error) {
      setLeaderboardError(error.message || 'Unable to connect to leaderboard.')
    } finally {
      setLeaderboardLoading(false)
    }
  }
  const loadProgress = async studentId => {
    setProgressLoading(true)
    setProgressError('')
    try {
      const response = await fetch(`${API}/progress/${studentId}`)
      if (!response.ok) throw new Error('Could not load learning progress.')
      const data = await response.json()
      setCompletedLessons(data.completedLessonIds || [])
      setProgressPoints(Number(data.totalPoints || 0))
    } catch (error) {
      setProgressError(error.message || 'Unable to load progress.')
    } finally {
      setProgressLoading(false)
    }
  }

  const loadQuizHistory = async studentId => {
    try {
      const response = await fetch(`${API}/quiz/history/${studentId}`)
      if (!response.ok) throw new Error('Could not load quiz history.')
      const data = await response.json()
      const history = Array.isArray(data) ? data : []
      setQuizHistory(history)
      setQuizScore(history.reduce((total, result) => total + Number(result.score || 0) * 20, 0))
    } catch (error) {
      console.error(error.message)
    }
  }

  const loadInvestmentPortfolio = async studentId => {
    setInvestmentLoading(true)
    setInvestmentError('')
    try {
      const response = await fetch(`${API}/investments/${studentId}`)
      if (!response.ok) throw new Error('Could not load investment portfolio.')
      const data = await response.json()
      const savedTransactions = Array.isArray(data.transactions) ? data.transactions : []
      setCash(Number(data.cashBalance ?? 100000))
      const holdings = {}
      savedTransactions.forEach(transaction => {
        const symbol = transaction.assetSymbol
        const amount = Number(transaction.quantity)
        holdings[symbol] = (holdings[symbol] || 0) + (transaction.transactionType === 'BUY' ? amount : -amount)
      })
      setPortfolio(holdings)
      setTransactions(savedTransactions.map(transaction => ({
        id: transaction.id,
        type: transaction.transactionType,
        asset: transaction.assetName,
        quantity: Number(transaction.quantity),
        amount: Number(transaction.totalAmount),
        date: transaction.transactionDate
      })))
    } catch (error) {
      setInvestmentError(error.message || 'Unable to load investments.')
    } finally {
      setInvestmentLoading(false)
    }
  }

  // Restore the student's data whenever a saved session is available.
  useEffect(() => {
    if (!student?.id) return

    setProfileName(student.fullName || '')
    setProfileCollege(student.collegeName || '')

    updateLearningStreak(student.id)
    loadSupportTickets(student.id)
    loadProgress(student.id)
    loadQuizHistory(student.id)
    loadInvestmentPortfolio(student.id)
  }, [student?.id])

  useEffect(() => {
    if (student && activePage === 'Leaderboard') loadLeaderboard()
  }, [student, activePage])

  const handleChange = event => setForm({ ...form, [event.target.name]: event.target.value })

  const handleAuth = async event => {
    event.preventDefault()
    setMessage('')
    setLoading(true)
    const endpoint = isLogin ? 'login' : 'register'
    try {
      const response = await fetch(`${API}/students/${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })
      const data = await response.json()
      if (!response.ok) throw new Error(typeof data === 'string' ? data : data.message || 'Please check your details and try again.')

      if (isLogin) {
        const savedStudent = {
          id: data.id,
          fullName: data.fullName,
          email: data.email,
          collegeName: data.collegeName
        }

        localStorage.setItem('fincampus-student', JSON.stringify(savedStudent))
        setStudent(savedStudent)
        setActivePage('Dashboard')
        setSelectedLesson(null)
        setQuizAnswers([])
        setQuizFinished(false)
      } else {
        setMessage('Account created successfully! You can now log in.')
        setIsLogin(true)
        setForm({ fullName: '', email: form.email, password: '', collegeName: '' })
      }
    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    localStorage.removeItem('fincampus-student')
    setStudent(null)
    setIsLogin(true)
    setMessage('')
    setActivePage('Dashboard')
    setSelectedLesson(null)
    setCompletedLessons([])
    setProgressPoints(0)
    setProgressError('')
    setLeaderboard([])
    setLeaderboardError('')
    setQuizScore(0)
    setQuizAnswers([])
    setQuizHistory([])
    setQuizStarted(false)
    setQuizFinished(false)
    setQuizSaveMessage('')
    setCash(100000)
    setPortfolio({})
    setTransactions([])
    setQuantity(1)
    setInvestmentError('')
    setSupportSubject('')
    setSupportMessage('')
    setSupportStatus('')
    setSupportTickets([])
    setProfileName('')
    setProfileCollege('')
    setProfileMessage('')
    setStreak(0)
    setLongestStreak(0)
    setLastActiveDate('')
    setForm({ fullName: '', email: '', password: '', collegeName: '' })
  }

  const completeLesson = async id => {
    if (completedLessons.includes(id) || progressLoading) return
    setProgressLoading(true)
    setProgressError('')
    try {
      const response = await fetch(`${API}/progress/${student.id}/lessons/${id}/complete`, { method: 'POST' })
      if (!response.ok) throw new Error('Unable to save lesson completion.')
      const data = await response.json()
      setCompletedLessons(data.completedLessonIds || [])
      setProgressPoints(Number(data.totalPoints || 0))
      notifyLearning('Lesson completed!', 'You earned FinIQ points. Keep learning on FinCampus.')
      await updateLearningStreak(student.id)
      await loadLeaderboard()
    } catch (error) {
      setProgressError(error.message || 'Unable to save lesson completion.')
    } finally {
      setProgressLoading(false)
    }
  }

  const startQuiz = () => {
    setQuizStarted(true)
    setQuizIndex(0)
    setSelectedAnswer(null)
    setQuizFinished(false)
    setQuizAnswers([])
    setQuizSaveMessage('')
  }

  const submitAnswer = async () => {
    if (selectedAnswer === null || quizSaving) return
    const currentQuestion = questions[quizIndex]
    const updatedAnswers = [...quizAnswers, { correct: selectedAnswer === currentQuestion.answer, selected: selectedAnswer, answer: currentQuestion.answer }]
    setQuizAnswers(updatedAnswers)

    if (quizIndex === questions.length - 1) {
      setQuizFinished(true)
      setQuizSaving(true)
      setQuizSaveMessage('Saving your result...')
      const correctCount = updatedAnswers.filter(item => item.correct).length
      try {
        const response = await fetch(`${API}/quiz/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ studentId: student.id, score: correctCount, totalQuestions: questions.length })
        })
        if (!response.ok) throw new Error('Unable to save quiz result.')
        setQuizSaveMessage('✓ Your quiz result has been saved successfully!')
        notifyLearning('Quiz completed!', `You scored ${correctCount} out of ${questions.length}.`)
        await updateLearningStreak(student.id)
        await loadQuizHistory(student.id)
        await loadLeaderboard()
      } catch (error) {
        setQuizSaveMessage('⚠ ' + error.message)
      } finally {
        setQuizSaving(false)
      }
    } else {
      setQuizIndex(previous => previous + 1)
      setSelectedAnswer(null)
    }
  }

  const makeInvestmentTransaction = async (asset, type) => {
    const amount = Number(quantity)
    if (!Number.isInteger(amount) || amount <= 0) {
      setInvestmentError('Please enter a valid positive quantity.')
      return
    }
    if (investmentLoading) return
    if (type === 'SELL' && (portfolio[asset.symbol] || 0) < amount) {
      setInvestmentError('You do not own enough units to sell.')
      return
    }
    if (type === 'BUY' && cash < asset.price * amount) {
      setInvestmentError('You do not have enough virtual cash for this purchase.')
      return
    }
    setInvestmentLoading(true)
    setInvestmentError('')
    try {
      const response = await fetch(`${API}/investments/transaction`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ studentId: student.id, assetSymbol: asset.symbol, transactionType: type, quantity: amount })
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || data.detail || data.error || 'Investment transaction failed.')
      await loadInvestmentPortfolio(student.id)
    } catch (error) {
      setInvestmentError(error.message || 'Investment transaction failed.')
    } finally {
      setInvestmentLoading(false)
    }
  }

  const notifyLearning = (title, body) => {
    if (notificationsEnabled && 'Notification' in window && Notification.permission === 'granted') {
      new Notification(title, { body, icon: '/favicon.svg' })
    }
  }

  const saveSettings = async () => {
    localStorage.setItem('fincampus-notifications', String(notificationsEnabled))
    localStorage.setItem('fincampus-compact', String(compactMode))
    if (notificationsEnabled && 'Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission()
    }
    setSettingsMessage(
        notificationsEnabled && 'Notification' in window && Notification.permission === 'denied'
            ? 'Preferences saved. Browser notifications are blocked in your browser settings.'
            : 'Your preferences have been saved on this device.'
    )
  }

  const submitSupportMessage = async event => {
    event.preventDefault()
    if (!supportSubject.trim() || !supportMessage.trim()) {
      setSupportStatus('Please enter both a subject and a message.')
      return
    }
    try {
      const response = await fetch(`${API}/support`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: student.id,
          subject: supportSubject.trim(),
          message: supportMessage.trim()
        })
      })
      const data = await response.json().catch(() => ({}))
      if (!response.ok) throw new Error(data.message || 'Unable to submit your support request.')
      setSupportStatus(`Your support request #${data.id} has been submitted. Status: ${data.status}.`)
      setSupportSubject('')
      setSupportMessage('')
      await loadSupportTickets(student.id)
    } catch (error) {
      setSupportStatus(error.message || 'Unable to submit your support request.')
    }
  }

  const heading = (title, description) => (
      <>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </>
  )

  const renderAchievements = () => (
      <>
        {heading('🎖️ Achievements & Rewards', 'Celebrate your progress as you build financial confidence.')}
        <div className="stats-grid">
          <div className="stat-card"><span>🏅</span><p>Badges Unlocked</p><h2>{unlockedCount} / {achievements.length}</h2></div>
          <div className="stat-card"><span>⭐</span><p>Total FinIQ Points</p><h2>{finIQ}</h2></div>
          <div className="stat-card"><span>🔥</span><p>Learning Streak</p><h2>{streak} days</h2></div>
        </div>
        <div className="content-card">
          <h2>Level {xpLevel} · {finIQ} XP</h2>
          <p className="muted">Earn points by completing lessons and answering quizzes correctly.</p>
          <div className="progress-track"><div className="progress-fill" style={{ width: `${levelProgress}%` }} /></div>
          <p>{finIQ % 100} / 100 XP towards Level {xpLevel + 1}</p>
        </div>
        <div className="setting-row">
          <div><strong>Your badge collection</strong><p className="muted">Unlocked badges are highlighted.</p></div>
          <button onClick={() => setShowAllAchievements(value => !value)}>{showAllAchievements ? 'Show unlocked only' : 'Show all badges'}</button>
        </div>
        <div className="feature-grid">
          {achievements.filter(item => showAllAchievements || item.unlocked).map(item => (
              <div className="feature-card achievement-card" key={item.id} style={{ opacity: item.unlocked ? 1 : 0.55 }}>
                <span style={{ fontSize: 38 }}>{item.unlocked ? item.icon : '🔒'}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <strong>{item.unlocked ? '✓ Unlocked' : 'Not unlocked yet'}</strong>
              </div>
          ))}
        </div>
      </>
  )

  const renderDashboard = () => {
    switch (activePage) {
      case 'Dashboard':
        return (
            <>
              <div className="welcome-banner">
                <p className="eyebrow">YOUR FINANCIAL JOURNEY</p>
                <h1>Welcome back, {student.fullName} 👋</h1>
                <p>Your journey towards financial freedom starts here.</p>
                <button onClick={() => { setSelectedLesson(null); setActivePage('Learn Finance') }}>Start Learning →</button>
              </div>
              <h2 className="section-heading">Your Overview</h2>
              <div className="stats-grid">
                <div className="stat-card"><span>🧠</span><p>FinIQ Score</p><h2>{finIQ} <small>/ 1000</small></h2><p className="muted">Earn points through learning and quizzes</p></div>
                <div className="stat-card"><span>📚</span><p>Lessons Completed</p><h2>{completedLessons.length}</h2><p className="muted">Out of {lessons.length} lessons</p></div>
                <div className="stat-card"><span>🎯</span><p>Quiz Accuracy</p><h2>{quizAccuracy}%</h2><p className="muted">Based on your latest quiz</p></div>
                <div className="stat-card"><span>💰</span><p>Virtual Portfolio</p><h2>{money(portfolioValue)}</h2><p className="muted">Your virtual investment account</p></div>
              </div>
              <div className="content-card">
                <div className="setting-row"><div><h2>Your Learning Progress</h2><p className="muted">{completedLessons.length} of {lessons.length} lessons completed</p></div><strong>{progressPercentage}%</strong></div>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${progressPercentage}%` }} /></div>
                {progressError && <p role="alert">{progressError}</p>}
              </div>
              <div className="stats-grid">
                <div className="stat-card"><span>🔥</span><p>Learning Streak</p><h2>{streak} days</h2><p className="muted">Keep learning daily</p></div>
                <div className="stat-card"><span>🏅</span><p>Badges Earned</p><h2>{unlockedCount}</h2><p className="muted">Achievements unlocked</p></div>
                <div className="stat-card"><span>⭐</span><p>Current Level</p><h2>{xpLevel}</h2><p className="muted">{finIQ} total XP</p></div>
              </div>
              <h2 className="section-heading">Explore FinCampus</h2>
              <div className="feature-grid">
                {[
                  ['📚', 'Learn Finance', 'Understand money, savings and investments.'],
                  ['🧠', 'Daily Quiz', 'Test your financial knowledge.'],
                  ['📈', 'Investment Sandbox', 'Practise investing with virtual money.'],
                  ['🏆', 'Leaderboard', 'Track your learning progress.'],
                  ['🎖️', 'Achievements', 'Unlock badges and earn milestones.']
                ].map(item => (
                    <div className="feature-card" key={item[1]} onClick={() => setActivePage(item[1])} role="button" tabIndex={0} onKeyDown={event => { if (event.key === 'Enter') setActivePage(item[1]) }}>
                      <span>{item[0]}</span><h3>{item[1]}</h3><p>{item[2]}</p><b>Explore →</b>
                    </div>
                ))}
              </div>
            </>
        )

      case 'Learn Finance': {
        const currentLesson = lessons.find(lesson => lesson.id === selectedLesson)
        const currentContent = selectedLesson ? lessonContent[selectedLesson] : null

        return (
            <>
              {heading('📚 Learn Finance', 'Build your financial knowledge one lesson at a time.')}

              <div className="content-card">
                <h2>Your Learning Progress</h2>
                <h3>{completedLessons.length} / {lessons.length} lessons completed</h3>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progressPercentage}%` }} />
                </div>
                <p>{progressPoints} FinIQ points earned from lessons</p>
                {progressLoading && <p role="status">Updating progress...</p>}
                {progressError && <p role="alert">{progressError}</p>}
              </div>
              {currentLesson && currentContent ? (
                  <div className="lesson-reader">
                    <button className="secondary-button" onClick={() => setSelectedLesson(null)}>
                      ← Back to All Lessons
                    </button>

                    <div className="lesson-reader-header">
                      <span className="lesson-reader-icon">{currentLesson.icon}</span>
                      <p className="muted">{currentLesson.category}</p>
                      <h2>{currentLesson.title}</h2>
                      <p>{currentLesson.description}</p>
                      <span className="lesson-points">⭐ {currentLesson.points} FinIQ Points</span>
                    </div>

                    <div className="lesson-introduction">
                      <h3>📖 Introduction</h3>
                      <p>{currentContent.introduction}</p>
                    </div>

                    {currentContent.sections.map((section, index) => (
                        <div className="lesson-section" key={index}>
                          <h3>{section.heading}</h3>
                          <p>{section.text}</p>
                          <div className="lesson-example">
                            <strong>💡 Example</strong>
                            <p>{section.example}</p>
                          </div>
                        </div>
                    ))}

                    <div className="lesson-takeaway">
                      <h3>🎯 Key Takeaway</h3>
                      <p>{currentContent.takeaway}</p>
                    </div>

                    <div className="lesson-completion">
                      {completedLessons.includes(currentLesson.id) ? (
                          <p className="lesson-completed-message">✓ You have already completed this lesson!</p>
                      ) : (
                          <>
                            <p>Finished reading? Mark this lesson as complete and earn {currentLesson.points} FinIQ points.</p>
                            <button
                                disabled={progressLoading}
                                onClick={() => completeLesson(currentLesson.id)}
                            >
                              {progressLoading ? 'Saving Progress...' : '✓ Mark Lesson as Complete'}
                            </button>
                          </>
                      )}
                    </div>
                  </div>
              ) : (
                  <div className="feature-grid lesson-grid">
                    {lessons.map(lesson => {
                      const completed = completedLessons.includes(lesson.id)

                      return (
                          <div className="feature-card lesson-card" key={lesson.id}>
                            <span className="lesson-card-icon">{lesson.icon}</span>
                            <p className="muted">{lesson.category}</p>
                            <h3>{lesson.title}</h3>
                            <p>{lesson.description}</p>
                            <p className="lesson-reward">⭐ Reward: {lesson.points} FinIQ points</p>
                            <button onClick={() => setSelectedLesson(lesson.id)}>
                              {completed ? 'Review Lesson →' : 'Read Lesson →'}
                            </button>
                            {completed && <p className="lesson-completed-message">✓ Completed</p>}
                          </div>
                      )
                    })}
                  </div>
              )}
            </>
        )
      }

      case 'Daily Quiz':
        return (
            <>
              {heading('🧠 Daily Quiz', 'Test your financial knowledge and earn FinIQ points.')}
              {!quizStarted ? <div className="content-card">
                <h2>Your Daily Finance Challenge</h2><p>Answer {questions.length} multiple-choice questions.</p><p>Each correct answer earns 20 FinIQ points. Maximum score: 100 points.</p>
                <button onClick={startQuiz}>Start Quiz →</button>
                <div style={{ marginTop: 25 }}><h2>📚 Previous Quiz Attempts</h2>
                  {quizHistory.length === 0 ? <p>No previous attempts found.</p> : quizHistory.map((result, index) => <div key={result.id || index} className="history-item"><strong>Score: {result.score} / {result.totalQuestions}</strong><p className="muted">{result.attemptedAt ? new Date(result.attemptedAt).toLocaleString() : 'Date unavailable'}</p></div>)}
                </div>
              </div> : quizFinished ? <div className="content-card">
                <h2>🎉 Quiz Completed!</h2><h1>{quizAnswers.filter(item => item.correct).length * 20} / 100</h1>
                <p>You answered {quizAnswers.filter(item => item.correct).length} out of {questions.length} questions correctly.</p>
                <p style={{ fontWeight: 'bold' }}>{quizSaveMessage}</p>
                {quizAnswers.map((item, index) => <div key={index} className="history-item"><strong>Question {index + 1}</strong><p>{item.correct ? '✓ Correct' : '✗ Incorrect'}</p><p>{questions[index].explanation}</p></div>)}
                <button onClick={startQuiz} disabled={quizSaving}>Try Again →</button>
              </div> : <div className="content-card">
                <p className="muted">Question {quizIndex + 1} of {questions.length}</p>
                <div className="progress-track"><div className="progress-fill" style={{ width: `${((quizIndex + 1) / questions.length) * 100}%` }} /></div>
                <h2 style={{ marginTop: 25 }}>{questions[quizIndex].question}</h2>
                {questions[quizIndex].options.map((option, index) => <button key={index} className={`quiz-option ${selectedAnswer === index ? 'selected' : ''}`} onClick={() => setSelectedAnswer(index)}>{String.fromCharCode(65 + index)}. {option}</button>)}
                <button disabled={selectedAnswer === null} onClick={submitAnswer} style={{ marginTop: 15 }}>{quizIndex === questions.length - 1 ? 'Finish Quiz' : 'Next Question →'}</button>
              </div>}
            </>
        )

      case 'Investment Sandbox':
        return (
            <>
              {heading('📈 Investment Sandbox', 'Practise investing with virtual money. No real money is involved.')}
              <div className="stats-grid">
                <div className="stat-card"><span>💵</span><p>Available Balance</p><h2>{money(cash)}</h2></div>
                <div className="stat-card"><span>📊</span><p>Investment Value</p><h2>{money(investedValue)}</h2></div>
                <div className="stat-card"><span>💰</span><p>Total Portfolio</p><h2>{money(portfolioValue)}</h2></div>
              </div>
              <div className="content-card">
                <h2>Available Virtual Investments</h2><p className="muted">Simulated prices for educational practice, not live market prices.</p>
                {investmentLoading && <p role="status">Loading or updating your investment portfolio...</p>}
                {investmentError && <p role="alert" style={{ color: '#dc2626', fontWeight: 'bold' }}>{investmentError}</p>}
                <label htmlFor="investment-quantity">Quantity</label><input id="investment-quantity" type="number" min="1" step="1" value={quantity} onChange={event => setQuantity(event.target.value)} />
                {assets.map(asset => <div className="investment-row" key={asset.symbol}>
                  <div><strong>{asset.name}</strong><p className="muted">{asset.symbol} · {money(asset.price)} per unit</p><p className="muted">Owned: {portfolio[asset.symbol] || 0} units</p></div>
                  <div className="investment-actions"><button onClick={() => makeInvestmentTransaction(asset, 'BUY')} disabled={investmentLoading}>Buy</button><button onClick={() => makeInvestmentTransaction(asset, 'SELL')} disabled={investmentLoading}>Sell</button></div>
                </div>)}
              </div>
              <div className="content-card"><h2>Transaction History</h2>
                {transactions.length === 0 ? <p>No transactions yet.</p> : transactions.map((transaction, index) => <div key={transaction.id || index} className="history-item">
                  <strong style={{ color: transaction.type === 'BUY' ? '#16a34a' : '#dc2626' }}>{transaction.type} - {transaction.asset}</strong>
                  <p className="muted">{transaction.quantity} units · {money(transaction.amount)}</p>
                  {transaction.date && <p className="muted">{new Date(transaction.date).toLocaleString()}</p>}
                </div>)}
              </div>
            </>
        )

      case 'Leaderboard': {
        const currentStudent = leaderboard.find(item => Number(item.studentId) === Number(student.id))
        const podiumItems = [{ item: leaderboard[1], position: 2 }, { item: leaderboard[0], position: 1 }, { item: leaderboard[2], position: 3 }].filter(entry => entry.item)
        return <div className="leaderboard-container">
          {heading('🏆 Leaderboard', 'See how students across FinCampus are progressing.')}
          <div className="leaderboard-stats">
            <div className="leaderboard-stat-card"><span>🥇</span><p>Your Rank</p><h2>{leaderboardLoading ? '...' : currentStudent ? `#${currentStudent.rank}` : '—'}</h2></div>
            <div className="leaderboard-stat-card"><span>🧠</span><p>Your FinIQ Score</p><h2>{currentStudent ? currentStudent.finIQScore : finIQ}</h2></div>
            <div className="leaderboard-stat-card"><span>👥</span><p>Total Students</p><h2>{leaderboard.length}</h2></div>
          </div>
          <div className="content-card">
            <div className="leaderboard-header"><div><h2>🏆 Student Rankings</h2><p className="muted">Rankings are based on completed lesson points and quiz performance.</p></div><button className="leaderboard-refresh" onClick={loadLeaderboard} disabled={leaderboardLoading}>{leaderboardLoading ? 'Refreshing...' : '↻ Refresh'}</button></div>
            {leaderboardLoading && <p role="status">Loading student rankings...</p>}
            {leaderboardError && <div><p role="alert">{leaderboardError}</p><button onClick={loadLeaderboard}>Try Again</button></div>}
            {!leaderboardLoading && !leaderboardError && leaderboard.length === 0 && <p>No student rankings available yet.</p>}
            {!leaderboardLoading && !leaderboardError && leaderboard.length > 0 && <>
              <div className="leaderboard-podium">{podiumItems.map(({ item, position }) => <div className={`podium-card ${position === 1 ? 'podium-first' : position === 2 ? 'podium-second' : 'podium-third'}`} key={item.studentId}>
                <div className="podium-medal">{position === 1 ? '🥇' : position === 2 ? '🥈' : '🥉'}</div><h3>{item.fullName}{Number(item.studentId) === Number(student.id) ? ' (You)' : ''}</h3><p>{position === 1 ? '1st Place' : position === 2 ? '2nd Place' : '3rd Place'}</p><p className="podium-points">{item.finIQScore} pts</p>
              </div>)}</div>
              <div className="leaderboard-table-wrapper"><table className="leaderboard-table"><thead><tr><th>Rank</th><th>Student</th><th>Lessons</th><th>Quiz Accuracy</th><th>Attempts</th><th>FinIQ Score</th></tr></thead><tbody>
              {leaderboard.map(item => {
                const isCurrent = Number(item.studentId) === Number(student.id)
                const accuracy = Number(item.totalQuestions) > 0 ? Math.round((Number(item.correctAnswers) / Number(item.totalQuestions)) * 100) : 0
                return <tr key={item.studentId} className={isCurrent ? 'current-user-row' : ''}>
                  <td><span className="leaderboard-rank">{item.rank === 1 ? '🥇 #1' : item.rank === 2 ? '🥈 #2' : item.rank === 3 ? '🥉 #3' : `#${item.rank}`}</span></td>
                  <td><div className="leaderboard-student-name">{item.fullName}{isCurrent ? ' (You)' : ''}</div><div className="leaderboard-college">{item.collegeName || 'College not provided'}</div></td>
                  <td>{item.completedLessons}</td><td>{accuracy}%<div className="leaderboard-college">{item.correctAnswers}/{item.totalQuestions} correct</div></td><td>{item.quizAttempts}</td><td className="leaderboard-score">{item.finIQScore} pts</td>
                </tr>
              })}
              </tbody></table></div>
            </>}
            {currentStudent && <div className="leaderboard-performance"><h3>🎯 Your Performance</h3><p>You are currently ranked <strong>#{currentStudent.rank}</strong> among {leaderboard.length} students.</p><p>You have completed <strong>{currentStudent.completedLessons}</strong> lessons and earned <strong>{currentStudent.finIQScore}</strong> FinIQ points.</p></div>}
          </div>
        </div>
      }

      case 'Achievements':
        return renderAchievements()

      case 'My Profile':
        return <>
          {heading('👤 My Profile', 'Manage your student details and review your learning progress.')}
          <div className="content-card profile-card">
            <div className="profile-avatar">{student.fullName.charAt(0).toUpperCase()}</div>
            <h2>{student.fullName}</h2>
            <p>{student.email}</p>
            <p>{student.collegeName || 'College not provided'}</p>
            <div className="profile-stats">
              <div><h2>{finIQ}</h2><p>FinIQ Score</p></div>
              <div><h2>{completedLessons.length}</h2><p>Lessons Completed</p></div>
              <div><h2>{quizHistory.length}</h2><p>Quiz Attempts</p></div>
            </div>
            <h3>Learning Progress · {progressPercentage}%</h3>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${progressPercentage}%` }} /></div>
            <div className="profile-stats">
              <div><h2>{streak} 🔥</h2><p>Current Streak</p></div>
              <div><h2>{longestStreak} 🏆</h2><p>Longest Streak</p></div>
              <div><h2>{unlockedCount}</h2><p>Badges Earned</p></div>
              <div><h2>{xpLevel}</h2><p>Current Level</p></div>
            </div>
            <button onClick={() => setActivePage('Achievements')}>View My Badges →</button>
          </div>
          <div className="content-card">
            <h2>Edit Profile</h2>
            <p className="muted">Update your display name and college. Your email address remains unchanged.</p>
            <form onSubmit={saveProfile}>
              <label htmlFor="profile-name">Full Name</label>
              <input id="profile-name" value={profileName} onChange={event => setProfileName(event.target.value)} maxLength="100" required />
              <label htmlFor="profile-college">College Name</label>
              <input id="profile-college" value={profileCollege} onChange={event => setProfileCollege(event.target.value)} maxLength="150" />
              <button type="submit" disabled={profileSaving}>{profileSaving ? 'Saving...' : 'Save Profile'}</button>
            </form>
            {profileMessage && <p role="status">{profileMessage}</p>}
          </div>
          <div className="content-card">
            <h2>Recent Achievements</h2>
            <div className="feature-grid">
              {achievements.filter(item => item.unlocked).slice(0, 3).map(item => <div className="feature-card" key={item.id}><span>{item.icon}</span><h3>{item.title}</h3><p>{item.description}</p></div>)}
              {unlockedCount === 0 && <p>Complete lessons and quizzes to unlock your first badge.</p>}
            </div>
          </div>
        </>

      case 'Settings':
        return <>
          {heading('⚙️ Settings', 'Manage your FinCampus preferences.')}
          <div className="content-card"><h2>Account Information</h2><p><strong>Name:</strong> {student.fullName}</p><p><strong>Email:</strong> {student.email}</p><p><strong>College:</strong> {student.collegeName || 'Not provided'}</p><p><strong>Account status:</strong> Active</p></div>
          <div className="content-card"><h2>Application Preferences</h2>
            <div className="setting-row"><div><strong>Learning Notifications</strong><p className="muted">Enable learning reminder preferences.</p></div><input type="checkbox" checked={notificationsEnabled} onChange={event => { setNotificationsEnabled(event.target.checked); setSettingsMessage('') }} /></div>
            <div className="setting-row"><div><strong>Compact Layout</strong><p className="muted">Use a more compact content layout.</p></div><input type="checkbox" checked={compactMode} onChange={event => { setCompactMode(event.target.checked); setSettingsMessage('') }} /></div>
            <button onClick={saveSettings}>Save Preferences</button>{settingsMessage && <p role="status">{settingsMessage}</p>}
          </div>
          <div className="content-card"><h2>Account Session</h2><p>You are currently logged in to FinCampus.</p><button onClick={logout}>Logout</button></div>
        </>

      case 'Help & Support':
        return <>
          {heading('❔ Help & Support', 'Find assistance with your FinCampus experience.')}
          <div className="content-card"><h2>Frequently Asked Questions</h2>
            <div className="faq-item"><h3>What is FinCampus?</h3><p>FinCampus is a student learning platform that teaches financial literacy through lessons, quizzes and simulated investments.</p></div>
            <div className="faq-item"><h3>Is the Investment Sandbox real?</h3><p>No. It uses virtual money for learning and practice. No real financial transactions take place.</p></div>
            <div className="faq-item"><h3>How can I increase my FinIQ score?</h3><p>Complete finance lessons and answer quiz questions correctly.</p></div>
            <div className="faq-item"><h3>How do achievements work?</h3><p>Complete learning milestones, quizzes and maintain a learning streak to unlock badges.</p></div>
            <div className="faq-item"><h3>How does the leaderboard work?</h3><p>The leaderboard compares student scores earned through completed lessons and quiz performance.</p></div>
            <div className="faq-item"><h3>How do I log out?</h3><p>Use the Logout option in the sidebar or Settings.</p></div>
          </div>
          <div className="content-card"><h2>Contact Support</h2><p className="muted">Submit a support request. It will be saved to your FinCampus account.</p>
            <form onSubmit={submitSupportMessage}><label htmlFor="support-subject">Subject</label><input id="support-subject" type="text" value={supportSubject} onChange={event => setSupportSubject(event.target.value)} placeholder="Enter the subject" required />
              <label htmlFor="support-message">Your Message</label><textarea id="support-message" value={supportMessage} onChange={event => setSupportMessage(event.target.value)} placeholder="Describe how we can help..." rows="5" required />
              <button type="submit">Submit Support Request →</button>
            </form>{supportStatus && <p role="status">{supportStatus}</p>}
          </div>
          <div className="content-card">
            <h2>Your Support Requests</h2>
            {supportTickets.length === 0 ? <p className="muted">You have not submitted any support requests yet.</p> : supportTickets.map(ticket => (
                <div className="history-item" key={ticket.id}>
                  <div className="setting-row"><strong>#{ticket.id} · {ticket.subject}</strong><span className="status-pill">{ticket.status}</span></div>
                  <p>{ticket.message}</p>
                  <p className="muted">{ticket.createdAt ? new Date(ticket.createdAt).toLocaleString() : ''}</p>
                </div>
            ))}
          </div>
        </>

      default:
        return <h1>Welcome to FinCampus</h1>
    }
  }

  if (!student) {
    return <div className="register-page"><div className="register-card">
      <h1>💰 FinCampus</h1><p className="subtitle">Learn Smart. Invest Smarter.</p>
      <h2>{isLogin ? 'Welcome Back!' : 'Create Your Student Account'}</h2>
      <p className="description">{isLogin ? 'Login to continue your financial journey.' : 'Start your journey towards financial freedom.'}</p>
      <form onSubmit={handleAuth}>
        {!isLogin && <><label htmlFor="fullName">Full Name</label><input id="fullName" name="fullName" type="text" placeholder="Enter your full name" value={form.fullName} onChange={handleChange} required /></>}
        <label htmlFor="email">Email Address</label><input id="email" name="email" type="email" placeholder="Enter your email" value={form.email} onChange={handleChange} required />
        <label htmlFor="password">Password</label><input id="password" name="password" type="password" placeholder={isLogin ? 'Enter your password' : 'Minimum 8 characters'} value={form.password} onChange={handleChange} minLength={isLogin ? undefined : 8} required />
        {!isLogin && <><label htmlFor="collegeName">College Name</label><input id="collegeName" name="collegeName" type="text" placeholder="Enter your college name" value={form.collegeName} onChange={handleChange} /></>}
        <button type="submit" disabled={loading}>{loading ? 'Please wait...' : isLogin ? 'Login →' : 'Create Account →'}</button>
      </form>
      {message && <p className="register-message" role="status">{message}</p>}
      <p className="auth-switch">{isLogin ? "Don't have an account?" : 'Already have an account?'} <span onClick={() => { setIsLogin(!isLogin); setMessage(''); setForm({ fullName: '', email: '', password: '', collegeName: '' }) }} role="button" tabIndex={0}>{isLogin ? 'Register' : 'Login'}</span></p>
      <p className="footer-text">© 2026 FinCampus. Learn today. Lead tomorrow.</p>
    </div></div>
  }

  return <div className={`dashboard-layout ${compactMode ? 'compact-layout' : ''}`}>
    <aside className="sidebar">
      <h2 className="sidebar-logo">💰 FinCampus</h2><p className="sidebar-label">MAIN MENU</p>
      <nav>{menuItems.map(item => <button key={item.name} className={`nav-item ${activePage === item.name ? 'active' : ''}`} onClick={() => { setActivePage(item.name); if (item.name === 'Learn Finance') setSelectedLesson(null) }}><span>{item.icon}</span>{item.name}</button>)}</nav>
      <button className="logout-button" onClick={logout}>↪ Logout</button>
    </aside>
    <main className="dashboard-main">
      <header className="topbar"><div><p className="muted">STUDENT LEARNING PLATFORM</p><strong>{activePage}</strong></div><div className="topbar-user"><span className="user-avatar">{student.fullName.charAt(0).toUpperCase()}</span><span>{student.fullName}</span></div></header>
      <section className="dashboard-content">{renderDashboard()}</section>
      <footer className="app-footer">© 2026 FinCampus · Learn today. Lead tomorrow.</footer>
    </main>
  </div>
}

export default App