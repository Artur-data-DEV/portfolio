"use client";

import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { Moon, Sun, Mail, Phone, MapPin, Linkedin, Globe } from "lucide-react";

export default function ResumePage() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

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
                  <h1 className="text-[#2E2E48] dark:text-white font-semibold text-sm font-outfit leading-5">
                    Artur Campos
                  </h1>
                  <p className="text-[#79819A] text-xs font-dm_sans leading-4">Fullstack Developer</p>
                </div>
              </div>

              {/* Contact */}
              <div className="flex flex-col gap-4 w-full">
                <h3 className="text-[#2E2E48] dark:text-white font-medium text-xs font-outfit uppercase tracking-wide">
                  Contact
                </h3>
                <div className="flex flex-col gap-3">
                  {[
                    { icon: Mail, label: "EMAIL", value: "arturcamposba99@gmail.com" },
                    { icon: Phone, label: "PHONE", value: "+55 (61) 98140-6734" },
                    { icon: MapPin, label: "ADDRESS", value: "Brasília, Brasil" },
                    { icon: Linkedin, label: "LINKEDIN", value: "in/artur-campos" },
                    { icon: Globe, label: "WEBSITE", value: "tinyurl.com/3fhuwdes" },
                  ].map((item) => (
                    <div key={item.label} className="flex items-start gap-2">
                      <div className="w-4 h-4 bg-[#E2E6EE] rounded-full flex items-center justify-center mt-0.5">
                        <item.icon className="w-2 h-2 text-[#79819A]" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-[#79819A] text-[6px] font-dm_sans uppercase tracking-wide mb-0.5">
                          {item.label}
                        </span>
                        <span className="text-[#2E2E48] dark:text-white text-[7px] font-dm_sans leading-3">
                          {item.value}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Skills, Languages, etc... */}
              {/* O resto do conteúdo segue a mesma estrutura, só trocando font-["DM_Sans"] → font-dm_sans, font-["Outfit"] → font-outfit */}
            </div>
          </aside>

          <main className="flex-1 h-full overflow-y-auto">
            {/* Conteúdo do main */}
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
  );
}
