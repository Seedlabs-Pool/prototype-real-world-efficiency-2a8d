import React, { useState, useMemo, useEffect } from 'react';

type ComponentSpec = {
  id: string;
  name: string;
  baselineMass: number;
  optimizedMass: number;
  maxReduction: number;
  costPremium: number;
  safetyMargin: number;
  peakDecel: number;
  surrogateStatus: string;
};

type Powertrain = {
  id: string;
  name: string;
  co2Factor: number;
  energyLabel: string;
};

type DrivingCycle = {
  id: string;
  name: string;
  factor: number;
};

const components: ComponentSpec[] = [
  {
    id: 'bumper',
    name: 'Composite Front Bumper Beam',
    baselineMass: 4.2,
    optimizedMass: 2.1,
    maxReduction: 2.1,
    costPremium: 48,
    safetyMargin: 132,
    peakDecel: 26.4,
    surrogateStatus: 'Validated',
  },
  {
    id: 'crashbox',
    name: 'Aluminum Crash Box (Front)',
    baselineMass: 3.8,
    optimizedMass: 2.4,
    maxReduction: 1.4,
    costPremium: 15,
    safetyMargin: 118,
    peakDecel: 31.2,
    surrogateStatus: 'Converged',
  },
  {
    id: 'attenuator',
    name: 'Rear Impact Attenuator',
    baselineMass: 5.5,
    optimizedMass: 3.2,
    maxReduction: 2.3,
    costPremium: 62,
    safetyMargin: 145,
    peakDecel: 22.8,
    surrogateStatus: 'Optimized',
  },
];

const powertrains: Powertrain[] = [
  { id: 'ice', name: 'Internal Combustion (ICE)', co2Factor: 8.9, energyLabel: '0.35 L / 100 km per 100 kg' },
  { id: 'bev', name: 'Battery Electric (BEV)', co2Factor: 2.4, energyLabel: '0.55 kWh / 100 km per 100 kg' },
  { id: 'phev', name: 'Plug-in Hybrid (PHEV)', co2Factor: 6.2, energyLabel: 'Blended ICE / BEV model' },
];

const cycles: DrivingCycle[] = [
  { id: 'wltp', name: 'WLTP', factor: 1.0 },
  { id: 'epa', name: 'EPA Highway', factor: 0.88 },
  { id: 'rde', name: 'Real-World (RDE)', factor: 1.14 },
];

