import { Link } from "react-router";
import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "YouTube",
    description: "Youtube clone using Rapid API - demo.",
    image: "/projects/youtube.png",
    techIcons: ["/icons/react.svg", "/icons/typescript.svg", "/icons/api.svg"],
  },
  {
    title: "Taskify",
    description: "Gestor de tareas para equipos.",
    image: "/projects/taskify.png",
    techIcons: ["/icons/react.svg", "/icons/typescript.svg"],
    link: "https://taskify-demo.netlify.app",
  },

  {
    title: "Chatiko",
    description: "Realtime chat app.",
    image: "/projects/chatiko.png",
    techIcons: [
      "/icons/react.svg",
      "/icons/typescript.svg",
      "/icons/socket.svg",
    ],
  },
];
export default function ProjectsSection() {
  return (
    <section className="w-full py-20 px-4 sm:px-8 md:px-16 lg:px-32 flex flex-col items-center gap-10">
      <h2 className="text-white text-4xl font-bold">Mis Proyectos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {projects.map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
      <Link
        to="/masproyectos"
        className="bg-[#2CB67D] text-black font-bold px-6 py-3 rounded-full hover:bg-[#249b65] transition"
      >
        Ver más
      </Link>
    </section>
  );
}
