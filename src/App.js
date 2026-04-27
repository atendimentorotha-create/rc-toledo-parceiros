import React, { useEffect, useState } from "react";

const DEFAULT_CONTENT = {
  whatsappNumber: "5562982046868",
  whatsappMessage:
    "Olá, vi a apresentação da RC Toledo Parceiros e quero me tornar parceiro Haskell em Goiás. Pode me ajudar com o mix inicial?",
  brandName: "RC Toledo Parceiros",
  heroBadge: "RC Toledo • Representante exclusivo Haskell em Goiás",
  heroTitle: "RC Toledo, a força oficial da Haskell em Goiás",
  heroSubtitle:
    "A RC Toledo conecta farmácias, perfumarias, salões e lojas de cosméticos a mais de 400 itens Haskell, com suporte comercial e atendimento consultivo.",
  heroImage:
    "https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?q=80&w=1200&auto=format&fit=crop",
  heroSideImage: "",
  heroImages: [],
  teamImage:
    "https://images.unsplash.com/photo-1556761175-b413da4baf72?q=80&w=1200&auto=format&fit=crop",
  aboutTitle: "RC Toledo, representante oficial Haskell em Goiás",
  aboutText:
    "A RC Toledo é uma empresa especializada na distribuição e desenvolvimento comercial de cosméticos profissionais, atuando como representante exclusivo da Haskell no estado de Goiás. Trabalhamos conectando marcas fortes a lojistas, farmácias e salões, com foco em crescimento sustentável, giro de produtos e relacionamento de longo prazo.",
  aboutExtra: [
    "Atuação focada no estado de Goiás",
    "Representação oficial da marca Haskell",
    "Atendimento consultivo para lojistas e distribuidores",
    "Suporte completo para crescimento de vendas",
  ],
  authority: [
    { number: "+10", label: "anos de experiência" },
    { number: "+200", label: "clientes parceiros" },
    { number: "+50", label: "cidades atendidas" },
    { number: "+400", label: "itens Haskell" },
  ],
  finalTitle: "Sua loja pronta para vender mais com Haskell",
  finalText:
    "Seja parceiro RC Toledo e tenha acesso ao mix Haskell com orientação comercial, suporte e uma apresentação pensada para ajudar sua loja a crescer.",
  storeUrl: "https://www.rctoledo.com.br",
  storeTitle: "Conheça também nossa loja online RC Toledo",
  storeText:
    "Veja novidades, conheça produtos e acompanhe oportunidades do nosso portfólio. Ao se tornar parceiro RC Toledo, você terá acesso a condições exclusivas de distribuição, preços diferenciados e maior potencial de lucro para revender Haskell em sua região.",
  lines: [
    {
      name: "Acidificante Redutor de pH",
      tag: "Tratamento profissional",
      description:
        "Produto técnico com alto valor percebido, ideal para reconstrução e equilíbrio do pH dos fios.",
      image:
        "https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=900&auto=format&fit=crop",
    },
    {
      name: "Cavalo Forte",
      tag: "Força e crescimento",
      description:
        "Linha líder de vendas para fortalecimento e crescimento capilar, com alta procura no mercado.",
      image:
        "https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=900&auto=format&fit=crop",
    },
    {
      name: "Mandioca",
      tag: "Hidratação e brilho",
      description:
        "Uma das linhas mais conhecidas da Haskell, excelente para giro e recompra frequente.",
      image:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?q=80&w=900&auto=format&fit=crop",
    },
    {
      name: "Murumuru",
      tag: "Nutrição intensa",
      description:
        "Indicado para cabelos ressecados, com ótimo apelo comercial e resultado imediato.",
      image:
        "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=900&auto=format&fit=crop",
    },
  ],
  benefits: [
    {
      title: "Representação exclusiva",
      text: "Atendimento oficial Haskell no estado de Goiás, com segurança e relacionamento direto.",
    },
    {
      title: "Mix estratégico",
      text: "Linhas pensadas para giro, reposição, variedade e diferentes perfis de negócio.",
    },
    {
      title: "Suporte comercial",
      text: "Equipe preparada para orientar o cliente na escolha do melhor mix inicial.",
    },
  ],
  customerTypes: [
    { title: "Farmácias", text: "Mix com produtos de giro, linhas conhecidas e reposição recorrente." },
    { title: "Perfumarias", text: "Variedade para prateleira, indicação por necessidade capilar e alto apelo visual." },
    { title: "Lojas de cosméticos", text: "Portfólio completo para montar uma seção Haskell forte e competitiva." },
    { title: "Salões de beleza", text: "Produtos para indicação profissional, tratamento e fidelização de clientes." },
  ],
};

const STORAGE_KEY = "rc_toledo_parceiros_premium_v2";
const ADMIN_PASSWORD = "rctoledo";

