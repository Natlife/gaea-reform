import { useEffect, useRef } from 'react';

export function useDialog(open) {
  const ref = useRef(null);
  useEffect(() => {
    if (!open) return;
    const el = ref.current;
    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    if (!el.open) el.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      if (el.open) el.close();
      document.body.style.overflow = previousOverflow;
      if (previousFocus?.isConnected) previousFocus.focus();
    };
  }, [open]);
  return ref;
}
