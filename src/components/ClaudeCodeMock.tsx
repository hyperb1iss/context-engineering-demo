import { motion } from 'motion/react';
import { staggerItem, toolStaggerContainer, toolBurst } from '@/lib/animations';
import { TypingText } from './TypingText';

// TypingText imported for future typing mode
void TypingText;

interface Message {
  type: 'user' | 'assistant' | 'tool' | 'result';
  content: string;
  status?: 'pending' | 'running' | 'complete' | 'error';
  toolName?: string;
}

interface Task {
  id: number;
  title: string;
  status: 'pending' | 'in_progress' | 'completed';
}

interface ClaudeCodeMockProps {
  messages: Message[];
  tasks?: Task[];
  projectPath?: string;
  branch?: string;
  model?: string;
  tokens?: string;
  showTabs?: boolean;
  activeTab?: string;
  className?: string;
  fontSize?: 'sm' | 'base' | 'lg';
}

const statusColors = {
  pending: 'bg-text-muted',
  running: 'bg-electric-yellow',
  complete: 'bg-success-green',
  error: 'bg-error-red',
  in_progress: 'bg-electric-yellow',
  completed: 'bg-success-green',
};

const statusIcons = {
  pending: '○',
  in_progress: '■',
  completed: '✓',
};

export function ClaudeCodeMock({
  messages,
  tasks,
  projectPath = '~/dev/haven',
  branch = 'main',
  model = 'Opus 4.5',
  tokens = '96.6K',
  showTabs = true,
  activeTab = 'Claude Code',
  className = '',
  fontSize = 'sm',
}: ClaudeCodeMockProps) {
  const fontSizeClass = fontSize === 'lg' ? 'text-lg' : fontSize === 'base' ? 'text-base' : 'text-sm';
  const chromeTextClass = fontSize === 'lg' ? 'text-sm' : fontSize === 'base' ? 'text-xs' : 'text-[11px]';
  const chromePaddingClass = fontSize === 'lg' ? 'px-5 py-2.5' : fontSize === 'base' ? 'px-4 py-2' : 'px-3 py-1.5';
  const chromeDotClass = fontSize === 'lg' ? 'w-3.5 h-3.5' : fontSize === 'base' ? 'w-3 h-3' : 'w-2.5 h-2.5';
  const tabTextClass = fontSize === 'lg' ? 'text-sm' : fontSize === 'base' ? 'text-xs' : 'text-[11px]';
  const tabPaddingClass = fontSize === 'lg' ? 'px-4 py-2' : fontSize === 'base' ? 'px-3.5 py-1.5' : 'px-3 py-1';
  const contentPaddingClass = fontSize === 'lg' ? 'p-5' : fontSize === 'base' ? 'p-4' : 'p-3';
  const messageSpacingClass = fontSize === 'lg' ? 'space-y-4' : fontSize === 'base' ? 'space-y-3' : 'space-y-2';
  const statusTextClass = fontSize === 'lg' ? 'text-sm' : fontSize === 'base' ? 'text-xs' : 'text-[11px]';
  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).toLowerCase();

  return (
    <motion.div
      className={`rounded-lg overflow-hidden border border-grid-line shadow-2xl flex flex-col min-h-0 crt-flicker ${className}`}
      style={{ backgroundColor: '#1e1e24' }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Window chrome */}
      <div className={`flex items-center justify-between bg-[#161619] border-b border-grid-line shrink-0 ${chromePaddingClass}`}>
        <div className="flex items-center gap-3">
          <div className="flex gap-1.5">
            <div className={`${chromeDotClass} rounded-full bg-[#ff5f57]`} />
            <div className={`${chromeDotClass} rounded-full bg-[#febc2e]`} />
            <div className={`${chromeDotClass} rounded-full bg-[#28c840]`} />
          </div>
          <span className={`text-text-muted ${chromeTextClass}`}>✱ Claude Code</span>
        </div>
        <div className={`flex gap-2 text-text-muted ${chromeTextClass}`}>
          <span>⊞</span>
          <span>≡</span>
        </div>
      </div>

      {/* Tabs */}
      {showTabs && (
        <div className={`flex bg-[#161619] border-b border-grid-line shrink-0 ${tabTextClass}`}>
          {['✱ Update README', '~dev/haven', `✱ ${activeTab}`, '~dev/context-eng-demo'].map((tab) => (
            <div
              key={tab}
              className={`${tabPaddingClass} border-r border-grid-line ${
                tab.includes(activeTab)
                  ? 'bg-[#1e1e24] text-text-primary'
                  : 'text-text-muted hover:bg-[#1e1e24]/50'
              }`}
            >
              {tab}
              {tab.includes(activeTab) && <span className="ml-2 text-text-muted">×</span>}
            </div>
          ))}
        </div>
      )}

      {/* Content area */}
      <div className={`${contentPaddingClass} font-mono ${fontSizeClass} flex-1 min-h-0 overflow-y-auto`}>
        <motion.div
          variants={toolStaggerContainer}
          initial="hidden"
          animate="visible"
          className={messageSpacingClass}
        >
          {messages.map((msg, i) => (
            <motion.div
              key={i}
              variants={msg.type === 'tool' ? toolBurst : staggerItem}
              className={`flex gap-3 ${msg.type === 'tool' ? 'tool-flash' : ''}`}
            >
              {msg.type === 'user' && (
                <>
                  <span className="text-neon-cyan font-bold">❯</span>
                  <span className="text-text-primary">{msg.content}</span>
                </>
              )}
              {msg.type === 'assistant' && (
                <>
                  <span className={`w-2 h-2 mt-1.5 rounded-full ${statusColors[msg.status || 'complete']} ${msg.status === 'running' ? 'status-pulse' : ''}`} />
                  <span className="text-text-primary">{msg.content}</span>
                </>
              )}
              {msg.type === 'tool' && (
                <>
                  <span className={`w-2 h-2 mt-1.5 rounded-full bg-electric-yellow ${msg.status === 'running' ? 'status-pulse' : ''}`} />
                  <div>
                    <span className="text-electric-yellow">{msg.toolName}</span>
                    <span className="text-text-muted">(</span>
                    <span className="text-coral">{msg.content}</span>
                    <span className="text-text-muted">)</span>
                  </div>
                </>
              )}
              {msg.type === 'result' && (
                <>
                  <span className="text-text-muted ml-4">└</span>
                  <span className="text-text-muted">{msg.content}</span>
                </>
              )}
            </motion.div>
          ))}

          {/* Tasks display */}
          {tasks && tasks.length > 0 && (
            <motion.div variants={staggerItem} className="mt-4 pt-3 border-t border-grid-line">
              <div className="text-text-muted text-xs mb-2">
                Tasks ({tasks.filter(t => t.status === 'completed').length} done, {tasks.filter(t => t.status === 'in_progress').length} in progress)
              </div>
              <div className="space-y-1">
                {tasks.map(task => (
                  <div key={task.id} className="flex items-center gap-2">
                    <span className={
                      task.status === 'completed' ? 'text-success-green' :
                      task.status === 'in_progress' ? 'text-electric-yellow' :
                      'text-text-muted'
                    }>
                      {statusIcons[task.status]}
                    </span>
                    <span className={`text-xs ${
                      task.status === 'completed' ? 'text-text-muted line-through' : 'text-text-primary'
                    }`}>
                      #{task.id} {task.title}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>

      {/* Status bar */}
      <div
        className={`flex items-center justify-between px-3 py-1.5 font-medium shrink-0 ${statusTextClass}`}
        style={{
          background: 'linear-gradient(90deg, #9333ea 0%, #c026d3 50%, #db2777 100%)',
        }}
      >
        <div className="flex items-center gap-4">
          <span className="text-white/90">…{projectPath.split('/').slice(-2).join('/')}</span>
          <span className="text-white/90">❯ {branch}</span>
        </div>
        <div className="flex items-center gap-4 text-white/80">
          <span>◉ {model}</span>
          <span>⚡ {tokens}</span>
          <span>◷ {currentTime}</span>
        </div>
      </div>
    </motion.div>
  );
}
