"use client"

import { Github, Linkedin, Twitter, Mail, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card/30 backdrop-blur-sm border-t border-border/50 py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 text-center md:text-left">
          <div>
            <h3 className="text-xl font-semibold mb-4">Marwen Arfaoui</h3>
            <p className="text-muted-foreground">
              Full-Stack & Multi-Disciplinary Developer
              <br />
              Blockchain & Web3 Experience
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:murouen25839474@gmail.com" className="hover:text-primary transition-colors">
                  murouen25839474@gmail.com
                </a>
              </div>
              <div className="flex items-center justify-center md:justify-start space-x-2">
                <Phone className="w-4 h-4" />
                <a href="tel:+21623444385" className="hover:text-primary transition-colors">
                  +216 23 444 385
                </a>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Follow Me</h4>
            <div className="flex justify-center md:justify-start space-x-4">
              <a
                href="https://x.com/amarwen67?t=vhaicIQ5GzAXgDFqQdWioA&s=09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/marwen-arfaoui-415694268"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href="https://github.com/Novaris26"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-border/50 mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; 2025 Marwen Arfaoui. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}
