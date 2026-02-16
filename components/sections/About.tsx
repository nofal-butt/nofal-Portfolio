"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Download,
  Briefcase,
  GraduationCap,
  MapPin,
  Gem,
} from "lucide-react";

type TabId = "about" | "experience" | "education";

const tabs: { id: TabId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "education", label: "Education" },
];

// Experience from LinkedIn – tree/timeline layout
const experienceCompany = {
  name: "Digiware Solutions",
  totalTenure: "3 yrs",
};

const experience = [
  {
    role: "Full Stack Engineer",
    employmentType: "Full-time",
    period: "Jan 2024 - Present",
    duration: "2 yrs 2 mos",
    location: "On-site",
    description:
      "As a Full Stack Engineer, I design and develop scalable web-based applications and custom software solutions. My role involves working closely with clients to understand requirements, architect robust systems, and deliver end-to-end solutions. Key Achievements: Built and deployed full-stack applications using MERN, .NET Core, SQL Server, and Azure AI services, improving client efficiency by 30%. Optimized complex workflows and integrated automated features, reducing manual operations by 40%. Successfully integrated OpenAI & Azure AI solutions, enhancing product intelligence and customer experience. Led the design and implementation of Shopify-based e-commerce solutions, including inventory automation, order tracking, and personalized recommendation engines. Collaborated with cross-functional teams to deliver projects on time and within scope, ensuring quality and scalability.",
    skills: "Full Stack Development (MERN & .NET), React.js, Next.js, Node.js, Express, .NET Core, SQL Server, MongoDB, Azure AI, OpenAI, Shopify, REST APIs, Git",
  },
  {
    role: "MERN Stack Developer",
    employmentType: "Full-time",
    period: "Aug 2023 - Mar 2024",
    duration: "8 mos",
    location: "Pakistan · On-site",
    description:
      "As a MERN Stack Developer, focusing on e-commerce and SaaS solutions. Specialized in designing and developing Shopify-based integrations, dynamic dashboards, and AI-powered features. Key Achievements: Developed RESTful APIs for scalable SaaS applications. Created dynamic dashboards with React.js & Next.js, improving user experience and analytics visualization. Implemented secure authentication and role-based access with JWT and OAuth. Designed and optimized databases with MongoDB and SQL Server, ensuring data integrity and performance. Integrated AI-driven product recommendations that boosted customer engagement.",
    skills: "MERN Stack, MongoDB, Express.js, React.js, Node.js, SQL, Shopify APIs, JWT, OAuth, REST APIs, Bootstrap",
  },
  {
    role: "MERN Stack Developer",
    employmentType: "Internship",
    period: "Mar 2023 - Aug 2023",
    duration: "6 mos",
    location: "Lahore, Punjab, Pakistan",
    description: "Backend and frontend development for web applications. Gained hands-on experience with the MERN stack and Agile workflows.",
    skills: "MERN Stack, React.js, Node.js, MongoDB, Express.js",
  },
];

const education = [
  {
    degree: "MCS, Computer Science",
    school: "National College of Business Administration & Economics",
    period: "2022 - 2024",
    location: "Lahore, Punjab, Pakistan",
  },
  {
    degree: "Bachelor's degree, Computer Science",
    school: "University of the Punjab",
    period: "2019 - 2021",
    location: "Lahore, Punjab, Pakistan",
  },
];

