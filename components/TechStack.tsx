"use client";

import { motion } from "framer-motion";

const techCategories = [
  {
    title: "AI & Machine Learning",
    technologies: [
      { name: "TensorFlow", level: "Expert" },
      { name: "PyTorch", level: "Expert" },
      { name: "OpenAI", level: "Expert" },
      { name: "Hugging Face", level: "Expert" },
      { name: "Scikit-learn", level: "Expert" },
      { name: "LangChain", level: "Advanced" },
    ]
  },
  {
    title: "Frontend Development",
    technologies: [
      { name: "React", level: "Expert" },
      { name: "Next.js", level: "Expert" },
      { name: "TypeScript", level: "Expert" },
      { name: "Vue.js", level: "Advanced" },
      { name: "Tailwind CSS", level: "Expert" },
      { name: "Framer Motion", level: "Expert" },
    ]
  },
  {
    title: "Backend Development",
    technologies: [
      { name: "Node.js", level: "Expert" },
      { name: "Python", level: "Expert" },
      { name: "Go", level: "Advanced" },
      { name: "PostgreSQL", level: "Expert" },
      { name: "MongoDB", level: "Expert" },
      { name: "Redis", level: "Expert" },
    ]
  },
  {
    title: "Cloud & DevOps",
    technologies: [
      { name: "AWS", level: "Expert" },
      { name: "Google Cloud", level: "Expert" },
      { name: "Azure", level: "Advanced" },
      { name: "Docker", level: "Expert" },
      { name: "Kubernetes", level: "Expert" },
      { name: "Terraform", level: "Advanced" },
    ]
  },
  {
    title: "Mobile Development",
    technologies: [
      { name: "React Native", level: "Expert" },
      { name: "Flutter", level: "Advanced" },
      { name: "Swift", level: "Advanced" },
      { name: "Kotlin", level: "Advanced" },
      { name: "Expo", level: "Expert" },
    ]
  },
  {
    title: "Data & Analytics",
    technologies: [
      { name: "Apache Spark", level: "Advanced" },
      { name: "Apache Kafka", level: "Advanced" },
      { name: "Snowflake", level: "Expert" },
      { name: "dbt", level: "Expert" },
      { name: "Tableau", level: "Advanced" },
    ]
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

export default function TechStack() {
  return (
    <section id="tech-stack" className="py-24 lg:py-32 bg-gray-50">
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
              Technologies
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Built on Modern{" "}
              <span className="relative">
                <span className="relative z-10">Foundations</span>
                <span className="absolute bottom-1 left-0 right-0 h-3 bg-gray-200 -z-0" />
              </span>
            </h2>
            <p className="text-lg text-gray-600">
              We use battle-tested technologies that power the world's most 
              successful products. Scalable, secure, and future-proof.
            </p>
          </motion.div>

          {/* Tech Categories Grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {techCategories.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-white rounded-2xl p-6 lg:p-8 border border-gray-200 hover:border-black hover:shadow-lg transition-all duration-300"
              >
                <h3 className="text-lg font-bold mb-6 pb-4 border-b border-gray-100">
                  {category.title}
                </h3>
                <div className="space-y-3">
                  {category.technologies.map((tech) => (
                    <div key={tech.name} className="flex items-center justify-between group">
                      <span className="font-medium text-gray-700 group-hover:text-black transition-colors">
                        {tech.name}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        tech.level === "Expert" 
                          ? "bg-black text-white" 
                          : "bg-gray-100 text-gray-600"
                      }`}>
                        {tech.level}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Partners/Integrations */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mt-20 text-center"
          >
            <p className="text-sm text-gray-500 mb-8">Certified partners & integrations</p>
            <div className="flex flex-wrap items-center justify-center gap-8 lg:gap-12 opacity-40">
              {["AWS", "Google Cloud", "Microsoft Azure", "Stripe", "Twilio", "MongoDB"].map((partner) => (
                <span key={partner} className="text-xl font-bold text-gray-400">
                  {partner}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}