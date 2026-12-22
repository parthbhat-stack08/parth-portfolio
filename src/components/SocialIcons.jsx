import { Github, Linkedin } from 'lucide-react';

/** Crisp LeetCode emblem matching Lucide's 24x24 icon weight */
export function LeetCodeIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.1"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M13.5 3.5L6.5 10.5C4.5 12.5 4.5 15.8 6.5 17.8L7.2 18.5C9.2 20.5 12.5 20.5 14.5 18.5L17.5 15.5" />
      <path d="M10.5 12.5H19" />
      <path d="M14.5 6.5L17 4" />
    </svg>
  );
}

export function SocialIcon({ id, className = 'w-4 h-4' }) {
  if (id === 'github') return <Github className={className} aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className={className} aria-hidden="true" />;
  if (id === 'leetcode') return <LeetCodeIcon className={className} />;
  return null;
}
