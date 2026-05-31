"use client"

import { useEffect } from "react"

const STYLES = `
:root {
  --navy: #0a0e1a;
  --navy2: #0d1b2e;
  --cyan: #00d4ff;
  --cyan2: #00bfff;
  --green: #00c6a7;
  --grad: linear-gradient(135deg, #00c6a7, #00a8ff);
  --card-bg: rgba(255,255,255,0.05);
  --card-border: rgba(0,212,255,0.2);
  --text: #e8f4fd;
  --muted: rgba(255,255,255,0.6);
}
.lotobot *, .lotobot *::before, .lotobot *::after { margin: 0; padding: 0; box-sizing: border-box; }
html { scroll-behavior: smooth; }
.lotobot {
  font-family: 'Rajdhani', sans-serif;
  background: var(--navy);
  color: var(--text);
  overflow-x: hidden;
  position: relative;
}
.lotobot::before {
  content: '';
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse 80% 50% at 20% 20%, rgba(0,212,255,0.06) 0%, transparent 60%),
    radial-gradient(ellipse 60% 40% at 80% 80%, rgba(0,198,167,0.05) 0%, transparent 60%);
  pointer-events: none;
  z-index: 0;
}
.lotobot nav {
  position: fixed; top: 0; left: 0; right: 0; z-index: 1000;
  display: flex; align-items: center; justify-content: space-between;
  padding: 1rem 4%;
  background: transparent;
  transition: background .4s, backdrop-filter .4s, box-shadow .4s;
}
.lotobot nav.scrolled {
  background: rgba(10,14,26,0.92);
  backdrop-filter: blur(12px);
  box-shadow: 0 2px 20px rgba(0,212,255,0.12);
}
.nav-logo {
  font-family: 'Orbitron', monospace;
  font-size: 1.3rem; font-weight: 900;
  background: linear-gradient(90deg, var(--cyan), var(--green));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  letter-spacing: 1px;
}
.nav-cta {
  background: var(--grad);
  color: #fff; font-family: 'Orbitron', monospace;
  font-size: .75rem; font-weight: 700; letter-spacing: 1px;
  padding: .65rem 1.6rem; border-radius: 50px; border: none;
  cursor: pointer; text-decoration: none;
  box-shadow: 0 0 20px rgba(0,212,255,0.3);
  transition: transform .2s, box-shadow .2s;
}
.nav-cta:hover { transform: translateY(-2px); box-shadow: 0 0 30px rgba(0,212,255,0.5); }
#hero {
  min-height: 100vh;
  display: grid; grid-template-columns: 1fr 1fr; align-items: center;
  gap: 3rem; padding: 9rem 6% 5rem;
  position: relative; z-index: 1;
}
.hero-badge {
  display: inline-flex; align-items: center; gap: .5rem;
  background: rgba(0,212,255,0.1); border: 1px solid rgba(0,212,255,0.3);
  border-radius: 50px; padding: .35rem 1rem;
  font-size: .8rem; color: var(--cyan); font-weight: 600;
  letter-spacing: 2px; text-transform: uppercase; margin-bottom: 1.5rem;
}
.hero-badge span { width: 8px; height: 8px; border-radius: 50%; background: var(--cyan); animation: pulse 1.5s infinite; display: inline-block; }
@keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.4;transform:scale(1.5)} }
.hero-title {
  font-family: 'Orbitron', monospace;
  font-size: clamp(1.8rem, 3.5vw, 2.8rem);
  font-weight: 900; line-height: 1.15;
  background: linear-gradient(135deg, #fff 0%, var(--cyan) 50%, var(--green) 100%);
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  margin-bottom: 1.5rem;
}
.hero-sub {
  font-size: 1.1rem; line-height: 1.7;
  color: var(--muted); margin-bottom: 2.5rem; max-width: 520px;
}
.hero-sub strong { color: var(--cyan); }
.hero-btns { display: flex; gap: 1rem; flex-wrap: wrap; }
.btn-primary {
  background: var(--grad); color: #fff;
  font-family: 'Orbitron', monospace; font-size: .75rem; font-weight: 700;
  letter-spacing: 1px; padding: 1rem 2rem; border-radius: 50px; border: none;
  cursor: pointer; text-decoration: none;
  box-shadow: 0 0 30px rgba(0,198,167,0.4);
  transition: transform .2s, box-shadow .2s;
}
.btn-primary:hover { transform: translateY(-3px); box-shadow: 0 0 50px rgba(0,198,167,0.6); }
.btn-outline {
  background: transparent; color: var(--cyan);
  font-family: 'Orbitron', monospace; font-size: .75rem; font-weight: 700;
  letter-spacing: 1px; padding: 1rem 2rem; border-radius: 50px;
  border: 1.5px solid var(--cyan); cursor: pointer; text-decoration: none;
  transition: background .2s, color .2s;
}
.btn-outline:hover { background: rgba(0,212,255,0.1); }
.hero-visual {
  position: relative; display: flex; align-items: center; justify-content: center;
}
.hero-orb {
  width: 380px; height: 380px; border-radius: 50%;
  background: radial-gradient(circle at 35% 35%, #00c6a7 0%, #00a8ff 40%, #0a2040 80%);
  box-shadow: 0 0 80px rgba(0,198,167,0.4), 0 0 160px rgba(0,168,255,0.2), inset 0 0 60px rgba(0,212,255,0.1);
  position: relative; animation: float 6s ease-in-out infinite;
  display: flex; align-items: center; justify-content: center;
}
@keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-20px)} }
.hero-orb-inner {
  font-size: 5rem; filter: drop-shadow(0 0 20px rgba(0,212,255,0.8));
}
.hero-rings {
  position: absolute; inset: -30px; border-radius: 50%;
  border: 1px solid rgba(0,212,255,0.2); animation: spin 20s linear infinite;
}
.hero-rings::before {
  content:''; position:absolute; inset:20px; border-radius:50%;
  border: 1px solid rgba(0,198,167,0.15); animation: spin 15s linear infinite reverse;
}
@keyframes spin { to{transform:rotate(360deg)} }
.hero-stats {
  display: flex; gap: 2rem; margin-top: 2.5rem; flex-wrap: wrap;
}
.stat { text-align: center; }
.stat-num {
  font-family: 'Orbitron', monospace; font-size: 1.6rem; font-weight: 900;
  background: linear-gradient(90deg, var(--cyan), var(--green));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.stat-label { font-size: .8rem; color: var(--muted); letter-spacing: 1px; }
.lotobot section { position: relative; z-index: 1; }
.section-pad { padding: 6rem 6%; }
.section-title {
  font-family: 'Orbitron', monospace; font-size: clamp(1.4rem, 3vw, 2rem);
  font-weight: 900; text-align: center; margin-bottom: .75rem;
  background: linear-gradient(90deg, #fff, var(--cyan));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
}
.section-divider {
  width: 80px; height: 3px; margin: 0 auto 1.5rem;
  background: var(--grad); border-radius: 2px;
}
.section-sub {
  text-align: center; color: var(--muted); font-size: 1.1rem;
  max-width: 600px; margin: 0 auto 3.5rem; line-height: 1.7;
}
#video { background: var(--navy2); }
.video-container {
  max-width: 800px; margin: 0 auto;
  background: #000; border-radius: 16px;
  border: 2px solid #f59e0b;
  box-shadow: 0 0 40px rgba(245,158,11,0.3);
  aspect-ratio: 16/9; position: relative; overflow: hidden;
}
.video-container iframe {
  position: absolute; inset: 0; width: 100%; height: 100%; border: 0; z-index: 3;
}
.features-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem; max-width: 1100px; margin: 0 auto;
}
.feature-card {
  background: var(--card-bg); border: 1px solid var(--card-border);
  border-radius: 16px; padding: 2rem;
  transition: transform .3s, box-shadow .3s, border-color .3s;
}
.feature-card:hover {
  transform: translateY(-6px);
  box-shadow: 0 0 30px rgba(0,212,255,0.15);
  border-color: rgba(0,212,255,0.5);
}
.feature-icon { font-size: 2.2rem; margin-bottom: 1rem; }
.feature-title {
  font-family: 'Orbitron', monospace; font-size: 1rem; font-weight: 700;
  color: var(--cyan); margin-bottom: .6rem;
}
.feature-desc { color: var(--muted); font-size: .95rem; line-height: 1.6; }
#como { background: var(--navy2); }
.steps-row {
  display: flex; gap: 1rem; max-width: 1100px; margin: 0 auto;
  flex-wrap: wrap; justify-content: center;
}
.step {
  flex: 1; min-width: 160px; max-width: 200px;
  text-align: center; padding: 1.5rem 1rem;
  background: var(--card-bg); border: 1px solid var(--card-border);
  border-radius: 16px; position: relative;
}
.step-num {
  width: 48px; height: 48px; border-radius: 50%;
  background: var(--grad); color: #fff;
  font-family: 'Orbitron', monospace; font-weight: 900; font-size: 1.1rem;
  display: flex; align-items: center; justify-content: center;
  margin: 0 auto 1rem;
  box-shadow: 0 0 20px rgba(0,212,255,0.4);
}
.step-title {
  font-family: 'Orbitron', monospace; font-size: .75rem; font-weight: 700;
  color: var(--cyan); margin-bottom: .5rem;
}
.step-desc { font-size: .85rem; color: var(--muted); line-height: 1.5; }
.testimonials-grid {
  display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1.5rem; max-width: 1000px; margin: 0 auto;
}
.testimonial-card {
  background: var(--card-bg); border: 1px solid var(--card-border);
  border-radius: 16px; padding: 2rem;
  position: relative;
}
.testimonial-card::before {
  content: '"'; font-family: Georgia, serif; font-size: 5rem;
  color: var(--cyan); opacity: .2;
  position: absolute; top: .5rem; left: 1.2rem; line-height: 1;
}
.testimonial-text { font-size: 1rem; line-height: 1.7; color: var(--muted); margin-bottom: 1.2rem; position: relative; }
.testimonial-stars { color: #f59e0b; font-size: 1rem; margin-bottom: .6rem; }
.testimonial-name { font-family: 'Orbitron', monospace; font-size: .85rem; font-weight: 700; color: var(--cyan); }
.testimonial-city { font-size: .8rem; color: var(--muted); }
#plano { background: var(--navy2); }
.pricing-card {
  max-width: 520px; margin: 0 auto;
  background: var(--card-bg);
  border-radius: 24px; padding: 3rem;
  position: relative; overflow: hidden;
  border: 1px solid transparent;
  background-clip: padding-box;
  box-shadow: 0 0 60px rgba(0,212,255,0.15);
}
.pricing-card::before {
  content: ''; position: absolute; inset: 0; border-radius: 24px; padding: 1.5px;
  background: var(--grad);
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: destination-out; mask-composite: exclude;
  pointer-events: none;
}
.plan-badge {
  display: inline-block; background: var(--grad); color: #fff;
  font-family: 'Orbitron', monospace; font-size: .7rem; font-weight: 700;
  letter-spacing: 2px; padding: .4rem 1.2rem; border-radius: 50px;
  margin-bottom: 1.5rem;
}
.plan-name {
  font-family: 'Orbitron', monospace; font-size: 1.6rem; font-weight: 900;
  color: #fff; margin-bottom: 1rem;
}
.plan-price-main {
  font-family: 'Orbitron', monospace; font-size: 2.8rem; font-weight: 900;
  background: linear-gradient(90deg, var(--cyan), var(--green));
  -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  line-height: 1;
}
.plan-price-main span { font-size: 1.2rem; }
.plan-price-alt { color: var(--muted); font-size: .9rem; margin: .4rem 0 2rem; }
.plan-benefits { list-style: none; margin-bottom: 2rem; }
.plan-benefits li {
  padding: .5rem 0; color: var(--text); font-size: 1rem;
  display: flex; align-items: center; gap: .8rem;
  border-bottom: 1px solid rgba(255,255,255,0.05);
}
.plan-benefits li:last-child { border: none; }
.plan-benefits li::before { content: '✅'; font-size: 1rem; flex-shrink: 0; }
.btn-cta-big {
  width: 100%; background: var(--grad); color: #fff;
  font-family: 'Orbitron', monospace; font-size: .9rem; font-weight: 900;
  letter-spacing: 1px; padding: 1.2rem; border-radius: 50px; border: none;
  cursor: pointer; text-decoration: none; display: block; text-align: center;
  box-shadow: 0 0 40px rgba(0,198,167,0.4);
  transition: transform .2s, box-shadow .2s;
}
.btn-cta-big:hover { transform: translateY(-3px); box-shadow: 0 0 60px rgba(0,198,167,0.6); }
.faq-wrap { max-width: 720px; margin: 0 auto; }
.faq-item {
  border: 1px solid var(--card-border); border-radius: 12px;
  margin-bottom: 1rem; overflow: hidden;
  background: var(--card-bg);
}
.faq-q {
  width: 100%; text-align: left; background: transparent; border: none;
  color: var(--text); font-family: 'Rajdhani', sans-serif;
  font-size: 1.05rem; font-weight: 600; cursor: pointer;
  padding: 1.2rem 1.5rem;
  display: flex; justify-content: space-between; align-items: center;
  gap: 1rem;
}
.faq-q .arrow {
  color: var(--cyan); font-size: 1.2rem; transition: transform .3s; flex-shrink: 0;
}
.faq-item.open .faq-q .arrow { transform: rotate(180deg); }
.faq-a {
  max-height: 0; overflow: hidden; transition: max-height .35s ease, padding .35s;
  padding: 0 1.5rem; color: var(--muted); font-size: .95rem; line-height: 1.7;
}
.faq-item.open .faq-a { max-height: 300px; padding: 0 1.5rem 1.2rem; }
#cta-final {
  background: linear-gradient(135deg, #051528 0%, #0d1b2e 50%, #051020 100%);
  text-align: center; padding: 6rem 6%;
}
#cta-final .section-title { font-size: clamp(1.5rem, 3.5vw, 2.4rem); }
.countdown {
  display: flex; gap: 1.5rem; justify-content: center; margin: 2rem 0 3rem;
  flex-wrap: wrap;
}
.countdown-unit {
  background: var(--card-bg); border: 1px solid var(--card-border);
  border-radius: 12px; padding: 1rem 1.5rem; min-width: 80px; text-align: center;
}
.countdown-num {
  font-family: 'Orbitron', monospace; font-size: 2.2rem; font-weight: 900;
  color: var(--cyan); display: block; line-height: 1;
}
.countdown-label { font-size: .7rem; color: var(--muted); letter-spacing: 2px; margin-top: .3rem; }
.lotobot footer {
  background: #070b14; padding: 4rem 6% 2rem;
  border-top: 1px solid rgba(0,212,255,0.1);
}
.footer-grid {
  display: grid; grid-template-columns: 2fr 1fr 1fr 1fr; gap: 3rem;
  margin-bottom: 3rem;
}
.footer-brand .nav-logo { font-size: 1.1rem; margin-bottom: 1rem; display: block; }
.footer-brand p { color: var(--muted); font-size: .9rem; line-height: 1.7; }
.footer-col h4 {
  font-family: 'Orbitron', monospace; font-size: .8rem; font-weight: 700;
  color: var(--cyan); letter-spacing: 2px; margin-bottom: 1rem;
}
.footer-col ul { list-style: none; }
.footer-col ul li { margin-bottom: .6rem; }
.footer-col ul li a { color: var(--muted); text-decoration: none; font-size: .9rem; transition: color .2s; }
.footer-col ul li a:hover { color: var(--cyan); }
.footer-bottom {
  border-top: 1px solid rgba(255,255,255,0.06);
  padding-top: 2rem; display: flex; justify-content: space-between; align-items: flex-start;
  flex-wrap: wrap; gap: 1rem;
}
.footer-copy { color: var(--muted); font-size: .8rem; }
.footer-legal { color: rgba(255,255,255,0.3); font-size: .75rem; max-width: 500px; line-height: 1.5; }
.sidebar-loterias {
  position: fixed; right: 0; top: 50%; transform: translateY(-50%);
  z-index: 900; display: flex; flex-direction: column; gap: 0;
}
.sidebar-btn {
  writing-mode: vertical-rl; text-orientation: mixed;
  color: #fff; font-family: 'Orbitron', monospace;
  font-size: .6rem; font-weight: 700; letter-spacing: 1px;
  padding: 1rem .55rem; cursor: pointer; border: none;
  display: flex; align-items: center; gap: .3rem;
  transition: opacity .2s, transform .2s;
  text-decoration: none;
}
.sidebar-btn:hover { opacity: .85; transform: translateX(-3px); }
.sb-mega { background: #009B3A; }
.sb-lotofacil { background: #C2185B; }
.sb-lotomania { background: #E65100; }
.sb-quina { background: #1A237E; }
.whatsapp-btn {
  position: fixed; bottom: 2rem; right: 3.5rem; z-index: 900;
  width: 56px; height: 56px; border-radius: 50%;
  background: #25D366; color: #fff;
  display: flex; align-items: center; justify-content: center;
  font-size: 1.6rem; text-decoration: none;
  box-shadow: 0 4px 20px rgba(37,211,102,0.5);
  transition: transform .2s, box-shadow .2s;
}
.whatsapp-btn:hover { transform: scale(1.1); box-shadow: 0 8px 30px rgba(37,211,102,0.7); }
.fade-in { opacity: 0; transform: translateY(30px); transition: opacity .7s, transform .7s; }
.fade-in.visible { opacity: 1; transform: none; }
@media (max-width: 768px) {
  #hero { grid-template-columns: 1fr; padding: 8rem 5% 4rem; }
  .hero-visual { display: none; }
  .hero-orb { width: 260px; height: 260px; }
  .footer-grid { grid-template-columns: 1fr 1fr; }
  .sidebar-loterias { display: none; }
}
`

