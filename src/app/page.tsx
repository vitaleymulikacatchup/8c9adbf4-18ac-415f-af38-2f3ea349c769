"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="text-stagger"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div className="min-h-screen bg-gray-900 text-white">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-10 bg-black/90 backdrop-blur-sm border-b border-white/20">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-4">
                <h1 className="text-xl font-bold">Your Company Name</h1>
              </div>
              <nav className="flex items-center space-x-6">
                <a href="/" className="text-white/80 hover:text-white transition-colors">Home</a>
                <a href="/about" className="text-white/80 hover:text-white transition-colors">About Us</a>
                <a href="/contact" className="text-white/80 hover:text-white transition-colors">Contact Us</a>
              </nav>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="pt-20">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-20">
            <div className="text-center">
              <h2 className="text-4xl md:text-6xl font-bold mb-6">Welcome to Your Company</h2>
              <p className="text-xl text-white/80 mb-8 max-w-3xl mx-auto">We provide excellent services and products to help you achieve your goals.</p>
              <button className="bg-white text-black px-8 py-3 rounded-lg font-medium hover:bg-white/90 transition-colors">
                Get Started
              </button>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-black border-t border-white/20">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-6">
                <a href="/" className="text-white/80 hover:text-white transition-colors">Home</a>
                <a href="/about" className="text-white/80 hover:text-white transition-colors">About Us</a>
                <a href="/contact" className="text-white/80 hover:text-white transition-colors">Contact Us</a>
              </div>
              <div className="flex items-center space-x-4">
                <a href="https://www.facebook.com/yourcompanyname" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                  <i className="fab fa-facebook-f"></i>
                </a>
                <a href="https://twitter.com/yourcompanyname" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                  <i className="fab fa-twitter"></i>
                </a>
                <a href="https://www.linkedin.com/company/yourcompanyname" target="_blank" rel="noopener noreferrer" className="text-white/80 hover:text-white transition-colors">
                  <i className="fab fa-linkedin-in"></i>
                </a>
              </div>
            </div>
            <div className="text-center mt-6 pt-6 border-t border-white/20">
              <p className="text-white/60">© 2022 Your Company Name. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </ThemeProvider>
  );
}