"use client"

import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { ArrowDown, Github, Linkedin, Twitter } from "lucide-react"

export function HeroSection() {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden pt-16">
      <div
        className="absolute inset-0 w-full h-full bg-no-repeat
          bg-center bg-contain
          sm:bg-right sm:bg-contain
          lg:w-1/2 lg:right-0 lg:left-auto lg:bg-contain"
        style={{
          backgroundImage: "url('/professional-developer-portrait--modern-tech-aesth.jpg')",
          backgroundPosition: "center center",
          maskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.7) 40%, rgba(0,0,0,0.4) 70%, rgba(0,0,0,0) 100%)",
        }}
        data-mobile-bg="center center"
        data-desktop-bg="right center"
      />

      <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-background/20"></div>
      <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-transparent to-background/40"></div>
      <div className="absolute inset-0 bg-gradient-to-tr from-background/60 via-transparent to-transparent"></div>

      <div className="absolute right-4 top-1/2 transform -translate-y-1/2 w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 bg-gradient-to-br from-primary/15 to-purple-400/15 blur-3xl animate-pulse"></div>
      <div className="absolute right-8 top-1/3 transform -translate-y-1/2 w-32 h-32 sm:w-48 sm:h-48 md:w-64 md:h-64 lg:w-80 lg:h-80 bg-gradient-to-tr from-cyan-400/10 to-blue-400/10 blur-2xl animate-pulse delay-1000"></div>
      <div className="absolute right-2 bottom-1/3 w-24 h-24 sm:w-32 sm:h-32 md:w-48 md:h-48 lg:w-64 lg:h-64 bg-gradient-to-tl from-purple-400/8 to-primary/8 blur-xl animate-pulse delay-500"></div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 z-10">
        <div className="flex flex-col justify-end sm:justify-center items-start min-h-[calc(100vh-8rem)] max-w-2xl pt-8 sm:pt-0">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-4 sm:space-y-6 text-left"
          >
            <motion.h1
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl 2xl:text-8xl font-bold leading-tight"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <span className="text-blue-400 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text [-webkit-background-clip:text] [-webkit-text-fill-color:transparent] [text-shadow:0_0_30px_rgba(147,197,253,0.5)] whitespace-nowrap">
                Marwen Arfaoui
              </span>
            </motion.h1>

            <motion.h2
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl font-semibold text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              Full-Stack & Multi-Disciplinary Developer
            </motion.h2>

            <motion.p
              className="text-base sm:text-lg md:text-xl text-primary font-medium"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
            >
              Blockchain & Web3 Experience
            </motion.p>

            <motion.div
              className="flex flex-col sm:flex-row gap-4 mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
            >
              <Button
                size="lg"
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg animate-pulse-glow w-full sm:w-auto"
                onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
              >
                View Projects
              </Button>
              <Button
                variant="outline"
                size="lg"
                className="border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 text-lg bg-transparent w-full sm:w-auto"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Contact Me
              </Button>
            </motion.div>

            <motion.div
              className="flex space-x-6 mt-8"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 1 }}
            >
              <a
                href="https://x.com/amarwen67?t=vhaicIQ5GzAXgDFqQdWioA&s=09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full"
              >
                <Twitter size={24} />
              </a>
              <a
                href="https://www.linkedin.com/in/marwen-arfaoui-415694268"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full"
              >
                <Linkedin size={24} />
              </a>
              <a
                href="https://github.com/Novaris26"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors p-2 hover:bg-primary/10 rounded-full"
              >
                <Github size={24} />
              </a>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.2 }}
        >
          <ArrowDown className="animate-bounce text-primary w-8 h-8" />
        </motion.div>
      </div>
    </section>
  )
}
