
import { ArrowRight, ExternalLink, Github } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "Digital Banking",
    description: "Développement d’une application bancaire en ligne complète permettant la gestion des comptes utilisateurs, la consultation du solde en temps réel et l’accès à l’historique détaillé des transactions. L’application intègre également des fonctionnalités d’opérations sécurisées (virements, dépôts) avec un système d’authentification robuste et des mécanismes de chiffrement pour garantir la confidentialité et la sécurité des données sensibles. Ce projet met l’accent sur la performance, la fiabilité et l’expérience utilisateur grâce à une interface intuitive et réactive.",
    image: "/projects/Banking.png",
    tags: ["Spring Boot", "Angular", "Bootstrap", "Angular Material", "MySQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/Hamza-Zhr/Digital-Banking",
  },
  {
    id: 2,
    title: "Application web de gestion d’un centre de formation",
    description:
      "Développement d’une application web destinée à la gestion complète d’un centre de formation, intégrant la création et le suivi des programmes de formation, l’administration des formateurs et des inscriptions des participants, ainsi que la planification des sessions. L’application permet également de gérer les coûts et le budget liés aux activités, tout en offrant un module d’évaluation de la qualité des formations à travers des questionnaires de satisfaction et des rapports d’analyse. Cette solution vise à centraliser les informations, automatiser les processus et améliorer l’efficacité globale du centre.",
    image: "/projects/accueil.png",
    tags: ["Spring Boot", "Angular", "TailwindCSS", "MySQL"],
    demoUrl: "#",
    githubUrl: "https://github.com/Hamza-Zhr/Gestion-d-un-centre-de-formation-",
  },
  {
    id: 3,
    title: "Système de traitement distribué des Taches",
    description:
      "Le projet propose un système de traitement distribué permettant d’exécuter efficacement des opérations sur les matrices et le filtrage d’images. Les requêtes sont envoyées à un serveur central, qui répartit les tâches entre plusieurs nœuds de calcul pour assurer un traitement parallèle et optimisé. Une interface utilisateur simple facilite la soumission et le suivi des tâches. Ce projet offre une solution flexible et adaptable pour divers besoins en traitement distribué de données.",
    image: "/projects/matrixLight.png",
    tags: ["Java", "Java Swing", "Sockets", "Rmi", "Flatlaf"],
    demoUrl: "#",
    githubUrl: "https://github.com/Hamza-Zhr/Syst-me-de-traitement-distribu-des-Taches",
  },
  {
    id: 4,
    title: "Chatbot d’Orientation Académique",
    description:
      "Développement d’un chatbot d’orientation académique pour les étudiants de la Faculté des Sciences de Tétouan. L’outil fournit des conseils personnalisés, des informations sur les filières et les conditions d’accès, afin d’aider les étudiants à mieux choisir et planifier leur parcours universitaire.",
    image: "/projects/chat--boot.png",
    tags: ["Python", "Keras", "NumPy", "TensorFlow", "Tkinter"],
    demoUrl: "#",
    githubUrl: "#",
  },
];

export const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          {" "}
          Projets <span className="text-primary"> Réalisés </span>
        </h2>

        <p className="text-lg text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Voici quelques-uns de mes projets récents.Chacun a été développé 
          avec une approche rigoureuse, en mettant l’accent sur la qualité du code,
           la performance et l’optimisation de l’expérience utilisateur. 
           Mon objectif est de créer des solutions fiables, modernes et adaptées 
           aux besoins spécifiques des utilisateurs.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {projects.map((project, key) => (
            <div
              key={key}
              className="group bg-card rounded-lg overflow-hidden shadow-xs card-hover"
            >
              <div className="overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/30 text-secondary-foreground">
                      {tag}
                    </span>
                  ))}
                </div>

                <h3 className="text-xl font-semibold mb-1"> {project.title}</h3>
                <p className="text-left text-muted-foreground text-sm mb-4">
                  {project.description}
                </p>
                <div className="flex justify-between items-center">
                  <div className="flex space-x-3">
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <ExternalLink size={20} />
                    </a>
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      className="text-foreground/80 hover:text-primary transition-colors duration-300"
                    >
                      <Github size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div> 

        <div className="text-center mt-12">
          <a
            className="cosmic-button w-fit flex items-center mx-auto gap-2"
            target="_blank"
            href="https://github.com/Hamza-Zhr"
          >
            Check My Github <ArrowRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
};