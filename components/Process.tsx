"use client";

import { motion } from "framer-motion";
import { Search, PenTool, Code, Rocket, ChevronRight } from "lucide-react";

const processSteps = [
  {
    number: "01",
    icon: Search,
    title: "Discovery",
    subtitle: "Understanding Your Vision",
    description: "We dive deep into your business goals, user needs, and technical requirements. Through workshops and stakeholder interviews, we uncover the insights that drive successful products.",
    activities: ["Requirements Gathering", "Stakeholder Interviews", "Market Research", "Technical Feasibility", "Scope Definition"],
    duration: "1-2 weeks"
  },
  {
    number: "02",
    icon: PenTool,
    title: "Design",
    subtitle: "Crafting the Experience",
    description: "Our design team creates intuitive, beautiful interfaces backed by user research. We prototype, test, and iterate until the experience is perfect.",
    activities: ["User Research", "Wireframing", "UI/UX Design", "Prototyping", "User Testing"],
    duration: "2-4 weeks"
  },
  {
    number: "03",
    icon: Code,
    title: "Development",
    subtitle: "Building with Excellence",
    description: "Engineering excellence meets AI innovation. We build scalable, secure applications using modern technologies and agile methodologies.",
    activities: ["Sprint Planning", "AI Model Development", "Frontend & Backend", "API Integration", "Continuous Testing"],
    duration: "4-12 weeks"
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deploy",
    subtitle: "Launch & Scale",
    description: "We handle deployment, monitoring, and ongoing optimization. Your product goes live with confidence, backed by our 24/7 support.",
    activities: ["CI/CD Setup", "Cloud Deployment", "Performance Monitoring", "Security Audit", "Ongoing Support"],
    duration: "1-2 weeks + Ongoing"
  }
];

export default function Process() {
  return (
    <section id="process" className="py-24 lg:py-32 bg-gray-50">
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
              Our Process
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              From Idea to{" "}
              <span className="relative">
                <span className="relative z-10">Impact</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gray-200 -z-0" />
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              A battle-tested methodology refined over 100+ projects. 
              Transparent, collaborative, and designed for success.
            </p>
          </motion.div>

          {/* Process Steps */}
          <div className="relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gray-200 -translate-y-1/2" />
            
            <div className="grid lg:grid-cols-4 gap-8 lg:gap-6">
              {processSteps.map((step, index) => (
                <motion.div
                  key={step.number}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.15 }}
                  className="relative"
                >
                  {/* Step Card */}
                  <div className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-200 hover:border-black hover:shadow-xl transition-all duration-300 h-full group">
                    {/* Number & Icon Row */}
                    <div className="flex items-center justify-between mb-6">
                      <span className="text-5xl font-bold text-gray-100 group-hover:text-gray-200 transition-colors">
                        {step.number}
                      </span>
                      <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform">
                        <step.icon className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <div className="mb-4">
                      <span className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                        {step.subtitle}
                      </span>
                      <h3 className="text-xl font-bold mt-1">{step.title}</h3>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-6">
                      {step.description}
                    </p>

                    {/* Activities */}
                    <ul className="space-y-2 mb-6">
                      {step.activities.map((activity) => (
                        <li key={activity} className="flex items-center gap-2 text-sm text-gray-500">
                          <ChevronRight className="w-4 h-4 text-gray-300" />
                          {activity}
                        </li>
                      ))}
                    </ul>

                    {/* Duration */}
                    <div className="pt-4 border-t border-gray-100">
                      <span className="text-xs text-gray-400 uppercase tracking-wider">Timeline</span>
                      <p className="font-semibold text-sm">{step.duration}</p>
                    </div>
                  </div>

                  {/* Connector Arrow (Desktop) */}
                  {index < processSteps.length - 1 && (
                    <div className="hidden lg:flex absolute top-1/2 -right-3 z-10 items-center justify-center w-6 h-6 bg-white border border-gray-200 rounded-full">
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>

          {/* Process Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { value: "100%", label: "Transparency" },
              { value: "Weekly", label: "Sprint Reviews" },
              { value: "Agile", label: "Methodology" },
              { value: "24/7", label: "Communication" }
            ].map((stat) => (
              <div key={stat.label} className="text-center p-6 bg-white rounded-xl border border-gray-200">
                <div className="text-2xl lg:text-3xl font-bold mb-1">{stat.value}</div>
                <div className="text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}