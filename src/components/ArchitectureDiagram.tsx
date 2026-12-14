const remotes = [
  { x: 20, label: "Payments", sub: "React remote" },
  { x: 190, label: "Accounts", sub: "Vue remote" },
  { x: 360, label: "Content", sub: "React remote" },
];

export default function ArchitectureDiagram() {
  return (
    <figure className="art" aria-label="Diagram of a Module Federation microfrontend architecture">
      <svg viewBox="0 0 520 380" role="img" fill="none" stroke="#8fb0ff" strokeWidth={2} fontFamily="Airbnb Cereal App, DM Sans, sans-serif">
        <rect x={150} y={20} width={220} height={74} rx={8} fill="#fff" stroke="none" />
        <text x={260} y={52} textAnchor="middle" fill="#0252FF" stroke="none" fontSize={19} fontWeight={700}>Host shell</text>
        <text x={260} y={75} textAnchor="middle" fill="#01123D" stroke="none" fontSize={13}>routing · shared deps · auth</text>
        <path d="M260 94v40M90 134h340M90 134v34M260 134v34M430 134v34" />
        <g stroke="none">
          {remotes.map((r) => (
            <g key={r.label}>
              <rect x={r.x} y={168} width={140} height={92} rx={8} fill="#0252FF" />
              <text x={r.x + 70} y={204} textAnchor="middle" fill="#fff" fontSize={16} fontWeight={700}>{r.label}</text>
              <text x={r.x + 70} y={228} textAnchor="middle" fill="#E6EDFF" fontSize={12}>{r.sub}</text>
            </g>
          ))}
        </g>
        <path d="M90 260v34M260 260v34M430 260v34M90 294h340" />
        <rect x={60} y={314} width={400} height={48} strokeDasharray="6 5" />
        <text x={260} y={344} textAnchor="middle" fill="#fff" stroke="none" fontSize={15} fontWeight={600}>Design system · shared components</text>
      </svg>
      <p>The kind of architecture I set up at Oxygen X and Winona: one host, independently deployed remotes, one shared design system. Labels are illustrative.</p>
    </figure>
  );
}
