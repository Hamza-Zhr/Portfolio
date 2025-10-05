
import { Briefcase } from "lucide-react";
import { motion } from "framer-motion";

const experiences = [
  {
    title: "Développeur Fullstack",
    company: "- ONCF (Service Digitaux)",
    period: " fév. 2025 – juil. 2025, Rabat",
    description: " Développement d’une application web interne de gestion des risques, conçue pour le Service de gestion des risques Ventes Voyageurs, afin de faciliter le suivi, l’évaluation et la cartographie des risques.",
    details: [
      "Analyse des besoins métier et rédaction des spécifications fonctionnelles.",
      "Développement full-stack en Spring Boot (backend), Angular (frontend) et PostgreSQL (base de données).",
      "Implémentation des principales fonctionnalités de l’application.",
      "Réalisation de tests unitaires, de tests fonctionnels ainsi que de la documentation technique",
      "Collaboration en équipe Agile."
    ],
  },
  {
    title: "Projet IoT – Véhicule intelligent autonome",
    company: "- FS Tétouan",
    period: "Mars 2025 – Juin 2025",
    description: "Développement d’un véhicule intelligent capable de détecter automatiquement les obstacles grâce à des capteurs à ultrasons et d’envoyer sa position géographique en temps réel via un bot Telegram. Ce projet combine électronique embarquée, programmation de microcontrôleurs et communication réseau, illustrant l’intégration entre IoT et automatisation.",
    details: [

    ],
  },
  {
    title: "Designer UI/UX ",
    company: "- Freelance",
    period: "2023 - 2025",
    description: "En tant que Designer UI/UX freelance, je conçois des interfaces web et mobiles esthétiques, intuitives et centrées sur l'utilisateur. Je prends en charge l'ensemble du processus de design, de l'analyse des besoins à la création de prototypes haute-fidélité.",
    details: [
      
    ],
  },
];

export const ExperienceSection = () => {
  return (
    <section id="experience" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto ">
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          Expériences <span className="text-primary">Professionnelles</span>
        </h2>

        <div className="relative">
          {/* Ligne verticale centrale */}
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-primary/50" />

          <div className="space-y-16">
            {experiences.map((exp, index) => (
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
                <Briefcase className="w-4 h-4 text-white" />
                </div>

                <div className="bg-card p-6 rounded-lg shadow-md hover:shadow-lg hover:-translate-y-1 transition-transform duration-300">
                  <h3 className="text-xl font-semibold text-center">
                    {exp.title} <span className="text-primary">{exp.company}</span>
                    </h3>
                  <p className="text-sm text-muted-foreground text-center mt-1">{exp.period}</p>
                  <p className="text-lg text-muted-foreground mt-2">{exp.description}</p>
                  <ul className="text-lg list-disc list-outside pl-5 space-y-1 text-muted-foreground mt-2">
                  {exp.details.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
