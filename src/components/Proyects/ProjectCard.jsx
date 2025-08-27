import { motion } from "framer-motion";

export default function ProjectCard({ title, description, image, techIcons, link }) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05, backgroundColor: "#2CB67D" }}
      transition={{ duration: 0.3 }}
      className="bg-[#1a1a1a] rounded-xl shadow-lg p-4 flex flex-col gap-4 w-full max-w-sm cursor-pointer"
    >
      <img src={image} alt={title} className="rounded-lg h-48 object-cover" />
      <h3 className="text-white text-2xl font-semibold">{title}</h3>
      <p className="text-gray-300 text-sm">{description}</p>
      <div className="flex gap-2 flex-wrap">
        {techIcons.map((icon, i) => (
          <img key={i} src={icon} alt="tech" className="h-6 w-6" />
        ))}
      </div>
    </motion.a>
  );
}