const BODY = `
<nav id="navbar">
  <span class="nav-logo">🤖 LotoBot AI</span>
  <a href="https://go.perfectpay.com.br/PPU38CQCJF6" class="nav-cta" target="_blank" rel="noopener">COMEÇAR AGORA</a>
</nav>

<section id="hero">
  <div class="hero-text fade-in">
    <div class="hero-badge"><span></span> TECNOLOGIA DE IA NEURAL</div>
    <h1 class="hero-title">Primeiro Robô do Brasil alimentado por IA para Prever Números da Loteria</h1>
    <p class="hero-sub">O LotoBot utiliza redes neurais <strong>LSTM</strong>, a mesma tecnologia usada por gigantes como <strong>Google e Tesla</strong>, para analisar PADRÕES OCULTOS em milhões de dados históricos das loterias.</p>
    <div class="hero-btns">
      <a href="https://go.perfectpay.com.br/PPU38CQCJF6" class="btn-primary" target="_blank" rel="noopener">QUERO OTIMIZAR MINHAS APOSTAS</a>
      <a href="#como" class="btn-outline">Como Funciona</a>
    </div>
    <div class="hero-stats">
      <div class="stat"><div class="stat-num">2M+</div><div class="stat-label">DADOS ANALISADOS</div></div>
      <div class="stat"><div class="stat-num">12K+</div><div class="stat-label">USUÁRIOS ATIVOS</div></div>
      <div class="stat"><div class="stat-num">98%</div><div class="stat-label">SATISFAÇÃO</div></div>
    </div>
  </div>
  <div class="hero-visual fade-in" style="transition-delay:.2s">
    <div class="hero-rings"></div>
    <div class="hero-orb"><div class="hero-orb-inner">🤖</div></div>
  </div>
</section>

<section id="video" class="section-pad">
  <h2 class="section-title fade-in">Conheça o LotoBot AI em Ação</h2>
  <div class="section-divider fade-in"></div>
  <p class="section-sub fade-in">Assista ao vídeo abaixo e descubra como nossa IA pode transformar suas apostas!</p>
  <div class="video-container fade-in">
    <iframe src="https://www.youtube.com/embed/qpPLr6bYqzk?rel=0&modestbranding=1" title="LotoBot AI — Como Funciona" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
  </div>
</section>

<section id="recursos" class="section-pad">
  <h2 class="section-title fade-in">Recursos Exclusivos</h2>
  <div class="section-divider fade-in"></div>
  <div class="features-grid">
    <div class="feature-card fade-in">
      <div class="feature-icon">🤖</div>
      <div class="feature-title">Inteligência Artificial</div>
      <p class="feature-desc">Algoritmos de aprendizado profundo analisam padrões complexos em milhares de sorteios anteriores.</p>
    </div>
    <div class="feature-card fade-in" style="transition-delay:.1s">
      <div class="feature-icon">📊</div>
      <div class="feature-title">Análise Estatística</div>
      <p class="feature-desc">Combinações geradas com base em frequência histórica, tendências e correlações entre números.</p>
    </div>
    <div class="feature-card fade-in" style="transition-delay:.15s">
      <div class="feature-icon">📤</div>
      <div class="feature-title">Exportação Instantânea</div>
      <p class="feature-desc">Jogos gerados são exportados automaticamente para Excel, prontos para apostar.</p>
    </div>
    <div class="feature-card fade-in" style="transition-delay:.2s">
      <div class="feature-icon">🔄</div>
      <div class="feature-title">Atualização Automática</div>
      <p class="feature-desc">Base de dados sempre atualizada com os resultados mais recentes de todas as loterias.</p>
    </div>
    <div class="feature-card fade-in" style="transition-delay:.25s">
      <div class="feature-icon">📱</div>
      <div class="feature-title">Multiplataforma</div>
      <p class="feature-desc">Acesse de qualquer dispositivo — computador, tablet ou smartphone, a qualquer momento.</p>
    </div>
    <div class="feature-card fade-in" style="transition-delay:.3s">
      <div class="feature-icon">🔒</div>
      <div class="feature-title">Segurança Total</div>
      <p class="feature-desc">Seus dados são protegidos com criptografia de ponta a ponta.</p>
    </div>
  </div>
</section>

<section id="como" class="section-pad">
  <h2 class="section-title fade-in">Como Funciona</h2>
  <div class="section-divider fade-in"></div>
  <div class="steps-row">
    <div class="step fade-in">
      <div class="step-num">1</div>
      <div class="step-title">Escolha sua Loteria</div>
      <p class="step-desc">Mega-Sena, Lotofácil, Quina, Lotomania e mais.</p>
    </div>
    <div class="step fade-in" style="transition-delay:.1s">
      <div class="step-num">2</div>
      <div class="step-title">Atualize a Base</div>
      <p class="step-desc">Um clique sincroniza todos os resultados mais recentes.</p>
    </div>
    <div class="step fade-in" style="transition-delay:.15s">
      <div class="step-num">3</div>
      <div class="step-title">Defina Quantidade</div>
      <p class="step-desc">Escolha quantos jogos otimizados deseja gerar.</p>
    </div>
    <div class="step fade-in" style="transition-delay:.2s">
      <div class="step-num">4</div>
      <div class="step-title">Gere os Jogos</div>
      <p class="step-desc">A IA processa e entrega suas combinações otimizadas.</p>
    </div>
    <div class="step fade-in" style="transition-delay:.25s">
      <div class="step-num">5</div>
      <div class="step-title">Exporte e Aposte</div>
      <p class="step-desc">Baixe em Excel e leve direto para a lotérica ou app.</p>
    </div>
  </div>
</section>

<section id="depoimentos" class="section-pad" style="background:var(--navy2)">
  <h2 class="section-title fade-in">Depoimentos</h2>
  <div class="section-divider fade-in"></div>
  <div class="testimonials-grid">
    <div class="testimonial-card fade-in">
      <div class="testimonial-stars">★★★★★</div>
      <p class="testimonial-text">Nunca imaginei que conseguiria acertar tantos pontos seguidos na Lotofácil. O LotoBot mudou minha estratégia completamente — é ferramenta séria.</p>
      <div class="testimonial-name">Carlos Mendes</div>
      <div class="testimonial-city">São Paulo, SP</div>
    </div>
    <div class="testimonial-card fade-in" style="transition-delay:.1s">
      <div class="testimonial-stars">★★★★★</div>
      <p class="testimonial-text">Eu era cética, mas depois de 3 meses usando o LotoBot, meus resultados melhoraram muito. A análise estatística é impressionante e fácil de usar.</p>
      <div class="testimonial-name">Márcia Silva</div>
      <div class="testimonial-city">Rio de Janeiro, RJ</div>
    </div>
    <div class="testimonial-card fade-in" style="transition-delay:.15s">
      <div class="testimonial-stars">★★★★★</div>
      <p class="testimonial-text">Uso diariamente há 6 meses. A exportação para Excel é prática demais e o suporte responde rápido. Melhor investimento que fiz no ano.</p>
      <div class="testimonial-name">Roberto Almeida</div>
      <div class="testimonial-city">Belo Horizonte, MG</div>
    </div>
  </div>
</section>

<section id="plano" class="section-pad">
  <h2 class="section-title fade-in">Invista no Seu Sucesso</h2>
  <div class="section-divider fade-in"></div>
  <div class="pricing-card fade-in">
    <div class="plan-badge">🏆 OFERTA ESPECIAL</div>
    <div class="plan-name">Plano Completo</div>
    <div class="plan-price-main"><span>12x de R$</span> 9,74</div>
    <div class="plan-price-alt">ou R$ 97,00 pagamento único</div>
    <ul class="plan-benefits">
      <li>Acesso a todas as loterias</li>
      <li>Geração ilimitada de jogos</li>
      <li>Exportação para Excel</li>
      <li>Atualizações automáticas</li>
      <li>Análise avançada de padrões</li>
      <li>Suporte prioritário 24/7</li>
      <li>Guia Estratégico de Apostas</li>
    </ul>
    <a href="https://go.perfectpay.com.br/PPU38CQCJF6" class="btn-cta-big" target="_blank" rel="noopener">COMEÇAR AGORA</a>
  </div>
</section>

<section id="faq" class="section-pad" style="background:var(--navy2)">
  <h2 class="section-title fade-in">Perguntas Frequentes</h2>
  <div class="section-divider fade-in"></div>
  <div class="faq-wrap">
    <div class="faq-item fade-in">
      <button class="faq-q">O LotoBot garante que vou ganhar na loteria?<span class="arrow">▾</span></button>
      <div class="faq-a">O LotoBot é uma ferramenta de análise estatística e otimização — ele não garante ganhos, pois loterias envolvem aleatoriedade. Nossa tecnologia aumenta a inteligência da sua aposta analisando padrões históricos, mas o resultado depende do sorteio.</div>
    </div>
    <div class="faq-item fade-in" style="transition-delay:.05s">
      <button class="faq-q">Preciso entender de tecnologia para usar o LotoBot?<span class="arrow">▾</span></button>
      <div class="faq-a">Não! O LotoBot foi desenvolvido para ser simples e intuitivo. Qualquer pessoa consegue usar em poucos minutos. Se tiver dúvidas, nosso suporte 24/7 está disponível.</div>
    </div>
    <div class="faq-item fade-in" style="transition-delay:.1s">
      <button class="faq-q">Como o LotoBot é diferente de geradores aleatórios?<span class="arrow">▾</span></button>
      <div class="faq-a">Geradores aleatórios não analisam dados históricos. O LotoBot usa redes neurais LSTM que identificam padrões de frequência, tendências e correlações em milhões de sorteios anteriores — gerando combinações estatisticamente informadas.</div>
    </div>
    <div class="faq-item fade-in" style="transition-delay:.15s">
      <button class="faq-q">Posso usar o LotoBot em qualquer dispositivo?<span class="arrow">▾</span></button>
      <div class="faq-a">Sim! O LotoBot é 100% multiplataforma. Funciona em computadores Windows e Mac, tablets e smartphones, diretamente no navegador — sem precisar instalar nada.</div>
    </div>
    <div class="faq-item fade-in" style="transition-delay:.2s">
      <button class="faq-q">Existe alguma garantia de satisfação?<span class="arrow">▾</span></button>
      <div class="faq-a">Sim! Oferecemos 7 dias de garantia incondicional. Se por qualquer motivo você não ficar satisfeito, devolvemos 100% do seu dinheiro sem questionamentos.</div>
    </div>
  </div>
</section>

<section id="cta-final">
  <h2 class="section-title fade-in">Transforme Suas Apostas Hoje Mesmo</h2>
  <p class="section-sub fade-in" style="margin-bottom:0">Oferta por tempo limitado. Garanta seu acesso antes que o preço suba!</p>
  <div class="countdown">
    <div class="countdown-unit"><span class="countdown-num" id="cd-h">00</span><div class="countdown-label">HORAS</div></div>
    <div class="countdown-unit"><span class="countdown-num" id="cd-m">00</span><div class="countdown-label">MINUTOS</div></div>
    <div class="countdown-unit"><span class="countdown-num" id="cd-s">00</span><div class="countdown-label">SEGUNDOS</div></div>
  </div>
  <a href="https://go.perfectpay.com.br/PPU38CQCJF6" class="btn-primary fade-in" target="_blank" rel="noopener" style="display:inline-block;font-size:.85rem;padding:1.1rem 2.5rem">QUERO OTIMIZAR MINHAS APOSTAS</a>
</section>

<footer>
  <div class="footer-grid">
    <div class="footer-brand">
      <span class="nav-logo">🤖 LotoBot AI</span>
      <p>O primeiro robô do Brasil alimentado por inteligência artificial para análise e otimização de apostas em loterias.</p>
    </div>
    <div class="footer-col">
      <h4>Links Rápidos</h4>
      <ul>
        <li><a href="#recursos">Recursos</a></li>
        <li><a href="#como">Como Funciona</a></li>
        <li><a href="#depoimentos">Depoimentos</a></li>
        <li><a href="#plano">Plano</a></li>
        <li><a href="#faq">FAQ</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Loterias</h4>
      <ul>
        <li><a href="#">Mega-Sena</a></li>
        <li><a href="#">Lotofácil</a></li>
        <li><a href="#">Lotomania</a></li>
        <li><a href="#">Quina</a></li>
      </ul>
    </div>
    <div class="footer-col">
      <h4>Contato</h4>
      <ul>
        <li><a href="mailto:suporte@lotobot.ai">suporte@lotobot.ai</a></li>
        <li><a href="https://wa.me/5584998098606" target="_blank" rel="noopener">WhatsApp</a></li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <p class="footer-copy">© 2025 LotoBot AI. Todos os direitos reservados.</p>
    <p class="footer-legal">⚠️ Aviso Legal: O LotoBot AI é uma ferramenta de análise estatística e não garante ganhos em loterias. Jogue com responsabilidade. Apostar envolve risco e pode causar dependência. Se você ou alguém que conhece tem problemas com jogo, procure ajuda.</p>
  </div>
</footer>

<div class="sidebar-loterias">
  <a href="https://go.perfectpay.com.br/PPU38CQCJF6" target="_blank" rel="noopener" class="sidebar-btn sb-mega">🍀 MEGA-SENA</a>
  <a href="https://go.perfectpay.com.br/PPU38CQCJF6" target="_blank" rel="noopener" class="sidebar-btn sb-lotofacil">🍀 LOTOFÁCIL</a>
  <a href="https://go.perfectpay.com.br/PPU38CQCJF6" target="_blank" rel="noopener" class="sidebar-btn sb-lotomania">🍀 LOTOMANIA</a>
  <a href="https://go.perfectpay.com.br/PPU38CQCJF6" target="_blank" rel="noopener" class="sidebar-btn sb-quina">🍀 QUINA</a>
</div>

<a href="https://wa.me/5584998098606" class="whatsapp-btn" target="_blank" rel="noopener" title="Fale no WhatsApp">💬</a>
`

