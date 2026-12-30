function CakeScene() {
  return (
    <div className="art-cake">
      <div className="cake-candles"><i /><i /><i /><i /></div>
      <div className="cake-tier cake-tier-top" />
      <div className="cake-tier cake-tier-middle" />
      <div className="cake-tier cake-tier-base" />
      <div className="cake-plate" />
    </div>
  );
}

function BalloonsScene() {
  return (
    <div className="art-balloons">
      <i className="balloon balloon-one" />
      <i className="balloon balloon-two" />
      <i className="balloon balloon-three" />
      <i className="balloon balloon-four" />
      <i className="balloon-string string-one" />
      <i className="balloon-string string-two" />
      <i className="balloon-string string-three" />
      <div className="balloon-plinth" />
    </div>
  );
}

function YearScene({ scene, year }) {
  return (
    <div className={`art-year art-year-${scene}`}>
      {scene === 'year-transition' && <span className="year-before">2026</span>}
      <span className="year-number">{year || '2027'}</span>
      <i className="year-orbit orbit-one" />
      <i className="year-orbit orbit-two" />
      <i className="year-orbit orbit-three" />
      <i className="year-burst burst-one" />
      <i className="year-burst burst-two" />
      <i className="year-burst burst-three" />
    </div>
  );
}

function EnvelopeScene() {
  return (
    <div className="art-envelope">
      <div className="envelope-letter">
        <span className="letter-line line-short" />
        <span className="letter-line" />
        <span className="letter-line line-medium" />
      </div>
      <div className="envelope-body" />
      <div className="envelope-flap" />
      <div className="envelope-seal" />
    </div>
  );
}

function RingsScene() {
  return (
    <svg className="art-rings" viewBox="0 0 420 300" role="presentation">
      <defs>
        <linearGradient id="ring-gold" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0" stopColor="var(--art-highlight)" />
          <stop offset=".48" stopColor="var(--art-metal)" />
          <stop offset="1" stopColor="var(--art-shadow)" />
        </linearGradient>
      </defs>
      <ellipse cx="176" cy="158" rx="66" ry="92" fill="none" stroke="url(#ring-gold)" strokeWidth="17" transform="rotate(-27 176 158)" />
      <ellipse cx="246" cy="146" rx="66" ry="92" fill="none" stroke="url(#ring-gold)" strokeWidth="17" transform="rotate(27 246 146)" />
      <path d="M170 76l14 15-14 16-14-16zM239 64l14 15-14 16-14-16z" fill="var(--art-highlight)" />
      <path d="M170 76l14 15-14 16-14-16zM239 64l14 15-14 16-14-16z" fill="none" stroke="var(--art-metal)" strokeWidth="2" />
    </svg>
  );
}

function FloralScene() {
  return (
    <div className="art-florals">
      <i className="flower flower-left"><b /></i>
      <i className="flower flower-center"><b /></i>
      <i className="flower flower-right"><b /></i>
      <i className="flower-leaf leaf-one" />
      <i className="flower-leaf leaf-two" />
      <i className="flower-leaf leaf-three" />
      <i className="flower-stem stem-one" />
      <i className="flower-stem stem-two" />
      <i className="flower-stem stem-three" />
    </div>
  );
}

function CloudsScene() {
  return (
    <div className="art-clouds">
      <i className="cloud cloud-back" />
      <i className="cloud cloud-left" />
      <i className="cloud cloud-right" />
      <i className="cloud cloud-front" />
      <i className="cloud-star star-one" />
      <i className="cloud-star star-two" />
      <i className="cloud-star star-three" />
      <i className="cloud-moon" />
    </div>
  );
}

function ArchitectureScene() {
  return (
    <div className="art-architecture">
      <i className="arch-frame arch-back" />
      <i className="arch-frame arch-mid" />
      <i className="arch-frame arch-front" />
      <i className="arch-light light-one" />
      <i className="arch-light light-two" />
      <i className="arch-platform" />
    </div>
  );
}

