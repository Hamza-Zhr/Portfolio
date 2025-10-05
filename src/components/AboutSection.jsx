
import { Briefcase, Code, User } from "lucide-react";

export const AboutSection = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          About <span className="text-primary"> Me</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionné par le <span className="text-primary">Développement Web</span> 
            </h3>

            <p className="text-lg text-muted-foreground text-left">
              Titulaire d’un Master en Qualité du Logiciel, 
              j’ai développé une expertise solide en développement fullstack, 
              tout en renforçant mes compétences en tests logiciels et en design UI/UX. 
              Cette combinaison me permet de concevoir des applications fiables, 
              performantes et esthétiques, en veillant aussi bien à la qualité technique 
              qu’à l’expérience utilisateur.
            </p>

            <p className="text-lg text-muted-foreground text-left">
              Mon approche repose sur la qualité du code, la collaboration 
              et l’attention portée à l’expérience utilisateur. J’aime transformer 
              des idées en projets concrets et utiles, tout en veillant à offrir 
              des interfaces fluides et des fonctionnalités robustes. Mon objectif est de contribuer
               à des projets qui ont un réel impact, en alliant créativité, rigueur et efficacité.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button">
                {" "}
                Contactez-moi
              </a>

              <button
              onClick={()=>window.open("public/CV/Hamza Zouhri CV.pdf")}
                className="px-6 py-2 rounded-full border border-primary text-primary hover:bg-primary/10 transition-colors duration-300 cursor-pointer"
              >
                Download CV
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg"> Développement Web</h4>
                  <p className="text-muted-foreground">
                    Conception et développement de sites web et d’applications responsives
                     avec des frameworks modernes, alliant performance et expérience utilisateur optimale.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 w-6 text-primary" />
                </div>

                <div className="text-left">
                  <h4 className="font-semibold text-lg">Test Logiciel</h4>
                  <p className="text-muted-foreground">
                    Solides compétences en test logiciel, garantissant la qualité, 
                    la fiabilité et la performance des applications à travers des méthodes manuelles et automatisées.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 w-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">UI/UX Design</h4>
                  <p className="text-muted-foreground">
                    Concevoir des interfaces utilisateur intuitives et des expériences utilisateurs fluides.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};