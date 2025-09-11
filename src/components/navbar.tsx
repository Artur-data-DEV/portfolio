"use client";
import { useEffect, useRef, useState } from "react";
import CustomLink from "./custom-link";
import Logo from "./logo";
import {
  FaGithub,
  FaInstagram,
  FaLinkedin,
  FaWhatsapp,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { motion } from "framer-motion";
import ThemeSwitcher from "./theme-switcher";

const variants = {
  open: { opacity: 1, x: 0 },
  closed: { opacity: 0, x: "-100%" },
};

const navList = {
  visible: {
    opacity: 1,
    transition: { delayChildren: 0.2, staggerChildren: 0.07 },
  },
  hidden: {
    opacity: 0,
    transition: { staggerChildren: 0.05, staggerDirection: -1 },
  },
};

const navItem = {
  visible: {
    y: 0,
    opacity: 1,
    transition: { y: { stiffness: 1000, velocity: -100 } },
  },
  hidden: {
    y: 50,
    opacity: 0,
    transition: { y: { stiffness: 1000, velocity: -100 } },
  },
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [shrink, setShrink] = useState(false);
  const navRef = useRef<HTMLElement | null>(null);

  // Fecha menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside as EventListener);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside as EventListener,
      );
  }, []);

  // Detecta scroll para encolher header — usa requestAnimationFrame p/ performance
  useEffect(() => {
    let rafId = 0;
    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        setShrink(window.scrollY > 40);
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    // inicializa estado caso esteja já rolado
    setShrink(window.scrollY > 40);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  const toggleNavbar = () => setIsOpen(!isOpen);

  const navLinks = [
    { href: "/", title: "Home" },
    { href: "/about/", title: "Sobre" },
    { href: "/projects/", title: "Projetos" },
    { href: "/contact/", title: "Contato" },
    { href: "/resume/", title: "Currículo" },
  ];

  const socialLinks = [
    { href: "https://www.instagram.com", icon: <FaInstagram size={24} /> },
    { href: "https://www.github.com/Artur-data-DEV", icon: <FaGithub size={24} /> },
    { href: "https://www.linkedin.com/in/artur-campos-09243b303/", icon: <FaLinkedin size={24} /> },
    { href: "https://wa.me//556192835145?text=Vamos%20falar%20de%20codigo%20👨🏽‍💻", icon: <FaWhatsapp size={24} /> },
  ];

  return (
    <header
      className="sticky top-0 z-40 w-full border-b border-border bg-background/95 text-foreground backdrop-blur supports-[backdrop-filter]:bg-background/80"
      /* note: removed direct h- classes — we only change padding inside */
    >
      {/* aqui alteramos somente o padding vertical (py) — efeito de encolher visualmente */}
      <div
        className={`mx-auto w-screen max-w-screen-2xl px-4 transition-all duration-200 font-medium ${
          shrink ? "py-1" : "py-3"
        }`}
      >
        <div className="flex w-full items-center justify-between">
          <nav className="mx-3 hidden space-x-1 sm:flex sm:space-x-3 ">
            {navLinks.map((link) => (
              <CustomLink
                key={link.href}
                href={link.href}
                title={link.title}
                className="text-primary!"
              />
            ))}
          </nav>

          {/* Mantive exatamente a sua estrutura original do Logo (não uso motion aqui) */}
          <div className="absolute left-1/2 top-1 z-30 -translate-x-1/2 transform items-center justify-center space-x-3 self-center sm:static sm:-ml-10 sm:translate-x-0 md:mr-16">
            <Logo />
          </div>

          <div className="flex items-center space-x-6 ">
            <div className="flex space-x-3">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="z-30 text-muted-foreground hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 rounded-full transition-colors"
                  aria-label={link.href}
                >
                  {link.icon}
                </motion.a>
              ))}
            </div>
            <ThemeSwitcher className="hidden pr-2 sm:flex" />
          </div>

          <motion.button
            className="pr-2 sm:hidden hover:text-primary focus:outline-none focus-visible:ring-2 focus-visible:ring-ring/60 rounded"
            onClick={toggleNavbar}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          >
            {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
          </motion.button>
        </div>

        {isOpen && (
          <motion.nav
            ref={navRef}
            className="fixed bottom-0 left-0 top-0 z-50 h-screen w-64 rounded-r-lg border-r border-border bg-background p-4 md:hidden shadow-lg"
            animate={"open"}
            variants={variants}
            initial={"closed"}
            exit={"closed"}
          >
            <motion.ul
              className="flex flex-col space-x-4"
              initial={"hidden"}
              animate="visible"
              variants={navList}
            >
              <h2 className="self-center text-sm text-muted-foreground">Menu</h2>
              {navLinks.map((link) => (
                <motion.li
                  key={link.title}
                  variants={navItem}
                  className="w-fit py-1"
                  onClick={() => setIsOpen(false)}
                >
                  <CustomLink
                    key={link.href}
                    href={link.href}
                    title={link.title}
                  />
                </motion.li>
              ))}
              <ThemeSwitcher />
            </motion.ul>
          </motion.nav>
        )}
      </div>
    </header>
  );
};

export default Navbar;
