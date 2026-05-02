import React, { useMemo, useState } from "react"

const QUESTIONS = [
  {
    id: 1,
    category: "History",
    difficulty: "Easy",
    question: "Who broke Major League Baseball's modern-era colour barrier in 1947?",
    choices: ["Willie Mays", "Jackie Robinson", "Hank Aaron", "Satchel Paige"],
    answer: "Jackie Robinson",
    explanation: "Jackie Robinson debuted for the Brooklyn Dodgers in 1947 and became one of the most important figures in baseball history.",
    imageTitle: "1947",
    imageSubtitle: "A historic debut",
    imageIcon: "42"
  },
  {
    id: 2,
    category: "Teams",
    difficulty: "Easy",
    question: "Which team famously ended a 108-year championship drought by winning the 2016 World Series?",
    choices: ["Boston Red Sox", "Chicago Cubs", "Cleveland Indians", "New York Mets"],
    answer: "Chicago Cubs",
    explanation: "The Chicago Cubs defeated Cleveland in a dramatic seven-game World Series in 2016.",
    imageTitle: "Wrigley Field",
    imageSubtitle: "North Side baseball",
    imageIcon: "W"
  },
  {
    id: 3,
    category: "Ballparks",
    difficulty: "Easy",
    question: "Which MLB ballpark is known for the Green Monster?",
    choices: ["Yankee Stadium", "Fenway Park", "Camden Yards", "Oracle Park"],
    answer: "Fenway Park",
    explanation: "The Green Monster is Fenway Park's famous tall left-field wall.",
    imageTitle: "Green Monster",
    imageSubtitle: "Left-field landmark",
    imageIcon: "37"
  },
  {
    id: 4,
    category: "Rules",
    difficulty: "Easy",
    question: "How many outs does each team get in a standard half-inning?",
    choices: ["Two", "Three", "Four", "Six"],
    answer: "Three",
    explanation: "A half-inning ends after the batting team records three outs.",
    imageTitle: "3 Outs",
    imageSubtitle: "End of the half-inning",
    imageIcon: "3"
  },
  {
    id: 5,
    category: "Legends",
    difficulty: "Medium",
    question: "Which player was nicknamed 'The Say Hey Kid'?",
    choices: ["Mickey Mantle", "Willie Mays", "Roberto Clemente", "Stan Musial"],
    answer: "Willie Mays",
    explanation: "Willie Mays, one of baseball's greatest all-around players, was known as 'The Say Hey Kid'.",
    imageTitle: "Say Hey",
    imageSubtitle: "Power, speed, defence",
    imageIcon: "24"
  },
  {
    id: 6,
    category: "Pitching",
    difficulty: "Medium",
    question: "What is it called when a pitcher throws a complete game without allowing any hits?",
    choices: ["Perfect game", "No-hitter", "Shutout", "Save"],
    answer: "No-hitter",
    explanation: "A no-hitter means the opposing team records no hits. A perfect game is even rarer because no batter reaches base at all.",
    imageTitle: "No Hits",
    imageSubtitle: "Pitching dominance",
    imageIcon: "0"
  },
  {
    id: 7,
    category: "Awards",
    difficulty: "Medium",
    question: "Which award is given annually to the best pitcher in each league?",
    choices: ["MVP Award", "Gold Glove", "Cy Young Award", "Silver Slugger"],
    answer: "Cy Young Award",
    explanation: "The Cy Young Award recognises the top pitcher in the American League and National League.",
    imageTitle: "Cy Young",
    imageSubtitle: "Pitching excellence",
    imageIcon: "CY"
  },
  {
    id: 8,
    category: "Strategy",
    difficulty: "Medium",
    question: "What does RBI stand for?",
    choices: ["Run By Inning", "Runs Batted In", "Runner Base Index", "Runs Before Intermission"],
    answer: "Runs Batted In",
    explanation: "An RBI credits a batter for a play that results in a run being scored, with some exceptions.",
    imageTitle: "RBI",
    imageSubtitle: "Driving runners home",
    imageIcon: "RBI"
  },
  {
    id: 9,
    category: "History",
    difficulty: "Hard",
    question: "Who was the first player elected to the Baseball Hall of Fame with 100% of the vote?",
    choices: ["Babe Ruth", "Ken Griffey Jr.", "Mariano Rivera", "Derek Jeter"],
    answer: "Mariano Rivera",
    explanation: "Mariano Rivera became the first unanimous Hall of Fame selection in 2019.",
    imageTitle: "Unanimous",
    imageSubtitle: "Hall of Fame history",
    imageIcon: "100%"
  },
  {
    id: 10,
    category: "Statistics",
    difficulty: "Hard",
    question: "In baseball statistics, what does OPS combine?",
    choices: ["On-base percentage and slugging percentage", "Outs per start and saves", "Opponent pitching speed and strikeouts", "On-field position and stolen bases"],
    answer: "On-base percentage and slugging percentage",
    explanation: "OPS stands for on-base plus slugging, combining how often a player reaches base with power production.",
    imageTitle: "OPS",
    imageSubtitle: "Getting on base + power",
    imageIcon: "+"
  },
  {
    id: 11,
    category: "World Series",
    difficulty: "Medium",
    question: "Which team did the Boston Red Sox defeat to win the 2004 World Series?",
    choices: ["St. Louis Cardinals", "New York Yankees", "Houston Astros", "Atlanta Braves"],
    answer: "St. Louis Cardinals",
    explanation: "Boston swept St. Louis in the 2004 World Series, ending the franchise's long title drought.",
    imageTitle: "2004",
    imageSubtitle: "A drought ends",
    imageIcon: "B"
  },
  {
    id: 12,
    category: "Rules",
    difficulty: "Hard",
    question: "What is a balk?",
    choices: [
      "A pitch thrown outside the strike zone",
      "An illegal pitching motion with runners on base",
      "A foul ball caught by the catcher",
      "A baserunner leaving too early on a fly ball"
    ],
    answer: "An illegal pitching motion with runners on base",
    explanation: "A balk is an illegal act by the pitcher with runners on base, usually resulting in runners advancing one base.",
    imageTitle: "Balk",
    imageSubtitle: "Pitching rule trap",
    imageIcon: "!"
  }
]

