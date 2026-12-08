import { Moon, Sun } from 'lucide-react';
import { usePlatform } from '../context/PlatformContext';

export function ThemeToggleButton({ compact = false }) {
  const { theme, toggleTheme } = usePlatform();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      onClick={toggleTheme}
      title={isDark ? 'Switch to Light Ivory Theme' : 'Switch to Dark Theme'}
      aria-label={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
      className="btn-outline-gold btn-sm"
      style={{
        padding: compact ? '0.42rem 0.65rem' : '0.42rem 0.82rem',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.38rem'
      }}
    >
      {isDark ? <Sun size={15} color="#DFBD82" /> : <Moon size={15} color="#8C6B3B" />}
      {!compact && <span>{isDark ? 'Light' : 'Dark'}</span>}
    </button>
  );
}
