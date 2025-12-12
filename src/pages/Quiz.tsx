import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { questions } from '../data/questions'
import Result from './Result'

export default function Quiz(): JSX.Element {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState<Array<number | null>>(Array(questions.length).fill(null))
  const [showResult, setShowResult] = useState(false)

  const q = questions[index]

  function selectOption(i: number) {
    const copy = [...answers]
    copy[index] = i
    setAnswers(copy)
  }

  function next() {
    if (index < questions.length - 1) setIndex(index + 1)
    else setShowResult(true)
  }

  function prev() {
    if (index > 0) setIndex(index - 1)
  }

  function submit() {
    setShowResult(true)
  }

  function restart() {
    setIndex(0)
    setAnswers(Array(questions.length).fill(null))
    setShowResult(false)
  }

  // ---------------------------------------------
  // 🔥 RETURN WITH ANIMATED TRANSITION
  // ---------------------------------------------
  return (
    <>
      {showResult ? (
        // 🎉 RESULT APPEARS WITH SLIDE UP FADE
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <Result answers={answers} restart={restart} />
        </motion.div>
      ) : (
        // 🎯 QUIZ SLIDES UP & FADES BEFORE RESULT SHOWS
        <motion.div
          initial={{ opacity: 1, y: 0 }}
          animate={showResult ? { opacity: 0, y: -80 } : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >

          {/* QUIZ UI STARTS HERE */}
          <div className="container-center relative">
            <div className="max-w-4xl mx-auto relative">

              {/* ⭐ Paw Decoration */}
              <div className="paw-wrapper">
                <img src="/assets/bestofluck.png" className="speech-bubble" />
                <img src="/assets/paw.png" className="paw-img" />
              </div>

              {/* Title */}
              <div className="serif-title text-[64px] leading-[1.05] text-center gradient-text italic">
                Test Your Knowledge
              </div>

              {/* Subtitle */}
              <div className="flex justify-center mt-4">
                <span className="pill">Answer all questions to see your results</span>
              </div>

              {/* Progress Bar */}
              <div className="mt-10 w-full px-4">
                <div className="flex justify-between items-center gap-4 w-full">
                  {questions.map((_, i) => {
                    const isCompleted = i < index
                    const isActive = i === index
                    return (
                      <div
                        key={i}
                        className={`
                          h-[8px] flex-1 rounded-full transition-all duration-300
                          ${isCompleted ? "bg-[#0f3b44]"
                            : isActive ? "bg-[#0f3b44]"
                            : "bg-gray-300"}
                        `}
                      ></div>
                    )
                  })}
                </div>
              </div>

              {/* White Card */}
              <div className="card-box bg-white rounded-xl p-8 shadow-sm mt-10 relative">

                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35 }}
                >

                  {/* Question */}
                  <div className="mb-4">
                    <div className="bg-sky-50 border border-sky-100 p-4 rounded-md text-center font-semibold">
                      {index + 1}. {q.text}
                    </div>
                  </div>

                  {/* Options */}
                  <div className="grid gap-3">
                    {q.options.map((opt, i) => {
                      const selected = answers[index] === i
                      return (
                        <button
                          key={i}
                          onClick={() => selectOption(i)}
                          className={`option ${selected ? "selected" : ""}`}
                          aria-pressed={selected}
                        >
                          {opt}
                        </button>
                      )
                    })}
                  </div>

                  {/* Navigation */}
                  <div className="mt-8 flex justify-end gap-4">

                    {/* LEFT ARROW */}
                    <button
                      onClick={prev}
                      disabled={index === 0}
                      className={`
                        w-12 h-12 rounded-xl flex items-center justify-center shadow-md transition
                        ${index === 0 ? "bg-[#f2f4f5] cursor-not-allowed" : "bg-white hover:bg-sky-50"}
                      `}
                    >
                      <svg width="26" height="26" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                        stroke={index === 0 ? "#c3c6c9" : "#144b55"}>
                        <line x1="17" y1="13" x2="9" y2="13" />
                        <path d="M12 9 L8 13 L12 17" />
                      </svg>
                    </button>

                    {/* RIGHT or SUBMIT */}
                    {index === questions.length - 1 ? (
                      <button
                        onClick={submit}
                        className="
                          px-6 h-12 rounded-xl flex items-center justify-center
                          bg-gradient-to-br from-sky-200 to-sky-200 
                          hover:from-sky-400 hover:to-sky-300
                          text-[#0f3b44] font-semibold shadow-md transition
                        "
                      >
                        Submit
                      </button>
                    ) : (
                      <button
                        onClick={next}
                        className="
                          w-12 h-12 rounded-xl flex items-center justify-center 
                          bg-gradient-to-br from-sky-200 to-sky-100 hover:from-sky-300 hover:to-sky-200
                          shadow-md transition
                        "
                      >
                        <svg width="26" height="26" stroke="#0f3b44" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="9" y1="13" x2="17" y2="13" />
                          <path d="M14 9 L18 13 L14 17" />
                        </svg>
                      </button>
                    )}

                  </div>
                </motion.div>
              </div>

            </div>
          </div>

        </motion.div>
      )}
    </>
  )
}
