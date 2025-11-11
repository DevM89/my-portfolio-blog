"use client"

import { motion } from "framer-motion"
import { Card, CardContent } from "@/components/ui/card"
import { Code, Database, Blocks, Brain } from "lucide-react"

export function AboutSection() {
  const skills = [
    { icon: Code, title: "Frontend", description: "React, Next.js, TailwindCSS" },
    { icon: Database, title: "Backend", description: "Node.js, Express, MongoDB" },
    { icon: Blocks, title: "Blockchain", description: "Solidity, Web3.js, Smart Contracts" },
    { icon: Brain, title: "AI", description: "Python, TensorFlow, LangChain" },
  ]

  return (
    <section id="about" className="py-12 sm:py-16 md:py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12 sm:mb-16"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 text-balance">About Me</h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed px-4">
            I'm a passionate full-stack developer with expertise in modern web technologies and blockchain development.
            I specialize in creating innovative solutions that bridge traditional web development with cutting-edge Web3
            technologies.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1"
          >
            <div className="relative mt-12 sm:mt-16 md:mt-20">
              <div className="w-full max-w-sm sm:max-w-md md:max-w-lg mx-auto aspect-video bg-gradient-to-br from-primary/20 to-purple-600/20 rounded-lg overflow-hidden border border-primary/30 shadow-lg shadow-primary/10">
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/dQw4w9WgXcQ"
                  title="About Marwen Arfaoui"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="rounded-lg"
                ></iframe>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-6 order-1 lg:order-2"
          >
            <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-semibold mb-4 sm:mb-6 text-center lg:text-left">
              My Expertise
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 md:gap-6">
              {skills.map((skill, index) => (
                <motion.div
                  key={skill.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                >
                  <Card className="bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/10 h-full">
                    <CardContent className="p-3 sm:p-4 md:p-6 text-center">
                      <skill.icon className="w-6 h-6 sm:w-8 sm:h-8 md:w-10 md:h-10 text-primary mx-auto mb-2 sm:mb-3" />
                      <h4 className="font-semibold text-xs sm:text-sm md:text-base mb-1 sm:mb-2">{skill.title}</h4>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">{skill.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
