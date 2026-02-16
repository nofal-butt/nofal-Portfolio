"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import {
  Server,
  Database,
  Lock,
  Zap,
  Network,
  Code,
  Cloud,
  Layers,
} from "lucide-react";
import {
  SiReact,
  SiDotnet,
  SiNodedotjs,
  SiMongodb,
  SiSwagger,
  SiAuth0,
  SiOpenai,
  SiAmazonwebservices,
} from "react-icons/si";

const technicalSkills = [
  { name: "React / Next.js", icon: SiReact, level: 90, color: "from-blue-500 to-cyan-500" },
  { name: ".NET Core", icon: SiDotnet, level: 85, color: "from-indigo-500 to-purple-500" },
  { name: "Node.js / Express", icon: SiNodedotjs, level: 88, color: "from-green-500 to-emerald-500" },
  { name: "MongoDB & SQL Server", icon: SiMongodb, level: 85, color: "from-green-600 to-green-800" },
  { name: "REST APIs", icon: SiSwagger, level: 90, color: "from-purple-500 to-pink-500" },
  { name: "Authentication (JWT, OAuth)", icon: SiAuth0, level: 85, color: "from-red-500 to-orange-500" },
  { name: "Azure AI & OpenAI", icon: SiOpenai, level: 82, color: "from-yellow-500 to-orange-500" },
  { name: "Deployment & Cloud", icon: SiAmazonwebservices, level: 85, color: "from-blue-600 to-indigo-600" },
];

type TechnicalSkill = (typeof technicalSkills)[number];

function SkillCard({ skill, index }: { skill: TechnicalSkill; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });
  const Icon = skill.icon;
  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="group relative p-5 rounded-2xl bg-white dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-xl hover:border-blue-200 dark:hover:border-blue-900/50 transition-all duration-300"
    >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className={`flex-shrink-0 w-11 h-11 rounded-xl bg-gradient-to-br ${skill.color} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}
          >
            <Icon className="w-5 h-5 text-white" />
          </div>
          <span className="font-semibold text-gray-800 dark:text-white text-sm truncate">
            {skill.name}
          </span>
        </div>
        <span className="flex-shrink-0 text-sm font-bold bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-200 px-2.5 py-1 rounded-lg">
          {skill.level}%
        </span>
      </div>
      <div className="mt-3 h-2.5 bg-gray-100 dark:bg-gray-700/80 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: "0%" }}
          animate={isInView ? { width: `${skill.level}%` } : { width: "0%" }}
          transition={{ duration: 1.2, delay: index * 0.06, ease: "easeOut" }}
          className={`h-full bg-gradient-to-r ${skill.color} rounded-full shadow-sm`}
        />
      </div>
    </motion.div>
  );
}

const backendTopics = [
  {
    icon: Server,
    title: "REST API Architecture",
    description:
      "Designing scalable RESTful APIs with proper HTTP methods, status codes, and resource naming conventions. Experience with API versioning and documentation.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Database,
    title: "Database Modeling (SQL & MongoDB)",
    description:
      "Expertise in MongoDB and SQL Server schema design, indexing strategies, and query optimization. Understanding of relational vs NoSQL trade-offs.",
    color: "from-green-500 to-emerald-500",
  },
  {
    icon: Lock,
    title: "Authentication & Authorization",
    description:
      "Implementation of JWT-based authentication, OAuth 2.0, session management, and role-based access control (RBAC) for secure applications.",
    color: "from-red-500 to-orange-500",
  },
  {
    icon: Zap,
    title: "Performance Optimization",
    description:
      "Caching strategies with Redis, database query optimization, API response compression, and implementing efficient algorithms for better performance.",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: Network,
    title: "CRUD Operations",
    description:
      "Building robust Create, Read, Update, Delete operations with proper validation, error handling, and data sanitization for secure data manipulation.",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Code,
    title: "API Design",
    description:
      "Creating well-structured APIs with proper endpoints, request/response formats, middleware implementation, and comprehensive error handling.",
    color: "from-indigo-500 to-blue-500",
  },
  {
    icon: Cloud,
    title: "Deployment & DevOps",
    description:
      "Deploying on Vercel, Render, Railway, AWS, and Azure. Experience with Docker, IIS, and cloud-ready solutions.",
    color: "from-cyan-500 to-blue-500",
  },
  {
    icon: Layers,
    title: "Middleware & Security",
    description:
      "Implementing custom middleware for logging, rate limiting, CORS, and security headers. Understanding of common vulnerabilities and best practices.",
    color: "from-pink-500 to-rose-500",
  },
];

export default function BackendKnowledge() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section
      id="services"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            Services
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Deep understanding of server-side development, API design, and
            system architecture
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {backendTopics.map((topic, index) => {
            const Icon = topic.icon;
            return (
              <motion.div
                key={index}
                variants={itemVariants}
                className="group relative bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
                whileHover={{ y: -5, scale: 1.02 }}
              >
                {/* Icon */}
                <div
                  className={`w-14 h-14 rounded-lg bg-gradient-to-r ${topic.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {topic.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {topic.description}
                </p>

                {/* Hover Gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${topic.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity duration-300 pointer-events-none`}
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Technical Skills */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-white mb-2">
              Technical Skills
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full" />
          </div>
          <div className="grid sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
            {technicalSkills.map((skill, index) => (
              <SkillCard key={skill.name} skill={skill} index={index} />
            ))}
          </div>
        </motion.div>

        {/* Additional Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="mt-16 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl font-bold text-gray-800 dark:text-white mb-4">
                Building Scalable Backends
              </h3>
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed mb-6">
                I specialize in creating robust backend systems that can handle
                growth. From designing efficient database schemas to
                implementing caching strategies, I ensure applications perform
                well under load.
              </p>
              <ul className="space-y-3 text-gray-700 dark:text-gray-300">
                {[
                  "RESTful API design and implementation",
                  "MongoDB schema design and optimization",
                  "JWT and OAuth authentication flows",
                  "Redis caching for improved performance",
                  "Error handling and logging strategies",
                  "API security best practices",
                ].map((item, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <span className="text-blue-600 dark:text-blue-400 mt-1">
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "APIs Built", value: "50+" },
                { label: "Database Models", value: "100+" },
                { label: "Auth Systems", value: "30+" },
                { label: "Deployments", value: "40+" },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-900 rounded-lg p-6 text-center shadow-md"
                >
                  <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
