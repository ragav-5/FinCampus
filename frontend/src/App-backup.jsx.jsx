
import { useEffect, useState } from 'react'
import './App.css'

const API = 'http://localhost:8080/api'

const lessons = [
  { id: 1, title: 'Basics of Money', category: 'Finance Basics', description: 'Understand income, expenses, needs and wants.', icon: '💵', points: 50 },
  { id: 2, title: 'Budgeting', category: 'Finance Basics', description: 'Learn to create and manage a monthly budget.', icon: '📒', points: 50 },
  { id: 3, title: 'Banking & Savings', category: 'Banking', description: 'Explore savings accounts, deposits and interest.', icon: '🏦', points: 75 },
  { id: 4, title: 'Stock Market Basics', category: 'Investing', description: 'Understand shares, stocks and market movements.', icon: '📊', points: 100 },
  { id: 5, title: 'Mutual Funds', category: 'Investing', description: 'Discover mutual funds and SIP investments.', icon: '📈', points: 100 },
  { id: 6, title: 'Credit & Loans', category: 'Banking', description: 'Understand credit scores, loans and borrowing.', icon: '💳', points: 75 }
]

const questions = [
  {
    question: 'What is a budget?',
    options: ['A type of bank account', 'A plan for income and expenses', 'A type of loan', 'A stock market index'],
    answer: 1,
    explanation: 'A budget is a plan that helps you manage your income and expenses.'
  },
  {
    question: 'What does SIP stand for?',
    options: ['Savings Investment Plan', 'Systematic Investment Plan', 'Stock Income Policy', 'Standard Interest Payment'],
    answer: 1,
    explanation: 'SIP stands for Systematic Investment Plan.'
  },
  {
    question: 'What is an emergency fund?',
    options: ['Money reserved for unexpected expenses', 'Money spent on shopping', 'A business loan', 'A credit card limit'],
    answer: 0,
    explanation: 'An emergency fund provides money for unexpected situations.'
  },
  {
    question: 'What is diversification in investing?',
    options: ['Investing everything in one company', 'Avoiding all investments', 'Spreading investments across different assets', 'Borrowing money to invest'],
    answer: 2,
    explanation: 'Diversification spreads risk across different investments.'
  },
  {
    question: 'What does inflation mean?',
    options: ['A fall in prices', 'A general increase in prices over time', 'An increase in salary only', 'A reduction in bank accounts'],
    answer: 1,
    explanation: 'Inflation is the general increase in prices over time.'
  }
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
  { name: 'My Profile', icon: '👤' },
  { name: 'Settings', icon: '⚙' },
  { name: 'Help & Support', icon: '❓' }
]

