"use client"

import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

interface AnimatedTextProps {
  text: string
  className?: string
  delay?: number
  type?: "fade" | "slide" | "typewriter" | "word"
}

export function AnimatedText({ text, className, delay = 0, type = "fade" }: AnimatedTextProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [displayedText, setDisplayedText] = useState("")
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay)
        }
      },
      { threshold: 0.1 },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [delay])

  useEffect(() => {
    if (type === "typewriter" && isVisible) {
      let index = 0
      const interval = setInterval(() => {
        setDisplayedText(text.slice(0, index + 1))
        index++
        if (index >= text.length) {
          clearInterval(interval)
        }
      }, 30)
      return () => clearInterval(interval)
    }
  }, [type, isVisible, text])

  if (type === "word") {
    const words = text.split(" ")
    return (
      <div ref={ref} className={cn("flex flex-wrap gap-x-2", className)}>
        {words.map((word, index) => (
          <span
            key={index}
            className={cn(
              "opacity-0 translate-y-4 transition-all duration-500",
              isVisible && "opacity-100 translate-y-0",
            )}
            style={{ transitionDelay: `${index * 100}ms` }}
          >
            {word}
          </span>
        ))}
      </div>
    )
  }

  if (type === "typewriter") {
    return (
      <div ref={ref} className={className}>
        {displayedText}
        {isVisible && displayedText.length < text.length && <span className="animate-pulse">|</span>}
      </div>
    )
  }

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-700",
        type === "fade" && !isVisible && "opacity-0",
        type === "fade" && isVisible && "opacity-100",
        type === "slide" && !isVisible && "opacity-0 translate-y-8",
        type === "slide" && isVisible && "opacity-100 translate-y-0",
        className,
      )}
    >
      {text}
    </div>
  )
}
