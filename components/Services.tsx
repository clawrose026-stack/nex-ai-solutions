"use client";

import { motion } from "framer-motion";
import { 
  Brain, 
  Code, 
  LineChart, 
  Cloud, 
  Plug, 
  RefreshCw, 
  Database, 
  Palette, 
  TestTube, 
  Rocket,
  ArrowUpRight
} from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI/ML Solutions",
    description: "Intelligent systems that learn and adapt. From predictive analytics to computer vision.",
    features: ["Chatbots & Virtual Assistants", "Process Automation", "Predictive Analytics", "Computer Vision", "Natural Language Processing"],
    color: "bg-purple-50",
    iconColor: "text-purple-600"
  },
  {
    icon: Code,
    title: "Custom Software Development",
    description: "Tailored applications built for scale. Web, mobile, and enterprise solutions.",
    features: ["Web Applications", "Mobile Apps (iOS/Android)", "Enterprise Systems", "SaaS Platforms", "E-commerce Solutions"],
    color: "bg-blue-50",
    iconColor: "text-blue-600"
  },
  {
    icon: LineChart,
    title: "AI Consulting & Strategy",
    description: "Strategic guidance to leverage AI for competitive advantage and growth.",
    features: ["AI Readiness Assessment", "Technology Roadmapping", "ROI Analysis", "Implementation Strategy", "AI Ethics & Governance"],
    color: "bg-green-50",
    iconColor: "text-green-600"
  },
  {
    icon: Cloud,
    title: "Cloud Solutions & DevOps",
    description: "Scalable infrastructure and streamlined deployment pipelines.",
    features: ["Cloud Migration", "Infrastructure as Code", "CI/CD Pipelines", "Container Orchestration", "Monitoring & Logging"],
    color: "bg-sky-50",
    iconColor: "text-sky-600"
  },
  {
    icon: Plug,
    title: "API Development & Integration",
    description: "Seamless connectivity between systems, services, and platforms.",
    features: ["RESTful APIs", "GraphQL APIs", "Third-party Integrations", "API Gateway Setup", "Webhook Development"],
    color: "bg-orange-50",
    iconColor: "text-orange-600"
  },
  {
    icon: RefreshCw,
    title: "Legacy System Modernization",
    description: "Transform outdated systems with AI-powered enhancements and modern architecture.",
    features: ["Code Refactoring", "Microservices Migration", "AI Integration", "Database Modernization", "Performance Optimization"],
    color: "bg-amber-50",
    iconColor: "text-amber-600"
  },
  {
    icon: Database,
    title: "Data Engineering & Analytics",
    description: "Transform raw data into actionable insights with robust pipelines.",
    features: ["Data Pipeline Development", "ETL/ELT Processes", "Data Warehousing", "Real-time Analytics", "Business Intelligence"],
    color: "bg-indigo-50",
    iconColor: "text-indigo-600"
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description: "Beautiful, intuitive interfaces that delight users and drive engagement.",
    features: ["User Research", "Wireframing & Prototyping", "Visual Design", "Design Systems", "Usability Testing"],
    color: "bg-pink-50",
    iconColor: "text-pink-600"
  },
  {
    icon: TestTube,
    title: "QA & Testing with AI",
    description: "Comprehensive quality assurance powered by intelligent automation.",
    features: ["Automated Testing", "AI-Powered Test Generation", "Performance Testing", "Security Testing", "Continuous QA"],
    color: "bg-teal-50",
    iconColor: "text-teal-600"
  },
  {
    icon: Rocket,
    title: "MVP Development for Startups",
    description: "Rapid prototyping and development to validate your ideas fast.",
    features: ["Rapid Prototyping", "MVP Development", "Product Strategy", "Market Validation", "Scale-up Support"],
    color: "bg-rose-50",
    iconColor: "text-rose-600"
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.5
    }
  }
};

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 bg-gray-50">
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
              Our Services
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Everything You Need to{" "}
              <span className="relative">
                <span className="relative z-10">Build & Scale</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gray-200 -z-0" />
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              From concept to deployment, we provide end-to-end software development 
              services powered by cutting-edge AI technology.
            </p>
          </motion.div>

          {/* Services Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
          >
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                className="group bg-white rounded-2xl p-6 lg:p-8 border border-gray-200 hover:border-black hover:shadow-xl transition-all duration-300"
              >
                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className={`w-7 h-7 ${service.iconColor}`} />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold mb-3 flex items-center gap-2">
                  {service.title}
                  <ArrowUpRight className="w-5 h-5 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-2 text-sm text-gray-500">
                      <div className="w-1.5 h-1.5 rounded-full bg-gray-400" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}