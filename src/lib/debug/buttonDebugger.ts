import type { MouseEvent } from 'react';

interface DebugEvent {
  timestamp: number;
  type: string;
  details: Record<string, any>;
  stack?: string;
}

export class ButtonDebugger {
  private static events: DebugEvent[] = [];
  private static isDebugMode = false;

  static enableDebugMode() {
    this.isDebugMode = true;
    console.log('Button debugging enabled');
  }

  static disableDebugMode() {
    this.isDebugMode = false;
    this.events = [];
    console.log('Button debugging disabled');
  }

  static logEvent(event: DebugEvent) {
    if (!this.isDebugMode) return;
    
    this.events.push(event);
    console.debug('[Button Debug]', event);
  }

  static validateButtonState(element: HTMLElement) {
    const computedStyle = window.getComputedStyle(element);
    const issues: string[] = [];

    // Check visibility
    if (computedStyle.display === 'none') issues.push('Button is hidden (display: none)');
    if (computedStyle.visibility === 'hidden') issues.push('Button is hidden (visibility: hidden)');
    if (computedStyle.opacity === '0') issues.push('Button is invisible (opacity: 0)');

    // Check positioning
    const rect = element.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) issues.push('Button has no dimensions');
    if (rect.top < 0 || rect.left < 0) issues.push('Button is off-screen');

    // Check pointer events
    if (computedStyle.pointerEvents === 'none') issues.push('Pointer events are disabled');

    // Check z-index and stacking context
    const zIndex = computedStyle.zIndex;
    if (zIndex !== 'auto') {
      const parentElements = this.getParentElements(element);
      const isObscured = this.checkForObscuringElements(element, parentElements);
      if (isObscured) issues.push('Button might be obscured by other elements');
    }

    return issues;
  }

  static trackClickEvent(e: MouseEvent<HTMLButtonElement>) {
    if (!this.isDebugMode) return;

    const target = e.currentTarget;
    const issues = this.validateButtonState(target);

    this.logEvent({
      timestamp: Date.now(),
      type: 'click',
      details: {
        buttonId: target.id,
        buttonText: target.textContent,
        buttonDisabled: target.disabled,
        buttonClasses: target.className,
        clickCoordinates: { x: e.clientX, y: e.clientY },
        issues,
      },
      stack: new Error().stack,
    });
  }

  static validateEventHandler(handler: Function, eventName: string) {
    try {
      // Check if handler is properly bound
      if (handler.length === 0) {
        console.warn(`[Button Debug] Event handler for ${eventName} might be missing event parameter`);
      }

      // Check for common issues in handler code
      const handlerString = handler.toString();
      if (handlerString.includes('this.') && !handlerString.includes('bind(this)')) {
        console.warn(`[Button Debug] Event handler for ${eventName} might have incorrect 'this' binding`);
      }

      return true;
    } catch (error) {
      console.error(`[Button Debug] Error validating event handler: ${error}`);
      return false;
    }
  }

  private static getParentElements(element: HTMLElement): HTMLElement[] {
    const parents: HTMLElement[] = [];
    let current = element.parentElement;
    while (current) {
      parents.push(current);
      current = current.parentElement;
    }
    return parents;
  }

  private static checkForObscuringElements(element: HTMLElement, parents: HTMLElement[]): boolean {
    const rect = element.getBoundingClientRect();
    const elements = document.elementsFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    
    // Check if the first visible element is our button or one of its parents
    return !elements.some(el => el === element || parents.includes(el as HTMLElement));
  }
}