


export default function CardProyectos({ title, description, image, techIcons }) {
  return (
    <div className="bg-[#1a1a1a] rounded-xl shadow-lg p-4 flex flex-col gap-4 hover:scale-105 transition-transform duration-300 w-full max-w-sm">
      <img src={image} alt={title} className="rounded-lg h-48 object-cover" />
      <h3 className="text-white text-2xl font-semibold">{title}</h3>
      <p className="text-gray-300 text-sm">{description}</p>
      <div className="flex gap-2 flex-wrap">
        {techIcons.map((icon, i) => (
          <img key={i} src={icon} alt="tech" className="h-6 w-6" />
        ))}
      </div>
    </div>
  );
}