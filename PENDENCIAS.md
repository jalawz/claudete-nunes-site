# 📋 Pendências e Próximos Passos

## 🔴 Prioridade Alta

### 1. Configurar Formspree (Formulário de Contato)
**Arquivo:** `src/config/site.ts` → `contact.form`

```typescript
contact: {
  form: {
    enabled: true,                    // ← MUDAR PARA true
    endpoint: 'https://formspree.io/f/SEU_FORM_ID',  // ← COLE AQUI
    method: 'POST',
    netlify: false,
    honeypot: true,
    // campos já configurados
  },
},
```

**Como obter o endpoint:**
1. Acesse https://formspree.io/ → crie conta gratuita
2. "New Form" → nomeie (ex: `claudete-contato`)
3. Copie o **Form ID** (ex: `xaybqznp`)
4. Endpoint = `https://formspree.io/f/xaybqznp`

**Alternativa Netlify Forms** (se deploy na Netlify):
```typescript
form: {
  enabled: true,
  endpoint: '',
  netlify: true,   // ← true
}
```

---

### 2. Configurar Analytics (IDs de produção)
**Arquivo:** `src/config/site.ts` → `analytics`

```typescript
analytics: {
  plausibleDomain: 'claudetenunes.com',     // ← SEU DOMÍNIO
  gaMeasurementId: 'G-XXXXXXXXXX',          // ← GA4 Measurement ID
  umamiWebsiteId: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx',  // ← Umami Website ID
},
```
> Deixe vazio `''` se não for usar aquele provider.

---

## 🟡 Prioridade Média

### 3. Página de Privacidade (`/privacidade/`)
O banner LGPD linka para `/privacidade/` (via `consent.texts.privacyUrl`).

**Opções:**
- Criar `src/pages/privacidade.astro` com política de privacidade completa
- Ou alterar `privacyUrl` para link externo (ex: Google Docs, Notion público)

### 4. Deploy em Produção (Netlify / Cloudflare Pages / Vercel)
GitHub Pages funciona, mas para:
- Formulário Netlify Forms → **precisa Netlify**
- Headers de segurança (CSP, HSTS) → Netlify/Cloudflare
- Preview deploys automáticos → Netlify/Vercel
- Edge functions / redirects → Netlify/Cloudflare

**Checklist deploy:**
- [ ] Conectar repo no Netlify/Cloudflare
- [ ] Build command: `npm run build`
- [ ] Output dir: `dist`
- [ ] Variáveis de ambiente (se houver secrets)
- [ ] Domínio customizado + SSL
- [ ] Redirects www → non-www (ou vice-versa)

---

### 5. Testes E2E (Playwright)
Criar `tests/` com cenários:
- [ ] Home carrega + hero visível
- [ ] Navegação mobile abre/fecha
- [ ] Botões WhatsApp abrem link correto
- [ ] Formulário: validação + envio (mock)
- [ ] Banner LGPD: abre, aceita, rejeita, salva preferências
- [ ] Schema.org válido (Google Rich Results Test)
- [ ] Lighthouse: Performance > 90, Acessibilidade > 95, SEO > 95

---

### 6. Otimizações Adicionais
- [ ] **Imagens**: já feito (AVIF + srcset + densities)
- [ ] **Fontes**: self-host (baixar Fraunces/Manrope → `/public/fonts/`) para evitar Google Fonts request
- [ ] **Service Worker** (Workbox) para cache offline
- [ ] **Critical CSS** inline (Astro já faz parcialmente)

---

## 🟢 Prioridade Baixa / Nice to Have

### 7. Blog / Artigos (SEO Long Tail)
Já tem `rss.xml.js` e `sitemap-index.xml.js` prontos.
```
src/content/blog/
  ├── ansiedade-sintomas-tratamento.md
  ├── como-funciona-terapia-online.md
  └── ...
```
Configurar collections no `astro.config.mjs`.

### 8. Internacionalização (i18n)
Se quiser atender brasileiros no exterior: `/en/`, `/es/`.

### 9. Agendamento Online Real
Integrar Calendly / Cal.com / Nylas no lugar do WhatsApp direto.

---

## ✅ Já Feito (PRs Mergeados)

| PR | Branch | O que foi feito |
|----|--------|-----------------|
| #1 | `melhorias` | Refatoração: config centralizada, CSS modular, componentes (Header, Footer, WhatsAppFloat, ScrollReveal), Schema.org completo |
| #2 | `perf-images` | Sharp + astro:assets → AVIF, srcset 1x/2x, sizes responsivo. Redução 354KB → 187KB (47%) |
| #3 | `analytics-leads` | CookieConsent LGPD, Analytics lazy-load, ContactForm configurável |

---

## 🚀 Como Continuar

```bash
# 1. Atualiza main local
git checkout main && git pull origin main

# 2. Cria branch para próxima tarefa
git checkout -b setup-formspree
# edita src/config/site.ts com endpoint Formspree
git add -A && git commit -m "config: Formspree endpoint configurado"
git push origin setup-formspree
gh pr create --title "config: Formspree endpoint" --body "..."

# 3. Deploy Netlify
# Conecta repo → build: npm run build → output: dist
```

---

## 📁 Arquivos-chave para Lembrar

| Arquivo | Função |
|---------|--------|
| `src/config/site.ts` | **Toda config** (textos, SEO, analytics, consent, form, locais) |
| `src/components/CookieConsent.astro` | Banner LGPD |
| `src/components/Analytics.astro` | Carrega analytics após consentimento |
| `src/components/ContactForm.astro` | Formulário |
| `src/pages/index.astro` | Home (inclui ContactForm na seção Contato) |
| `src/layouts/Layout.astro` | Layout global (injeta Analytics + CookieConsent) |
| `astro.config.mjs` | Config Astro + Sharp images |