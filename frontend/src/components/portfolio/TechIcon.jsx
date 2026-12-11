import {
  Activity,
  Atom,
  BarChart3,
  Bot,
  Box,
  BrainCircuit,
  Cpu,
  Database,
  GitBranch,
  Globe,
  HardDrive,
  KeyRound,
  Layers,
  Network,
  Route,
  ScanLine,
  Send,
  Server,
  Sparkles,
  Terminal,
  Workflow,
  Zap,
} from 'lucide-react';

export default function TechIcon({ name, className = 'w-3.5 h-3.5 text-[#d4af37]' }) {
  const key = (name || '').toLowerCase();

  // Python
  if (key.includes('python')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M11.9 2C7.6 2 8 3.9 8 3.9v2h4.1v.7H6.4S3.5 6.3 3.5 10.6c0 4.3 2.5 4.1 2.5 4.1h1.5v-2s-.1-2.5 2.5-2.5h4.2s2.4 0 2.4-2.3V4.3S17 2 11.9 2zm-2 1.4a.8.8 0 1 1 0 1.6.8.8 0 0 1 0-1.6z" />
        <path d="M12.1 22c4.3 0 3.9-1.9 3.9-1.9v-2h-4.1v-.7h5.7s2.9.3 2.9-4c0-4.3-2.5-4.1-2.5-4.1h-1.5v2s.1 2.5-2.5 2.5H9.8s-2.4 0-2.4 2.3v3.6S7 22 12.1 22zm2-1.4a.8.8 0 1 1 0-1.6.8.8 0 0 1 0 1.6z" />
      </svg>
    );
  }

  // FastAPI
  if (key.includes('fastapi')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm-.6 17.2v-5.6H8.3l4.3-8.8v5.6h3.1l-4.3 8.8z" />
      </svg>
    );
  }

  // JavaScript
  if (key.includes('javascript')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M10 10v5a1.5 1.5 0 0 1-3 0M14 14.5c.3.6 1 1 1.8 1 1 0 1.7-.5 1.7-1.3 0-.9-.7-1.2-1.8-1.6-1-.4-1.6-.8-1.6-1.6 0-.8.7-1.4 1.6-1.4.8 0 1.4.3 1.7.9" />
      </svg>
    );
  }

  // OpenCV (3-ring triangle mark)
  if (key.includes('opencv') || key.includes('computer vision')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
        <path d="M12 3.5a3.2 3.2 0 1 0 2.7 4.9" />
        <path d="M6.8 13.5a3.2 3.2 0 1 0 3.2 3.2" />
        <path d="M17.2 13.5a3.2 3.2 0 1 0-3.2 3.2" />
      </svg>
    );
  }

  // GitHub
  if (key.includes('github')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.05-.01-1.91-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.63.07-.63 1 .07 1.53 1.05 1.53 1.05.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.55-1.14-4.55-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.3 9.3 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.23C22 6.58 17.52 2 12 2z" />
      </svg>
    );
  }

  // Git
  if (key === 'git') {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M21.62 11.11 12.89 2.38a1.29 1.29 0 0 0-1.82 0L9.26 4.19l2.3 2.3a1.53 1.53 0 0 1 1.94 1.95l2.22 2.22a1.53 1.53 0 1 1-.92.86l-2.07-2.07v5.45a1.53 1.53 0 1 1-1.26-.05V9.34a1.53 1.53 0 0 1-.83-2.01L8.37 5.07 2.38 11.06a1.29 1.29 0 0 0 0 1.82l8.73 8.73a1.29 1.29 0 0 0 1.82 0l8.69-8.69a1.29 1.29 0 0 0 0-1.81z" />
      </svg>
    );
  }

  // MongoDB (leaf mark)
  if (key.includes('mongo')) {
    return (
      <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
        <path d="M12.4 2.2c-.3-.3-.5-.3-.8 0-1.9 2.2-5.1 6-5.1 10.6 0 4.1 2.6 6.7 4.7 7.8v1.9c0 .3.2.5.5.5h.6c.3 0 .5-.2.5-.5v-1.9c2.1-1.1 4.7-3.7 4.7-7.8 0-4.6-3.2-8.4-5.1-10.6zm-.4 16.5V7.1c0-.2.3-.2.3 0v11.6c0 .2-.3.2-.3 0z" />
      </svg>
    );
  }

  // Cisco / CCNA (bridge bars)
  if (key.includes('ccna') || key.includes('cisco')) {
    return (
      <svg viewBox="0 0 24 16" className={className} fill="currentColor" aria-hidden="true">
        <rect x="1" y="7" width="2" height="5" rx="1" />
        <rect x="5" y="4" width="2" height="8" rx="1" />
        <rect x="9" y="1" width="2" height="11" rx="1" />
        <rect x="13" y="4" width="2" height="8" rx="1" />
        <rect x="17" y="1" width="2" height="11" rx="1" />
        <rect x="21" y="7" width="2" height="5" rx="1" />
      </svg>
    );
  }

  if (key.includes('postman')) return <Send className={className} aria-hidden="true" />;
  if (key.includes('mysql') || key === 'sql' || key.includes('vector')) return <Database className={className} aria-hidden="true" />;
  if (key.includes('react')) return <Atom className={className} aria-hidden="true" />;
  if (key.includes('gpt') || key.includes('llm')) return <Bot className={className} aria-hidden="true" />;
  if (key.includes('generative')) return <Sparkles className={className} aria-hidden="true" />;
  if (key.includes('machine learning') || key.includes('rag')) return <BrainCircuit className={className} aria-hidden="true" />;
  if (key.includes('ocr')) return <ScanLine className={className} aria-hidden="true" />;
  if (key.includes('rapidfuzz')) return <Zap className={className} aria-hidden="true" />;
  if (key.includes('jwt')) return <KeyRound className={className} aria-hidden="true" />;
  if (key.includes('rest')) return <Globe className={className} aria-hidden="true" />;
  if (key.includes('xterm')) return <Terminal className={className} aria-hidden="true" />;
  if (key.includes('random forest')) return <GitBranch className={className} aria-hidden="true" />;
  if (key.includes('scikit') || key.includes('pandas')) return <BarChart3 className={className} aria-hidden="true" />;
  if (key.includes('numpy') || key.includes('data structures')) return <Layers className={className} aria-hidden="true" />;
  if (key.includes('workflow')) return <Workflow className={className} aria-hidden="true" />;
  if (key.includes('event-driven')) return <Activity className={className} aria-hidden="true" />;
  if (key.includes('routing')) return <Route className={className} aria-hidden="true" />;
  if (key.includes('tcp')) return <Network className={className} aria-hidden="true" />;
  if (key.includes('backend') || key.includes('architecture')) return <Server className={className} aria-hidden="true" />;
  if (key.includes('system design') || key.includes('oop')) return <Box className={className} aria-hidden="true" />;
  if (key.includes('sdlc')) return <HardDrive className={className} aria-hidden="true" />;

  return <Cpu className={className} aria-hidden="true" />;
}