export default function About() {
  const [activeTab, setActiveTab] = useState<TabId>("about");

  return (
    <section
      id="about"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-4xl mx-auto">
        {/* Tabs - same style as top nav (text + underline) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          role="tablist"
          className="flex items-center justify-center gap-6 lg:gap-8 mb-8"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative pb-1 text-sm font-medium transition-colors group ${
                  isActive
                    ? "text-blue-600 dark:text-blue-400"
                    : "text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                {tab.label}
                <span
                  className={`absolute bottom-0 left-0 h-0.5 bg-blue-600 dark:bg-blue-400 transition-all duration-300 ${
                    isActive ? "w-full" : "w-0 group-hover:w-full"
                  }`}
                />
              </button>
            );
          })}
        </motion.div>

        {/* Section heading - changes with tab */}
        <motion.h2
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="text-3xl md:text-4xl font-bold text-center text-gray-800 dark:text-white mb-10"
        >
          {activeTab === "about" && "About Me"}
          {activeTab === "experience" && "Experience"}
          {activeTab === "education" && "Education"}
        </motion.h2>

        {/* Tab content */}
        <AnimatePresence mode="wait">
          {activeTab === "about" && (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-6 text-gray-700 dark:text-gray-300"
            >
              <p className="text-lg leading-relaxed">
                I am a <strong>Full-Stack Software Engineer</strong> with over years of experience
                designing and delivering scalable web applications. I specialize in the MERN stack,
                .NET Core, and Next.js, with strong proficiency in SQL databases and cloud-based AI
                integrations. I work with businesses and startups to turn product vision into
                reliable, high-performance software—from responsive user interfaces to
                AI-powered backend systems.
              </p>
              <p className="text-lg leading-relaxed">Key areas of expertise:</p>
              <ul className="space-y-2">
                {[
                  "Full-stack development with React, Next.js, and .NET Core",
                  "Azure AI and OpenAI integration for workflow automation and enhanced UX",
                  "Database design and optimization with MongoDB and SQL Server",
                  "Secure authentication and authorization (JWT, OAuth, RBAC)",
                  "E-commerce solutions and automation (Shopify, dashboards, integrations)",
                  "Cloud deployment and DevOps (Vercel, Azure, AWS)",
                ].map((point, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-purple-600 dark:text-purple-400 mt-1">▹</span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="flex justify-center pt-6">
                <motion.a
                  href="/resume.pdf"
                  download="Nofal_Raheem_Butt_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 bg-purple-600 text-white font-semibold rounded-xl hover:bg-purple-700 shadow-lg hover:shadow-xl transition-all"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Download className="w-5 h-5" />
                  Download CV
                </motion.a>
              </div>
            </motion.div>
          )}

          {activeTab === "experience" && (
            <motion.div
              key="experience"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="relative"
            >
              {/* Company header (tree root) */}
              <div className="flex items-center justify-between flex-wrap gap-2 mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white">
                  {experienceCompany.name}
                </h3>
                <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
                  {experienceCompany.totalTenure}
                </span>
              </div>

              {/* Timeline tree */}
              <div className="relative pl-6 sm:pl-8 border-l-2 border-gray-200 dark:border-gray-700 ml-2 sm:ml-3">
                {experience.map((exp, i) => (
                  <div key={i} className="relative pb-10 last:pb-0">
                    {/* Timeline bullet */}
                    <div className="absolute left-0 top-1.5 w-3 h-3 -translate-x-[11px] rounded-full bg-gray-400 dark:bg-gray-500 border-2 border-white dark:border-gray-900" />
                    <div className="pl-4 sm:pl-6">
                      <h4 className="text-lg font-bold text-gray-800 dark:text-white">
                        {exp.role}
                      </h4>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-1 text-sm text-gray-500 dark:text-gray-400">
                        <span>{exp.employmentType}</span>
                        <span>·</span>
                        <span>{exp.period}</span>
                        <span>({exp.duration})</span>
                        {exp.location && (
                          <>
                            <span>·</span>
                            <span className="inline-flex items-center gap-1">
                              <MapPin className="w-3.5 h-3.5" />
                              {exp.location}
                            </span>
                          </>
                        )}
                      </div>
                      <p className="text-gray-600 dark:text-gray-300 mt-3 leading-relaxed text-sm">
                        {exp.description}
                      </p>
                      {exp.skills && (
                        <div className="mt-3 flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                          <Gem className="w-4 h-4 text-purple-500 dark:text-purple-400 flex-shrink-0 mt-0.5" />
                          <span>{exp.skills}</span>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === "education" && (
            <motion.div
              key="education"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.25 }}
              className="space-y-8"
            >
              {education.map((edu, i) => (
                <div
                  key={i}
                  className="flex gap-4 sm:gap-6"
                >
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <GraduationCap className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800 dark:text-white">{edu.degree}</h3>
                    <p className="text-purple-600 dark:text-purple-400 font-medium">{edu.school}</p>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">{edu.period}</p>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{edu.location}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
