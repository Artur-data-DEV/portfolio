"use client"

import { useTheme } from "next-themes"
import { Button } from "@/components/ui/button"
import { Moon, Sun, Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react"

export default function ResumePage() {
  const { theme, setTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark")
  }

  return (
    <div className={`min-h-screen transition-colors duration-300 ${theme === "dark" ? "dark bg-slate-900" : "bg-white"}`}>
      <div className="flex justify-center items-start min-h-screen p-8">
        <div className="w-[594px] h-[842px] bg-white dark:bg-slate-900 shadow-2xl flex flex-row relative overflow-hidden">
          <aside className="w-[176px] h-full bg-[#F7F9FC] dark:bg-slate-800 relative">
            <div className="flex flex-col items-start p-6 gap-4 h-full">
              <div className="flex flex-col items-start gap-3 w-full">
                <div className="w-12 h-12 bg-[#2E2E48] rounded-full flex items-center justify-center text-white font-medium text-lg shadow-md">
                  AC
                </div>
                <div className="flex flex-col gap-1">
                  <h1 className="text-[#2E2E48] dark:text-white font-semibold text-sm leading-5 font-["Outfit"]">
                    Artur Campos
                  </h1>
                  <p className="text-[#79819A] text-xs font-["DM_Sans"] leading-4">Fullstack Developer</p>
                </div>
              </div>

              <div className="flex flex-col gap-4 w-full">
                <h3 className="text-[#2E2E48] dark:text-white font-medium text-xs font-["Outfit"] uppercase tracking-wide">
                  Contact
                </h3>
                <div className="flex flex-col gap-3">
                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-[#E2E6EE] rounded-full flex items-center justify-center mt-0.5">
                      <Mail className="w-2 h-2 text-[#79819A]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#79819A] text-[6px] font-["DM_Sans"] uppercase tracking-wide mb-0.5">
                        EMAIL
                      </span>
                      <span className="text-[#2E2E48] dark:text-white text-[7px] font-["DM_Sans"] leading-3">
                        arturcamposba99@gmail.com
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-[#E2E6EE] rounded-full flex items-center justify-center mt-0.5">
                      <Phone className="w-2 h-2 text-[#79819A]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#79819A] text-[6px] font-["DM_Sans"] uppercase tracking-wide mb-0.5">
                        PHONE
                      </span>
                      <span className="text-[#2E2E48] dark:text-white text-[7px] font-["DM_Sans"]">+55 (61) 98140-6734</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-[#E2E6EE] rounded-full flex items-center justify-center mt-0.5">
                      <MapPin className="w-2 h-2 text-[#79819A]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#79819A] text-[6px] font-["DM_Sans"] uppercase tracking-wide mb-0.5">
                        ADDRESS
                      </span>
                      <span className="text-[#2E2E48] dark:text-white text-[7px] font-["DM_Sans"]">
                        Brasília, Brasil
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-[#E2E6EE] rounded-full flex items-center justify-center mt-0.5">
                      <Linkedin className="w-2 h-2 text-[#79819A]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#79819A] text-[6px] font-["DM_Sans"] uppercase tracking-wide mb-0.5">
                        LINKEDIN
                      </span>
                      <span className="text-[#2E2E48] dark:text-white text-[7px] font-["DM_Sans"]">
                        in/artur-campos
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <div className="w-4 h-4 bg-[#E2E6EE] rounded-full flex items-center justify-center mt-0.5">
                      <Globe className="w-2 h-2 text-[#79819A]" />
                    </div>
                    <div className="flex flex-col">
                      <span className="text-[#79819A] text-[6px] font-["DM_Sans"] uppercase tracking-wide mb-0.5">
                        WEBSITE
                      </span>
                      <span className="text-[#2E2E48] dark:text-white text-[7px] font-["DM_Sans"]">
                        tinyurl.com/3fhuwdes
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <h3 className="text-[#2E2E48] dark:text-white font-medium text-xs font-["Outfit"] uppercase tracking-wide">
                  Skills
                </h3>
                <div className="flex flex-col gap-3">
                  <div>
                    <h4 className="text-[#2E2E48] dark:text-white text-[8px] font-["DM_Sans"] font-medium mb-1">
                      Development
                    </h4>
                    <div className="flex flex-col gap-1">
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">JavaScript (Expert)</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">TypeScript</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">React.js</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">Node.js</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">Next.js</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">Python</div>
                    </div>
                  </div>
                  <div>
                    <h4 className="text-[#2E2E48] dark:text-white text-[8px] font-["DM_Sans"] font-medium mb-1">
                      DevOps
                    </h4>
                    <div className="flex flex-col gap-1">
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">CI/CD</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">Docker</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">Kubernetes</div>
                      <div className="text-[7px] text-[#79819A] font-["DM_Sans"]">AWS</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3 w-full">
                <h3 className="text-[#2E2E48] dark:text-white font-medium text-xs font-["Outfit"] uppercase tracking-wide">
                  Languages
                </h3>
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between items-center">
                    <span className="text-[7px] text-[#2E2E48] dark:text-white font-["DM_Sans"]">Portuguese</span>
                    <span className="text-[6px] text-[#79819A] font-["DM_Sans"]">Native</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[7px] text-[#2E2E48] dark:text-white font-["DM_Sans"]">English</span>
                    <span className="text-[6px] text-[#79819A] font-["DM_Sans"]">Advanced</span>
                  </div>
                </div>
              </div>
            </div>
          </aside>

          <main className="flex-1 h-full overflow-y-auto">
            <div className="p-6 space-y-6">
              <section>
                <h2 className="text-[#2E2E48] dark:text-white font-medium text-sm font-["Outfit"] mb-4 uppercase tracking-wide">
                  Summary
                </h2>
                <p className="text-[#79819A] text-[8px] leading-[11px] font-["DM_Sans"]">
                  Fullstack Developer passionate about delivering scalable and efficient solutions. Strong foundation in
                  React, TypeScript, Node.js, and NestJS with expertise in DevOps, CI/CD, and automation using Python
                  and Shell Script. Looking for challenging global opportunities where I can grow, solve real-world
                  problems, and contribute to meaningful, high-impact projects!
                </p>
              </section>

              <section>
                <h2 className="text-[#2E2E48] dark:text-white font-medium text-sm font-["Outfit"] mb-4 uppercase tracking-wide">
                  Experience
                </h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-white border-2 border-[#5531A7] rounded-full flex items-center justify-center shadow-sm">
                        <div className="w-1.5 h-1.5 bg-[#5531A7] rounded-full"></div>
                      </div>
                      <div className="w-0.5 h-24 bg-[#E2E6EE] mt-1"></div>
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="text-[#2E2E48] dark:text-white font-semibold text-[9px] font-["DM_Sans"] mb-0.5">
                            Data Automation Analyst
                          </h3>
                          <div className="flex items-center gap-1 mb-1">
                            <span className="text-[#5531A7] text-[7px] font-["DM_Sans"] font-medium">Global Hitss</span>
                            <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">• Brasília, DF</span>
                          </div>
                        </div>
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"] bg-[#F7F9FC] px-2 py-0.5 rounded">
                          Apr 2025 - Present
                        </span>
                      </div>
                      <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"]">
                        Responsible for automation and infrastructure/data support in production environments. Developed
                        automation scripts using Python, Shell Script, and BAT for recurring tasks. Integrated with
                        DevOps pipelines, working in CI/CD, version control, and testing environments.
                      </p>
                    </div>
                  </div>

                  {/* Previous Position */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-[#E2E6EE] rounded-full"></div>
                      <div className="w-0.5 h-20 bg-[#E2E6EE] mt-1"></div>
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"]">
                          Data Monitoring Analyst
                        </h3>
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">Jun 2024 - Apr 2025</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        <MapPin className="w-2 h-2 text-[#79819A]" />
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">Global Hitss - Brasília, DF</span>
                      </div>
                      <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"]">
                        Monitoring and reporting systems, providing continuous feedback and support for ongoing changes.
                        Experienced in maintaining end-user training modules.
                      </p>
                    </div>
                  </div>

                  {/* Algar Telecom */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-[#E2E6EE] rounded-full"></div>
                      <div className="w-0.5 h-20 bg-[#E2E6EE] mt-1"></div>
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"]">
                          Full Stack Developer
                        </h3>
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">Jun 2022 - Apr 2023</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        <MapPin className="w-2 h-2 text-[#79819A]" />
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">Algar Telecom - Remote</span>
                      </div>
                      <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"]">
                        Frontend Development Specialist specializing in Gatsby and React. Engaged in redesign of
                        multiple pages focusing on enhancing user experience.
                      </p>
                    </div>
                  </div>

                  {/* BRB */}
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-[#E2E6EE] rounded-full"></div>
                      <div className="w-0.5 h-20 bg-[#E2E6EE] mt-1"></div>
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"]">
                          Information Security Analyst
                        </h3>
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">Mar 2022 - Jun 2022</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        <MapPin className="w-2 h-2 text-[#79819A]" />
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">BRB Banco - Brasília, DF</span>
                      </div>
                      <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"]">
                        Development of solutions for replacing outdated software with modern languages, React, and
                        internal authentication with LDAP.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-[#2E2E48] dark:text-white font-medium text-sm font-["Outfit"] mb-4 uppercase tracking-wide">
                  Latest Projects
                </h2>
                <div className="space-y-3">
                  <div>
                    <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"] mb-1">
                      Enterprise Data Pipeline
                    </h3>
                    <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"] mb-1">
                      Automated data processing system with Python and Shell Script for production environments.
                      Designed and implemented robust data pipelines, ensuring data integrity and efficient flow.
                      Developed and maintained ETL processes, integrating various data sources and destinations.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"] mb-1">
                      Real-time Monitoring Dashboard
                    </h3>
                    <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"] mb-1">
                      Developed a real-time monitoring dashboard using React and Node.js to visualize system
                      performance and health metrics. Implemented WebSocket for live data updates and interactive
                      charts for data representation.
                    </p>
                  </div>
                  <div>
                    <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"] mb-1">
                      E-commerce Platform
                    </h3>
                    <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"] mb-1">
                      Contributed to the development of a full-stack e-commerce platform using Next.js, NestJS, and
                      MongoDB. Implemented user authentication, product catalog, shopping cart, and payment gateway
                      integrations.
                    </p>
                  </div>
                </div>
              </section>

              <section>
                <h2 className="text-[#2E2E48] dark:text-white font-medium text-sm font-["Outfit"] mb-4 uppercase tracking-wide">
                  Education
                </h2>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-4 h-4 bg-white border-2 border-[#5531A7] rounded-full flex items-center justify-center shadow-sm">
                        <div className="w-1.5 h-1.5 bg-[#5531A7] rounded-full"></div>
                      </div>
                      <div className="w-0.5 h-12 bg-[#E2E6EE] mt-1"></div>
                    </div>
                    <div className="flex-1 pb-6">
                      <div className="flex items-center justify-between mb-1">
                        <h3 className="text-[#2E2E48] dark:text-white font-medium text-[8px] font-["DM_Sans"]">
                          Bachelor of Computer Science
                        </h3>
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">2020 - 2024</span>
                      </div>
                      <div className="flex items-center gap-1 mb-2">
                        <MapPin className="w-2 h-2 text-[#79819A]" />
                        <span className="text-[#79819A] text-[6px] font-["DM_Sans"]">University of Brasília (UnB)</span>
                      </div>
                      <p className="text-[#79819A] text-[7px] leading-[9px] font-["DM_Sans"]">
                        Relevant coursework: Data Structures, Algorithms, Object-Oriented Programming, Database Systems,
                        Operating Systems, Computer Networks, Software Engineering.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </main>

          <Button
            onClick={toggleTheme}
            className="absolute top-4 right-4 p-2 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
          >
            {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </Button>
        </div>
      </div>
    </div>
  )
}

