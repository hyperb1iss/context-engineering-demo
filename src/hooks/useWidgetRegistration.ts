import { useEffect, useId, useRef } from 'react';
import type { ConversationPlayerHandle } from '@/components/ConversationPlayer';
import { useSlideWidgetContext } from '@/contexts/SlideWidgetContext';

/**
 * Hook to register a ConversationPlayer with the slide widget system.
 * Returns a ref that should be passed to the ConversationPlayer.
 */
export function useWidgetRegistration() {
  const context = useSlideWidgetContext();
  const id = useId();
  const ref = useRef<ConversationPlayerHandle | null>(null);

  useEffect(() => {
    if (!context) return;

    context.registerWidget(id, ref);
    return () => context.unregisterWidget(id);
  }, [context, id]);

  return ref;
}
