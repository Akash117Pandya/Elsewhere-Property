/**
 * A decorative, hand-drawn style neighbourhood map.
 * It is intentionally illustrative — not a real navigation map.
 */
export default function NeighbourhoodMap({ locality, city }) {
  return (
    <div className="map-card">
      <svg
        viewBox="0 0 640 380"
        preserveAspectRatio="xMidYMid slice"
        role="img"
        aria-label={`Illustrated map of the neighbourhood around ${locality}, ${city}`}
      >
        <rect width="640" height="380" fill="#EDF0E7" />

        {/* green cover */}
        <path d="M0 0h235c-20 62-84 78-132 116C68 144 32 150 0 146Z" fill="#DCE7D8" />
        <path d="M430 0h210v182c-70-6-104-48-140-88-28-30-56-58-70-94Z" fill="#DCE7D8" />

        {/* water */}
        <path
          d="M0 310c82-28 144-8 214 10s142 24 208-8 140-56 218-30v98H0Z"
          fill="#D5E3E5"
        />
        <path
          d="M0 330c86-22 148-4 218 12s140 20 204-10 138-52 218-30"
          fill="none"
          stroke="#C2D6DA"
          strokeWidth="2"
          strokeDasharray="3 9"
          strokeLinecap="round"
        />

        {/* minor roads */}
        <path d="M178-10c18 84-8 150 22 214s30 120 34 186" fill="none" stroke="#FAF9F6" strokeWidth="10" strokeLinecap="round" />
        <path d="M520 70c-8 74-46 108-56 170s-48 96-62 150" fill="none" stroke="#FAF9F6" strokeWidth="9" strokeLinecap="round" />
        <path d="M300 132c76 22 150 14 236-18" fill="none" stroke="#FAF9F6" strokeWidth="7" strokeLinecap="round" />
        <path d="M242 232c48 20 114 22 190-4" fill="none" stroke="#FAF9F6" strokeWidth="6" strokeLinecap="round" />

        {/* blocks */}
        <g opacity="0.9">
          <rect x="52" y="186" width="86" height="52" rx="12" fill="#E6DED0" />
          <rect x="62" y="250" width="58" height="38" rx="10" fill="#EFE6D9" />
          <rect x="222" y="44" width="74" height="46" rx="12" fill="#EDE4D7" />
          <rect x="310" y="168" width="76" height="46" rx="12" fill="#E7E1D3" />
          <rect x="420" y="196" width="62" height="42" rx="10" fill="#E6DED0" />
          <rect x="544" y="214" width="56" height="40" rx="10" fill="#EDE4D7" />
          <rect x="566" y="102" width="44" height="36" rx="9" fill="#EFE6D9" />
          <rect x="90" y="58" width="62" height="40" rx="10" fill="#E7E1D3" />
        </g>

        {/* main road */}
        <path
          d="M-20 112c112 36 190-26 300 8s182 64 380-14"
          fill="none"
          stroke="#D8D1C2"
          strokeWidth="18"
          strokeLinecap="round"
        />
        <path
          d="M-20 112c112 36 190-26 300 8s182 64 380-14"
          fill="none"
          stroke="#FAF9F6"
          strokeWidth="14"
          strokeLinecap="round"
        />
        <path
          d="M-20 112c112 36 190-26 300 8s182 64 380-14"
          fill="none"
          stroke="#D8D1C2"
          strokeWidth="1.5"
          strokeDasharray="9 11"
          strokeLinecap="round"
        />

        {/* trees */}
        <g fill="#C5D8C1">
          <circle cx="76" cy="46" r="16" />
          <circle cx="108" cy="24" r="11" />
          <circle cx="42" cy="72" r="10" />
          <circle cx="486" cy="48" r="18" />
          <circle cx="522" cy="30" r="11" />
          <circle cx="450" cy="86" r="9" />
          <circle cx="598" cy="72" r="12" />
        </g>

        {/* pin halo + pin */}
        <circle cx="330" cy="104" r="42" fill="#234B3D" opacity="0.1" />
        <circle cx="330" cy="104" r="25" fill="#234B3D" opacity="0.12" />
        <path
          d="M330 64c-16.6 0-30 13.2-30 29.6 0 22.2 30 48.4 30 48.4s30-26.2 30-48.4C360 77.2 346.6 64 330 64Z"
          fill="#234B3D"
        />
        <circle cx="330" cy="94" r="10.5" fill="#FAF9F6" />
      </svg>

      <span className="map-card__label">
        <strong>{locality}</strong>
        {city}
      </span>
      <span className="map-card__note">Illustrative map · not to scale</span>
    </div>
  );
}
