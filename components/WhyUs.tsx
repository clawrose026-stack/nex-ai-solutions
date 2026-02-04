"use client";

import { motion } from "framer-motion";
import { 
  Target, 
  Users, 
  Zap, 
  Shield, 
  Award, 
  Clock,
  TrendingUp,
  HeartHandshake
} from "lucide-react";

const differentiators = [
  {
    icon: Target,
    title: "AI-First Approach",
    description: "We don't just use AI—we architect solutions with intelligence at their core. Every project leverages the latest in machine learning and automation.",
    stat: "40%",
    statLabel: "Faster Delivery"
  },
  {
    icon: Users,
    title: "Expert Team",
    description: "Our engineers are industry veterans with deep expertise in AI, cloud architecture, and scalable systems. PhDs and senior developers on every project.",
    stat: "50+",
    statLabel: "AI Specialists"
  },
  {
    icon: Zap,
    title: "Rapid Delivery",
    description: "Time-to-market matters. Our agile processes and AI-powered development tools let us ship faster without compromising quality.",
    stat: "3x",
    statLabel: "Speed Increase"
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Bank-grade security standards with SOC 2 compliance, end-to-end encryption, and rigorous access controls protect your data.",
    stat: "99.9%",
    statLabel: "Uptime SLA"
  },
  {
    icon: Award,
    title: "Quality Guarantee",
    description: "We stand behind our work with comprehensive testing, code reviews, and a 90-day warranty on all deliverables.",
    stat: "100%",
    statLabel: "Client Satisfaction"
  },
  {
    icon: Clock,
    title: "24/7 Support",
    description: "Round-the-clock support with dedicated account managers. We're there when you need us, across all time zones.",
    stat: "<2hr",
    statLabel: "Response Time"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
};

export default function WhyUs() {
  return (
    <section id="why-us" className="py-24 lg:py-32 bg-white">
      <div className="section-padding">
        <div className="container-max">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mb-16 lg:mb-20"
          >
            <span className="inline-block text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              The NEX{" "}
              <span className="relative">
                <span className="relative z-10">Advantage</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gray-200 -z-0" />
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              We're not just developers—we're your strategic technology partners. 
              Our unique approach combines deep technical expertise with business acumen 
              to deliver solutions that drive real results.
            </p>
          </motion.div>

          {/* Differentiators Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12"
          >
            {differentiators.map((item) => (
              <motion.div
                key={item.title}
                variants={itemVariants}
                className="group"
              >
                {/* Icon */}
                <div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                  <item.icon className="w-6 h-6 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {item.description}
                </p>

                {/* Stat */}
                <div className="flex items-baseline gap-2 pt-4 border-t border-gray-100">
                  <span className="text-3xl font-bold text-black">{item.stat}</span>
                  <span className="text-sm text-gray-500">{item.statLabel}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Bottom CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-20 p-8 lg:p-12 bg-gray-50 rounded-3xl border border-gray-200"
          >
            <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
              <div className="text-center lg:text-left">
                <h3 className="text-2xl lg:text-3xl font-bold mb-3">
                  Ready to experience the difference?
                </h3>
                <p className="text-gray-600">
                  Let's discuss how we can help transform your business with AI-powered solutions.
                </p>
              </div>
              <a href="#contact" className="btn-primary whitespace-nowrap">
                <HeartHandshake className="w-5 h-5 mr-2" />
                Schedule a Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}