"use client";

import { useEffect, useCallback, useState } from 'react';
import { useRouter } from 'next/navigation';

const shortcuts = [
  { key: 'g d', description: 'Go to Dashboard', path: '/dashboard' },
  { key: 'g r', description: 'Go to Reviews', path: '/dashboard/reviews' },
  { key: 'g c', description: 'Go to Campaigns', path: '/dashboard/campaigns' },
  { key: 'g a', description: 'Go to Analytics', path: '/dashboard/analytics' },
  { key: 'g l', description: 'Go to Locations', path: '/dashboard/locations' },
  { key: 'g t', description: 'Go to Team', path: '/dashboard/team' },
  { key: 'g s', description: 'Go to Settings', path: '/dashboard/settings' },
  { key: '?', description: 'Show keyboard shortcuts', path: null },
];

export function useKeyboardShortcuts() {
  const router = useRouter();
  const [showHelp, setShowHelp] = useState(false);
  const [keySequence, setKeySequence] = useState<string[]>([]);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
      return;
    }

    const key = event.key.toLowerCase();
    
    if (key === '?') {
      event.preventDefault();
      setShowHelp(prev => !prev);
      return;
    }

    if (key === 'escape') {
      setShowHelp(false);
      setKeySequence([]);
      return;
    }

    const newSequence = [...keySequence, key].slice(-2);
    setKeySequence(newSequence);

    const combinedKey = newSequence.join(' ');
    const shortcut = shortcuts.find(s => s.key === combinedKey);
    
    if (shortcut && shortcut.path) {
      event.preventDefault();
      router.push(shortcut.path);
      setKeySequence([]);
    }

    setTimeout(() => {
      setKeySequence([]);
    }, 1000);
  }, [keySequence, router]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  return { showHelp, setShowHelp, shortcuts };
}

export function KeyboardShortcutsHelp({ 
  isOpen, 
  onClose 
}: { 
  isOpen: boolean; 
  onClose: () => void; 
}) {
  if (!isOpen) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-[#F8F7F3] border-2 border-[#005446] rounded-2xl shadow-[8px_8px_0px_#005446] w-full max-w-md p-6"
        onClick={e => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-[#005446] font-black text-xl uppercase">Keyboard Shortcuts</h2>
          <kbd className="px-2 py-1 bg-[#005446] text-[#F8F7F3] text-xs font-mono rounded">ESC</kbd>
        </div>
        
        <div className="space-y-3">
          {shortcuts.map((shortcut, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-[#005446]/10 last:border-0">
              <span className="text-[#005446]/70 text-sm">{shortcut.description}</span>
              <div className="flex gap-1">
                {shortcut.key.split(' ').map((k, i) => (
                  <kbd 
                    key={i}
                    className="px-2 py-1 bg-[#82E9A8] text-[#005446] text-xs font-mono font-bold rounded border border-[#005446]"
                  >
                    {k.toUpperCase()}
                  </kbd>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <p className="mt-6 text-[#005446]/50 text-xs text-center">
          Press keys in sequence (e.g., G then D)
        </p>
      </div>
    </div>
  );
}
