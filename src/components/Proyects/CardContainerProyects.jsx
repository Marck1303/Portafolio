import CardProyectos from "./CardProyectos";


const projects = [
  {
    title: "YouTube",
    description: "Youtube clone using Rapid API - demo.",
    image: "/projects/youtube.png",
    techIcons: ["/icons/react.svg", "/icons/typescript.svg", "/icons/api.svg"],
  },
  {
    title: "Taskify",
    description: "Task manager to keep track of your goals.",
    image: "/projects/taskify.png",
    techIcons: ["/icons/react.svg", "/icons/typescript.svg", "/icons/firebase.svg"],
  },
  {
    title: "Chatiko",
    description: "Realtime chat app.",
    image: "/projects/chatiko.png",
    techIcons: ["/icons/react.svg", "/icons/typescript.svg", "/icons/socket.svg"],
  },
];

export default function CardContainerProyects() {
  return (
    <section className="w-full py-20 px-4 sm:px-8 md:px-16 lg:px-32 flex flex-col items-center gap-10">
      <h2 className="text-white text-4xl font-bold">Mis Proyectos</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 justify-items-center">
        {projects.map((project, i) => (
          <CardProyectos key={i} {...project} />
        ))}
      </div>
      <button className="bg-[#2CB67D] text-black font-bold px-6 py-3 rounded-full hover:bg-[#249b65] transition">
        Ver más
      </button>
    </section>
  );
}