const styles = {
  page: { minHeight: "100vh", background: "#f8fafc", color: "#0f172a", fontFamily: "Arial, sans-serif" },
  container: { maxWidth: 1180, margin: "0 auto", padding: "0 22px" },
  hero: { background: "linear-gradient(135deg,#fff7ed,#ffffff 45%,#fef3c7)", color: "#0f172a", padding: "70px 0 90px" },
  heroGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 40, alignItems: "center" },
  badge: { display: "inline-block", padding: "10px 16px", borderRadius: 999, background: "rgba(255,255,255,.12)", border: "1px solid rgba(255,255,255,.2)", fontWeight: 700, fontSize: 14 },
  h1: { fontSize: 56, lineHeight: 1.08, margin: "22px 0", fontWeight: 900, letterSpacing: -1 },
  h2: { fontSize: 38, lineHeight: 1.1, margin: "0 0 16px", fontWeight: 900 },
  p: { fontSize: 18, lineHeight: 1.65, color: "#475569" },
  heroP: { fontSize: 18, lineHeight: 1.7, color: "#334155" },
  btn: { display: "inline-flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 999, padding: "14px 22px", background: "#059669", color: "white", fontWeight: 800, textDecoration: "none", cursor: "pointer" },
  btnDark: { display: "inline-flex", alignItems: "center", justifyContent: "center", border: 0, borderRadius: 999, padding: "14px 22px", background: "#020617", color: "white", fontWeight: 800, textDecoration: "none", cursor: "pointer" },
  imageCard: { background: "rgba(255,255,255,.88)", borderRadius: 32, padding: 18, boxShadow: "0 28px 80px rgba(15,23,42,.18)", border: "1px solid rgba(15,23,42,.08)" },
  premiumStats: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(120px,1fr))", gap: 0, background: "linear-gradient(135deg,#064e3b,#022c22)", borderRadius: 24, overflow: "hidden", boxShadow: "0 18px 40px rgba(6,78,59,.25)" },
  section: { padding: "76px 0" },
  center: { textAlign: "center", maxWidth: 820, margin: "0 auto 40px" },
  grid3: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))", gap: 20 },
  grid4: { display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 20 },
  card: { background: "white", borderRadius: 26, padding: 26, boxShadow: "0 10px 28px rgba(15,23,42,.08)", border: "1px solid #e2e8f0" },
  darkSection: { background: "#020617", color: "white", padding: "76px 0" },
  input: { width: "100%", boxSizing: "border-box", padding: 14, borderRadius: 16, border: "1px solid #cbd5e1", fontSize: 14 },
  label: { display: "block", fontWeight: 800, marginBottom: 8, color: "#334155" },
  fixedEdit: { position: "fixed", right: 20, bottom: 20, zIndex: 50, border: 0, borderRadius: 999, padding: "13px 18px", background: "#020617", color: "white", fontWeight: 800, cursor: "pointer", boxShadow: "0 10px 25px rgba(0,0,0,.25)" },
  modalOverlay: { position: "fixed", inset: 0, background: "rgba(2,6,23,.72)", zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center", padding: 20 },
  modal: { width: "100%", maxWidth: 560, background: "white", borderRadius: 28, padding: 26, boxShadow: "0 30px 80px rgba(0,0,0,.4)" },
};

function mergeContent(base, saved) {
  return { ...base, ...(saved || {}) };
}

function loadContent() {
  try {
    if (typeof window === "undefined") return DEFAULT_CONTENT;
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved ? mergeContent(DEFAULT_CONTENT, JSON.parse(saved)) : DEFAULT_CONTENT;
  } catch {
    return DEFAULT_CONTENT;
  }
}

function storeContent(content) {
  try {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
    }
  } catch {}
}

function getWhatsappUrl(content, lead) {
  const cleanNumber = String(content.whatsappNumber || "").replace(/\D/g, "");
  let message = content.whatsappMessage || "";

  if (lead) {
    message += "\n\nDados do interessado:";
    message += "\nNome completo: " + lead.nomeCompleto;
    message += "\nTelefone: " + lead.telefone;
    message += "\nCNPJ: " + lead.cnpj;
    message += "\nNome da loja/comércio: " + lead.nomeLoja;
    if (lead.investimento && Number(lead.investimento) > 0) {
      message += "\nInvestimento informado: R$ " + lead.investimento;
      message += "\nStatus: Lead com potencial (simulou investimento)";
    }
  }

  return cleanNumber ? "https://wa.me/" + cleanNumber + "?text=" + encodeURIComponent(message) : "#";
}

function Field({ label, value, onChange, textarea, required }) {
  return (
    <label style={{ display: "block" }}>
      <span style={styles.label}>{label}</span>
      {textarea ? (
        <textarea value={value || ""} required={required} onChange={(e) => onChange(e.target.value)} style={{ ...styles.input, minHeight: 95 }} />
      ) : (
        <input value={value || ""} required={required} onChange={(e) => onChange(e.target.value)} style={styles.input} />
      )}
    </label>
  );
}

