import { motion } from 'motion/react';
import { AgentSwarm } from '@/components/AgentSwarm';
import { ConversationPlayer } from '@/components/ConversationPlayer';
import { PhaseHeader } from '@/components/PhaseHeader';
import { StatCounter } from '@/components/StatCounter';
import { swarmSpawnConversation } from '@/data/conversations';
import { useWidgetRegistration } from '@/hooks';
import { springs, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const waves = [
  { name: 'Foundation', count: 15, examples: 'conventions, MCP, MQTT' },
  { name: 'Voice Pipeline', count: 25, examples: 'Whisper, Piper, VAD' },
  { name: 'Platform', count: 20, examples: 'Compose, Oboe, Next.js' },
  { name: 'Infrastructure', count: 20, examples: 'Docker, Postgres, Redis' },
];

export function SwarmSlide() {
  const playerRef = useWidgetRegistration();
  return (
    <div className="slide-content relative overflow-hidden pb-16">
      {/* Agent swarm background - full bleed using fixed to ensure viewport coverage */}
      <div className="fixed inset-0 opacity-55 -z-10">
        <AgentSwarm isActive={true} />
      </div>

      {/* Flow line accent */}
      <motion.div
        className="pointer-events-none absolute left-[40%] top-1/2 h-[2px] w-[55%]"
        style={{
          background: `linear-gradient(90deg, transparent, ${theme.colors.neonCyan}60, ${theme.colors.electricPurple}60, transparent)`,
        }}
        animate={{ opacity: [0.2, 0.6, 0.2], scaleX: [0.9, 1.05, 0.9] }}
        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY, ease: 'easeInOut' }}
      />

      <div className="relative z-10 grid h-full grid-cols-[1fr_1.05fr] gap-10 items-stretch">
        {/* Left: Claude spawning agents */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={springs.smooth}
          className="flex flex-col gap-6 h-full min-h-0"
        >
          <ConversationPlayer
            ref={playerRef}
            messages={swarmSpawnConversation}
            autoPlay={false}
            playbackSpeed={1200}
            showControls={true}
            projectPath="~/dev/haven"
            branch="main"
            model="Opus 4.5"
            className="w-full flex-1 min-h-0"
          />
        </motion.div>

        {/* Right: Big stats and title */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="flex flex-col justify-between h-full gap-6"
        >
          <motion.div variants={staggerItem} className="self-end">
            <PhaseHeader
              phase={4}
              title="The Research Swarm"
              subtitle="Parallel agents gathering state-of-the-art intel"
              color={theme.colors.electricPurple}
              align="right"
              titleClassName="gradient-text text-glow-cyan text-6xl"
              subtitleClassName="text-2xl"
            />
          </motion.div>

          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-6 items-center flex-1">
            {/* Wave breakdown */}
            <motion.div variants={staggerItem} className="space-y-8">
              {waves.map((wave) => (
                <motion.div key={wave.name} variants={staggerItem} className="space-y-2">
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-5xl text-neon-cyan text-glow-cyan">
                      {wave.count}
                    </span>
                    <span className="font-display text-2xl uppercase tracking-[0.3em] text-text-primary">
                      {wave.name}
                    </span>
                    <span className="text-lg text-text-muted ml-2">docs</span>
                  </div>
                  <p className="text-lg text-text-muted">{wave.examples}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* Big stats */}
            <motion.div variants={staggerItem} className="space-y-8 text-right">
              <div className="text-right">
                <StatCounter value="20+" label="Parallel Agents" color="purple" />
              </div>
              <div className="text-right">
                <StatCounter value={80} label="Research Documents" color="cyan" />
              </div>
              <div className="text-right">
                <StatCounter value="175K" label="Lines of Research" color="coral" />
              </div>
            </motion.div>
          </div>

          {/* Time callout */}
          <motion.div
            variants={staggerItem}
            className="text-right"
          >
            <div className="inline-flex flex-col items-end gap-1">
              <span className="inline-block font-mono text-3xl text-success-green text-glow-green">~60 minutes</span>
              <span className="text-sm uppercase tracking-[0.25em] text-text-muted">
                comprehensive research complete
              </span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}

export default SwarmSlide;
