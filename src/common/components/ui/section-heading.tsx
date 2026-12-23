"use client";
import { motion } from "@/common/components/motion";
import { fadeUp, viewportConfig } from "@/lib/animations";
import { cn } from "@/common/utils";

interface SectionHeadingProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}
export function SectionHeading({
  label,
  title,
  description,
  align = "left",
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={viewportConfig}
      className={cn(
        "section-heading",
        align === "center" && "section-heading--center",
        className
      )}
    >
      <div>
        {label && <p className="eyebrow">{label}</p>}
        <h2>{title}</h2>
      </div>
      {description && <p className="section-description">{description}</p>}
    </motion.div>
  );
}
