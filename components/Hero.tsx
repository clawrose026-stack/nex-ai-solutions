"use client";

import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Code2, Cpu } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-white pt-20">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-60" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-gray-100 rounded-full blur-3xl opacity-60" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}
        />
      </div>

      <div className="relative section-padding w-full">
        <div className="container-max">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Content */}
            <div className="text-center lg:text-left">
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 border border-gray-200 mb-8"
              >
                <Sparkles className="w-4 h-4 text-black" />
                <span className="text-sm font-medium text-gray-700">AI-Powered Development</span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-6"
              >
                Build the Future with{" "}
                <span className="relative">
                  <span className="relative z-10">Intelligent</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.8 }}
                    className="absolute bottom-2 left-0 right-0 h-3 bg-gray-200 -z-0 origin-left"
                  />
                </span>{" "}
                Software
              </motion.h1>

              {/* Tagline */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto lg:mx-0 mb-4 leading-relaxed font-medium"
              >
                AI Powered Software Solutions
              </motion.p>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
                className="text-base sm:text-lg text-gray-500 max-w-2xl mx-auto lg:mx-0 mb-10 leading-relaxed"
              >
                We combine cutting-edge AI with world-class engineering to deliver 
                software that thinks, learns, and evolves with your business.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
              >
                <a href="#contact" className="btn-primary group">
                  Start Your Project
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </a>
                <a href="#services" className="btn-secondary">
                  Explore Services
                </a>
              </motion.div>

              {/* Trust Indicators */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="mt-12 pt-8 border-t border-gray-200"
              >
                <p className="text-sm text-gray-500 mb-4">Trusted by innovative companies</p>
                <div className="flex items-center justify-center lg:justify-start gap-8 opacity-50">
                  {["TechCorp", "InnovateLab", "DataFlow", "CloudSync"].map((company) => (
                    <span key={company} className="text-lg font-semibold text-gray-400">
                      {company}
                    </span>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Visual */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative">
                {/* Main Card */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="relative bg-white rounded-3xl shadow-2xl border border-gray-200 p-8"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-3 h-3 rounded-full bg-red-400" />
                    <div className="w-3 h-3 rounded-full bg-yellow-400" />
                    <div className="w-3 h-3 rounded-full bg-green-400" />
                  </div>
                  
                  {/* Code Preview */}
                  <div className="space-y-3 font-mono text-sm">
                    <div className="flex items-center gap-2 text-gray-400">
                      <Code2 className="w-4 h-4" />
                      <span>ai_model.py</span>
                    </div>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      <div className="text-purple-600">import</div>
                      <div className="text-gray-700 pl-4">tensorflow <span className="text-purple-600">as</span> tf</div>
                      <div className="text-gray-700 pl-4">numpy <span className="text-purple-600">as</span> np</div>
                      <div className="h-2" />
                      <div className="text-blue-600">class</div>
                      <div className="text-gray-900 pl-4">IntelligentSystem:</div>
                      <div className="text-gray-700 pl-8">def <span className="text-yellow-600">__init__</span>(self):</div>
                      <div className="text-green-600 pl-12"># Initialize AI core</div>
                      <div className="text-gray-700 pl-12">self.model = load_model()</div>
                    </div>
                  </div>

                  {/* Floating Elements */}
                  <motion.div
                    animate={{ x: [0, 10, 0], y: [0, -5, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -right-6 top-1/4 bg-black text-white rounded-xl p-4 shadow-xl"
                  >
                    <Cpu className="w-6 h-6" />
                  </motion.div>

                  <motion.div
                    animate={{ x: [0, -10, 0], y: [0, 5, 0] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                    className="absolute -left-6 bottom-1/4 bg-white border border-gray-200 rounded-xl p-4 shadow-xl"
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium">Training Active</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}