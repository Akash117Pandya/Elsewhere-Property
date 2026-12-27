import { initialsOf } from '../../utils/format';

const TONES = ['sage', 'clay', 'sand', 'forest', 'plum'];

const toneFor = (name = '') => {
  const sum = [...name].reduce((total, char) => total + char.charCodeAt(0), 0);
  return TONES[sum % TONES.length];
};

export default function Avatar({ name = '', size = 'md', tone, className = '' }) {
  return (
    <span
      className={`avatar avatar--${size} avatar--${tone || toneFor(name)} ${className}`}
      aria-hidden="true"
    >
      {initialsOf(name)}
    </span>
  );
}
