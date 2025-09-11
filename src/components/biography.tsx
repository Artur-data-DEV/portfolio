import Image from "next/image";
import Signature from "@/components/animated/animated-signature";
import { Utensils, Puzzle, Server, Terminal, Video, Code } from "lucide-react";
import BiographyItem from "@/components/biographyItem";
import { calcularIdade } from "@/lib/utils";
const Biography = () => {
  return (
    <div className="flex flex-col justify-center gap-5">
      <div className="flex gap-5">
        <Image
          src={"/profile.png"}
          alt="profile"
          fetchPriority="high"
          width={112}
          height={112}
          className="h-28 w-28 rounded-full object-cover ring-2 ring-border"
        />
        <h1 className="self-center text-2xl font-bold text-foreground">BIOGRAFIA</h1>
      </div>
      <div className="flex flex-col gap-5 px-1 text-lg text-foreground/90">
        <BiographyItem
          icon={<Utensils className="h-7 w-7 text-primary" />}
          delay={5000}
          text={`Natural de Brasília, tenho ${calcularIdade(new Date("1999-09-29"))} anos e minha paixão pela tecnologia e pelo desenvolvimento de software me instigaram a me tornar um mestre na arte da programação!`}
          reverse={true}
        />
        <BiographyItem
          icon={<Puzzle className="h-7 w-7 text-primary" />}
          delay={3500}
          text="Desde cedo, eu já demonstrava interesse genuíno em explorar o mundo da programação, alimentado pela curiosidade e determinação de aprender coisas novas e a inovar a partir delas."
        />
        <BiographyItem
          icon={<Server className="h-7 w-7 text-primary" />}
          delay={5000}
          text="Com uma formação sólida desenvolvimento de sistemas, me especializei no desenvolvimento de aplicativos web utilizando as tecnologias React e Node."
          reverse={true}
        />
        <BiographyItem
          icon={<Terminal className="h-7 w-7 text-primary" />}
          delay={5000}
          text="Creio que minha expertise em ambas as áreas me tornaram um profissional altamente qualificado, capaz de criar interfaces de usuário dinâmicas e eficientes, além de implementar servidores robustos e escaláveis."
        />
        <BiographyItem
          icon={<Video className="h-7 w-7 text-primary" />}
          delay={5000}
          text="Em minha jornada profissional, trabalhei em uma variedade de projetos desafiadores, onde pude aplicar meu conhecimento para criar soluções inovadoras e eficazes pra diversas empresas. Focado nos resultados e na capacidade de resolver problemas rapidamente, logo me tornei um atrativo para equipes de desenvolvimento ágeis."
          reverse={true}
        />
        <BiographyItem
          icon={<Code className="h-7 w-7 text-primary" />}
          delay={3500}
          text="Além de ser minha profissão, sou entusiasta da comunidade de tecnologia, participando ativamente de eventos, meetups e contribuindo para projetos de código aberto, sou conhecido por compartilhar conhecimento e colaborar com outros profissionais de TI. Estou sempre em busca de novos desafios e oportunidades de crescimento, enquanto continuo a aprimorar e expandir meu conhecimento em tecnologias emergentes."
        />
      </div>
      <span className="-mt-2 mb-5 px-5 text-sm italic text-muted-foreground">
        - Desenvolvendo soluções que transcendem o código, moldando o futuro
        através da inovação.
      </span>
      <div className="-mt-12 mr-24 h-24 w-40 self-end">
        <div className="h-full w-full">
          <Signature />
        </div>
      </div>
    </div>
  );
};

export default Biography;
