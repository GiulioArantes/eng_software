const RISK_TIERS = [
  {
    tier: 'gold-tier',
    emoji: '🟢',
    label: 'Ouro — Proteja',
    desc: 'Alto faturamento + baixos cancelamentos',
    clients: [
      { nome: 'FARCURA', fat: 'R$ 18.500', canc: 1 },
      { nome: 'PERFUMARIA LUXO', fat: 'R$ 22.800', canc: 0 },
      { nome: 'FARMÁCIA CENTRAL', fat: 'R$ 14.200', canc: 0 },
    ],
  },
  {
    tier: 'alert-tier',
    emoji: '🟡',
    label: 'Alerta — Monitore',
    desc: 'Alto faturamento + muitos cancelamentos',
    clients: [{ nome: 'BELEZA PURA', fat: 'R$ 16.400', canc: 2 }],
  },
  {
    tier: 'risk-tier',
    emoji: '🔴',
    label: 'Risco — Ação',
    desc: 'Baixo faturamento ou inatividade',
    clients: [{ nome: 'PERLIXA', fat: 'R$ 0', canc: 0 }],
  },
];

export default function BiRiscoClientes() {
  return (
    <div className="page-content">
      <div className="story-banner">
        <div className="story-icon">🛡️</div>
        <div>
          <div className="story-title">Matriz de Risco de Clientes</div>
          <div className="story-desc">
            Classifica quem merece benefícios e quem precisa de política mais rigorosa.
          </div>
        </div>
      </div>

      <div className="risk-matrix">
        {RISK_TIERS.map((tier) => (
          <div key={tier.label} className={`risk-card ${tier.tier}`}>
            <div className="risk-emoji">{tier.emoji}</div>
            <div className="risk-label">{tier.label}</div>
            <div style={{ fontSize: 11, color: '#888', marginBottom: 10 }}>{tier.desc}</div>
            <div className="risk-clients">
              {tier.clients.map((c) => (
                <div
                  key={c.nome}
                  style={{ padding: '6px 0', borderBottom: '1px solid rgba(0,0,0,0.08)' }}
                >
                  <strong>{c.nome}</strong> — {c.fat} | {c.canc} canc.
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
