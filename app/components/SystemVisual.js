import Image from "next/image";

const nodes = [
  { name: "Cloud", detail: "AWS / LINUX", icon: "cloud", position: "cloud-node", route: "M250 190H124V81H88" },
  { name: "Endpoints", detail: "WINDOWS / MACOS", icon: "endpoint", position: "endpoint-node", route: "M250 190H376V81H412" },
  { name: "Access", detail: "ACTIVE DIRECTORY", icon: "access", position: "access-node", route: "M250 190H124V299H88" },
  { name: "Monitoring", detail: "PROMETHEUS / GRAFANA", icon: "monitor", position: "monitor-node", route: "M250 190H376V299H412" },
];

function NodeIcon({ type }) {
  const paths = {
    cloud: "M7 18a5 5 0 0 1-1-9.9 6.5 6.5 0 0 1 12.5 1.7A4.2 4.2 0 0 1 18 18H7Z",
    endpoint: "M3 4h18v12H3V4Zm5 16h8m-4-4v4",
    access: "m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6l8-3Zm-4 9 3 3 5-6",
    monitor: "M3 3v18h18M5 15l4-5 4 3 7-8",
  };
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={paths[type]} />
    </svg>
  );
}

export default function SystemVisual() {
  return (
    <div className="system-visual" aria-label="Juan’s focus: cloud, endpoints, access management, and monitoring">
      <div className="system-toolbar">
        <span><i /> <i /> <i /></span>
        <span>THE CONNECTED SYSTEM</span>
        <span aria-hidden="true">↗</span>
      </div>
      <div className="network-map">
        <span className="map-coordinate" aria-hidden="true">SYS.01 / HUMAN AT THE CORE</span>
        <div className="orbit orbit-outer" aria-hidden="true" />
        <div className="orbit orbit-inner" aria-hidden="true" />
        <svg className="network-lines" viewBox="0 0 500 380" preserveAspectRatio="none" aria-hidden="true">
          <path d={nodes.map((node) => node.route).join(" ")} />
          {nodes.map((node) => (
            <path key={node.name} className="signal" pathLength="100" d={node.route} />
          ))}
          <circle cx="124" cy="190" r="3" /><circle cx="376" cy="190" r="3" />
        </svg>
        {nodes.map((node) => (
          <div className={`network-node ${node.position}`} key={node.name}>
            <NodeIcon type={node.icon} />
            <strong>{node.name}</strong>
            <small>{node.detail}</small>
          </div>
        ))}
        <div className="core-node">
          <div className="core-portrait">
            <Image src="/Juan-pfp.JPG" alt="Juan Zavala" width={140} height={140} priority sizes="140px" />
          </div>
          <span>JUAN ZAVALA</span>
          <small>IT + SYSTEMS + PEOPLE</small>
        </div>
        <span className="map-caption" aria-hidden="true"><span>+</span> CONNECTING THE DOTS <span>+</span></span>
      </div>
      <div className="system-terminal">
        <p><span className="terminal-prompt">juan@portfolio</span><span className="terminal-command">:~$ whoami</span></p>
        <p>Information Systems Specialist <span className="terminal-slash">/</span> Kern Medical</p>
        <p className="terminal-location">Bakersfield, CA <span className="terminal-cursor" aria-hidden="true" /></p>
      </div>
    </div>
  );
}