function CoastalScene() {
  return (
    <div className="art-coast">
      <i className="coast-sun" />
      <i className="coast-horizon" />
      <i className="coast-wave wave-back" />
      <i className="coast-wave wave-front" />
      <i className="coast-platform" />
    </div>
  );
}

function StarlightScene() {
  return (
    <div className="art-starlight">
      <i className="starlight-arch" />
      <i className="starlight-constellation constellation-one" />
      <i className="starlight-constellation constellation-two" />
      <i className="starlight-star star-one" />
      <i className="starlight-star star-two" />
      <i className="starlight-star star-three" />
      <i className="starlight-star star-four" />
      <i className="starlight-star star-five" />
      <i className="starlight-star star-six" />
      <i className="starlight-orbit" />
    </div>
  );
}

function ConfettiScene() {
  return (
    <div className="art-confetti">
      {Array.from({ length: 18 }, (_, index) => (
        <i
          className={`confetti confetti-${index % 6}`}
          key={index}
          style={{ '--confetti-index': index }}
        />
      ))}
      <i className="confetti-orb orb-one" />
      <i className="confetti-orb orb-two" />
      <i className="confetti-orb orb-three" />
    </div>
  );
}

function GraduationScene({ scene }) {
  return (
    <div className={`art-graduation art-graduation-${scene}`}>
      {scene === 'diploma' ? (
        <div className="diploma-roll"><i /><b /></div>
      ) : (
        <div className="graduation-cap">
          <i className="cap-board" />
          <i className="cap-base" />
          <i className="cap-tassel" />
        </div>
      )}
      <i className="grad-star grad-star-one" />
      <i className="grad-star grad-star-two" />
      <i className="grad-star grad-star-three" />
    </div>
  );
}

function HeartScene() {
  return (
    <div className="art-hearts">
      <i className="heart heart-one" />
      <i className="heart heart-two" />
      <i className="heart heart-three" />
      <i className="heart-orbit" />
    </div>
  );
}

function LanternScene() {
  return (
    <div className="art-lanterns">
      <i className="lantern-crescent" />
      <i className="lantern lantern-left"><b /></i>
      <i className="lantern lantern-center"><b /></i>
      <i className="lantern lantern-right"><b /></i>
      <i className="lantern-star star-one" />
      <i className="lantern-star star-two" />
    </div>
  );
}

function SnowglobeScene() {
  return (
    <div className="art-snowglobe">
      <div className="snowglobe-glass">
        <i className="snow-tree tree-back" />
        <i className="snow-tree tree-front" />
        <i className="snowflake snow-one" />
        <i className="snowflake snow-two" />
        <i className="snowflake snow-three" />
      </div>
      <div className="snowglobe-base" />
    </div>
  );
}

const SCENE_COMPONENTS = {
  cake: CakeScene,
  balloons: BalloonsScene,
  'year-transition': YearScene,
  fireworks: YearScene,
  'year-gala': YearScene,
  'neon-year': YearScene,
  envelope: EnvelopeScene,
  rings: RingsScene,
  coast: CoastalScene,
  florals: FloralScene,
  clouds: CloudsScene,
  architecture: ArchitectureScene,
  confetti: ConfettiScene,
  'graduation-cap': GraduationScene,
  diploma: GraduationScene,
  stars: StarlightScene,
  hearts: HeartScene,
  lanterns: LanternScene,
  snowglobe: SnowglobeScene,
};

export default function InvitationArtwork({ experience, compact = false, opened = false, paused = false }) {
  const Scene = SCENE_COMPONENTS[experience.scene] || ArchitectureScene;
  const sceneProps = experience.scene.startsWith('year') || experience.scene === 'fireworks' || experience.scene === 'neon-year'
    ? { scene: experience.scene, year: experience.year }
    : { scene: experience.scene };

  return (
    <div
      className={`invite-artwork palette-${experience.palette}${compact ? ' is-compact' : ''}${opened ? ' is-open' : ''}${paused ? ' is-paused' : ''}`}
      aria-hidden="true"
    >
      <div className="art-atmosphere" />
      <div className="art-specks"><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <Scene {...sceneProps} />
      <div className="art-floor" />
    </div>
  );
}
