/* eslint-disable react/no-unescaped-entities */
import Link from "next/link";
import { SiNextdotjs } from "react-icons/si";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="h-fit w-full bg-background border-t border-border py-2 ">
      <div className="flex flex-col items-center justify-center gap-1">
        <p className="text-center text-xs text-muted-foreground">
          © {currentYear} Artur Campos. Todos os direitos reservados.
        </p>
        <Link
          href="https://nextjs.org/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-muted-foreground transition-colors duration-200 hover:text-foreground"
        >
          <SiNextdotjs size={12} />
        </Link>
      </div>
    </footer>
  );
};

export default Footer;
