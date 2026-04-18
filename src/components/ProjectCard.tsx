import { motion } from 'framer-motion';

interface ProjectCardProps {
  title: string;
  description: string;
  link: string;
  index: number;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ title, description, link, index }) => {
  return (
    <motion.a
      key={title}
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title}: ${description} (opens in new tab)`} /* a11y fix: descriptive label for screen readers */
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="block group"
    >
      <motion.div
        whileHover={{ y: -6, boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)' }}
        className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-lg transition-shadow duration-300"
      >
        <h3 className="text-xl font-semibold text-[#1a1a1a] mb-2 group-hover:text-[#3a5a40] transition-colors">
          {title}
        </h3>
        <p className="text-[#4a4a4a] leading-relaxed">{description}</p>
      </motion.div>
    </motion.a>
  );
};

export default ProjectCard;