const DIFFICULTIES = ["All", "Easy", "Medium", "Hard"]
const CATEGORIES = ["All", ...Array.from(new Set(QUESTIONS.map((question) => question.category)))]

function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5)
}

function BaseballImage({ question }) {
  return (
    <div className="relative overflow-hidden rounded-3xl border border-white/20 bg-slate-950 shadow-2xl">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(255,255,255,0.24),transparent_25%),radial-gradient(circle_at_80%_0%,rgba(239,68,68,0.35),transparent_28%),linear-gradient(135deg,rgba(15,23,42,1),rgba(30,64,175,0.78),rgba(127,29,29,0.85))]" />
      <div className="absolute -left-16 top-6 h-56 w-56 rounded-full border-[18px] border-white/15" />
      <div className="absolute -right-10 -top-8 h-36 w-36 rounded-full border-[14px] border-red-200/20" />
      <div className="relative flex min-h-[260px] flex-col justify-between p-6 text-white sm:min-h-[320px]">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-white/70">Baseball Trivia</p>
            <h2 className="mt-3 text-4xl font-black tracking-tight sm:text-5xl">{question.imageTitle}</h2>
            <p className="mt-2 max-w-xs text-base text-white/75">{question.imageSubtitle}</p>
          </div>
          <div className="rounded-2xl bg-white/15 px-3 py-2 text-sm font-bold backdrop-blur">{question.difficulty}</div>
        </div>

        <div className="flex items-end justify-between gap-4">
          <div className="grid grid-cols-3 gap-2 opacity-80">
            <div className="h-2 w-2 rounded-full bg-white" />
            <div className="h-2 w-2 rounded-full bg-white" />
            <div className="h-2 w-2 rounded-full bg-white" />
            <div className="h-2 w-2 rounded-full bg-white" />
            <div className="h-2 w-2 rounded-full bg-white" />
            <div className="h-2 w-2 rounded-full bg-white" />
          </div>
          <div className="flex h-28 w-28 items-center justify-center rounded-full border-[10px] border-red-200 bg-white text-center text-3xl font-black text-slate-950 shadow-xl">
            {question.imageIcon}
          </div>
        </div>
      </div>
    </div>
  )
}

