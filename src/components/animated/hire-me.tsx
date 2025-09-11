import Image from "next/image";
import Link from "next/link";

const HireMe = () => {
  return (
    <div className="fixed bottom-4 left-1 z-30 flex items-center justify-center overflow-hidden opacity-60 lg:left-0">
      <div className="relative flex h-auto w-28 items-center justify-center hover:text-primary-foreground lg:w-32">
        <Image
          src="/fullstack.svg" // vem da pasta /public
          alt="Fullstack"
          width={120}
          height={120}
          className="animate-spin fill-slate-600"
          style={{ animationDuration: "20s" }}
        />
        <span className="text-brand hover:text-brand-foreground">
          <Link
            href="mailto:arturcamposba99@gmail.com"
            className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-solid border-brand bg-brand-foreground text-xs font-semibold text-brand shadow-md hover:bg-brand hover:text-brand-foreground"
          >
            Contratar
          </Link>
        </span>
      </div>
    </div>
  );
};

export default HireMe;
