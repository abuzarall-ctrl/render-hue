// src/components/DashboardMockups.jsx
const cardStyle = {
  background: "#0a0f0d",
  border: "1px solid #163229",
  borderRadius: "12px",
  padding: "20px",
  color: "#f0ece1",
  fontFamily: "inherit",
  width: "100%",
  height: "100%",
  boxSizing: "border-box",
};

const stat = {
  background: "#0d1512",
  border: "0.5px solid #163229",
  borderRadius: "8px",
  padding: "10px",
};

const statLabel = { fontSize: "11px", color: "#c4c1ba" };
const statValue = { fontSize: "20px", fontWeight: 500, color: "#5dcaa5" };
const eyebrow = {
  fontSize: "13px",
  letterSpacing: "1px",
  color: "#5dcaa5",
  marginBottom: "16px",
};

export function UIUXMockup() {
  return (
    <div style={cardStyle}>
      <div style={eyebrow}>UX / UI DESIGN STUDIO</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "10px", marginBottom: "12px" }}>
        <div style={stat}><div style={statLabel}>Projects</div><div style={statValue}>24</div></div>
        <div style={stat}><div style={statLabel}>Screens</div><div style={statValue}>186</div></div>
        <div style={stat}><div style={statLabel}>User tests</div><div style={statValue}>12</div></div>
      </div>
      <div style={{ ...stat, padding: "12px" }}>
        <div style={statLabel}>Design process</div>
        <div style={{ display: "flex", gap: "8px", marginTop: "8px" }}>
          {[1, 1, 0, 0].map((on, i) => (
            <span
              key={i}
              style={{
                flex: 1,
                height: "4px",
                borderRadius: "2px",
                background: on ? "#1d9e75" : "#2c2c2a",
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function GraphicDesignMockup() {
  return (
    <div style={cardStyle}>
      <div style={eyebrow}>GRAPHIC DESIGN STUDIO</div>
      <div style={{ ...stat, marginBottom: "12px", padding: "16px", textAlign: "center" }}>
        <div style={{ fontSize: "16px", fontWeight: 500 }}>Creative design solutions</div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px" }}>
        <div style={stat}><div style={statLabel}>Layers</div><div style={statValue}>8</div></div>
        <div style={stat}><div style={statLabel}>Templates</div><div style={statValue}>32</div></div>
      </div>
    </div>
  );
}

export function SaasMockup() {
  return (
    <div style={cardStyle}>
      <div style={eyebrow}>SAAS DASHBOARD</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" }}>
        <div style={stat}><div style={statLabel}>Total users</div><div style={statValue}>12,846</div></div>
        <div style={stat}><div style={statLabel}>MRR</div><div style={statValue}>$68,432</div></div>
      </div>
      <div style={{ ...stat, padding: "12px" }}>
        <div style={statLabel}>Growth rate</div>
        <div style={{ fontSize: "18px", fontWeight: 500, color: "#5dcaa5" }}>+24.8%</div>
      </div>
    </div>
  );
}

export function AIAutomationMockup() {
  return (
    <div style={cardStyle}>
      <div style={eyebrow}>AI AUTOMATION HUB</div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", marginBottom: "12px" }}>
        <div style={stat}><div style={statLabel}>Automations</div><div style={statValue}>128</div></div>
        <div style={stat}><div style={statLabel}>Success rate</div><div style={statValue}>98.6%</div></div>
      </div>
      <div style={{ ...stat, padding: "12px", display: "flex", justifyContent: "space-between" }}>
        <span style={{ fontSize: "12px", color: "#c4c1ba" }}>Tasks executed</span>
        <span style={{ fontSize: "12px", color: "#5dcaa5" }}>3,680</span>
      </div>
    </div>
  );
}
