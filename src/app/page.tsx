"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div className="min-h-screen bg-background text-foreground">
        <div className="mx-auto px-4 md:px-6">
          {/* Footer Section */}
          <div id="footer" data-section="footer" className="py-16">
            <footer className="bg-black/95 text-white/90 py-8">
              <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
                  {/* Navigation Links */}
                  <nav className="flex space-x-8">
                    <a href="/" className="hover:text-white transition-colors">
                      Home
                    </a>
                    <a href="/about" className="hover:text-white transition-colors">
                      About Us
                    </a>
                    <a href="/contact" className="hover:text-white transition-colors">
                      Contact Us
                    </a>
                  </nav>
                  
                  {/* Social Media Links */}
                  <div className="flex space-x-6">
                    <a 
                      href="https://www.facebook.com/yourcompanyname" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Facebook
                    </a>
                    <a 
                      href="https://twitter.com/yourcompanyname" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      Twitter
                    </a>
                    <a 
                      href="https://www.linkedin.com/company/yourcompanyname" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                    >
                      LinkedIn
                    </a>
                  </div>
                  
                  {/* Copyright */}
                  <div className="text-center md:text-right">
                    <p className="text-base">
                      © 2022 Your Company Name. All rights reserved.
                    </p>
                  </div>
                </div>
              </div>
            </footer>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}