export default function App() {
  const [selectedComponentId, setSelectedComponentId] = useState<string>(components[0].id);
  const [selectedPowertrainId, setSelectedPowertrainId] = useState<string>(powertrains[0].id);
  const [selectedCycleId, setSelectedCycleId] = useState<string>(cycles[0].id);
  const [massReduction, setMassReduction] = useState<number>(components[0].maxReduction);

  const component = useMemo(() => components.find(c => c.id === selectedComponentId)!, [selectedComponentId]);
  const powertrain = useMemo(() => powertrains.find(p => p.id === selectedPowertrainId)!, [selectedPowertrainId]);
  const cycle = useMemo(() => cycles.find(c => c.id === selectedCycleId)!, [selectedCycleId]);

  useEffect(() => {
    setMassReduction(prev => Math.min(prev, component.maxReduction));
  }, [component]);

  const ervPer100km = powertrain.co2Factor * cycle.factor;
  const actualCo2Reduction = (massReduction / 100) * ervPer100km;
  const fleetSavingsTons = (actualCo2Reduction * 15000 * 200000) / 1_000_000;
  const isSafe = component.safetyMargin >= 100 && component.peakDecel <= 40;

  const scrollToValidator = () => {
    document.getElementById('validator')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <style>{`
        :root {
          --color-primary: #0f4c5c;
          --color-secondary: #f4a261;
          --color-accent: #2a9d8f;
          --color-bg: #f8f9fa;
          --color-card: #ffffff;
          --color-text: #1d3557;
          --color-text-secondary: #2d5a6b;
          --color-success: #2a9d8f;
          --color-danger: #e63946;
          --radius: 12px;
          --radius-sm: 8px;
          --shadow: 0 4px 24px rgba(15, 76, 92, 0.08);
          --max-width: 1120px;
        }
        * { box-sizing: border-box; }
        body { margin: 0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif; background: var(--color-bg); color: var(--color-text); line-height: 1.55; font-size: 16px; }
        h1, h2, h3, h4, p { margin: 0; }
        .container { width: 100%; max-width: var(--max-width); margin: 0 auto; padding: 0 24px; }
        .header { padding: 20px 0; border-bottom: 1px solid rgba(15,76,92,0.1); background: var(--color-card); }
        .header-inner { display: flex; align-items: center; gap: 12px; }
        .logo { width: 40px; height: 40px; color: var(--color-primary); flex-shrink: 0; }
        .brand { display: flex; flex-direction: column; }
        .brand-title { font-size: 20px; font-weight: 700; color: var(--color-primary); letter-spacing: -0.2px; line-height: 1.2; }
        .brand-tagline { font-size: 14px; color: var(--color-text-secondary); line-height: 1.3; margin-top: 2px; }
        .hero { padding: 56px 0 48px; text-align: center; background: linear-gradient(180deg, var(--color-card) 0%, var(--color-bg) 100%); }
        .hero h1 { font-size: clamp(28px, 5vw, 44px); font-weight: 800; color: var(--color-primary); line-height: 1.15; letter-spacing: -0.5px; }
        .hero p { font-size: clamp(16px, 2vw, 20px); color: var(--color-text-secondary); max-width: 720px; margin: 16px auto 0; }
        .cta { margin-top: 32px; display: inline-flex; align-items: center; justify-content: center; gap: 8px; background: var(--color-secondary); color: #1d3557; border: none; padding: 14px 28px; border-radius: var(--radius-sm); font-size: 16px; font-weight: 700; cursor: pointer; box-shadow: 0 4px 12px rgba(244,162,97,0.35); transition: transform .1s ease, box-shadow .1s ease; }
        .cta:hover { transform: translateY(-1px); box-shadow: 0 6px 16px rgba(244,162,97,0.45); }
        .cta:active { transform: translateY(0); }
        .section { padding: 48px 0; }
        .section-alt { background: rgba(15,76,92,0.03); }
        .section-title { font-size: 24px; font-weight: 700; color: var(--color-primary); margin-bottom: 24px; }
        .validator { display: grid; grid-template-columns: 1fr; gap: 24px; }
        @media (min-width: 900px) { .validator { grid-template-columns: 380px 1fr; } }
        .panel { background: var(--color-card); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); }
        .panel h3 { font-size: 16px; font-weight: 700; color: var(--color-primary); margin-bottom: 16px; }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; font-size: 14px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 6px; text-transform: uppercase; letter-spacing: 0.5px; }
        select { width: 100%; background: var(--color-bg); border: 1px solid rgba(15,76,92,0.15); border-radius: var(--radius-sm); padding: 10px 12px; font-size: 15px; color: var(--color-text); font-family: inherit; cursor: pointer; }
        input[type="range"] { width: 100%; margin-top: 6px; }
        .range-meta { display: flex; justify-content: space-between; align-items: center; margin-top: 8px; }
        .range-value { font-size: 15px; font-weight: 700; color: var(--color-primary); }
        .range-max { font-size: 14px; color: var(--color-text-secondary); }
        .certificate { border: 2px solid var(--color-accent); position: relative; overflow: hidden; }
        .certificate::before { content: ""; position: absolute; top: 0; left: 0; right: 0; height: 6px; background: linear-gradient(90deg, var(--color-primary), var(--color-accent)); }
        .cert-header { display: flex; align-items: center; gap: 10px; margin-bottom: 20px; padding-top: 8px; }
        .cert-badge { background: var(--color-accent); color: white; font-size: 12px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; padding: 4px 10px; border-radius: 999px; }
        .cert-title { font-size: 18px; font-weight: 800; color: var(--color-primary); }
        .cert-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid rgba(15,76,92,0.08); font-size: 15px; }
        .cert-row:last-child { border-bottom: none; }
        .cert-label { color: var(--color-text-secondary); }
        .cert-value { font-weight: 700; color: var(--color-text); }
        .cert-highlight { background: rgba(42,157,143,0.08); border-radius: var(--radius-sm); padding: 16px; margin-top: 16px; text-align: center; }
        .cert-highlight-value { font-size: 28px; font-weight: 800; color: var(--color-accent); }
        .cert-highlight-label { font-size: 14px; color: var(--color-text-secondary); margin-top: 4px; }
        .grid-3 { display: grid; grid-template-columns: 1fr; gap: 20px; }
        @media (min-width: 700px) { .grid-3 { grid-template-columns: repeat(3, 1fr); } }
        .card { background: var(--color-card); border-radius: var(--radius); padding: 24px; box-shadow: var(--shadow); }
        .card h4 { font-size: 16px; font-weight: 700; color: var(--color-primary); margin-bottom: 8px; display: flex; align-items: center; gap: 8px; }
        .card p { font-size: 15px; color: var(--color-text-secondary); }
        .icon { width: 20px; height: 20px; color: var(--color-accent); flex-shrink: 0; }
        .footer { text-align: center; padding: 32px 0; font-size: 14px; color: var(--color-text-secondary); border-top: 1px solid rgba(15,76,92,0.1); margin-top: auto; }
        input[type=range] { -webkit-appearance: none; background: transparent; }
        input[type=range]::-webkit-slider-thumb { -webkit-appearance: none; height: 20px; width: 20px; border-radius: 50%; background: var(--color-secondary); cursor: pointer; margin-top: -8px; box-shadow: 0 2px 6px rgba(0,0,0,0.2); border: 2px solid white; }
        input[type=range]::-webkit-slider-runnable-track { width: 100%; height: 4px; cursor: pointer; background: rgba(15,76,92,0.12); border-radius: 2px; }
        input[type=range]::-moz-range-thumb { height: 20px; width: 20px; border-radius: 50%; background: var(--color-secondary); cursor: pointer; border: 2px solid white; box-shadow: 0 2px 6px rgba(0,0,0,0.2); }
        input[type=range]::-moz-range-track { width: 100%; height: 4px; cursor: pointer; background: rgba(15,76,92,0.12); border-radius: 2px; }
        .status-pass { color: var(--color-success); }
        .status-fail { color: var(--color-danger); }
      `}</style>

      <header className="header">
        <div className="container header-inner">
          <svg className="logo" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
            <path d="M20 2 L36 11 V29 L20 38 L4 29 V11 Z" stroke="currentColor" strokeWidth="3" fill="none"/>
            <path d="M14 20 L18 24 L26 16" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
          </svg>
          <div className="brand">
            <span className="brand-title">ImpactVerify</span>
            <span className="brand-tagline">Physics-based ERV certificates for lightweight automotive components</span>
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        <section className="hero">
          <div className="container">
            <h1>Certify lightweight. Validate safety. Reduce fleet CO2.</h1>
            <p>Generate evidence-based Energy Reduction Value certificates that prove your composite components meet crashworthiness standards while delivering real-world emissions savings.</p>
            <button className="cta" data-cta="start-validation" onClick={scrollToValidator}>
              Start Validation
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M5 12h14"/>
                <path d="m12 5 7 7-7 7"/>
              </svg>
            </button>
          </div>
        </section>

        <section id="validator" className="section">
          <div className="container">
            <h2 className="section-title">Real-World Efficiency Validator</h2>
            <div className="validator">
              <div className="panel">
                <h3>Component Configuration</h3>

                <div className="form-group">
                  <label htmlFor="component">Component</label>
                  <select id="component" value={selectedComponentId} onChange={e => setSelectedComponentId(e.target.value)}>
                    {components.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="powertrain">Powertrain</label>
                  <select id="powertrain" value={selectedPowertrainId} onChange={e => setSelectedPowertrainId(e.target.value)}>
                    {powertrains.map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="cycle">Driving Cycle</label>
                  <select id="cycle" value={selectedCycleId} onChange={e => setSelectedCycleId(e.target.value)}>
                    {cycles.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="mass">Mass Reduction Target</label>
                  <input id="mass" type="range" min={0} max={component.maxReduction} step={0.1} value={massReduction} onChange={e => setMassReduction(parseFloat(e.target.value))} />
                  <div className="range-meta">
                    <span className="range-value">{massReduction.toFixed(1)} kg</span>
                    <span className="range-max">Max {component.maxReduction.toFixed(1)} kg</span>
                  </div>
                </div>

                <div style={{ marginTop: 8, padding: 12, background: 'rgba(15,76,92,0.04)', borderRadius: 8, fontSize: 14, color: 'var(--color-text-secondary)' }}>
                  <strong style={{ color: 'var(--color-text)' }}>Surrogate model:</strong> {component.surrogateStatus} • Baseline {component.baselineMass} kg → Optimized {component.optimizedMass} kg
                </div>
              </div>

              <div className="panel certificate">
                <div className="cert-header">
                  <span className="cert-badge">ERV Certified</span>
                  <span className="cert-title">Energy Reduction Value Certificate</span>
                </div>

                <div className="cert-row">
                  <span className="cert-label">Component</span>
                  <span className="cert-value">{component.name}</span>
                </div>
                <div className="cert-row">
                  <span className="cert-label">Mass Reduction</span>
                  <span className="cert-value">{massReduction.toFixed(1)} kg</span>
                </div>
                <div className="cert-row">
                  <span className="cert-label">Powertrain</span>
                  <span className="cert-value">{powertrain.name}</span>
                </div>
                <div className="cert-row">
                  <span className="cert-label">Driving Cycle</span>
                  <span className="cert-value">{cycle.name}</span>
                </div>
                <div className="cert-row">
                  <span className="cert-label">Crashworthiness</span>
                  <span className={`cert-value ${isSafe ? 'status-pass' : 'status-fail'}`}>
                    {isSafe ? 'PASS' : 'REVIEW'} — Margin {component.safetyMargin}%
                  </span>
                </div>
                <div className="cert-row">
                  <span className="cert-label">Peak Deceleration</span>
                  <span className="cert-value">{component.peakDecel} g <span style={{fontWeight: 400, color: 'var(--color-text-secondary)'}}>(Limit 40 g)</span></span>
                </div>
                <div className="cert-row">
                  <span className="cert-label">Surrogate Status</span>
                  <span className="cert-value">{component.surrogateStatus}</span>
                </div>

                <div className="cert-highlight">
                  <div className="cert-highlight-value">{ervPer100km.toFixed(1)} g CO2/km</div>
                  <div className="cert-highlight-label">ERV per 100 kg mass reduction</div>
                </div>

                <div style={{ marginTop: 16, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                  <div style={{ textAlign: 'center', padding: 12, background: 'rgba(15,76,92,0.04)', borderRadius: 8 }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-primary)' }}>{actualCo2Reduction.toFixed(2)} g</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>CO2/km (this part)</div>
                  </div>
                  <div style={{ textAlign: 'center', padding: 12, background: 'rgba(15,76,92,0.04)', borderRadius: 8 }}>
                    <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--color-primary)' }}>{fleetSavingsTons.toFixed(0)} t</div>
                    <div style={{ fontSize: 12, color: 'var(--color-text-secondary)', marginTop: 4 }}>Fleet CO2/year (200k units)</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-alt">
          <div className="container">
            <h2 className="section-title">Why ERV Certificates Matter</h2>
            <div className="grid-3">
              <div className="card">
                <h4>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <circle cx="12" cy="12" r="10"/>
                    <path d="M12 16v-4"/>
                    <path d="M12 8h.01"/>
                  </svg>
                  Close the LCA Gap
                </h4>
                <p>Traditional Life Cycle Assessments underestimate lightweighting benefits. ERV uses physics-based longitudinal dynamics to capture real-world energy savings.</p>
              </div>
              <div className="card">
                <h4>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
                  </svg>
                  Fit for 55 Compliance
                </h4>
                <p>With EU fleet targets tightening, OEMs need auditable proof of CO2 reduction. ERV certificates provide the evidence required for regulatory submissions.</p>
              </div>
              <div className="card">
                <h4>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                    <path d="m9 12 2 2 4-4"/>
                  </svg>
                  OEM Trust & Adoption
                </h4>
                <p>Tier-1 suppliers can justify the cost premium of carbon fiber and aluminum with certified, component-specific safety and efficiency data.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="container">
            <h2 className="section-title">Physics-Based Technical Approach</h2>
            <div className="grid-3">
              <div className="card">
                <h4>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                  Surrogate Structural Model
                </h4>
                <p>Metamodels replace iterative non-linear FEA, enabling rapid optimization for the highest crashworthiness and lightest structure without simulation failure.</p>
              </div>
              <div className="card">
                <h4>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"/>
                    <circle cx="7" cy="17" r="2"/>
                    <circle cx="17" cy="17" r="2"/>
                  </svg>
                  Longitudinal Dynamics
                </h4>
                <p>High-fidelity vehicle simulation across WLTP, EPA, and real-world cycles calculates exact fuel or electricity savings per 100 kg of mass reduction.</p>
              </div>
              <div className="card">
                <h4>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                    <polyline points="14 2 14 8 20 8"/>
                    <line x1="16" y1="13" x2="8" y2="13"/>
                    <line x1="16" y1="17" x2="8" y2="17"/>
                    <polyline points="10 9 9 9 8 9"/>
                  </svg>
                  ERV Certificate
                </h4>
                <p>Automated generation of OEM-ready ERV certificates that combine surrogate-based safety validation with certified energy reduction values.</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container">
          © {new Date().getFullYear()} ImpactVerify. Built for Tier-1 Automotive Suppliers & OEMs.
        </div>
      </footer>
    </div>
  );
}
