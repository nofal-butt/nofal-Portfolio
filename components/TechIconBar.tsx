"use client";

import { useState } from "react";
import { motion } from "motion/react";
import {
  SiReact,
  SiNextdotjs,
  SiDotnet,
  SiNodedotjs,
  SiMongodb,
  SiMysql,
  SiAmazonwebservices,
  SiOpenai,
  SiShopify,
  SiGithub,
} from "react-icons/si";

const techIcons = [
  { name: "React", Icon: SiReact },
  { name: "Next.js", Icon: SiNextdotjs },
  { name: ".NET", Icon: SiDotnet },
  { name: "Node.js", Icon: SiNodedotjs },
  { name: "SQL", Icon: SiMysql },
  { name: "MongoDB", Icon: SiMongodb },
  { name: "Shopify", Icon: SiShopify },
  { name: "AWS", Icon: SiAmazonwebservices },
  { name: "GitHub", Icon: SiGithub },
  { name: "OpenAI", Icon: SiOpenai },
];

function IconItem({
  name,
  Icon,
  hovered,
  onHover,
}: {
  name: string;
  Icon: React.ComponentType<{ className?: string }>;
  hovered: string | null;
  onHover: (name: string | null) => void;
}) {
  const isHovered = hovered === name;
  return (
    <motion.div
      onMouseEnter={() => onHover(name)}
      onMouseLeave={() => onHover(null)}
      className="relative flex flex-col items-center gap-1 group shrink-0"
      whileHover={{ scale: 1.1 }}
      transition={{ duration: 0.2 }}
    >
      <div className="relative p-2">
        {isHovered && (
          <motion.span
            className="absolute inset-0 rounded-full bg-purple-400/25 dark:bg-purple-500/30"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.2 }}
          />
        )}
        <Icon
          className={`relative w-8 h-8 sm:w-9 sm:h-9 transition-colors duration-200 ${
            isHovered
              ? "text-purple-600 dark:text-purple-400"
              : "text-gray-500 dark:text-gray-400 group-hover:text-gray-700 dark:group-hover:text-gray-300"
          }`}
        />
      </div>
      <span className="text-[10px] sm:text-xs font-medium text-gray-500 dark:text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
        {name}
      </span>
    </motion.div>
  );
}

export default function TechIconBar() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="w-full py-4 overflow-hidden">
      <div className="flex items-center">
        <motion.div
          className="flex items-center gap-10 sm:gap-12 pr-10 sm:pr-12"
          animate={{ x: [0, -(techIcons.length * 90)] }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 28,
              ease: "linear",
            },
          }}
          style={{ willChange: "transform" }}
        >
          {[...techIcons, ...techIcons].map(({ name, Icon }, index) => (
            <IconItem
              key={`${name}-${index}`}
              name={name}
              Icon={Icon}
              hovered={hovered}
              onHover={setHovered}
            />
          ))}
        </motion.div>
      </div>
    </div>
  );
}
