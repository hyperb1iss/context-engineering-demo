import { motion } from 'motion/react';
import { PhaseHeader } from '@/components/PhaseHeader';
import { fadeInUp, staggerContainer, staggerItem } from '@/lib/animations';
import { theme } from '@/lib/theme';

const claudeScreenshot = `${import.meta.env.BASE_URL}images/claude-brainstorm.png`;

const researchPrompt = `Lets do a research round to see what the current sota is. Let's think about everything we need to integrate with, and what apps we can use with Google apps. And it should be able to do browser automation too to accomplish tasks. And I want the AI to be able to configure and control itself, and to add any feature you can imagine by writing code to do it. We need integrations with Google, Spotify, etc and lots of other services. Maybe use microg to get apps in the thing that requires play services. The server would run on the local network (or maybe our cloud later). Research this and let's expand on our plans`;

const researchResponse = `This is going to be an epic research round! Your vision is expanding into something really powerful - essentially a self-evolving AI home assistant platform with agentic capabilities. Let me kick off a comprehensive deep dive into all the technical components we need to understand.

I'll research:
microG ecosystem - How it works, what Play Services APIs it covers, app compatibility landscape
Browser automation on Android - Playwright, Puppeteer alternatives, headless Chrome options for agentic tasks
Self-modifying AI architectures - Code generation agents, sandboxed execution, how Claude Code and similar tools work
Service integrations without official APIs - Google services, Spotify Connect, OAuth flows on custom ROMs

Starting the deep research now!`;

const critiquePrompt = `home assistant's "claude conversation" plugin is laughable. it's not agentic at all, it can't set timers, it can search the net, its abysmal`;

const critiqueResponse = `You're 100% right, and I should have been more critical of it in that research. Let me dig into what's actually possible and what we'd need to build ourselves:`;

const namingPrompt = 'i love the idea of Haven!! mqtt is probably the way to go.';
const namingResponse = 'Yes! Haven is perfect - it captures exactly what this should feel like.';

/**
 * Phase 1: Brainstorming slide.
 * Shows the claude.ai extended thinking session that created the Haven plan.
 */
export function BrainstormSlide() {
  return (
    <div className="slide-content flex flex-col h-full">
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-0 right-1/4 w-[550px] h-[550px] rounded-full blur-[200px] opacity-12"
          style={{ backgroundColor: theme.colors.electricPurple }}
          animate={{ opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] rounded-full blur-[180px] opacity-10"
          style={{ backgroundColor: theme.colors.neonCyan }}
          animate={{ opacity: [0.06, 0.12, 0.06] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
        />
      </div>

      {/* Compact Header */}
      <motion.div variants={fadeInUp} initial="hidden" animate="visible" className="shrink-0 mb-4">
        <PhaseHeader
          phase={1}
          title="Brainstorming"
          subtitle="claude.ai · Raw prompts, raw responses"
          color={theme.colors.electricPurple}
          titleClassName="text-6xl"
          subtitleClassName="text-2xl"
          rightSlot={
            <div
              className="px-5 py-3 rounded-xl font-mono text-lg"
              style={{
                backgroundColor: theme.colors.surface,
                border: `1px solid ${theme.colors.gridLine}`,
              }}
            >
              <span className="text-text-muted">Output: </span>
              <span style={{ color: theme.colors.neonCyan }}>project-haven-plan.md</span>
            </div>
          }
        />
      </motion.div>

      {/* Main content - 2 columns */}
      <motion.div
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-[0.88fr_1.42fr] gap-8 flex-1 min-h-0 pb-10"
      >
        {/* Left: Claude.ai screenshot */}
        <motion.div
          variants={staggerItem}
          className="rounded-[28px] overflow-hidden flex flex-col min-h-0 border"
          style={{
            borderColor: theme.colors.gridLine,
            backgroundColor: theme.colors.terminalBlack,
          }}
        >
          <div className="relative flex-1 min-h-0">
            <img
              src={claudeScreenshot}
              alt="Claude.ai brainstorming thread screenshot"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </motion.div>

        {/* Right: Raw prompts + responses */}
        <motion.div variants={staggerItem} className="flex flex-col gap-4 min-h-0">
          <div
            className="card-hover rounded-[28px] border p-5 flex flex-col min-h-0 overflow-hidden"
            style={{ backgroundColor: theme.colors.surface, borderColor: theme.colors.gridLine }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="font-display text-3xl text-text-primary">🔍 Deep research round</p>
              <span className="font-mono text-sm text-text-muted">Jan 24</span>
            </div>
            <div className="space-y-3 min-h-0 overflow-hidden">
              <div
                className="rounded-2xl border p-4 transition-colors hover:border-neon-cyan/40"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.surfaceElevated,
                }}
              >
                <p className="font-mono text-xs text-neon-cyan mb-2">USER</p>
                <p className="text-[20px] leading-[1.4] text-text-primary whitespace-pre-wrap">
                  {researchPrompt}
                </p>
              </div>
              <div
                className="rounded-2xl border p-4 transition-colors hover:border-success-green/40"
                style={{
                  borderColor: theme.colors.gridLine,
                  backgroundColor: theme.colors.terminalBlack,
                }}
              >
                <p className="font-mono text-xs text-success-green mb-2">CLAUDE</p>
                <p className="text-[19px] leading-[1.4] text-text-primary whitespace-pre-wrap">
                  {researchResponse}
                </p>
              </div>
            </div>
          </div>

          <div
            className="card-hover rounded-[28px] border p-5 flex flex-col min-h-0 overflow-hidden"
            style={{
              backgroundColor: theme.colors.terminalBlack,
              borderColor: theme.colors.gridLine,
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <p className="font-display text-3xl text-text-primary">
                ⚡ Reality check + naming pivot
              </p>
              <span className="font-mono text-sm text-text-muted">Jan 24</span>
            </div>
            <div className="grid gap-3 min-h-0 overflow-hidden">
              <div
                className="rounded-2xl border p-4 transition-colors hover:border-neon-cyan/40"
                style={{ borderColor: theme.colors.gridLine }}
              >
                <p className="font-mono text-xs text-neon-cyan mb-2">USER</p>
                <p className="text-[20px] leading-[1.4] text-text-primary">{critiquePrompt}</p>
                <p className="font-mono text-xs text-success-green mt-2">CLAUDE</p>
                <p className="text-[20px] leading-[1.4] text-text-muted">{critiqueResponse}</p>
              </div>
              <div
                className="rounded-2xl border p-4 transition-colors hover:border-neon-cyan/40"
                style={{ borderColor: theme.colors.gridLine }}
              >
                <p className="font-mono text-xs text-neon-cyan mb-2">USER</p>
                <p className="text-[20px] leading-[1.4] text-text-primary">{namingPrompt}</p>
                <p className="font-mono text-xs text-success-green mt-2">CLAUDE</p>
                <p className="text-[20px] leading-[1.4] text-text-muted">{namingResponse}</p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
