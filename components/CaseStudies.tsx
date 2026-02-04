"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, TrendingUp, Users, Clock, BarChart3 } from "lucide-react";

const caseStudies = [
  {
    title: "AI-Powered Customer Support Platform",
    client: "TechCorp Enterprise",
    industry: "SaaS",
    description: "Built an intelligent customer support system using NLP and machine learning, reducing response times by 80% and improving customer satisfaction scores.",
    image: "bg-gradient-to-br from-purple-100 to-blue-100",
    tags: ["NLP", "Python", "React", "AWS"],
    stats: [
      { icon: Clock, value: "80%", label: "Faster Response" },
      { icon: Users, value: "50K+", label: "Daily Users" }
    ],
    color: "purple"
  },
  {
    title: "Predictive Analytics Dashboard",
    client: "FinanceFlow Inc.",
    industry: "FinTech",
    description: "Developed a real-time analytics platform that uses ML models to predict market trends and provide actionable insights to financial analysts.",
    image: "bg-gradient-to-br from-green-100 to-teal-100",
    tags: ["Machine Learning", "TensorFlow", "Next.js", "PostgreSQL"],
    stats: [
      { icon: TrendingUp, value: "95%", label: "Accuracy" },
      { icon: BarChart3, value: "$2M", label: "Cost Savings" }
    ],
    color: "green"
  },
  {
    title: "Computer Vision Quality Control",
    client: "ManufacturePro",
    industry: "Manufacturing",
    description: "Implemented an AI-based quality control system using computer vision to detect defects in real-time, reducing waste by 60%.",
    image: "bg-gradient-to-br from-orange-100 to-red-100",
    tags: ["Computer Vision", "OpenCV", "Python", "Edge AI"],
    stats: [
      { icon: TrendingUp, value: "60%", label: "Waste Reduction" },
      { icon: Clock, value: "24/7", label: "Monitoring" }
    ],
    color: "orange"
  },
  {
    title: "Healthcare Appointment Automation",
    client: "MediCare Plus",
    industry: "Healthcare",
    description: "Created an intelligent scheduling system that optimizes patient appointments using AI, reducing no-shows by 45% and improving clinic efficiency.",
    image: "bg-gradient-to-br from-blue-100 to-indigo-100",
    tags: ["AI Automation", "Node.js", "React Native", "GCP"],
    stats: [
      { icon: Users, value: "45%", label: "Fewer No-shows" },
      { icon: TrendingUp, value: "30%", label: "Efficiency Gain" }
    ],
    color: "blue"
  },
  {
    title: "E-commerce Recommendation Engine",
    client: "ShopMax Global",
    industry: "E-commerce",
    description: "Built a sophisticated recommendation system using collaborative filtering and deep learning, increasing average order value by 35%.",
    image: "bg-gradient-to-br from-pink-100 to-rose-100",
    tags: ["Deep Learning", "PyTorch", "Microservices", "Kubernetes"],
    stats: [
      { icon: TrendingUp, value: "35%", label: "AOV Increase" },
      { icon: BarChart3, value: "2.5x", label: "Conversion Rate" }
    ],
    color: "pink"
  },
  {
    title: "Smart Logistics Platform",
    client: "FastRoute Logistics",
    industry: "Logistics",
    description: "Developed an AI-driven logistics optimization platform that reduces delivery times and fuel costs through intelligent route planning.",
    image: "bg-gradient-to-br from-amber-100 to-yellow-100",
    tags: ["Optimization AI", "Go", "React", "Azure"],
    stats: [
      { icon: Clock, value: "25%", label: "Faster Delivery" },
      { icon: TrendingUp, value: "40%", label: "Fuel Savings" }
    ],
    color: "amber"
  }
];

export default function CaseStudies() {
  return (
    <section id="portfolio" className="py-24 lg:py-32 bg-white">
      <div className="section-padding">
        <div className="container-max">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-center max-w-3xl mx-auto mb-16 lg:mb-20"
          >
            <span className="inline-block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Portfolio
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Success Stories That{" "}
              <span className="relative">
                <span className="relative z-10">Speak</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gray-200 -z-0" />
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              Real results for real businesses. See how we've helped companies 
              transform their operations with AI-powered solutions.
            </p>
          </motion.div>

          {/* Case Studies Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-white rounded-2xl border border-gray-200 overflow-hidden hover:border-black hover:shadow-xl transition-all duration-300"
              >
                {/* Image Placeholder */}
                <div className={`h-48 ${study.image} relative overflow-hidden`}>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/80 backdrop-blur rounded-2xl flex items-center justify-center shadow-lg">
                      <span className="text-2xl font-bold text-gray-400">{study.client.charAt(0)}</span>
                    </div>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur rounded-full text-xs font-semibold text-gray-700">
                      {study.industry}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-sm text-gray-500 mb-2">{study.client}</p>
                  <h3 className="text-lg font-bold mb-3 group-hover:text-gray-700 transition-colors">
                    {study.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">
                    {study.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {study.tags.map((tag) => (
                      <span 
                        key={tag} 
                        className="px-2 py-1 bg-gray-100 rounded-md text-xs font-medium text-gray-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex gap-6 pt-4 border-t border-gray-100">
                    {study.stats.map((stat) => (
                      <div key={stat.label} className="flex items-center gap-2">
                        <stat.icon className="w-4 h-4 text-gray-400" />
                        <span className="font-bold text-sm">{stat.value}</span>
                        <span className="text-xs text-gray-500">{stat.label}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
              </motion.div>
            ))}
          </div>

          {/* View All CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center mt-12"
          >
            <a 
              href="#contact" 
              className="inline-flex items-center gap-2 text-black font-semibold hover:gap-3 transition-all"
            >
              Discuss Your Project
              <ArrowUpRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}