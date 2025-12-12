import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { questions } from '../data/questions'

type Props = { answers: Array<number | null>, restart: ()=>void }

export default function Result({answers, restart}: Props): JSX.Element {

  const total = questions.length
  let score = 0

  answers.forEach((a, i)=>{ 
    if (a === questions[i].answerIndex) score++ 
  })

  const percent = Math.round((score / total) * 100)

  // -------------------------------
  // ⭐ SCORE COUNT-UP ANIMATION
  // -------------------------------
  const [displayScore, setDisplayScore] = useState(0)

  useEffect(() => {
    let start = 0
    const end = percent
    const duration = 1200   // 1.2 sec
    const step = Math.ceil(end / (duration / 16))

    const counter = setInterval(() => {
      start += step
      if (start >= end) {
        setDisplayScore(end)
        clearInterval(counter)
      } else {
        setDisplayScore(start)
      }
    }, 16)

    return () => clearInterval(counter)
  }, [percent])
  // -------------------------------


  return (
    <div className="min-h-screen flex items-center justify-center" style={{paddingTop:40, paddingBottom:40}}>
      
      <motion.div 
        initial={{opacity:0, scale:0.98}} 
        animate={{opacity:1, scale:1}} 
        transition={{duration:0.4}} 
        className="text-center"
      >

        <div className="pill mb-8">Keep Learning!</div>

        <div className="serif-title text-4xl text-[#144b55] mb-4">
          Your Final score is
        </div>

        {/* ⭐ Animated score (0 → % ) */}
        <div className="serif-title text-[120px] text-[#144b55] font-bold">
          {displayScore}
          <span className="text-[40px]">%</span>
        </div>

        <div className="mt-10">
          <button 
            onClick={restart} 
            className="px-6 py-3 rounded bg-sky-100 border border-sky-200"
          >
            Start Again
          </button>
        </div>

      </motion.div>

    </div>
  )
}