function ImageUploadField({ label, value, onChange }) {
  function handleFile(event) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (readerEvent) => {
      onChange(readerEvent.target.result);
    };
    reader.readAsDataURL(file);
  }

  return (
    <div>
      <span style={styles.label}>{label}</span>
      <input type="file" accept="image/*" onChange={handleFile} style={styles.input} />
      {value && (
        <div style={{ marginTop: 12 }}>
          <img src={value} alt={label} style={{ width: "100%", maxWidth: 280, height: 150, objectFit: "cover", borderRadius: 16, border: "1px solid #e2e8f0" }} />
        </div>
      )}
    </div>
  );
}

function LeadModal({ content, onClose, investimento }) {
  const [lead, setLead] = useState({ nomeCompleto: "", telefone: "", cnpj: "", nomeLoja: "" });
  const [whatsappLink, setWhatsappLink] = useState("");

  function updateLead(field, value) {
    setLead((prev) => ({ ...prev, [field]: value }));
  }

  function submit(e) {
    e.preventDefault();
    setWhatsappLink(getWhatsappUrl(content, { ...lead, investimento }));
  }

  return (
    <div style={styles.modalOverlay}>
      <div style={styles.modal}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 16 }}>
          <div>
            <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Cadastro de interesse</div>
            <h2 style={{ ...styles.h2, marginTop: 18, fontSize: 30 }}>Quero ser parceiro RC Toledo</h2>
            <p style={{ ...styles.p, fontSize: 15 }}>Preencha seus dados para iniciar o atendimento.</p>
          </div>
          <button onClick={onClose} style={{ height: 38, width: 38, borderRadius: 999, border: 0, cursor: "pointer", fontWeight: 900 }}>X</button>
        </div>

        <form onSubmit={submit} style={{ display: "grid", gap: 14, marginTop: 20 }}>
          <Field label="Nome completo" value={lead.nomeCompleto} onChange={(v) => updateLead("nomeCompleto", v)} required />
          <Field label="Telefone" value={lead.telefone} onChange={(v) => updateLead("telefone", v)} required />
          <Field label="CNPJ" value={lead.cnpj} onChange={(v) => updateLead("cnpj", v)} required />
          <Field label="Nome da loja ou comércio" value={lead.nomeLoja} onChange={(v) => updateLead("nomeLoja", v)} required />
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginTop: 6 }}>
            <button type="button" onClick={onClose} style={{ ...styles.btnDark, background: "#e2e8f0", color: "#0f172a" }}>Cancelar</button>
            <button type="submit" style={{ ...styles.btn, flex: 1 }}>Gerar link do WhatsApp</button>
          </div>
        </form>

        {whatsappLink && (
          <div style={{ marginTop: 18, padding: 16, background: "#ecfdf5", borderRadius: 16 }}>
            <strong style={{ display: "block", marginBottom: 10 }}>Dados prontos!</strong>
            <a href={whatsappLink} target="_blank" rel="noreferrer" style={{ ...styles.btn, width: "100%" }}>
              Abrir WhatsApp com os dados preenchidos
            </a>
          </div>
        )}
      </div>
    </div>
  );
}

