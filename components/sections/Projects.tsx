"use client";

import { motion } from "motion/react";
import { ArrowRight, ExternalLink, Github } from "lucide-react";
import Image from "next/image";

const projects = [
  {
    id: 1,
    title: "Chemical Safety & Incident Management System",
    description:
      "Full-stack EHS platform for chemical lifecycle, incident management, and compliance. Chemical module: inventory, types, storage locations, approved chemicals, labels, cabinet inspection, waste tracking, SDS upload, and vendor management. Incident module: reporting, events, locations, investigations, Jabil incident flow, and injury/body-part lookups. Training: curriculum builder, training records, and my-training dashboard. Other: employee management with department hierarchy tree, user/roles/permissions, vendor purchase, notifications, and settings. AI chatbot (OpenAI) on SDS for instant safety guidance; VAPI webhooks for call logging and automated incident entry. Backend: .NET 8, EF Core, SQL Server, JWT, SignalR, Hangfire, Serilog, PDF (PdfPig/NPOI). Frontend: Next.js 14, Redux, Tailwind, FullCalendar. Real-time notifications and automated email workflows for compliance and safety.",
    image:
      "https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=800&h=600&fit=crop",
    tags: ["Next.js 14", ".NET 8", "SQL Server", "Redux", "SignalR", "OpenAI", "VAPI", "Hangfire", "EF Core"],
    github: "https://github.com/Ds-noman/bqehs-frontend-c1",
    demo: "#",
    featured: true,
  },
  {
    id: 2,
    title: "Amazon Dropshipping Solutions",
    description:
      "Developed a customized dropshipping system integrated with Amazon APIs and Shopify. Automated product listing, inventory management, and order tracking. Built dashboards for real-time insights using React.js and .NET Core. Reduced manual order processing by 70%, saving clients time and resources.",
    image:
      "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800&h=600&fit=crop",
    tags: ["React", ".NET Core", "Amazon API", "Shopify"],
    github: "https://github.com/nofal-butt",
    demo: "#",
    featured: true,
  },
  {
    id: 3,
    title: "Digiware AI Products Recommend",
    description:
      "AI Product Recommender is a user-centric app that employs advanced AI to analyze user search queries and deliver tailored recommendations in real time. Enhances user experience and engagement on stores with intelligent, data-driven suggestions.",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&h=600&fit=crop",
    tags: ["AI", "React", "Recommendation Engine"],
    github: "https://github.com/nofal-butt",
    demo: "https://apps.shopify.com/digiware-ai-product-recommend",
    featured: false,
  },
  {
    id: 4,
    title: "All in One Support Button",
    description:
      "Social media widget Shopify app. Connect with support in one click. Customers choose their preferred platform (Facebook, Instagram, Pinterest, Telegram, Gmail, Skype, or contact number) and send a message to the team. Improves customer satisfaction and reduces support costs.",
    image:
      "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=800&h=600&fit=crop",
    tags: ["Shopify", "React", "Node.js", "Widget"],
    github: "https://github.com/nofal-butt",
    demo: "https://apps.shopify.com/all-in-one-support-button",
    featured: false,
  },
  {
    id: 5,
    title: "Multistore Product Upload",
    description: `Multistore Product Upload is a scalable automation tool that enables one-click product migration across multiple Shopify stores. It supports high-volume transfers of thousands of products, preserving complete data including variants, images, pricing, inventory, and metadata.

The system handles API rate limits, batch processing, and error recovery, with built-in backup and rollback mechanisms to ensure data integrity during migrations. It simplifies multi-store product management by automating cross-store synchronization and eliminating manual duplication.`,
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&h=600&fit=crop",
    tags: ["Shopify", "React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/nofal-butt",
    demo: "https://apps.shopify.com/ds-multistore-product-upload",
    featured: true,
  },
  {
    id: 6,
    title: "SEO Optimizer (Shopify App)",
    description:
      "SEO Optimizer is a Shopify-focused SEO management tool that helps store owners improve Google visibility through automated technical SEO. It supports bulk meta titles and descriptions, bulk image alt tags, HTML sitemap generation for products, collections, blogs, and pages, Google Search Console–ready meta configuration, and smart 404 handling with index/noindex control—allowing users to focus on content while the app handles SEO complexity.",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop",
    tags: ["Shopify", "React", "Node.js", "Express", "MongoDB"],
    github: "https://github.com/nofal-butt",
    demo: "https://apps.shopify.com/seo-digiware",
    featured: false,
  },
];

export default function Projects() {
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
    hidden: { opacity: 0, y: 50 },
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
      id="projects"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-800"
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
            Featured Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-purple-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            A collection of projects showcasing my full-stack development skills
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className={`group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 ${
                project.featured ? "md:col-span-2 lg:col-span-1" : ""
              }`}
              whileHover={{ y: -10 }}
            >
              {/* Image */}
              <div className="relative h-48 overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                {project.featured && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-blue-600 text-white text-sm font-semibold rounded-full">
                    Featured
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Demo & GitHub buttons */}
                <div className="flex flex-wrap gap-2">
                  {project.demo && project.demo !== "#" && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View app
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>

              {/* Full description overlay on hover */}
              <div className="absolute inset-0 flex flex-col bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none group-hover:pointer-events-auto z-10 rounded-2xl overflow-hidden">
                <div className="flex-1 min-h-0 overflow-auto p-6 pb-4">
                  <h3 className="text-xl font-bold text-gray-800 dark:text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div className="px-6 pt-4 pb-6 flex flex-wrap gap-2 shrink-0 bg-white/95 dark:bg-gray-900/95">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs font-medium rounded-full"
                    >
                      {tag}
                    </span>
                  ))}
                  <div className="w-full flex flex-wrap gap-2 mt-2">
                    {project.demo && project.demo !== "#" && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity"
                      >
                        <ExternalLink className="w-4 h-4" />
                        View app
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-sm font-medium rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub
                    </a>
                  </div>
                </div>
              </div>

              {/* Hover Effect Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600/0 to-purple-600/0 group-hover:from-blue-600/10 group-hover:to-purple-600/10 transition-all duration-300 pointer-events-none" />
            </motion.div>
          ))}
        </motion.div>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-12"
        >
          <motion.a
            href="https://github.com/nofal-butt"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View More on GitHub
            <ArrowRight className="w-5 h-5" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