function ProgressBar({ current, total }) {
  const percent = total === 0 ? 0 : ((current + 1) / total) * 100

  return (
    <div>
      <div className="mb-2 flex justify-between text-sm text-slate-500">
        <span>Question {Math.min(current + 1, total)} of {total}</span>
        <span>{Math.round(percent)}%</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-200">
        <div className="h-full rounded-full bg-slate-900 transition-all duration-500" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

function ScoreSummary({ score, total, onRestart }) {
  const percent = total === 0 ? 0 : Math.round((score / total) * 100)
  const headline = percent >= 85 ? "Hall of Fame performance" : percent >= 60 ? "Solid big-league outing" : "Spring training continues"
  const message = percent >= 85
    ? "Excellent work. You clearly know your baseball history, rules, and stats."
    : percent >= 60
      ? "Good job. A few tricky ones got through, but that was a strong round."
      : "Not bad. Baseball trivia has a deep bench, so run it back and improve your score."

  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
      <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-700">Final Score</p>
      <h1 className="mt-3 text-4xl font-black tracking-tight text-slate-950 sm:text-6xl">{score}/{total}</h1>
      <p className="mt-2 text-2xl font-bold text-slate-800">{percent}%</p>
      <h2 className="mt-6 text-2xl font-black text-slate-950">{headline}</h2>
      <p className="mx-auto mt-3 max-w-xl text-slate-600">{message}</p>
      <button
        onClick={onRestart}
        className="mt-8 rounded-2xl bg-slate-950 px-6 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800"
      >
        Play again
      </button>
    </div>
  )
}

export default function BaseballTriviaApp() {
  const [difficulty, setDifficulty] = useState("All")
  const [category, setCategory] = useState("All")
  const [roundKey, setRoundKey] = useState(0)
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [score, setScore] = useState(0)
  const [answeredQuestions, setAnsweredQuestions] = useState([])
  const [showSummary, setShowSummary] = useState(false)

  const questions = useMemo(() => {
    const filtered = QUESTIONS.filter((question) => {
      const matchesDifficulty = difficulty === "All" || question.difficulty === difficulty
      const matchesCategory = category === "All" || question.category === category
      return matchesDifficulty && matchesCategory
    })

    return shuffleArray(filtered)
  }, [difficulty, category, roundKey])

  const currentQuestion = questions[currentIndex]
  const hasAnswered = selectedAnswer !== null
  const isCorrect = currentQuestion && selectedAnswer === currentQuestion.answer

  function resetRound() {
    setRoundKey((key) => key + 1)
    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setAnsweredQuestions([])
    setShowSummary(false)
  }

  function handleFilterChange(type, value) {
    if (type === "difficulty") {
      setDifficulty(value)
    }

    if (type === "category") {
      setCategory(value)
    }

    setCurrentIndex(0)
    setSelectedAnswer(null)
    setScore(0)
    setAnsweredQuestions([])
    setShowSummary(false)
    setRoundKey((key) => key + 1)
  }

  function chooseAnswer(choice) {
    if (hasAnswered || !currentQuestion) return

    setSelectedAnswer(choice)
    setAnsweredQuestions((previous) => [...previous, currentQuestion.id])

    if (choice === currentQuestion.answer) {
      setScore((previous) => previous + 1)
    }
  }

  function goToNextQuestion() {
    if (currentIndex + 1 >= questions.length) {
      setShowSummary(true)
      return
    }

    setCurrentIndex((index) => index + 1)
    setSelectedAnswer(null)
  }

  if (questions.length === 0) {
    return (
      <main className="min-h-screen bg-slate-100 px-4 py-8 text-slate-950">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-slate-200">
          <h1 className="text-3xl font-black">No questions found</h1>
          <p className="mt-3 text-slate-600">Try a different category or difficulty.</p>
          <button onClick={resetRound} className="mt-6 rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white">Reset quiz</button>
        </div>
      </main>
    )
  }

  if (showSummary) {
    return (
      <main className="flex min-h-screen items-center bg-slate-100 px-4 py-8 text-slate-950">
        <ScoreSummary score={score} total={questions.length} onRestart={resetRound} />
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-slate-100 px-4 py-6 text-slate-950 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="mb-6 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm ring-1 ring-slate-200 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.3em] text-red-700">Multiple Choice Quiz</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-4xl">Baseball Trivia Challenge</h1>
            <p className="mt-2 max-w-2xl text-slate-600">Answer each question, learn from the explanation, and see your final score at the end of the round.</p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:min-w-[360px]">
            <label className="text-sm font-bold text-slate-700">
              Difficulty
              <select
                value={difficulty}
                onChange={(event) => handleFilterChange("difficulty", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none transition focus:border-slate-900"
              >
                {DIFFICULTIES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>

            <label className="text-sm font-bold text-slate-700">
              Category
              <select
                value={category}
                onChange={(event) => handleFilterChange("category", event.target.value)}
                className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 font-semibold outline-none transition focus:border-slate-900"
              >
                {CATEGORIES.map((item) => (
                  <option key={item} value={item}>{item}</option>
                ))}
              </select>
            </label>
          </div>
        </header>

        <section className="grid gap-6 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <BaseballImage question={currentQuestion} />

          <div className="rounded-3xl bg-white p-5 shadow-xl ring-1 ring-slate-200 sm:p-6">
            <ProgressBar current={currentIndex} total={questions.length} />

            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-red-100 px-3 py-1 text-sm font-bold text-red-800">{currentQuestion.category}</span>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-sm font-bold text-slate-700">{currentQuestion.difficulty}</span>
              <span className="ml-auto rounded-full bg-slate-950 px-3 py-1 text-sm font-bold text-white">Score: {score}</span>
            </div>

            <h2 className="mt-5 text-2xl font-black leading-tight text-slate-950 sm:text-3xl">{currentQuestion.question}</h2>

            <div className="mt-6 grid gap-3">
              {currentQuestion.choices.map((choice) => {
                const isSelected = selectedAnswer === choice
                const isAnswer = currentQuestion.answer === choice
                const shouldShowCorrect = hasAnswered && isAnswer
                const shouldShowWrong = hasAnswered && isSelected && !isAnswer

                return (
                  <button
                    key={choice}
                    onClick={() => chooseAnswer(choice)}
                    disabled={hasAnswered}
                    className={`rounded-2xl border px-4 py-4 text-left font-bold transition ${
                      shouldShowCorrect
                        ? "border-green-500 bg-green-50 text-green-900"
                        : shouldShowWrong
                          ? "border-red-500 bg-red-50 text-red-900"
                          : isSelected
                            ? "border-slate-900 bg-slate-100"
                            : "border-slate-200 bg-white hover:-translate-y-0.5 hover:border-slate-900 hover:shadow-md"
                    }`}
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span>{choice}</span>
                      {shouldShowCorrect && <span>Correct</span>}
                      {shouldShowWrong && <span>Incorrect</span>}
                    </span>
                  </button>
                )
              })}
            </div>

            {hasAnswered && (
              <div className={`mt-6 rounded-2xl p-4 ${isCorrect ? "bg-green-50 text-green-950" : "bg-red-50 text-red-950"}`}>
                <p className="font-black">{isCorrect ? "Nice answer." : "Not quite."}</p>
                <p className="mt-1 text-sm leading-6">{currentQuestion.explanation}</p>
              </div>
            )}

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-slate-500">
                Answered {answeredQuestions.length} of {questions.length}
              </p>

              <div className="flex gap-3">
                <button
                  onClick={resetRound}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-3 font-bold text-slate-700 transition hover:border-slate-900"
                >
                  Restart
                </button>
                <button
                  onClick={goToNextQuestion}
                  disabled={!hasAnswered}
                  className="rounded-2xl bg-slate-950 px-5 py-3 font-bold text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:shadow-none disabled:hover:translate-y-0"
                >
                  {currentIndex + 1 === questions.length ? "See results" : "Next question"}
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}