export default function Page() {
  useEffect(() => {
    const fontLink = document.createElement("link")
    fontLink.rel = "stylesheet"
    fontLink.href =
      "https://fonts.googleapis.com/css2?family=Orbitron:wght@400;700;900&family=Rajdhani:wght@400;500;600;700&display=swap"
    document.head.appendChild(fontLink)

    const nav = document.getElementById("navbar")
    const onScroll = () => nav?.classList.toggle("scrolled", window.scrollY > 60)
    window.addEventListener("scroll", onScroll)

    // Garante que TODOS os CTAs vão direto para o checkout do PerfectPay,
    // independente de qualquer redirecionamento externo/cache.
    const CHECKOUT_URL = "https://go.perfectpay.com.br/PPU38CQCJF6"
    const ctaHandlers: Array<{ el: Element; fn: (e: Event) => void }> = []
    document
      .querySelectorAll(".nav-cta, .btn-primary, .btn-cta-big, .sidebar-btn")
      .forEach((btn) => {
        btn.setAttribute("href", CHECKOUT_URL)
        btn.setAttribute("target", "_blank")
        btn.setAttribute("rel", "noopener")
        const fn = (e: Event) => {
          e.preventDefault()
          window.open(CHECKOUT_URL, "_blank", "noopener")
        }
        btn.addEventListener("click", fn)
        ctaHandlers.push({ el: btn, fn })
      })

    const anchorHandlers: Array<{ el: Element; fn: (e: Event) => void }> = []
    document.querySelectorAll('a[href^="#"]').forEach((a) => {
      const fn = (e: Event) => {
        const href = a.getAttribute("href")
        if (!href || href === "#") return
        const target = document.querySelector(href)
        if (target) {
          e.preventDefault()
          target.scrollIntoView({ behavior: "smooth" })
        }
      }
      a.addEventListener("click", fn)
      anchorHandlers.push({ el: a, fn })
    })

    const faqHandlers: Array<{ el: Element; fn: () => void }> = []
    document.querySelectorAll(".faq-q").forEach((btn) => {
      const fn = () => {
        const item = btn.parentElement
        if (!item) return
        const isOpen = item.classList.contains("open")
        document.querySelectorAll(".faq-item").forEach((i) => i.classList.remove("open"))
        if (!isOpen) item.classList.add("open")
      }
      btn.addEventListener("click", fn)
      faqHandlers.push({ el: btn, fn })
    })

    const updateCountdown = () => {
      const now = new Date()
      const midnight = new Date(now)
      midnight.setHours(24, 0, 0, 0)
      const diff = midnight.getTime() - now.getTime()
      const h = Math.floor(diff / 3600000)
      const m = Math.floor((diff % 3600000) / 60000)
      const s = Math.floor((diff % 60000) / 1000)
      const set = (id: string, v: number) => {
        const el = document.getElementById(id)
        if (el) el.textContent = String(v).padStart(2, "0")
      }
      set("cd-h", h)
      set("cd-m", m)
      set("cd-s", s)
    }
    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("visible")
            observer.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12 },
    )
    document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el))

    return () => {
      window.removeEventListener("scroll", onScroll)
      ctaHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn))
      anchorHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn))
      faqHandlers.forEach(({ el, fn }) => el.removeEventListener("click", fn))
      clearInterval(interval)
      observer.disconnect()
      fontLink.remove()
    }
  }, [])

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: STYLES }} />
      <div className="lotobot" dangerouslySetInnerHTML={{ __html: BODY }} />
    </>
  )
}
