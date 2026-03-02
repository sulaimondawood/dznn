import { motion } from "motion/react";

export const HeroIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.svg 
      viewBox="0 0 500 600" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-lg"
      initial="hidden"
      animate="visible"
    >
      {/* Outer Frame */}
      <motion.rect 
        x="40" y="40" width="420" height="520" 
        stroke="currentColor" strokeWidth="0.5" 
        className="text-brand-ink opacity-20"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 2, ease: "easeInOut" } }
        }}
      />
      
      {/* Inner Structural Grid */}
      <motion.path 
        d="M40 140 L460 140 M40 240 L460 240 M40 340 L460 340 M40 440 L460 440" 
        stroke="currentColor" strokeWidth="0.5" 
        className="text-brand-ink opacity-10"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 1.5, delay: 0.5 } }
        }}
      />
      <motion.path 
        d="M140 40 L140 560 M240 40 L240 560 M340 40 L340 560" 
        stroke="currentColor" strokeWidth="0.5" 
        className="text-brand-ink opacity-10"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 1.5, delay: 0.5 } }
        }}
      />

      {/* Central Complex Geometric Element */}
      <motion.g
        variants={{
          hidden: { scale: 0.8, opacity: 0 },
          visible: { scale: 1, opacity: 1, transition: { duration: 1.5, delay: 1 } }
        }}
      >
        <circle cx="250" cy="300" r="140" stroke="currentColor" strokeWidth="0.5" className="text-brand-ink opacity-20" />
        <circle cx="250" cy="300" r="100" stroke="currentColor" strokeWidth="1" className="text-brand-ink opacity-30" />
        <motion.circle 
          cx="250" cy="300" r="160" 
          stroke="currentColor" strokeWidth="0.5" 
          strokeDasharray="4 8"
          className="text-brand-ink opacity-10"
          animate={{ rotate: 360 }}
          transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Rotating Inner Rings */}
        <motion.g animate={{ rotate: -360 }} transition={{ duration: 80, repeat: Infinity, ease: "linear" }} style={{ originX: '250px', originY: '300px' }}>
          <circle cx="250" cy="300" r="60" stroke="currentColor" strokeWidth="0.5" className="text-brand-ink opacity-40" />
          <path d="M250 240 L250 220 M250 360 L250 380 M190 300 L170 300 M310 300 L330 300" stroke="currentColor" strokeWidth="1" className="text-brand-ink opacity-40" />
        </motion.g>
      </motion.g>

      {/* Connection Nodes */}
      {[
        { x: 140, y: 140 }, { x: 360, y: 140 },
        { x: 140, y: 460 }, { x: 360, y: 460 },
        { x: 250, y: 300 }
      ].map((pos, i) => (
        <motion.g key={i}>
          <motion.circle 
            cx={pos.x} cy={pos.y} r="4" 
            fill="currentColor" 
            className="text-brand-ink"
            variants={{
              hidden: { opacity: 0, scale: 0 },
              visible: { opacity: 0.5, scale: 1, transition: { delay: 2 + (i * 0.2) } }
            }}
          />
          <motion.circle 
            cx={pos.x} cy={pos.y} r="12" 
            stroke="currentColor" strokeWidth="0.5"
            className="text-brand-ink opacity-20"
            variants={{
              hidden: { opacity: 0, scale: 0 },
              visible: { opacity: 0.2, scale: 1, transition: { delay: 2.2 + (i * 0.2) } }
            }}
          />
        </motion.g>
      ))}

      {/* Abstract Flow Lines */}
      <motion.path 
        d="M140 140 Q 250 100 360 140 Q 400 250 360 460 Q 250 500 140 460 Q 100 250 140 140" 
        stroke="currentColor" strokeWidth="0.5" 
        className="text-brand-ink opacity-10"
        variants={{
          hidden: { pathLength: 0 },
          visible: { pathLength: 1, transition: { duration: 3, delay: 2.5 } }
        }}
      />
    </motion.svg>
    
    {/* Monospace Data Overlay */}
    <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-12">
      <div className="flex justify-between text-[8px] font-mono text-brand-muted opacity-40 uppercase tracking-widest">
        <span>CORE_ENGINE_V4.2</span>
        <span>AUTH_PROTOCOL_0x99</span>
      </div>
      <div className="flex justify-between text-[8px] font-mono text-brand-muted opacity-40 uppercase tracking-widest">
        <span>LEDGER_SYNC_ACTIVE</span>
        <span>MMXXIV_SYSTEMS</span>
      </div>
    </div>
  </div>
);

