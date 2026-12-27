import { initialsOf } from '../../utils/format';

const SIZES = {
  sm: 'tw-h-9 tw-w-9 tw-text-xs',
  md: 'tw-h-11 tw-w-11 tw-text-sm',
  lg: 'tw-h-16 tw-w-16 tw-text-lg',
  xl: 'tw-h-24 tw-w-24 tw-text-2xl',
};

/** Avatar with photo support and initials fallback. */
export default function UserAvatar({ name, photo, size = 'md', className = '' }) {
  return (
    <span
      className={`tw-inline-grid tw-flex-shrink-0 tw-place-items-center tw-overflow-hidden tw-rounded-full tw-bg-forest tw-font-sans tw-font-bold tw-text-cream ${SIZES[size]} ${className}`}
      aria-hidden="true"
    >
      {photo ? (
        <img src={photo} alt="" className="tw-h-full tw-w-full tw-object-cover" />
      ) : (
        initialsOf(name)
      )}
    </span>
  );
}
