import ProjectCard from "./ProjectCard";


const moreProjects = [
  {
    title: "Figma Land",
    description: "Landing page inspirada en Figma.",
    image: "/projects/figma.png",
    techIcons: ["/icons/next.svg", "/icons/tailwind.svg"],
    link: "https://figma-land-demo.vercel.app",
  },{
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
  },{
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
  },{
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
  },{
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
  }
];

export default function MoreProjects() {
  return (
    <section className="w-full py-20 px-4 sm:px-8 md:px-16 lg:px-32 flex flex-col items-center gap-10">
      <h2 className="text-white text-4xl font-bold">Más Proyectos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {moreProjects.map((project, i) => (
          <ProjectCard key={i} {...project} />
        ))}
      </div>
    </section>
  );
}