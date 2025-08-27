export default function CardStack({ title, icon, technologies }) {
  return (
    <div className="w-full flex flex-col items-center text-center gap-8">
      <div className="flex flex-col gap-5">
        <img
          src={icon}
          alt={title}
          className="w-40 h-40 bg-amber-100 text rounded-2xl"
        />
        <h2 className="text-white text-4xl">{title}</h2>
      </div>
      <div className="grid sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
        {technologies.map((tech) => (
          <div
            key={tech.name}
            className="text-white flex flex-col min-w-[80px] max-w-[120px] p-2 items-center gap-2 rounded border-3 border-gray-600 transition-all duration-300 hover:text-cyan-400 hover:scale-110 hover:rotate-[10deg]"
          >
            <img src={tech.logo} alt={tech.name} className="w-12" />
            <span className="text-md text-center break-words leading-tight">
              {tech.name}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