export const ArchitectureIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center py-12">
    <motion.svg 
      viewBox="0 0 600 400" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-2xl"
    >
      {/* Layered System Visualization */}
      {[0, 1, 2].map((layer) => (
        <motion.g 
          key={layer}
          initial={{ opacity: 0, y: 20 * layer }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: layer * 0.3, duration: 1 }}
        >
          <rect 
            x={100 + (layer * 20)} y={100 + (layer * 40)} 
            width="400" height="120" 
            stroke="currentColor" strokeWidth="0.5" 
            className="text-brand-ink opacity-20"
            fill="currentColor"
            fillOpacity="0.02"
          />
          <text 
            x={120 + (layer * 20)} y={130 + (layer * 40)} 
            className="text-[10px] font-mono fill-brand-muted opacity-40 uppercase tracking-widest"
          >
            LAYER_0{layer + 1}
          </text>
        </motion.g>
      ))}
      
      {/* Vertical Connections */}
      <motion.path 
        d="M300 100 L300 300 M200 100 L200 300 M400 100 L400 300" 
        stroke="currentColor" strokeWidth="0.5" 
        className="text-brand-ink opacity-10"
        strokeDasharray="4 4"
      />
      
      {/* Central Processing Node */}
      <motion.circle 
        cx="300" cy="200" r="40" 
        stroke="currentColor" strokeWidth="1" 
        className="text-brand-ink opacity-30"
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
    </motion.svg>
  </div>
);

export const CapabilitiesIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.svg 
      viewBox="0 0 400 400" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-md"
    >
      <defs>
        <pattern id="dotPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1" fill="currentColor" className="text-brand-ink opacity-10" />
        </pattern>
      </defs>
      <rect width="400" height="400" fill="url(#dotPattern)" />
      
      {/* Dynamic Capability Nodes */}
      {[
        { x: 100, y: 100, label: 'SETTLE' },
        { x: 300, y: 100, label: 'COMPLY' },
        { x: 100, y: 300, label: 'AUDIT' },
        { x: 300, y: 300, label: 'VERIFY' }
      ].map((node, i) => (
        <motion.g 
          key={i}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: i * 0.2 }}
        >
          <circle cx={node.x} cy={node.y} r="30" stroke="currentColor" strokeWidth="0.5" className="text-brand-ink opacity-20" />
          <text 
            x={node.x} y={node.y + 50} 
            textAnchor="middle" 
            className="text-[8px] font-mono fill-brand-muted opacity-60 uppercase tracking-widest"
          >
            {node.label}
          </text>
          <motion.path 
            d={`M200 200 L${node.x} ${node.y}`} 
            stroke="currentColor" strokeWidth="0.5" 
            className="text-brand-ink opacity-10"
            variants={{
              hidden: { pathLength: 0 },
              visible: { pathLength: 1, transition: { duration: 1.5, delay: 1 } }
            }}
          />
        </motion.g>
      ))}
      
      <circle cx="200" cy="200" r="20" fill="currentColor" className="text-brand-ink opacity-10" />
    </motion.svg>
  </div>
);

export const DocsIllustration = () => (
  <div className="relative w-full h-full flex items-center justify-center">
    <motion.svg 
      viewBox="0 0 400 300" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full max-w-md"
    >
      {/* Abstract Document Stacks */}
      {[0, 1, 2].map((i) => (
        <motion.rect 
          key={i}
          x={100 + (i * 40)} y={50 + (i * 30)} 
          width="180" height="120" 
          stroke="currentColor" strokeWidth="0.5" 
          className="text-brand-ink opacity-20"
          fill="currentColor" fillOpacity="0.01"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: i * 0.2 }}
        />
      ))}
      
      {/* Code Lines Visualization */}
      <motion.g 
        initial={{ opacity: 0 }} 
        animate={{ opacity: 0.4 }} 
        transition={{ delay: 1 }}
      >
        <path d="M120 70 L240 70 M120 90 L200 90 M120 110 L260 110" stroke="currentColor" strokeWidth="1" className="text-brand-ink" />
        <path d="M160 140 L280 140 M160 160 L240 160" stroke="currentColor" strokeWidth="1" className="text-brand-ink" />
      </motion.g>
    </motion.svg>
  </div>
);
