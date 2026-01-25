import { motion } from 'motion/react';
import { theme } from '@/lib/theme';

const deepDiveCategories = [
  {
    name: 'Android & Mobile',
    color: theme.colors.neonCyan,
    icon: '📱',
    docs: [
      { name: 'kotlin-vs-react-native.md', words: 2400 },
      { name: 'lightweight-android-mdm.md', words: 1800 },
      { name: 'google-services-nogms.md', words: 2100 },
      { name: 'proximity-wake.md', words: 1500 },
    ],
  },
  {
    name: 'Home Assistant',
    color: theme.colors.coral,
    icon: '🏠',
    docs: [
      { name: 'hass-custom-integration.md', words: 2800 },
      { name: 'hass-areas-zones.md', words: 1600 },
      { name: 'hass-dashboard-displays.md', words: 2200 },
      { name: 'hass-voice-architecture.md', words: 3100 },
    ],
  },
  {
    name: 'Core Architecture',
    color: theme.colors.electricPurple,
    icon: '🧠',
    docs: [
      { name: 'haven-auth.md', words: 1900 },
      { name: 'device-onboarding.md', words: 2500 },
      { name: 'haven-companion-app.md', words: 2000 },
      { name: 'mcp-framework-design.md', words: 3400 },
    ],
  },
];

export function DeepDivesSlide() {
  const totalWords = deepDiveCategories.flatMap(c => c.docs).reduce((sum, d) => sum + d.words, 0);

  return (
    <div className="slide-content flex flex-col h-full overflow-hidden">
      {/* Atmospheric background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full blur-[200px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
        />
        <div
          className="absolute bottom-0 right-1/4 w-[600px] h-[600px] rounded-full blur-[200px] opacity-10"
          style={{ backgroundColor: theme.colors.coral }}
        />
      </div>

      {/* Compact header row */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="shrink-0 mb-4 flex items-end justify-between"
      >
        <div className="flex items-center gap-5">
          <span
            className="flex h-16 w-16 items-center justify-center rounded-2xl font-mono text-3xl font-bold"
            style={{
              backgroundColor: `${theme.colors.coral}20`,
              color: theme.colors.coral,
              boxShadow: `0 0 40px ${theme.colors.coral}30`,
            }}
          >
            5
          </span>
          <div>
            <p className="font-mono text-sm uppercase tracking-[0.2em] mb-1" style={{ color: theme.colors.coral }}>
              Phase Five
            </p>
            <h2 className="font-display text-5xl font-bold text-text-primary">
              Deep Dive Refinement
            </h2>
          </div>
        </div>

        {/* Transformation visual */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="flex items-center gap-4"
        >
          <div className="text-right">
            <p className="text-sm text-text-muted uppercase tracking-wide">From</p>
            <p className="text-xl font-mono" style={{ color: theme.colors.textMuted }}>Broad Research</p>
          </div>
          <div className="flex flex-col items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ width: 60 - i * 10, opacity: 0.3 }}
                animate={{ width: 20, opacity: 1 }}
                transition={{ delay: 0.6 + i * 0.1, duration: 0.5 }}
                className="h-1 rounded-full"
                style={{ backgroundColor: theme.colors.coral }}
              />
            ))}
          </div>
          <div className="text-left">
            <p className="text-sm text-text-muted uppercase tracking-wide">To</p>
            <p className="text-xl font-mono" style={{ color: theme.colors.coral }}>Targeted Depth</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Main content - 3 research stations */}
      <div className="flex-1 grid grid-cols-3 gap-5 min-h-0">
        {deepDiveCategories.map((category, catIndex) => (
          <motion.div
            key={category.name}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + catIndex * 0.15 }}
            className="flex flex-col rounded-2xl overflow-hidden"
            style={{
              backgroundColor: `${category.color}06`,
              border: `1px solid ${category.color}25`,
            }}
          >
            {/* Category header */}
            <div
              className="shrink-0 px-5 py-4 relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${category.color}15, transparent)`,
                borderBottom: `1px solid ${category.color}20`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{category.icon}</span>
                  <h3 className="font-display text-2xl font-bold" style={{ color: category.color }}>
                    {category.name}
                  </h3>
                </div>
                <span className="font-mono text-sm px-3 py-1 rounded-full" style={{ backgroundColor: `${category.color}20`, color: category.color }}>
                  {category.docs.length} docs
                </span>
              </div>
            </div>

            {/* Document list */}
            <div className="flex-1 p-4 space-y-3 overflow-y-auto">
              {category.docs.map((doc, docIndex) => (
                <motion.div
                  key={doc.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + catIndex * 0.1 + docIndex * 0.08 }}
                  className="group relative p-4 rounded-xl transition-all duration-300"
                  style={{
                    backgroundColor: theme.colors.surface,
                    border: `1px solid ${theme.colors.gridLine}`,
                  }}
                >
                  {/* Word count bar */}
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ delay: 0.8 + catIndex * 0.1 + docIndex * 0.08, duration: 0.4 }}
                    className="absolute bottom-0 left-0 h-1 rounded-b-xl origin-left"
                    style={{
                      width: `${(doc.words / 3500) * 100}%`,
                      backgroundColor: category.color,
                      opacity: 0.6,
                    }}
                  />
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-2 h-2 rounded-full shrink-0 mt-2"
                        style={{ backgroundColor: category.color }}
                      />
                      <span className="font-mono text-base text-text-primary truncate">
                        {doc.name}
                      </span>
                    </div>
                    <span
                      className="font-mono text-sm shrink-0"
                      style={{ color: category.color }}
                    >
                      {(doc.words / 1000).toFixed(1)}k
                    </span>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Bottom stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="shrink-0 mt-4 flex items-center justify-center gap-12"
      >
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.coral }}>
            {(totalWords / 1000).toFixed(1)}k
          </span>
          <span className="text-text-muted text-lg">words of analysis</span>
        </div>
        <div className="w-px h-8 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.neonCyan }}>
            12
          </span>
          <span className="text-text-muted text-lg">focused documents</span>
        </div>
        <div className="w-px h-8 bg-grid-line" />
        <div className="flex items-center gap-3">
          <span className="font-mono text-4xl font-bold" style={{ color: theme.colors.electricPurple }}>
            0
          </span>
          <span className="text-text-muted text-lg">surface-level fluff</span>
        </div>
      </motion.div>
    </div>
  );
}

export default DeepDivesSlide;
