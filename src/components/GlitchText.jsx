/**
 * GlitchText
 * Wraps text in a pseudo-element glitch effect via CSS.
 * Pass `active` to enable continuous fast-glitch mode,
 * otherwise the glitch fires on an ambient slow timer.
 */
export default function GlitchText({ text, className = '', tag: Tag = 'span', active = false }) {
  return (
    <Tag
      className={`glitch-wrapper ${active ? 'glitch-on-hover' : ''} ${className}`}
      data-text={text}
    >
      {text}
    </Tag>
  );
}
