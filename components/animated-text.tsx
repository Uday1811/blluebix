"use client"

import { useEffect, useState } from "react"

interface TypewriterProps {
  words: string[]
  className?: string
}

export function Typewriter({ words, className = "" }: TypewriterProps) {
  const [currentWord, setCurrentWord] = useState(0)
  const [currentChar, setCurrentChar] = useState(0)
  const [isDeleting, setIsDeleting] = useState(false)

  useEffect(() => {
    const word = words[currentWord]
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (currentChar < word.length) {
            setCurrentChar((c) => c + 1)
          } else {
            setTimeout(() => setIsDeleting(true), 1500)
          }
        } else {
          if (currentChar > 0) {
            setCurrentChar((c) => c - 1)
          } else {
            setIsDeleting(false)
            setCurrentWord((w) => (w + 1) % words.length)
          }
        }
      },
      isDeleting ? 40 : 80
    )

    return () => clearTimeout(timeout)
  }, [currentChar, isDeleting, currentWord, words])

  return (
    <span className={className}>
      {words[currentWord].slice(0, currentChar)}
      <span className="animate-pulse">|</span>
    </span>
  )
}

interface CountUpProps {
  target: number
  suffix?: string
  shouldAnimate: boolean
  duration?: number
}

export function CountUp({
  target,
  suffix = "",
  shouldAnimate,
  duration = 2500,
}: CountUpProps) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!shouldAnimate) return
    let start = 0
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [target, shouldAnimate, duration])

  return (
    <span>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}
