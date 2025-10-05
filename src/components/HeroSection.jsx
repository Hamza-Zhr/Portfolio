
import { ArrowDown } from "lucide-react";

export const HeroSection = () => {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center px-4"
    >
      <div className="container max-w-8xl mx-auto grid md:grid-cols-[3fr_2fr] gap-8 items-center z-10">
        {/* Texte à gauche */}
        <div className="space-y-6 text-center md:text-left">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight">
            <span className="opacity-0 animate-fade-in"> Salut, Je suis</span>{" "}
            <span className="text-primary opacity-0 animate-fade-in-delay-1">Hamza</span>{" "}
            <span className="text-gradient ml-2 opacity-0 animate-fade-in-delay-2">ZOUHRI</span>
          </h1>

          {/* Nouvelle ligne "Développeur FullStack" */}
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">
            <span className=" text-primary opacity-0 animate-fade-in-delay-3">Développeur</span>{" "}
            <span className=" opacity-0 animate-fade-in-delay-4">FullStack</span>
          </h2>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto md:mx-0 opacity-0 animate-fade-in-delay-5">
            Je conçois des applications web complètes avec les technologies modernes.
            Spécialisé en développement fullstack, je développe des backends robustes 
            et des interfaces intuitives pour offrir des expériences numériques fluides.
          </p>

          <div className="pt-4 opacity-0 animate-fade-in-delay-6">
            <a href="#projects" className="cosmic-button">
              View My Work
            </a>
          </div>
        </div>

        {/* Photo à droite */}
        <div className="flex justify-center md:justify-end">
          <img
            src="/public/projects/moi.png" // mets ton image dans public/images/moi.jpg
            alt="Hamza Zouhri"
            className="w-64 h-64 md:w-80 md:h-80 object-cover rounded-full shadow-lg border-4 border-primary"
          />
        </div>
      </div>

      {/* Flèche Scroll */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex flex-col items-center animate-bounce">
        <span className="text-sm text-muted-foreground mb-2"> Scroll </span>
        <ArrowDown className="h-5 w-5 text-primary" />
      </div>
    </section>
  );
};
