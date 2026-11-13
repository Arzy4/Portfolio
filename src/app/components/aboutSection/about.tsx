import Image from "next/image";
import {
  MapPin,
  Code2,
  Layers3,
  Wrench,
  Brain,
  Users,
  Puzzle,
  BrainCircuit,
  BookOpen,
  Clock3,
  Cpu,
  CircuitBoard,
  Network,
  Workflow,
  ChartNoAxesCombined,
  Microchip,
  Zap,
} from "lucide-react";

import {
  SiHtml5,
  SiCss,
  SiJavascript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiNodedotjs,
  SiNestjs,
  SiPostgresql,
  SiPrisma,
  SiPostman,
  SiSwagger,
  SiVercel,
  SiNetlify,
  SiGit,
  SiGithub,
  SiArduino,
} from "react-icons/si";

import { VscVscode } from "react-icons/vsc";
import type { IconType } from "react-icons";

type Technology = {
  name: string;
  icon: IconType;
  color: string;
};

type ElectricalTool = {
  name: string;
  image: string;
};

const languages: Technology[] = [
  { name: "HTML", icon: SiHtml5, color: "#E34F26" },
  { name: "CSS", icon: SiCss, color: "#1572B6" },
  { name: "Javascript", icon: SiJavascript, color: "#F7DF1E" },
];

const frontend: Technology[] = [
  { name: "React", icon: SiReact, color: "#61DAFB" },
  { name: "Next.js", icon: SiNextdotjs, color: "#FFFFFF" },
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
];

