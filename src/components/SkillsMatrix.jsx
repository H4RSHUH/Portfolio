import { motion } from 'framer-motion';
import { SKILLS, SKILL_PROJECT_MAP } from '../data';
import { useInView } from '../hooks';
import { useSkillHighlight } from '../context/SkillHighlightContext';

const COLOR_STYLE = {
  cyber: {
    bg: 'bg-cyber/5',
    border: 'border-cyber/20',
    hoverBorder: 'hover:border-cyber/50',
    hoverBg: 'hover:bg-cyber/10',
    text: 'text-cyber/70',
    hoverText: 'hover:text-cyber',
    headerBg: 'bg-cyber/10',
    headerText: 'text-cyber',
    dot: 'bg-cyber',
  },
  matrix: {
    bg: 'bg-matrix/5',
    border: 'border-matrix/20',
    hoverBorder: 'hover:border-matrix/50',
    hoverBg: 'hover:bg-matrix/10',
    text: 'text-matrix/70',
    hoverText: 'hover:text-matrix',
    headerBg: 'bg-matrix/10',
    headerText: 'text-matrix',
    dot: 'bg-matrix',
  },
  purple: {
    bg: 'bg-neon-purple/5',
    border: 'border-neon-purple/20',
    hoverBorder: 'hover:border-neon-purple/50',
    hoverBg: 'hover:bg-neon-purple/10',
    text: 'text-neon-purple/70',
    hoverText: 'hover:text-neon-purple',
    headerBg: 'bg-neon-purple/10',
    headerText: 'text-neon-purple',
    dot: 'bg-neon-purple',
  },
  amber: {
    bg: 'bg-neon-amber/5',
    border: 'border-neon-amber/20',
    hoverBorder: 'hover:border-neon-amber/50',
    hoverBg: 'hover:bg-neon-amber/10',
    text: 'text-neon-amber/70',
    hoverText: 'hover:text-neon-amber',
    headerBg: 'bg-neon-amber/10',
    headerText: 'text-neon-amber',
    dot: 'bg-neon-amber',
  },
  pink: {
    bg: 'bg-neon-pink/5',
    border: 'border-neon-pink/20',
    hoverBorder: 'hover:border-neon-pink/50',
    hoverBg: 'hover:bg-neon-pink/10',
    text: 'text-neon-pink/70',
    hoverText: 'hover:text-neon-pink',
    headerBg: 'bg-neon-pink/10',
    headerText: 'text-neon-pink',
    dot: 'bg-neon-pink',
  },
};

function SkillTag({ skill, color }) {
  const style = COLOR_STYLE[color] || COLOR_STYLE.cyber;
  const { setHighlightedSkill } = useSkillHighlight();
  const linkedProjects = SKILL_PROJECT_MAP[skill] || [];
  const hasProjects = linkedProjects.length > 0;

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      onMouseEnter={() => setHighlightedSkill(skill)}
      onMouseLeave={() => setHighlightedSkill(null)}
      className={`
        px-3 py-1.5 rounded-lg border text-xs font-mono
        list-none transition-all duration-300
        ${style.bg} ${style.border} ${style.text}
        ${style.hoverBorder} ${style.hoverBg} ${style.hoverText}
        ${hasProjects ? 'cursor-pointer' : 'cursor-default'}
      `}
      style={{ listStyle: 'none' }}
      title={hasProjects ? `Used in: ${linkedProjects.join(', ')}` : undefined}
    >
      {skill}
    </motion.div>
  );
}

function SkillCategory({ name, data, index }) {
  const style = COLOR_STYLE[data.color] || COLOR_STYLE.cyber;
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="glass-panel rounded-xl overflow-hidden"
    >
      {/* Category Header */}
      <div className={`px-5 py-3 border-b border-border flex items-center gap-2 ${style.headerBg}`}>
        <div className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
        <span className={`text-xs font-mono font-semibold ${style.headerText} uppercase tracking-wider`}>
          {name}
        </span>
        <span className="ml-auto text-[10px] font-mono text-gray-600">{data.items.length} items</span>
      </div>

      {/* Skills */}
      <div className="p-4 flex flex-wrap gap-2">
        {data.items.map((skill) => (
          <SkillTag key={skill} skill={skill} color={data.color} />
        ))}
      </div>
    </motion.div>
  );
}

export default function SkillsMatrix() {
  const [ref, inView] = useInView({ threshold: 0.05 });

  return (
    <section id="skills" className="relative py-20 sm:py-28 px-4 sm:px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="mb-12 sm:mb-16"
        >
          <div className="flex items-center gap-3 mb-3">
            <div className="w-8 h-px bg-gradient-to-r from-matrix to-transparent" />
            <span className="text-[10px] font-mono text-matrix uppercase tracking-[0.2em]">
              Tech Inventory
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-100">
            Skills <span className="bg-gradient-to-r from-matrix to-cyber bg-clip-text text-transparent">Matrix</span>
          </h2>
          <p className="text-sm text-gray-500 font-mono mt-2 max-w-xl">
            Hover over any skill to see where it's deployed in the project architectures above.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Object.entries(SKILLS).map(([name, data], index) => (
            <SkillCategory key={name} name={name} data={data} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
