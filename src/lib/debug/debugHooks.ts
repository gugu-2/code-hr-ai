import { useEffect, useCallback } from 'react';
import { ButtonDebugger } from './buttonDebugger';

export function useButtonDebug(buttonRef: React.RefObject<HTMLButtonElement>, handlerName: string) {
  useEffect(() => {
    if (!buttonRef.current) return;

    const button = buttonRef.current;
    const issues = ButtonDebugger.validateButtonState(button);
    
    if (issues.length > 0) {
      console.warn(`[Button Debug] Issues found for button "${handlerName}":`, issues);
    }

    // Monitor changes that might affect the button
    const observer = new MutationObserver(() => {
      const newIssues = ButtonDebugger.validateButtonState(button);
      if (newIssues.length > 0) {
        console.warn(`[Button Debug] New issues detected for button "${handlerName}":`, newIssues);
      }
    });

    observer.observe(button, {
      attributes: true,
      childList: true,
      subtree: true
    });

    return () => observer.disconnect();
  }, [buttonRef, handlerName]);

  const debugCallback = useCallback((handler: Function) => {
    return (...args: any[]) => {
      try {
        ButtonDebugger.validateEventHandler(handler, handlerName);
        return handler(...args);
      } catch (error) {
        console.error(`[Button Debug] Error in handler "${handlerName}":`, error);
        throw error;
      }
    };
  }, [handlerName]);

  return debugCallback;
}