const backend: Technology[] = [
  { name: "Node.js", icon: SiNodedotjs, color: "#5FA04E" },
  { name: "NestJS", icon: SiNestjs, color: "#E0234E" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
  { name: "Prisma ORM", icon: SiPrisma, color: "#FFFFFF" },
];

const developmentTools: Technology[] = [
  { name: "Visual Studio Code", icon: VscVscode, color: "#007ACC" },
  { name: "Postman", icon: SiPostman, color: "#FF6C37" },
  { name: "Swagger", icon: SiSwagger, color: "#85EA2D" },
  { name: "pgAdmin 4", icon: SiPostgresql, color: "#336791" },
];

const cloudServer: Technology[] = [
  { name: "Vercel", icon: SiVercel, color: "#FFFFFF" },
  { name: "Netlify", icon: SiNetlify, color: "#00C7B7" },
];

const versionControl: Technology[] = [
  { name: "Git", icon: SiGit, color: "#F05032" },
  { name: "GitHub", icon: SiGithub, color: "#FFFFFF" },
];

const electricalTools: ElectricalTool[] = [
  {
    name: "Omron PLC",
    image: "/electricalTools/OMRON.png",
  },
  {
    name: "Mitsubishi PLC",
    image: "/electricalTools/MITSUBISHI1.png",
  },
  {
    name: "Allen-Bradley PLC",
    image: "/electricalTools/AB.png",
  },
  {
    name: "MATLAB",
    image: "/electricalTools/MATLAB.png",
  },
  {
    name: "Arduino IDE",
    image: "/electricalTools/ARDUINO.png",
  },
  {
    name: "Proteus",
    image: "/electricalTools/PROTEUS.png",
  },
];

type InfoListProps = {
  title: string;
  items: Technology[];
  icon: React.ReactNode;
  className?: string;
};

function InfoList({ title, items, icon, className = "" }: InfoListProps) {
  return (
    <div className="min-w-0 h-full rounded-xl border border-[#3562A2]/40 bg-[#10253D]/40 p-4 sm:p-5">
      {/* Category heading */}
      <div className="flex items-center justify-center gap-2">
        <span className="shrink-0 text-[#4196CE]">{icon}</span>

        <h3 className="text-center font-space-grotesk text-xs font-[600] uppercase tracking-wide text-white">
          {title}
        </h3>
      </div>

      {/* Divider */}
      <div className="my-4 h-px w-full bg-[#3562A2]" />

      {/* Technology items */}
      <ul
        className={`flex flex-wrap justify-center gap-x-4 gap-y-3 ${className}`}
      >
        {items.map((item) => {
          const TechIcon = item.icon;

          return (
            <li
              key={item.name}
              className="flex items-center gap-2 font-outfit text-xs font-[400] text-[#C6CDD5]"
            >
              <TechIcon size={19} color={item.color} className="shrink-0" />

              <span className="whitespace-nowrap">{item.name}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#0A1628] py-16 text-[#F8FAFC] sm:py-24 scroll-mt-24"
    >
      <div className="relative mx-auto max-w-[1440px] px-10 md:px-10 lg:px-16">
        {/* Section label */}
        <div className="mb-12 flex items-center gap-3">
          <span className="h-2.5 w-2.5 rounded-full bg-[#4196CE] shadow-[0_0_15px_#4196CE]" />

          <p className="text-xs uppercase tracking-[0.3em] text-[#4196CE] font-inter font-[500]">
            04 / Who Am I
          </p>
        </div>

        {/* Introduction and portrait */}
        <div className="grid gap-4 lg:grid-cols-[430px_minmax(0,1fr)] lg:gap-4">
          {/* LEFT: Profile image */}
          <div className="relative mx-auto w-full max-w-[400px] lg:mx-0">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl border border-[#3562A2]/50">
              <Image
                src="/about/about-profile.jpeg"
                alt="Robby Arzy"
                fill
                sizes="(max-width: 1024px) 90vw, 430px"
                className="object-cover object-top"
              />
            </div>

            {/* Image caption */}
            <div className="mt-3 rounded-md bg-[#152D47] px-4 py-3 text-center">
              <p className="text-xs font-inter font-[600] uppercase tracking-wide text-white">
                Engineer by education. Developer by passion.
              </p>
            </div>
          </div>

          {/* RIGHT: About introduction */}
          <div className="flex h-full flex-col justify-center gap-6">
            <h2 className="font-space-grotesk font-[700] text-center text-4xl tracking-tight text-white sm:text-5xl lg:text-left mt-4 lg:mt-0">
              <span className="text-[#4196CE]">BEYOND</span> THE CODE
            </h2>

            {/* About description card */}
            <div className="mt-3 rounded-xl bg-[#152D47] p-6 sm:p-8">
              <div className="space-y-5 text-sm leading-7 text-[#C6CDD5] sm:text-base sm:leading-8">
                <p className="font-space-grotesk font-[600] text-white text-center lg:text-justify">
                  Engineering taught me how to think. Software development gave
                  me another way to build.
                </p>

                <p className="text-justify font-outfit font-[400]">
                  I'm an Electrical Engineering graduate currently transitioning
                  into Software Engineering. My passion for solving problems led
                  me to explore software development, where I discovered a new
                  way to turn ideas into practical digital solutions.
                </p>

                <p className="text-justify font-outfit font-[400]">
                  Through RevoU's Full Stack Software Engineering Bootcamp and
                  hands-on projects, I've gained experience building responsive
                  web interfaces, REST APIs, authentication systems, and
                  database-driven applications.
                </p>

                <div className="flex items-center gap-2">
                  <MapPin size={16} className="text-[#4196CE]" />

                  <p className="text-md text-[#C6CDD5] font-inter font-[400]">
                    Surabaya, Indonesia
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Education & Learning */}
        <div className="mt-16 sm:mt-20">
          {/* Section Heading */}
          <div className="mb-8 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#3562A2]/60" />

            <h2 className="shrink-0 font-inter text-xs font-[600] uppercase tracking-[0.3em] text-[#4196CE]">
              Education
            </h2>
          </div>

          {/* Timeline */}
          <div className="relative mx-auto w-full max-w-[1000px]">
            {/* Continuous Vertical Line */}
            <div className="absolute bottom-0 left-[20px] top-0 w-[2px] -translate-x-1/2 bg-[#3562A2] sm:left-[15%] lg:left-[25%]" />

            {/* Timeline Items */}
            <div className="space-y-8 sm:space-y-10">
              {/* RevoU */}
              <div className="relative grid grid-cols-[20px_minmax(0,1fr)] sm:grid-cols-[15%_minmax(0,1fr)] lg:grid-cols-[25%_minmax(0,1fr)]">
                {/* Timeline Dot */}
                <div className="relative flex justify-end">
                  <div className="z-10 h-3 w-3 shrink-0 translate-x-1/2 rounded-full border-[3px] border-[#4196CE] bg-[#0A1628]" />
                </div>

                {/* Content */}
                <div className="min-w-0 pb-2 pl-5 sm:pl-6">
                  <p className="font-inter text-xs font-[600] uppercase tracking-wide text-[#4196CE]">
                    Feb 2026 – Present
                  </p>

                  <h4 className="mt-2 font-space-grotesk text-lg font-[700] text-white sm:text-xl">
                    RevoU
                  </h4>

                  <p className="mt-1 font-outfit text-sm font-[500] text-white sm:text-base">
                    Full Stack Software Engineering Bootcamp
                  </p>

                  <p className="mt-3 max-w-[650px] font-outfit text-sm leading-7 text-[#C6CDD5] text-justify">
                    Gained hands-on experience in frontend development, backend
                    development, RESTful APIs, database management, and building
                    end-to-end full-stack web applications through project-based
                    learning.
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-[#C6CDD5]">
                    <MapPin size={15} className="shrink-0 text-[#4196CE]" />
                    <span className="font-outfit text-xs">
                      Surabaya, Indonesia
                    </span>
                  </div>
                </div>
              </div>

              {/* Universitas Airlangga */}
              <div className="relative grid grid-cols-[20px_minmax(0,1fr)] sm:grid-cols-[15%_minmax(0,1fr)] lg:grid-cols-[25%_minmax(0,1fr)]">
                {/* Timeline Dot */}
                <div className="relative flex justify-end">
                  <div className="z-10 h-3 w-3 shrink-0 translate-x-1/2 rounded-full border-[3px] border-[#4196CE] bg-[#0A1628]" />
                </div>

                {/* Content */}
                <div className="min-w-0 pb-2 pl-5 sm:pl-6">
                  <p className="font-inter text-xs font-[600] uppercase tracking-wide text-[#4196CE]">
                    Sep 2021 – Sep 2025
                  </p>

                  <h4 className="mt-2 font-space-grotesk text-lg font-[700] text-white sm:text-xl">
                    Universitas Airlangga
                  </h4>

                  <p className="mt-2 font-outfit text-sm font-[500] text-white sm:text-base">
                    Bachelor of Engineering in Electrical Engineering
                  </p>

                  <p className="mt-3 max-w-[650px] font-outfit text-sm leading-7 text-[#C6CDD5] text-justify">
                    Specialized in Control Systems, developing a strong
                    foundation in analytical thinking, engineering principles,
                    and systematic problem-solving.
                  </p>

                  <div className="mt-3 flex items-center gap-2 text-[#C6CDD5]">
                    <MapPin size={15} className="shrink-0 text-[#4196CE]" />
                    <span className="font-outfit text-xs">
                      Surabaya, Indonesia
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skills, Tech Stack */}
        <div className="mt-20">
          <div className="mb-10 flex items-center gap-4">
            <h2 className="text-xs font-inter font-[600] uppercase tracking-[0.3em] text-[#4196CE]">
              Skills & Tech Stack
            </h2>

            <div className="h-px flex-1 bg-[#3562A2]/60" />
          </div>

          <div className="w-full">
            {/* LEFT: My Skills and Tech Stack */}
            <div className="grid min-w-0 content-start items-start gap-x-6 gap-y-6 sm:grid-cols-2 lg:grid-cols-3">
              <InfoList
                title="Programming Languages"
                items={languages}
                icon={<Code2 size={20} />}
                className="flex justify-center"
              />

              <InfoList
                title="Frontend Development"
                items={frontend}
                icon={<Layers3 size={20} />}
                className="flex justify-center"
              />

              <InfoList
                title="Backend Development"
                items={backend}
                icon={<Wrench size={20} />}
                className="flex justify-center"
              />

              <InfoList
                title="Development Tools"
                items={developmentTools}
                icon={<Wrench size={20} />}
                className="flex justify-center"
              />

              <InfoList
                title="Cloud Server / Infrastructure"
                items={cloudServer}
                icon={<Wrench size={20} />}
                className="flex justify-center"
              />

              <InfoList
                title="Version Control"
                items={versionControl}
                icon={<Wrench size={20} />}
                className="flex justify-center"
              />
            </div>
          </div>

          {/* Electrical Engineering Tools */}
          <div className="mt-6 w-full min-w-0 rounded-xl border border-[#3562A2] bg-[#10253D]/40 p-4 sm:p-5 lg:p-7">
            {/* Header */}
            <div className="mb-5 flex items-center justify-center gap-3">
              <Zap size={20} className="text-[#4196CE]" />

              <h3 className="font-space-grotesk text-sm font-[600] uppercase text-white">
                Electrical Engineering Tools
              </h3>
            </div>

            {/* Divider */}
            <div className="mb-6 h-px w-full bg-[#3562A2]" />

            {/* Responsive Electrical Tools Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3">
              {electricalTools.map((tool) => {
                return (
                  <div
                    key={tool.name}
                    className="group flex min-w-0 items-center justify-center rounded-lg border border-[#3562A2]/30 bg-[#152D47]/70 px-3 py-3 transition-all duration-300 hover:border-[#4196CE]/60 hover:bg-[#1B3856]"
                  >
                    {/* Centered group with left-aligned content */}
                    <div className="flex w-full max-w-[170px] items-center gap-3">
                      {/* Downloaded Logo */}
                      <div className="flex shrink-0 items-center justify-center overflow-hidden rounded-lg p-1 bg-[#ffffff]">
                        <Image
                          src={tool.image}
                          alt={`${tool.name} logo`}
                          width={30}
                          height={30}
                          className="h-full w-full object-contain"
                        />
                      </div>

                      {/* Tool Name */}
                      <span className="min-w-0 text-left font-outfit text-sm font-[500] leading-snug text-[#C6CDD5] transition-colors group-hover:text-white">
                        {tool.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Soft Skills */}
          <div className="mt-6 w-full min-w-0 rounded-xl border border-[#3562A2] bg-[#10253D]/40 p-4 sm:p-5 lg:p-7">
            {/* Header */}
            <div className="mb-5 flex items-center justify-center gap-3">
              <Brain size={20} className="text-[#4196CE]" />

              <h3 className="font-space-grotesk text-sm font-[600] uppercase text-white">
                Soft Skills
              </h3>
            </div>

            {/* Divider */}
            <div className="mb-6 h-px w-full bg-[#3562A2]" />

            {/* Responsive Soft Skills Grid */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
              {[
                { name: "Teamwork", icon: Users },
                { name: "Problem Solving", icon: Puzzle },
                { name: "Analytical Thinking", icon: BrainCircuit },
                { name: "Fast Learning", icon: BookOpen },
                { name: "Time Management", icon: Clock3 },
              ].map((skill) => {
                const SkillIcon = skill.icon;

                return (
                  <div
                    key={skill.name}
                    className="group flex min-w-0 items-center justify-center rounded-lg border border-[#3562A2]/30 bg-[#152D47]/70 px-3 py-3 transition-all duration-300 hover:border-[#4196CE]/60 hover:bg-[#1B3856]"
                  >
                    {/* Centered group with left-aligned content */}
                    <div className="flex w-full max-w-[170px] items-center gap-3">
                      {/* Icon */}
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#4196CE]/10">
                        <SkillIcon size={20} className="text-[#4196CE]" />
                      </div>

                      {/* Skill Name */}
                      <span className="min-w-0 text-left font-outfit text-sm font-[500] leading-snug text-[#C6CDD5] transition-colors group-hover:text-white">
                        {skill.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