function App() {
  // Authentication
  const [isLogin, setIsLogin] = useState(true)
  const [student, setStudent] = useState(null)
  const [form, setForm] = useState({
    fullName: '',
    email: '',
    password: '',
    collegeName: ''
  })
  const [message, setMessage] = useState('')
  const [loading, setLoading] = useState(false)

  // Navigation
  const [activePage, setActivePage] = useState('Dashboard')

  // Learning progress
  const [completedLessons, setCompletedLessons] = useState([])
  const [progressPoints, setProgressPoints] = useState(0)
  const [progressLoading, setProgressLoading] = useState(false)
  const [progressError, setProgressError] = useState('')

  // Leaderboard
  const [leaderboard, setLeaderboard] = useState([])
  const [leaderboardLoading, setLeaderboardLoading] = useState(false)
  const [leaderboardError, setLeaderboardError] = useState('')

  // Quiz
  const [quizStarted, setQuizStarted] = useState(false)
  const [quizIndex, setQuizIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [quizAnswers, setQuizAnswers] = useState([])
  const [quizHistory, setQuizHistory] = useState([])
  const [quizScore, setQuizScore] = useState(0)
  const [quizFinished, setQuizFinished] = useState(false)
  const [quizSaving, setQuizSaving] = useState(false)
  const [quizSaveMessage, setQuizSaveMessage] = useState('')

  // Investment sandbox
  const [cash, setCash] = useState(100000)
  const [portfolio, setPortfolio] = useState({})
  const [transactions, setTransactions] = useState([])
  const [quantity, setQuantity] = useState(1)
  const [investmentLoading, setInvestmentLoading] = useState(false)
  const [investmentError, setInvestmentError] = useState('')

  // Settings
  const [notificationsEnabled, setNotificationsEnabled] = useState(true)
  const [compactMode, setCompactMode] = useState(false)
  const [settingsMessage, setSettingsMessage] = useState('')

  // Support
  const [supportSubject, setSupportSubject] = useState('')
  const [supportMessage, setSupportMessage] = useState('')
  const [supportStatus, setSupportStatus] = useState('')

  const finIQ = progressPoints + quizScore

  const investedValue = assets.reduce(
      (sum, asset) => sum + (portfolio[asset.symbol] || 0) * asset.price,
      0
  )

  const portfolioValue = cash + investedValue
  const progressPercentage = Math.round(
      (completedLessons.length / lessons.length) * 100
  )

  const quizAccuracy = quizHistory.length > 0
      ? Math.round(
          (Number(quizHistory[0].score) /
              Number(quizHistory[0].totalQuestions || 1)) * 100
      )
      : 0

  // Load leaderboard
  const loadLeaderboard = async () => {
    setLeaderboardLoading(true)
    setLeaderboardError('')

    try {
      const response = await fetch(`${API}/leaderboard`)

      if (!response.ok) {
        throw new Error('Could not load leaderboard.')
      }

      const data = await response.json()
      setLeaderboard(Array.isArray(data) ? data : [])
    } catch (error) {
      setLeaderboardError(error.message || 'Unable to connect to leaderboard.')
    } finally {
      setLeaderboardLoading(false)
    }
  }

  // Load learning progress
  const loadProgress = async (studentId) => {
    setProgressLoading(true)
    setProgressError('')

    try {
      const response = await fetch(`${API}/progress/${studentId}`)

      if (!response.ok) {
        throw new Error('Could not load learning progress.')
      }

      const data = await response.json()
      setCompletedLessons(data.completedLessonIds || [])
      setProgressPoints(Number(data.totalPoints || 0))
    } catch (error) {
      setProgressError(error.message)
    } finally {
      setProgressLoading(false)
    }
  }

  // Load quiz history
  const loadQuizHistory = async (studentId) => {
    try {
      const response = await fetch(`${API}/quiz/history/${studentId}`)

      if (!response.ok) {
        throw new Error('Could not load quiz history.')
      }

      const data = await response.json()
      const history = Array.isArray(data) ? data : []

      setQuizHistory(history)

      const totalQuizPoints = history.reduce(
          (total, result) => total + Number(result.score || 0) * 20,
          0
      )

      setQuizScore(totalQuizPoints)
    } catch (error) {
      console.error(error.message)
    }
  }

  // Load investment portfolio
  const loadInvestmentPortfolio = async (studentId) => {
    setInvestmentLoading(true)
    setInvestmentError('')

    try {
      const response = await fetch(`${API}/investments/${studentId}`)

      if (!response.ok) {
        throw new Error('Could not load investment portfolio.')
      }

      const data = await response.json()
      const savedTransactions = Array.isArray(data.transactions)
          ? data.transactions
          : []

      setCash(Number(data.cashBalance ?? 100000))

      const holdings = {}

      savedTransactions.forEach(transaction => {
        const symbol = transaction.assetSymbol
        const amount = Number(transaction.quantity)

        holdings[symbol] =
            (holdings[symbol] || 0) +
            (transaction.transactionType === 'BUY' ? amount : -amount)
      })

      setPortfolio(holdings)

      setTransactions(
          savedTransactions.map(transaction => ({
            id: transaction.id,
            type: transaction.transactionType,
            asset: transaction.assetName,
            quantity: Number(transaction.quantity),
            amount: Number(transaction.totalAmount),
            date: transaction.transactionDate
          }))
      )
    } catch (error) {
      setInvestmentError(error.message)
    } finally {
      setInvestmentLoading(false)
    }
  }

  useEffect(() => {
    if (student && activePage === 'Leaderboard') {
      loadLeaderboard()
    }
  }, [student, activePage])

  // Authentication form
  const handleChange = (event) => {
    setForm({
      ...form,
      [event.target.name]: event.target.value
    })
  }

  const handleAuth = async (event) => {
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

      if (!response.ok) {
        throw new Error(
            typeof data === 'string'
                ? data
                : data.message || 'Please check your details and try again.'
        )
      }

      if (isLogin) {
        setStudent(data)
        setActivePage('Dashboard')
        setQuizAnswers([])
        setQuizFinished(false)

        await loadProgress(data.id)
        await loadQuizHistory(data.id)
        await loadInvestmentPortfolio(data.id)
      } else {
        setMessage('Account created successfully! You can now log in.')
        setIsLogin(true)

        setForm({
          fullName: '',
          email: form.email,
          password: '',
          collegeName: ''
        })
      }
    } catch (error) {
      setMessage(error.message || 'Unable to connect to the server.')
    } finally {
      setLoading(false)
    }
  }

  // Logout
  const logout = () => {
    setStudent(null)
    setIsLogin(true)
    setMessage('')
    setActivePage('Dashboard')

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

    setForm({
      fullName: '',
      email: '',
      password: '',
      collegeName: ''
    })
  }

  // Complete lesson
  const completeLesson = async (id) => {
    if (completedLessons.includes(id) || progressLoading) return

    setProgressLoading(true)
    setProgressError('')

    try {
      const response = await fetch(
          `${API}/progress/${student.id}/lessons/${id}/complete`,
          { method: 'POST' }
      )

      if (!response.ok) {
        throw new Error('Unable to save lesson completion.')
      }

      const data = await response.json()

      setCompletedLessons(data.completedLessonIds || [])
      setProgressPoints(Number(data.totalPoints || 0))

      await loadLeaderboard()
    } catch (error) {
      setProgressError(error.message)
    } finally {
      setProgressLoading(false)
    }
  }

  // Quiz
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
    const correct = selectedAnswer === currentQuestion.answer

    const updatedAnswers = [
      ...quizAnswers,
      {
        correct,
        selected: selectedAnswer,
        answer: currentQuestion.answer
      }
    ]

    setQuizAnswers(updatedAnswers)

    if (quizIndex === questions.length - 1) {
      setQuizFinished(true)
      setQuizSaving(true)
      setQuizSaveMessage('Saving your result...')

      const correctCount = updatedAnswers.filter(
          item => item.correct
      ).length

      try {
        const response = await fetch(`${API}/quiz/submit`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            studentId: student.id,
            score: correctCount,
            totalQuestions: questions.length
          })
        })

        if (!response.ok) {
          throw new Error('Unable to save quiz result.')
        }

        setQuizSaveMessage('✓ Your quiz result has been saved successfully!')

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

  // Investment transaction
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

    setInvestmentLoading(true)
    setInvestmentError('')

    try {
      const response = await fetch(`${API}/investments/transaction`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: student.id,
          assetSymbol: asset.symbol,
          transactionType: type,
          quantity: amount
        })
      })

      const data = await response.json().catch(() => ({}))

      if (!response.ok) {
        throw new Error(
            data.message ||
            data.detail ||
            data.error ||
            'Investment transaction failed.'
        )
      }

      await loadInvestmentPortfolio(student.id)
    } catch (error) {
      setInvestmentError(error.message)
    } finally {
      setInvestmentLoading(false)
    }
  }

  // Settings
  const saveSettings = () => {
    localStorage.setItem('fincampus-notifications', String(notificationsEnabled))
    localStorage.setItem('fincampus-compact', String(compactMode))
    setSettingsMessage('Your preferences have been saved on this device.')
  }

  // Support message
  const submitSupportMessage = (event) => {
    event.preventDefault()

    if (!supportSubject.trim() || !supportMessage.trim()) {
      setSupportStatus('Please enter both a subject and a message.')
      return
    }

    // No support API exists yet. This creates a draft email on the user's device.
    const subject = encodeURIComponent(`FinCampus Support: ${supportSubject}`)
    const body = encodeURIComponent(
        `Student: ${student.fullName}\nEmail: ${student.email}\n\n${supportMessage}`
    )

    setSupportStatus('Opening your email application to send this message...')
    window.location.href = `mailto:?subject=${subject}&body=${body}`
  }

  const heading = (title, description) => (
      <>
        <h1>{title}</h1>
        <p className="page-description">{description}</p>
      </>
  )

  // Page rendering
  const renderDashboard = () => {
    switch (activePage) {
      case 'Dashboard':
        return (
            <>
              <div className="welcome-banner">
                <p className="eyebrow">YOUR FINANCIAL JOURNEY</p>
                <h1>Welcome back, {student.fullName} 👋</h1>
                <p>Your journey towards financial freedom starts here.</p>
                <button onClick={() => setActivePage('Learn Finance')}>
                  Start Learning →
                </button>
              </div>

              <h2 className="section-heading">Your Overview</h2>

              <div className="stats-grid">
                <div className="stat-card">
                  <span>🧠</span>
                  <p>FinIQ Score</p>
                  <h2>{finIQ} <small>/ 1000</small></h2>
                  <p className="muted">Earn points through learning and quizzes</p>
                </div>

                <div className="stat-card">
                  <span>📚</span>
                  <p>Lessons Completed</p>
                  <h2>{completedLessons.length}</h2>
                  <p className="muted">Out of {lessons.length} lessons</p>
                </div>

                <div className="stat-card">
                  <span>🎯</span>
                  <p>Quiz Accuracy</p>
                  <h2>{quizAccuracy}%</h2>
                  <p className="muted">Based on your latest quiz</p>
                </div>

                <div className="stat-card">
                  <span>💰</span>
                  <p>Virtual Portfolio</p>
                  <h2>₹{portfolioValue.toLocaleString('en-IN')}</h2>
                  <p className="muted">Your virtual investment account</p>
                </div>
              </div>

              <div className="content-card">
                <h2>Your Learning Progress</h2>
                <h3>{completedLessons.length} / {lessons.length} lessons completed</h3>

                <div className="progress-track">
                  <div
                      className="progress-fill"
                      style={{ width: `${progressPercentage}%` }}
                  />
                </div>

                <p className="muted">{progressPercentage}% completed</p>
              </div>

              <h2 className="section-heading">Explore FinCampus</h2>

              <div className="feature-grid">
                {[
                  ['📚', 'Learn Finance', 'Understand money, savings and investments.'],
                  ['🧠', 'Daily Quiz', 'Test your financial knowledge.'],
                  ['📈', 'Investment Sandbox', 'Practise investing with virtual money.'],
                  ['🏆', 'Leaderboard', 'Track your learning progress.']
                ].map(item => (
                    <div
                        className="feature-card"
                        key={item[1]}
                        onClick={() => setActivePage(item[1])}
                        role="button"
                        tabIndex={0}
                        onKeyDown={event => {
                          if (event.key === 'Enter') setActivePage(item[1])
                        }}
                    >
                      <span>{item[0]}</span>
                      <h3>{item[1]}</h3>
                      <p>{item[2]}</p>
                      <b>Explore →</b>
                    </div>
                ))}
              </div>
            </>
        )

      case 'Learn Finance':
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

              <div className="feature-grid" style={{ marginTop: 20 }}>
                {lessons.map(lesson => {
                  const completed = completedLessons.includes(lesson.id)

                  return (
                      <div className="feature-card" key={lesson.id}>
                        <span>{lesson.icon}</span>
                        <p className="muted">{lesson.category}</p>
                        <h3>{lesson.title}</h3>
                        <p>{lesson.description}</p>
                        <p>Reward: {lesson.points} FinIQ points</p>

                        <button
                            disabled={completed || progressLoading}
                            onClick={() => completeLesson(lesson.id)}
                        >
                          {completed
                              ? '✓ Completed'
                              : progressLoading
                                  ? 'Saving...'
                                  : 'Mark as Complete'}
                        </button>
                      </div>
                  )
                })}
              </div>
            </>
        )

      case 'Daily Quiz':
        return (
            <>
              {heading('🧠 Daily Quiz', 'Test your financial knowledge and earn FinIQ points.')}

              {!quizStarted ? (
                  <div className="content-card">
                    <h2>Your Daily Finance Challenge</h2>
                    <p>Answer {questions.length} multiple-choice questions.</p>
                    <p>Each correct answer earns 20 FinIQ points.</p>
                    <p>Maximum score: 100 points.</p>
                    <button onClick={startQuiz}>Start Quiz →</button>

                    <div style={{ marginTop: 25 }}>
                      <h2>📚 Previous Quiz Attempts</h2>

                      {quizHistory.length === 0 ? (
                          <p>No previous attempts found.</p>
                      ) : (
                          quizHistory.map(result => (
                              <div key={result.id} className="history-item">
                                <strong>
                                  Score: {result.score} / {result.totalQuestions}
                                </strong>
                                <p className="muted">
                                  {result.attemptedAt
                                      ? new Date(result.attemptedAt).toLocaleString()
                                      : 'Date unavailable'}
                                </p>
                              </div>
                          ))
                      )}
                    </div>
                  </div>
              ) : quizFinished ? (
                  <div className="content-card">
                    <h2>🎉 Quiz Completed!</h2>
                    <h1>{quizAnswers.filter(item => item.correct).length * 20} / 100</h1>

                    <p>
                      You answered {quizAnswers.filter(item => item.correct).length}
                      {' '}out of {questions.length} questions correctly.
                    </p>

                    <p style={{ color: '#a78bfa', fontWeight: 'bold' }}>
                      {quizSaveMessage}
                    </p>

                    {quizAnswers.map((item, index) => (
                        <div key={index} className="history-item">
                          <strong>Question {index + 1}</strong>
                          <p>{item.correct ? '✓ Correct' : '✗ Incorrect'}</p>
                          <p>{questions[index].explanation}</p>
                        </div>
                    ))}

                    <button onClick={startQuiz} disabled={quizSaving}>
                      Try Again →
                    </button>
                  </div>
              ) : (
                  <div className="content-card">
                    <p className="muted">
                      Question {quizIndex + 1} of {questions.length}
                    </p>

                    <div className="progress-track">
                      <div
                          className="progress-fill"
                          style={{
                            width: `${((quizIndex + 1) / questions.length) * 100}%`
                          }}
                      />
                    </div>

                    <h2 style={{ marginTop: 25 }}>
                      {questions[quizIndex].question}
                    </h2>

                    {questions[quizIndex].options.map((option, index) => (
                        <button
                            key={index}
                            className={`quiz-option ${selectedAnswer === index ? 'selected' : ''}`}
                            onClick={() => setSelectedAnswer(index)}
                        >
                          {String.fromCharCode(65 + index)}. {option}
                        </button>
                    ))}

                    <button
                        disabled={selectedAnswer === null}
                        onClick={submitAnswer}
                        style={{ marginTop: 15 }}
                    >
                      {quizIndex === questions.length - 1
                          ? 'Finish Quiz'
                          : 'Next Question →'}
                    </button>
                  </div>
              )}
            </>
        )

      case 'Investment Sandbox':
        return (
            <>
              {heading(
                  '📈 Investment Sandbox',
                  'Practise investing with virtual money. No real money is involved.'
              )}

              <div className="stats-grid">
                <div className="stat-card">
                  <span>💵</span>
                  <p>Available Balance</p>
                  <h2>₹{cash.toLocaleString('en-IN')}</h2>
                </div>

                <div className="stat-card">
                  <span>📊</span>
                  <p>Investment Value</p>
                  <h2>₹{investedValue.toLocaleString('en-IN')}</h2>
                </div>

                <div className="stat-card">
                  <span>💰</span>
                  <p>Total Portfolio</p>
                  <h2>₹{portfolioValue.toLocaleString('en-IN')}</h2>
                </div>
              </div>

              <div className="content-card">
                <h2>Available Virtual Investments</h2>
                <p className="muted">
                  These are simulated prices for educational practice, not live market prices.
                </p>

                {investmentLoading && (
                    <p role="status">Loading or updating your investment portfolio...</p>
                )}

                {investmentError && (
                    <p role="alert" style={{ color: '#f87171', fontWeight: 'bold' }}>
                      {investmentError}
                    </p>
                )}

                <label htmlFor="investment-quantity">Quantity</label>
                <input
                    id="investment-quantity"
                    type="number"
                    min="1"
                    step="1"
                    value={quantity}
                    onChange={event => setQuantity(event.target.value)}
                />

                {assets.map(asset => (
                    <div className="investment-row" key={asset.symbol}>
                      <div>
                        <strong>{asset.name}</strong>
                        <p className="muted">
                          {asset.symbol} · ₹{asset.price} per unit
                        </p>
                        <p className="muted">
                          Owned: {portfolio[asset.symbol] || 0} units
                        </p>
                      </div>

                      <div className="investment-actions">
                        <button
                            onClick={() => makeInvestmentTransaction(asset, 'BUY')}
                            disabled={investmentLoading}
                        >
                          Buy
                        </button>

                        <button
                            onClick={() => makeInvestmentTransaction(asset, 'SELL')}
                            disabled={investmentLoading}
                        >
                          Sell
                        </button>
                      </div>
                    </div>
                ))}
              </div>

              <div className="content-card">
                <h2>Transaction History</h2>

                {transactions.length === 0 ? (
                    <p>No transactions yet.</p>
                ) : (
                    transactions.map(transaction => (
                        <div key={transaction.id} className="history-item">
                          <strong style={{
                            color: transaction.type === 'BUY' ? '#4ade80' : '#f87171'
                          }}>
                            {transaction.type} - {transaction.asset}
                          </strong>

                          <p className="muted">
                            {transaction.quantity} units · ₹
                            {transaction.amount.toLocaleString('en-IN')}
                          </p>

                          {transaction.date && (
                              <p className="muted">
                                {new Date(transaction.date).toLocaleString()}
                              </p>
                          )}
                        </div>
                    ))
                )}
              </div>
            </>
        )

      case 'Leaderboard': {
        const currentStudent = leaderboard.find(
            item => Number(item.studentId) === Number(student.id)
        )

        const podiumItems = [
          { item: leaderboard[1], position: 2 },
          { item: leaderboard[0], position: 1 },
          { item: leaderboard[2], position: 3 }
        ].filter(entry => entry.item)

        return (
            <div className="leaderboard-container">
              {heading(
                  '🏆 Leaderboard',
                  'See how students across FinCampus are progressing.'
              )}

              <div className="leaderboard-stats">
                <div className="leaderboard-stat-card">
                  <span>🏅</span>
                  <p>Your Rank</p>
                  <h2>
                    {leaderboardLoading
                        ? '...'
                        : currentStudent
                            ? `#${currentStudent.rank}`
                            : '—'}
                  </h2>
                </div>

                <div className="leaderboard-stat-card">
                  <span>🧠</span>
                  <p>Your FinIQ Score</p>
                  <h2>{currentStudent ? currentStudent.finIQScore : finIQ}</h2>
                </div>

                <div className="leaderboard-stat-card">
                  <span>👥</span>
                  <p>Total Students</p>
                  <h2>{leaderboard.length}</h2>
                </div>
              </div>

              <div className="content-card">
                <div className="leaderboard-header">
                  <div>
                    <h2>🏆 Student Rankings</h2>
                    <p className="muted">
                      Rankings are based on completed lesson points and quiz performance.
                    </p>
                  </div>

                  <button
                      className="leaderboard-refresh"
                      onClick={loadLeaderboard}
                      disabled={leaderboardLoading}
                  >
                    {leaderboardLoading ? 'Refreshing...' : '↻ Refresh'}
                  </button>
                </div>

                {leaderboardLoading && (
                    <p role="status">Loading student rankings...</p>
                )}

                {leaderboardError && (
                    <div>
                      <p role="alert">{leaderboardError}</p>
                      <button onClick={loadLeaderboard}>Try Again</button>
                    </div>
                )}

                {!leaderboardLoading &&
                    !leaderboardError &&
                    leaderboard.length === 0 && (
                        <p>No student rankings available yet.</p>
                    )}

                {!leaderboardLoading &&
                    !leaderboardError &&
                    leaderboard.length > 0 && (
                        <>
                          {/* Top 3 podium */}
                          <div className="leaderboard-podium">
                            {podiumItems.map(({ item, position }) => {
                              const medal = position === 1
                                  ? '🥇'
                                  : position === 2
                                      ? '🥈'
                                      : '🥉'

                              const podiumClass = position === 1
                                  ? 'podium-first'
                                  : position === 2
                                      ? 'podium-second'
                                      : 'podium-third'

                              return (
                                  <div
                                      className={`podium-card ${podiumClass}`}
                                      key={item.studentId}
                                  >
                                    <div className="podium-medal">{medal}</div>
                                    <h3>
                                      {item.fullName}
                                      {Number(item.studentId) === Number(student.id)
                                          ? ' (You)'
                                          : ''}
                                    </h3>
                                    <p>
                                      {position === 1
                                          ? '1st Place'
                                          : position === 2
                                              ? '2nd Place'
                                              : '3rd Place'}
                                    </p>
                                    <p className="podium-points">
                                      {item.finIQScore} pts
                                    </p>
                                  </div>
                              )
                            })}
                          </div>

                          {/* Full rankings table */}
                          <div className="leaderboard-table-wrapper">
                            <table className="leaderboard-table">
                              <thead>
                              <tr>
                                <th>Rank</th>
                                <th>Student</th>
                                <th>Lessons</th>
                                <th>Quiz Accuracy</th>
                                <th>Attempts</th>
                                <th>FinIQ Score</th>
                              </tr>
                              </thead>

                              <tbody>
                              {leaderboard.map(item => {
                                const isCurrentStudent =
                                    Number(item.studentId) === Number(student.id)

                                const accuracy = Number(item.totalQuestions) > 0
                                    ? Math.round(
                                        (Number(item.correctAnswers) /
                                            Number(item.totalQuestions)) * 100
                                    )
                                    : 0

                                return (
                                    <tr
                                        key={item.studentId}
                                        className={isCurrentStudent ? 'current-user-row' : ''}
                                    >
                                      <td>
                                  <span className="leaderboard-rank">
                                    {item.rank === 1
                                        ? '🥇 #1'
                                        : item.rank === 2
                                            ? '🥈 #2'
                                            : item.rank === 3
                                                ? '🥉 #3'
                                                : `#${item.rank}`}
                                  </span>
                                      </td>

                                      <td>
                                        <div className="leaderboard-student-name">
                                          {item.fullName}
                                          {isCurrentStudent ? ' (You)' : ''}
                                        </div>
                                        <div className="leaderboard-college">
                                          {item.collegeName || 'College not provided'}
                                        </div>
                                      </td>

                                      <td>{item.completedLessons}</td>

                                      <td>
                                        {accuracy}%
                                        <div className="leaderboard-college">
                                          {item.correctAnswers}/{item.totalQuestions} correct
                                        </div>
                                      </td>

                                      <td>{item.quizAttempts}</td>

                                      <td className="leaderboard-score">
                                        {item.finIQScore} pts
                                      </td>
                                    </tr>
                                )
                              })}
                              </tbody>
                            </table>
                          </div>
                        </>
                    )}

                {currentStudent && (
                    <div className="leaderboard-performance">
                      <h3>🎯 Your Performance</h3>
                      <p>
                        You are currently ranked <strong>#{currentStudent.rank}</strong>
                        {' '}among {leaderboard.length} students.
                      </p>
                      <p>
                        You have completed <strong>{currentStudent.completedLessons}</strong>
                        {' '}lessons and earned <strong>{currentStudent.finIQScore}</strong>
                        {' '}FinIQ points.
                      </p>
                    </div>
                )}
              </div>
            </div>
        )
      }

      case 'My Profile':
        return (
            <>
              {heading('👤 My Profile', 'View your student account details and achievements.')}

              <div className="content-card profile-card">
                <div className="profile-avatar">
                  {student.fullName.charAt(0).toUpperCase()}
                </div>

                <h2>{student.fullName}</h2>
                <p>{student.email}</p>
                <p>{student.collegeName || 'College not provided'}</p>
                <p>Account Type: Student</p>

                <div className="profile-stats">
                  <div>
                    <h2>{finIQ}</h2>
                    <p>FinIQ Score</p>
                  </div>
                  <div>
                    <h2>{completedLessons.length}</h2>
                    <p>Lessons Completed</p>
                  </div>
                  <div>
                    <h2>{quizHistory.length}</h2>
                    <p>Quiz Attempts</p>
                  </div>
                </div>

                <h3>Learning Progress</h3>
                <div className="progress-track">
                  <div
                      className="progress-fill"
                      style={{ width: `${progressPercentage}%` }}
                  />
                </div>
                <p>{progressPercentage}% course completion</p>
              </div>
            </>
        )

      case 'Settings':
        return (
            <>
              {heading('⚙ Settings', 'Manage your FinCampus preferences.')}

              <div className="content-card">
                <h2>Account Information</h2>
                <p><strong>Name:</strong> {student.fullName}</p>
                <p><strong>Email:</strong> {student.email}</p>
                <p><strong>College:</strong> {student.collegeName || 'Not provided'}</p>
                <p><strong>Account status:</strong> Active</p>
              </div>

              <div className="content-card">
                <h2>Application Preferences</h2>

                <div className="setting-row">
                  <div>
                    <strong>Learning Notifications</strong>
                    <p className="muted">Enable learning reminder preferences.</p>
                  </div>
                  <input
                      type="checkbox"
                      checked={notificationsEnabled}
                      onChange={event => {
                        setNotificationsEnabled(event.target.checked)
                        setSettingsMessage('')
                      }}
                  />
                </div>

                <div className="setting-row">
                  <div>
                    <strong>Compact Layout</strong>
                    <p className="muted">Use a more compact content layout.</p>
                  </div>
                  <input
                      type="checkbox"
                      checked={compactMode}
                      onChange={event => {
                        setCompactMode(event.target.checked)
                        setSettingsMessage('')
                      }}
                  />
                </div>

                <button onClick={saveSettings}>Save Preferences</button>

                {settingsMessage && (
                    <p role="status">{settingsMessage}</p>
                )}
              </div>

              <div className="content-card">
                <h2>Account Session</h2>
                <p>You are currently logged in to FinCampus.</p>
                <button onClick={logout}>Logout</button>
              </div>
            </>
        )

      case 'Help & Support':
        return (
            <>
              {heading('❓ Help & Support', 'Find assistance with your FinCampus experience.')}

              <div className="content-card">
                <h2>Frequently Asked Questions</h2>

                <div className="faq-item">
                  <h3>What is FinCampus?</h3>
                  <p>
                    FinCampus is a student learning platform that teaches financial
                    literacy through lessons, quizzes and simulated investments.
                  </p>
                </div>

                <div className="faq-item">
                  <h3>Is the Investment Sandbox real?</h3>
                  <p>
                    No. It uses virtual money for learning and practice.
                    No real financial transactions take place.
                  </p>
                </div>

                <div className="faq-item">
                  <h3>How can I increase my FinIQ score?</h3>
                  <p>
                    Complete finance lessons and answer quiz questions correctly.
                  </p>
                </div>

                <div className="faq-item">
                  <h3>How does the leaderboard work?</h3>
                  <p>
                    The leaderboard compares student scores earned through
                    completed lessons and quiz performance.
                  </p>
                </div>

                <div className="faq-item">
                  <h3>How do I log out?</h3>
                  <p>Use the Logout option in the sidebar.</p>
                </div>
              </div>

              <div className="content-card">
                <h2>Contact Support</h2>
                <p className="muted">
                  Submit a message using your device's email application.
                </p>

                <form onSubmit={submitSupportMessage}>
                  <label htmlFor="support-subject">Subject</label>
                  <input
                      id="support-subject"
                      type="text"
                      value={supportSubject}
                      onChange={event => setSupportSubject(event.target.value)}
                      placeholder="Enter the subject"
                      required
                  />

                  <label htmlFor="support-message">Your Message</label>
                  <textarea
                      id="support-message"
                      value={supportMessage}
                      onChange={event => setSupportMessage(event.target.value)}
                      placeholder="Describe how we can help..."
                      rows="5"
                      required
                  />

                  <button type="submit">Prepare Support Email →</button>
                </form>

                {supportStatus && <p role="status">{supportStatus}</p>}
              </div>
            </>
        )

      default:
        return <h1>Welcome to FinCampus</h1>
    }
  }

  // Authentication screen
  if (!student) {
    return (
        <div className="register-page">
          <div className="register-card">
            <h1>💰 FinCampus</h1>
            <p className="subtitle">Learn Smart. Invest Smarter.</p>

            <h2>{isLogin ? 'Welcome Back!' : 'Create Your Student Account'}</h2>

            <p className="description">
              {isLogin
                  ? 'Login to continue your financial journey.'
                  : 'Start your journey towards financial freedom.'}
            </p>

            <form onSubmit={handleAuth}>
              {!isLogin && (
                  <>
                    <label htmlFor="fullName">Full Name</label>
                    <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        placeholder="Enter your full name"
                        value={form.fullName}
                        onChange={handleChange}
                        required
                    />
                  </>
              )}

              <label htmlFor="email">Email Address</label>
              <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                  required
              />

              <label htmlFor="password">Password</label>
              <input
                  id="password"
                  name="password"
                  type="password"
                  placeholder={isLogin ? 'Enter your password' : 'Minimum 8 characters'}
                  value={form.password}
                  onChange={handleChange}
                  minLength={isLogin ? undefined : 8}
                  required
              />

              {!isLogin && (
                  <>
                    <label htmlFor="collegeName">College Name</label>
                    <input
                        id="collegeName"
                        name="collegeName"
                        type="text"
                        placeholder="Enter your college name"
                        value={form.collegeName}
                        onChange={handleChange}
                    />
                  </>
              )}

              <button type="submit" disabled={loading}>
                {loading
                    ? 'Please wait...'
                    : isLogin
                        ? 'Login →'
                        : 'Create Account →'}
              </button>
            </form>

            {message && (
                <p className="register-message" role="status">
                  {message}
                </p>
            )}

            <p className="auth-switch">
              {isLogin ? "Don't have an account?" : 'Already have an account?'}
              {' '}
              <span
                  onClick={() => {
                    setIsLogin(!isLogin)
                    setMessage('')
                    setForm({
                      fullName: '',
                      email: '',
                      password: '',
                      collegeName: ''
                    })
                  }}
                  role="button"
                  tabIndex={0}
              >
              {isLogin ? 'Register' : 'Login'}
            </span>
            </p>

            <p className="footer-text">
              © 2026 FinCampus. Learn today. Lead tomorrow.
            </p>
          </div>
        </div>
    )
  }

  // Main student dashboard
  return (
      <div className={`dashboard-layout ${compactMode ? 'compact-layout' : ''}`}>
        <aside className="sidebar">
          <h2 className="sidebar-logo">💰 FinCampus</h2>
          <p className="sidebar-label">MAIN MENU</p>

          <nav>
            {menuItems.map(item => (
                <button
                    key={item.name}
                    className={`nav-item ${activePage === item.name ? 'active' : ''}`}
                    onClick={() => setActivePage(item.name)}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </button>
            ))}
          </nav>

          <button className="logout-button" onClick={logout}>
            ↪ Logout
          </button>
        </aside>

        <main className="dashboard-main">
          <header className="topbar">
            <div>
              <p className="muted">STUDENT LEARNING PLATFORM</p>
              <strong>{activePage}</strong>
            </div>

            <div className="topbar-user">
            <span className="user-avatar">
              {student.fullName.charAt(0).toUpperCase()}
            </span>
              <span>{student.fullName}</span>
            </div>
          </header>

          <section className="dashboard-content">
            {renderDashboard()}
          </section>

          <footer className="app-footer">
            © 2026 FinCampus · Learn today. Lead tomorrow.
          </footer>
        </main>
      </div>
  )
}

export default App
