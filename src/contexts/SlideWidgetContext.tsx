import {
  createContext,
  type ReactNode,
  type RefObject,
  useCallback,
  useContext,
  useMemo,
  useRef,
} from 'react';
import type { ConversationPlayerHandle } from '@/components/ConversationPlayer';

interface SlideWidgetContextValue {
  registerWidget: (id: string, ref: RefObject<ConversationPlayerHandle | null>) => void;
  unregisterWidget: (id: string) => void;
  startNextWidget: () => boolean; // Returns true if a widget was started, false if all done
  resetWidgets: () => void;
}

const SlideWidgetContext = createContext<SlideWidgetContextValue | null>(null);

export function SlideWidgetProvider({ children }: { children: ReactNode }) {
  const widgetsRef = useRef<Map<string, RefObject<ConversationPlayerHandle | null>>>(new Map());
  const startOrderRef = useRef<string[]>([]);

  const registerWidget = useCallback(
    (id: string, ref: RefObject<ConversationPlayerHandle | null>) => {
      widgetsRef.current.set(id, ref);
      if (!startOrderRef.current.includes(id)) {
        startOrderRef.current.push(id);
      }
    },
    []
  );

  const unregisterWidget = useCallback((id: string) => {
    widgetsRef.current.delete(id);
    startOrderRef.current = startOrderRef.current.filter(i => i !== id);
  }, []);

  const startNextWidget = useCallback(() => {
    // Find the first widget that hasn't been started yet
    for (const id of startOrderRef.current) {
      const ref = widgetsRef.current.get(id);
      if (ref?.current && !ref.current.isStarted()) {
        ref.current.start();
        return true;
      }
    }
    return false;
  }, []);

  const resetWidgets = useCallback(() => {
    startOrderRef.current = [];
    widgetsRef.current.clear();
  }, []);

  const value = useMemo(
    () => ({ registerWidget, unregisterWidget, startNextWidget, resetWidgets }),
    [registerWidget, unregisterWidget, startNextWidget, resetWidgets]
  );

  return <SlideWidgetContext.Provider value={value}>{children}</SlideWidgetContext.Provider>;
}

export function useSlideWidgets() {
  const context = useContext(SlideWidgetContext);
  if (!context) {
    throw new Error('useSlideWidgets must be used within a SlideWidgetProvider');
  }
  return context;
}

export function useSlideWidgetContext() {
  return useContext(SlideWidgetContext);
}