function HeroCarousel({ images }) {
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    if (!images || images.length <= 1) return;
    const interval = setInterval(() => setCurrentImage((prev) => (prev + 1) % images.length), 3500);
    return () => clearInterval(interval);
  }, [images?.length]);

  if (!images || images.length === 0) return null;

  return (
    <div style={{ marginTop: 34, borderRadius: 28, overflow: "hidden", background: "white", boxShadow: "0 20px 50px rgba(15,23,42,.14)", border: "1px solid #e2e8f0" }}>
      <img src={images[currentImage]} alt="Campanha Haskell" style={{ width: "100%", height: 420, objectFit: "cover", display: "block" }} />
      <div style={{ padding: 18 }}>
        <h2 style={{ margin: 0, fontSize: 26 }}>Aumente seu faturamento com Haskell</h2>
        <p style={{ marginTop: 8, color: "#475569" }}>Conheça linhas, campanhas e oportunidades que podem fortalecer sua loja.</p>
        {images.length > 1 && (
          <div style={{ display: "flex", gap: 8, marginTop: 14 }}>
            {images.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentImage(index)}
                style={{ width: currentImage === index ? 28 : 10, height: 10, borderRadius: 999, border: 0, background: currentImage === index ? "#047857" : "#cbd5e1", cursor: "pointer" }}
                aria-label={`Ir para imagem ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function InvestmentSimulator({ onSimulate }) {
  const [value, setValue] = useState(0);
  const investimento = Number(value || 0);
  const precoMedioKit = 1000;
  const itensPorKit = 20;
  const kits = Math.floor(investimento / precoMedioKit);
  const totalItens = kits * itensPorKit;
  const porte = investimento >= 10000 ? "Grande potencial" : investimento >= 3000 ? "Médio potencial" : investimento > 0 ? "Potencial inicial" : "";

  return (
    <div style={{ ...styles.card, maxWidth: 760, margin: "0 auto" }}>
      <label style={styles.label}>Quanto deseja investir (R$)</label>
      <input
        type="number"
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
          if (onSimulate) onSimulate(e.target.value);
        }}
        style={{ ...styles.input, marginBottom: 20 }}
        placeholder="Ex: 5000"
      />

      {investimento > 0 && (
        <div style={{ marginTop: 20 }}>
          <div style={{ fontSize: 18, fontWeight: 800, marginBottom: 10 }}>Com esse investimento você pode iniciar com:</div>
          <ul style={{ lineHeight: 1.8, color: "#334155", fontWeight: 600 }}>
            <li>✔ Aproximadamente {kits} kits iniciais</li>
            <li>✔ Cerca de {totalItens} produtos no estoque</li>
            <li>✔ Mix equilibrado para giro e variedade</li>
            <li>✔ Apoio comercial da RC Toledo</li>
            <li>✔ Indicação de linhas com maior saída</li>
          </ul>
          <div style={{ marginTop: 20, padding: 16, background: "#ecfdf5", borderRadius: 16 }}>
            <strong>Classificação:</strong> {porte}. Bônus: orientação completa + sugestão de mix personalizada + apoio de vendas.
          </div>
        </div>
      )}
    </div>
  );
}

function PublicPage({ content, goAdmin }) {
  const [showLeadModal, setShowLeadModal] = useState(false);
  const [investimentoSimulado, setInvestimentoSimulado] = useState(0);

  return (
    <main style={styles.page}>
      {showLeadModal && <LeadModal content={content} investimento={investimentoSimulado} onClose={() => setShowLeadModal(false)} />}
      <button onClick={goAdmin} style={styles.fixedEdit}>Editar</button>

      <section style={styles.hero}>
        <div style={styles.container}>
          <div style={styles.heroGrid}>
            <div>
              <div style={{ ...styles.badge, background: "#fff7ed", color: "#065f46", border: "1px solid #fde68a", boxShadow: "0 8px 20px rgba(251,191,36,.16)" }}>★ RC TOLEDO DISTRIBUIDORA</div>
              <h1 style={{ ...styles.h1, color: "#0f172a" }}>Distribuidora oficial <span style={{ color: "#047857" }}>Haskell</span> em Goiás</h1>
              <p style={{ ...styles.heroP, maxWidth: 620 }}>Seu parceiro estratégico para montar um mix forte, vender mais e trabalhar com uma das marcas mais desejadas do mercado de cosméticos capilares.</p>

              <div style={{ display: "flex", gap: 18, flexWrap: "wrap", marginTop: 26, color: "#0f172a", fontWeight: 800 }}>
                <span>✓ Produtos 100% originais</span>
                <span>✓ Suporte especializado</span>
                <span>✓ Mix com +400 itens</span>
              </div>

              <div style={{ marginTop: 34, ...styles.premiumStats }}>
                {[["+400", "itens para sua loja vender mais"], ["+200", "clientes ativos em Goiás"], ["+50", "cidades atendidas"], ["100%", "produtos originais Haskell"]].map(([number, label], index) => (
                  <div key={index} style={{ padding: 20, textAlign: "center", borderRight: index < 3 ? "1px solid rgba(255,255,255,.18)" : 0 }}>
                    <div style={{ color: "#fcd34d", fontSize: 30, fontWeight: 900 }}>{number}</div>
                    <div style={{ color: "white", fontSize: 14, fontWeight: 700, lineHeight: 1.35 }}>{label}</div>
                  </div>
                ))}
              </div>

              <div style={{ display: "flex", gap: 12, flexWrap: "wrap", marginTop: 28 }}>
                <a href="#quem-somos" style={styles.btn}>Conhecer a RC Toledo</a>
                <button onClick={() => setShowLeadModal(true)} style={{ ...styles.btnDark, background: "#0f172a" }}>Quero ser parceiro</button>
              </div>
            </div>

            <div style={{ position: "relative" }}>
              <div style={{ position: "absolute", inset: "auto -20px -20px auto", width: 220, height: 220, background: "#fcd34d", borderRadius: "999px", filter: "blur(70px)", opacity: .55 }} />
              <div style={{ ...styles.imageCard, position: "relative", padding: 0, overflow: "hidden" }}>
                <img src={content.heroSideImage || content.heroImage} alt="Modelo com produto Haskell" style={{ width: "100%", height: 560, objectFit: "cover", objectPosition: "center", display: "block" }} />
                <div style={{ position: "absolute", left: 24, right: 24, bottom: 24, background: "rgba(255,255,255,.92)", color: "#0f172a", borderRadius: 24, padding: 22, boxShadow: "0 18px 50px rgba(15,23,42,.18)" }}>
                  <div style={{ color: "#047857", fontWeight: 900, fontSize: 14 }}>Seja nosso parceiro</div>
                  <div style={{ fontSize: 26, fontWeight: 900, lineHeight: 1.15 }}>Aumente seu faturamento com Haskell</div>
                  <p style={{ ...styles.p, fontSize: 15, margin: "10px 0 0" }}>Preencha seus dados e nossa equipe direciona o consultor ideal.</p>
                </div>
              </div>
            </div>
          </div>
          <HeroCarousel images={content.heroImages || []} />
        </div>
      </section>

      <section id="quem-somos" style={{ ...styles.section, background: "white" }}>
        <div style={styles.container}>
          <div style={styles.heroGrid}>
            <div>
              <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Quem somos</div>
              <h2 style={styles.h2}>{content.aboutTitle}</h2>
              <p style={styles.p}>{content.aboutText}</p>
              <ul style={{ marginTop: 16, lineHeight: 1.8, fontWeight: 600, color: "#334155" }}>
                {content.aboutExtra?.map((item, i) => <li key={i}>✔ {item}</li>)}
              </ul>
            </div>
            <div style={{ background: "linear-gradient(135deg,#020617,#064e3b)", borderRadius: 28, padding: 26 }}>
              <div style={styles.grid3}>
                {content.authority?.map((stat, index) => (
                  <div key={index} style={{ background: "white", borderRadius: 22, padding: 22, textAlign: "center" }}>
                    <div style={{ fontSize: 36, fontWeight: 900, color: "#047857" }}>{stat.number}</div>
                    <div style={{ color: "#475569", fontWeight: 700 }}>{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={{ ...styles.section, background: "#f8fafc" }}>
        <div style={styles.container}>
          <div style={styles.heroGrid}>
            <div style={styles.imageCard}>
              <img src={content.teamImage} alt="Equipe comercial RC Toledo" style={{ width: "100%", height: 360, objectFit: "cover", borderRadius: 22 }} />
            </div>
            <div>
              <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Equipe comercial treinada</div>
              <h2 style={styles.h2}>Pessoas preparadas para apoiar o crescimento do seu negócio</h2>
              <p style={styles.p}>A RC Toledo trabalha com uma equipe comercial capacitada para orientar lojistas, farmácias, perfumarias e salões na escolha do melhor mix Haskell para cada perfil de cliente.</p>
              <ul style={{ marginTop: 16, lineHeight: 1.8, fontWeight: 600, color: "#334155" }}>
                <li>✔ Atendimento consultivo</li>
                <li>✔ Treinamento e conhecimento de produto</li>
                <li>✔ Apoio para montagem de mix</li>
                <li>✔ Direcionamento para giro e recompra</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.center}>
            <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>{content.brandName}</div>
            <h2 style={styles.h2}>Uma apresentação comercial que gera confiança antes da primeira compra</h2>
            <p style={styles.p}>Mostre força, estrutura e oportunidade para o cliente entender que a parceria com a RC Toledo vai além do pedido.</p>
          </div>
          <div style={styles.grid3}>
            {content.benefits.map((item, index) => (
              <div key={index} style={styles.card}>
                <div style={{ fontSize: 28, color: "#059669" }}>✓</div>
                <h3>{item.title}</h3>
                <p style={{ ...styles.p, fontSize: 16 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ ...styles.section, background: "white" }}>
        <div style={styles.container}>
          <div style={styles.center}>
            <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Clientes que atendemos</div>
            <h2 style={styles.h2}>Soluções para diferentes modelos de negócio</h2>
            <p style={styles.p}>A RC Toledo ajuda cada cliente a escolher o mix ideal conforme seu perfil, público e potencial de venda.</p>
          </div>
          <div style={styles.grid4}>
            {content.customerTypes?.map((item, index) => (
              <div key={index} style={styles.card}>
                <div style={{ color: "#059669", fontSize: 28 }}>●</div>
                <h3>{item.title}</h3>
                <p style={{ ...styles.p, fontSize: 15 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={styles.center}>
            <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Mix Haskell</div>
            <h2 style={styles.h2}>Linhas que ajudam sua loja a vender mais</h2>
            <p style={styles.p}>Apresente o portfólio de forma clara, visual e comercial.</p>
          </div>
          <div style={styles.grid4}>
            {content.lines.map((line, index) => (
              <div key={index} style={{ ...styles.card, padding: 0, overflow: "hidden" }}>
                <img src={line.image} alt={line.name} style={{ width: "100%", height: 190, objectFit: "cover" }} />
                <div style={{ padding: 22 }}>
                  <div style={{ color: "#047857", fontWeight: 900, fontSize: 14 }}>{line.tag}</div>
                  <h3 style={{ margin: "6px 0 10px", fontSize: 24 }}>{line.name}</h3>
                  <p style={{ ...styles.p, fontSize: 15 }}>{line.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ ...styles.section, background: "#ecfdf5" }}>
        <div style={styles.container}>
          <div style={styles.heroGrid}>
            <div>
              <div style={{ ...styles.badge, background: "white", color: "#047857", border: 0 }}>Atuação em Goiás</div>
              <h2 style={styles.h2}>Presença regional para atender melhor o seu negócio</h2>
              <p style={styles.p}>Nossa operação é focada em Goiás, com atendimento consultivo, conhecimento do mercado local e suporte para lojas que querem crescer com Haskell.</p>
              <ul style={{ marginTop: 16, lineHeight: 1.8, fontWeight: 600, color: "#334155" }}>
                <li>✔ Consultoria para montagem de mix</li>
                <li>✔ Direcionamento por perfil de cliente</li>
                <li>✔ Apoio para exposição e giro de produtos</li>
                <li>✔ Relacionamento próximo com o parceiro</li>
              </ul>
            </div>
            <div style={{ ...styles.card, background: "#020617", color: "white" }}>
              <div style={{ fontSize: 18, color: "#34d399", fontWeight: 900 }}>Mapa comercial</div>
              <div style={{ marginTop: 18, minHeight: 260, borderRadius: 24, background: "linear-gradient(135deg,#064e3b,#052e16)", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 24 }}>
                <div>
                  <div style={{ fontSize: 54, fontWeight: 900 }}>BR</div>
                  <div style={{ fontSize: 22, fontWeight: 900 }}>Brasil</div>
                  <p style={{ ...styles.heroP, color: "#d1fae5", fontSize: 15 }}>Estado de Goiás destacado como região estratégica</p>
                  <div style={{ marginTop: 12, display: "inline-block", background: "#fcd34d", color: "#064e3b", padding: "8px 14px", borderRadius: 999, fontWeight: 900 }}>GOIÁS</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section style={styles.darkSection}>
        <div style={styles.container}>
          <div style={styles.center}>
            <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Estrutura</div>
            <h2 style={{ ...styles.h2, color: "white" }}>Por que ser parceiro RC Toledo?</h2>
            <p style={{ ...styles.p, color: "#cbd5e1" }}>Diferenciais que ajudam o cliente a perceber valor antes mesmo de falar com o vendedor.</p>
          </div>
          <div style={styles.grid4}>
            {[["Atuação em Goiás", "Proximidade regional e conhecimento do mercado local."], ["Operação estruturada", "Apoio comercial para facilitar reposição e crescimento."], ["Portfólio forte", "Linhas capilares com grande apelo para o consumidor final."], ["Mix com estratégia", "Indicação conforme perfil do cliente e oportunidade da loja."]].map(([title, text], index) => (
              <div key={index} style={{ ...styles.card, background: "rgba(255,255,255,.06)", borderColor: "rgba(255,255,255,.12)", color: "white" }}>
                <div style={{ color: "#34d399", fontSize: 28 }}>✓</div>
                <h3>{title}</h3>
                <p style={{ ...styles.p, color: "#cbd5e1", fontSize: 15 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ ...styles.section, background: "#f1f5f9" }}>
        <div style={styles.container}>
          <div style={styles.center}>
            <div style={{ ...styles.badge, background: "#ecfdf5", color: "#047857", border: 0 }}>Monte sua loja</div>
            <h2 style={styles.h2}>Quer começar do zero? Nós te ajudamos</h2>
            <p style={styles.p}>Informe quanto deseja investir e veja uma sugestão inicial de mix para sua loja.</p>
          </div>
          <InvestmentSimulator onSimulate={(v) => setInvestimentoSimulado(v)} />
        </div>
      </section>

      <section style={styles.section}>
        <div style={styles.container}>
          <div style={{ background: "linear-gradient(135deg,#064e3b,#022c22)", color: "white", borderRadius: 28, padding: 28, boxShadow: "0 18px 45px rgba(6,78,59,.22)", marginBottom: 30 }}>
            <div style={{ display: "inline-block", background: "rgba(255,255,255,.14)", padding: "8px 14px", borderRadius: 999, fontWeight: "bold", fontSize: 13, marginBottom: 14 }}>Loja online RC Toledo</div>
            <h2 style={{ margin: 0 }}>{content.storeTitle}</h2>
            <p style={{ color: "#d1fae5", lineHeight: 1.6, marginTop: 10 }}>{content.storeText}</p>
            <a href={content.storeUrl || "#"} target="_blank" rel="noreferrer" style={{ display: "inline-flex", marginTop: 14, padding: "13px 18px", borderRadius: 999, background: "white", color: "#064e3b", fontWeight: "bold", textDecoration: "none" }}>Acessar loja online</a>
          </div>

          <div style={{ background: "linear-gradient(135deg,#047857,#65a30d)", borderRadius: 34, padding: 36, color: "white", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 28, alignItems: "center" }}>
            <div>
              <div style={{ ...styles.badge, background: "rgba(255,255,255,.16)", color: "white", border: 0 }}>Faça parte da rede</div>
              <h2 style={{ ...styles.h2, color: "white", marginTop: 18 }}>{content.finalTitle}</h2>
              <p style={{ ...styles.heroP, color: "#d1fae5" }}>{content.finalText}</p>
            </div>
            <div style={{ background: "white", color: "#0f172a", borderRadius: 26, padding: 26 }}>
              <div style={{ color: "#047857", fontWeight: 900 }}>Próximo passo</div>
              <h3 style={{ fontSize: 26, margin: "6px 0" }}>Cadastre seu interesse</h3>
              <p style={{ ...styles.p, fontSize: 16 }}>Preencha seus dados e nossa equipe irá direcionar um consultor ideal para o seu perfil.</p>
              <button onClick={() => setShowLeadModal(true)} style={{ ...styles.btn, width: "100%", marginTop: 16 }}>Quero ser parceiro RC Toledo</button>
            </div>
          </div>
        </div>
      </section>

      <footer style={{ background: "#020617", color: "white", padding: "30px 0", textAlign: "center" }}>
        <div style={styles.container}>
          <div style={{ fontWeight: 900, marginBottom: 8 }}>RC Toledo Distribuidora</div>
          <div style={{ color: "#94a3b8", fontSize: 14 }}>Representante oficial Haskell em Goiás</div>
        </div>
      </footer>
    </main>
  );
}

function AdminBlock({ title, children }) {
  return (
    <section style={{ ...styles.card, marginBottom: 22 }}>
      <h2 style={{ ...styles.h2, fontSize: 28 }}>{title}</h2>
      {children}
    </section>
  );
}

function AdminPage({ content, setContent, goPublic }) {
  const [draft, setDraft] = useState(content);
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(false);
  const [saved, setSaved] = useState(false);
  const [imagesPreview, setImagesPreview] = useState(content.heroImages || []);

  function updateField(key, value) {
    setDraft((prev) => ({ ...prev, [key]: value }));
  }

  function updateListItem(listName, index, key, value) {
    setDraft((prev) => ({ ...prev, [listName]: prev[listName].map((item, itemIndex) => (itemIndex === index ? { ...item, [key]: value } : item)) }));
  }

  function addLine() {
    setDraft((prev) => ({ ...prev, lines: [...prev.lines, { name: "Nova linha", tag: "Categoria", description: "Descrição da linha.", image: "" }] }));
  }

  function removeLine(index) {
    setDraft((prev) => ({ ...prev, lines: prev.lines.filter((_, itemIndex) => itemIndex !== index) }));
  }

  function handleImagesUpload(e) {
    const files = Array.from(e.target.files || []).slice(0, 5);
    if (!files.length) return;
    Promise.all(files.map((file) => new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = (event) => resolve(event.target.result);
      reader.readAsDataURL(file);
    }))).then((base64Images) => {
      setImagesPreview(base64Images);
      setDraft((prev) => ({ ...prev, heroImages: base64Images }));
    });
  }

  function removeImage(index) {
    const updatedImages = imagesPreview.filter((_, i) => i !== index);
    setImagesPreview(updatedImages);
    setDraft((prev) => ({ ...prev, heroImages: updatedImages }));
  }

  function handleSave() {
    setContent(draft);
    storeContent(draft);
    setSaved(true);
    setTimeout(() => setSaved(false), 1500);
  }

  if (!logged) {
    return (
      <main style={{ ...styles.page, display: "flex", alignItems: "center", justifyContent: "center", background: "#020617", padding: 20 }}>
        <div style={{ ...styles.card, width: "100%", maxWidth: 440 }}>
          <h1 style={{ ...styles.h2, fontSize: 32 }}>Painel de manutenção</h1>
          <p style={{ ...styles.p, fontSize: 15 }}>Digite a senha para editar textos, imagens e informações.</p>
          <div style={{ marginTop: 18 }}><Field label="Senha" value={password} onChange={setPassword} /></div>
          <div style={{ display: "grid", gap: 10, marginTop: 16 }}>
            <button onClick={() => setLogged(password === ADMIN_PASSWORD)} style={styles.btn}>Entrar</button>
            <button onClick={goPublic} style={{ ...styles.btnDark, background: "#e2e8f0", color: "#0f172a" }}>Voltar para apresentação</button>
          </div>
          <p style={{ ...styles.p, fontSize: 13, background: "#f1f5f9", padding: 12, borderRadius: 14 }}>Senha inicial: rctoledo</p>
        </div>
      </main>
    );
  }

  return (
    <main style={styles.page}>
      <div style={{ ...styles.container, paddingTop: 38, paddingBottom: 60 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 18, flexWrap: "wrap", alignItems: "center", marginBottom: 30 }}>
          <div>
            <h1 style={{ ...styles.h1, color: "#0f172a", fontSize: 42, margin: 0 }}>Painel RC Toledo Parceiros</h1>
            <p style={{ ...styles.p, fontSize: 16 }}>Edite o conteúdo da apresentação sem mexer no layout.</p>
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={goPublic} style={{ ...styles.btnDark, background: "white", color: "#0f172a", border: "1px solid #cbd5e1" }}>Ver app</button>
            <button onClick={handleSave} style={styles.btn}>{saved ? "Salvo!" : "Salvar"}</button>
          </div>
        </div>

        <AdminBlock title="Tela inicial">
          <div style={styles.grid3}>
            <Field label="Nome do app" value={draft.brandName} onChange={(v) => updateField("brandName", v)} />
            <Field label="WhatsApp com DDI e DDD" value={draft.whatsappNumber} onChange={(v) => updateField("whatsappNumber", v)} />
            <Field label="Selo principal" value={draft.heroBadge} onChange={(v) => updateField("heroBadge", v)} />
          </div>
          <div style={{ marginTop: 14 }}><Field textarea label="Mensagem automática do WhatsApp" value={draft.whatsappMessage} onChange={(v) => updateField("whatsappMessage", v)} /></div>
          <div style={{ marginTop: 14 }}><ImageUploadField label="Imagem principal" value={draft.heroImage} onChange={(v) => updateField("heroImage", v)} /></div>
          <div style={{ marginTop: 14 }}><ImageUploadField label="Imagem premium do topo" value={draft.heroSideImage} onChange={(v) => updateField("heroSideImage", v)} /></div>
          <div style={{ marginTop: 14 }}><ImageUploadField label="Imagem da equipe" value={draft.teamImage} onChange={(v) => updateField("teamImage", v)} /></div>
          <div style={{ marginTop: 14 }}><Field label="Título principal" value={draft.heroTitle} onChange={(v) => updateField("heroTitle", v)} /></div>
          <div style={{ marginTop: 14 }}><Field textarea label="Subtítulo principal" value={draft.heroSubtitle} onChange={(v) => updateField("heroSubtitle", v)} /></div>
        </AdminBlock>

        <AdminBlock title="Slides premium do topo">
          <input type="file" accept="image/*" multiple onChange={handleImagesUpload} />
          <p style={{ color: "#64748b" }}>Selecione até 5 imagens. Elas passam automaticamente no topo da página.</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 16, marginTop: 20 }}>
            {imagesPreview.map((image, index) => (
              <div key={index} style={{ border: "1px solid #e2e8f0", borderRadius: 14, padding: 10 }}>
                <img src={image} alt={`Imagem ${index + 1}`} style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 10 }} />
                <button onClick={() => removeImage(index)} style={{ marginTop: 10, width: "100%", border: 0, borderRadius: 10, padding: 8, background: "#fee2e2", color: "#991b1b", fontWeight: "bold" }}>Remover</button>
              </div>
            ))}
          </div>
        </AdminBlock>

        <AdminBlock title="Quem somos">
          <Field label="Título" value={draft.aboutTitle} onChange={(v) => updateField("aboutTitle", v)} />
          <div style={{ marginTop: 14 }}><Field textarea label="Texto" value={draft.aboutText} onChange={(v) => updateField("aboutText", v)} /></div>
        </AdminBlock>

        <AdminBlock title="Loja online RC Toledo">
          <Field label="Link da loja" value={draft.storeUrl} onChange={(v) => updateField("storeUrl", v)} />
          <div style={{ marginTop: 14 }}><Field label="Título" value={draft.storeTitle} onChange={(v) => updateField("storeTitle", v)} /></div>
          <div style={{ marginTop: 14 }}><Field textarea label="Texto" value={draft.storeText} onChange={(v) => updateField("storeText", v)} /></div>
        </AdminBlock>

        <AdminBlock title="Linhas Haskell / Produtos">
          <button onClick={addLine} style={{ ...styles.btn, marginBottom: 18 }}>Adicionar linha</button>
          <div style={{ display: "grid", gap: 18 }}>
            {draft.lines.map((line, index) => (
              <div key={index} style={{ ...styles.card, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 18 }}>
                <div>{line.image ? <img src={line.image} alt={line.name} style={{ width: "100%", height: 180, objectFit: "cover", borderRadius: 18 }} /> : <div style={{ height: 180, background: "#e2e8f0", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>Sem imagem</div>}</div>
                <div style={{ display: "grid", gap: 10 }}>
                  <Field label="Nome" value={line.name} onChange={(v) => updateListItem("lines", index, "name", v)} />
                  <Field label="Tag" value={line.tag} onChange={(v) => updateListItem("lines", index, "tag", v)} />
                  <ImageUploadField label="Imagem do produto" value={line.image} onChange={(v) => updateListItem("lines", index, "image", v)} />
                  <Field textarea label="Descrição" value={line.description} onChange={(v) => updateListItem("lines", index, "description", v)} />
                  <button onClick={() => removeLine(index)} style={{ ...styles.btnDark, background: "#fee2e2", color: "#b91c1c" }}>Remover linha</button>
                </div>
              </div>
            ))}
          </div>
        </AdminBlock>

        <AdminBlock title="Chamada final">
          <Field label="Título final" value={draft.finalTitle} onChange={(v) => updateField("finalTitle", v)} />
          <div style={{ marginTop: 14 }}><Field textarea label="Texto final" value={draft.finalText} onChange={(v) => updateField("finalText", v)} /></div>
        </AdminBlock>
      </div>
    </main>
  );
}

export default function RcToledoParceirosApp() {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [route, setRoute] = useState("public");

  useEffect(() => {
    setContent(loadContent());
    if (typeof window !== "undefined" && window.location.pathname.includes("admin")) setRoute("admin");
  }, []);

  function goAdmin() {
    if (typeof window !== "undefined") window.history.pushState({}, "", "/admin");
    setRoute("admin");
  }

  function goPublic() {
    if (typeof window !== "undefined") window.history.pushState({}, "", "/");
    setRoute("public");
  }

  return route === "admin" ? <AdminPage content={content} setContent={setContent} goPublic={goPublic} /> : <PublicPage content={content} goAdmin={goAdmin} />;
}
