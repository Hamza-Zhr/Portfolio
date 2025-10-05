
import { GraduationCap } from "lucide-react";
import { motion } from "framer-motion";

const formations = [
  {
    formation: " Master Qualité du Logiciel",
    ecole: "Université Abdelmalek Essaadi, Faculté des sciences, Tétouan",
    period: " 2023 –  2025",
  },
  {
    formation: "Licence en Sciences Mathématiques et Informatique",
    ecole: "Université Abdelmalek Essaadi, Faculté des sciences, Tétouan",
    period: "2020 - 2023",
  },
  {
    formation: "Baccalauréat En Sciences Mathématiques",
    ecole: "Lycée MOHAMED VI , Martil",
    period: "2020",
  },
];



export const EducationSection = ()=> {
    return (
        <section id="education" className="py-24 px-4 bg-secondary/30">
            <div className="container mx-auto ">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          Parcours <span className="text-primary">Académique</span>
        </h2>

        <div className="relative">
          {/* Ligne verticale centrale */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/50" />

          <div className="space-y-16">
            {formations.map((formation, index) => (
              <motion.div
                key={index}
                className={`relative w-1/2 px-6 ${index % 2 === 0 ? "ml-auto text-left pl-4 " : "mr-auto text-left pl-4"}`}
                initial={{ opacity: 0, x: index % 2 === 0 ? 100 : -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: index * 0.2 }} // <-- delay pour chaque carte
                >
                {/* Point rond sur la ligne */}
                <div
                className={`absolute top-1/2 transform -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center shadow-md
                    ${index % 2 === 0 
                    ? "left-0 -translate-x-1/2 bg-primary"   // Carte à gauche → icône à droite
                    : "right-0 translate-x-1/2 bg-primary"}  // Carte à droite → icône à gauche
                `}
                >
                <GraduationCap className="w-5 h-5 text-white" />
                </div>

                <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-xl font-semibold text-center">
                    {formation.formation} 
                    </h3>
                  <p className="text-sm text-muted-foreground text-center mt-1"><span className="text-primary">{formation.ecole}</span> // {formation.period}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
        
        </section>
    )
}