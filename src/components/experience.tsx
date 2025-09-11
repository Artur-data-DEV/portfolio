import React, { memo } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "@/lib/data";
import Image from "next/image";

interface ExperienceItem {
  reverse: boolean;
  experience: {
    id: number;
    title: string;
    company: string;
    description: string;
    startDate: string;
    endDate: string;
    location: string;
    image: {
      url: string;
      width: number;
      height: number;
    };
  };
}

const createContainerVariants = (reduced: boolean) => ({
  hidden: {},
  visible: {
    transition: { staggerChildren: reduced ? 0 : 0.15 },
  },
});

const Experience = () => {
  const prefersReducedMotion = useReducedMotion();
  const containerVariants = createContainerVariants(!!prefersReducedMotion);
  return (
    <div className="flex w-full flex-col justify-center" id="experience-div">
      <motion.h1
        initial={{ x: prefersReducedMotion ? 0 : "-300px", opacity: 0 }}
        whileInView={{ x: 0, opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: prefersReducedMotion ? 0.2 : 0.6, ease: "easeOut", delay: 0.1 }}
        className="text-2xl font-bold"
      >
        EXPERIENCE
      </motion.h1>
      <motion.div
        className="max-w-full"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
      >
        {experiences.map((experience, index) => (
          <ExperienceItem
            key={experience.id}
            experience={experience}
            reverse={index % 2 === 0}
          />
        ))}
      </motion.div>
    </div>
  );
};

const itemVariants = (reverse: boolean, reduced: boolean) => ({
  hidden: { x: reduced ? 0 : reverse ? 300 : -300, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: reduced ? 0.25 : 0.7, ease: "easeOut" },
  },
});

const ExperienceItem = memo(({ experience, reverse }: ExperienceItem) => {
  const prefersReducedMotion = useReducedMotion();
  return (
    <motion.div
      variants={itemVariants(reverse, !!prefersReducedMotion)}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      className={`flex h-auto w-full justify-stretch ${reverse ? "flex-row-reverse" : ""}`}
    >
      {/* LEFT */}
      <div className="flex w-11/12 items-center justify-center align-middle">
        <Image
          src={experience.image?.url || ""}
          alt={experience.company}
          width={experience.image?.width || 0}
          height={experience.image?.height || 0}
          sizes="100vw"
        />
      </div>
      {/* CENTER */}
      <div className="flex w-1/12 justify-center">
        {/* LINE */}
        <div className="relative h-full w-1 rounded bg-gray-600">
          {/* LINE CIRCLE */}
          <div className="absolute -left-2 h-5 w-5 rounded-full ring-4 ring-red-400"></div>
        </div>
      </div>
      {/* RIGHT */}
      <div className="w-11/12">
        <div className={"p-1"}>
          <div className="rounded-b-lg rounded-s-lg py-3 text-sm font-semibold text-foreground md:text-base">
            {experience.title}
            {/* JOB COMPANY */}
            <div className="w-fit rounded p-1 text-xs font-semibold text-muted-foreground sm:text-sm">
              - {experience.company}
            </div>
          </div>
          {/* JOB DESC */}
          <div className="pb-2 text-xs text-foreground/90 sm:text-sm">
            {experience.description}
          </div>
          {/* JOB DATE */}
          <div className="text-xs font-semibold italic text-primary sm:text-sm">
            Início: {experience.startDate} <br />
            Fim: {experience.endDate}
          </div>
        </div>
        {/* JOB TITLE */}
      </div>
    </motion.div>
  );
});

export default Experience;
