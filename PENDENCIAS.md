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
**Arquivo:** `src/config/site.ts` → `analytics` (agora lê de variáveis de ambiente)

Recomendado: definir no build/deploy (GitHub → Settings → Variables/Secrets ou `.env`):
```bash
PUBLIC_PLAUSIBLE_DOMAIN=claudetenunes.com
PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX
PUBLIC_UMAMI_WEBSITE_ID=xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx
```
Ou preencher direto no `src/config/site.ts`. Deixe vazio se não for usar aquele provider.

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

### 5. Testes E2E (Playwright) ✅
Implementado em `tests/e2e/` + `playwright.config.ts` + CI (`.github/workflows/tests.yml`).
**24 testes, rodando local (`npm run test:e2e`) e no GitHub Actions.**
- [x] Home carrega + hero visível
- [x] Navegação mobile abre/fecha (clique, Escape, foco, link)
- [x] Botões WhatsApp abrem link correto (hero, footer, flutuante)
- [x] Formulário: validação + envio (mock sucesso/erro)
- [x] Banner LGPD: abre, aceita, rejeita, salva preferências e reabre
- [x] Schema.org: JSON-LD válido (parse no teste). Rich Results externo fica manual
- [x] Lighthouse: Performance > 90, Acessibilidade > 95, SEO > 95
      → **11/12/2026: 100/100/100/100 (mobile e desktop)** em produção
      (corrigidos contraste do botão primário, hierarquia de títulos do footer e nome acessível dos links `.brand`)

### 5.1. SEO técnico ✅ (auditoria 11/12/2026)
- [x] Títulos e meta descriptions únicos e no tamanho ideal
- [x] Um único `<h1>` por página e hierarquia correta
- [x] `canonical` por página
- [x] 404 com `noindex` (sem canonical)
- [x] Sitemap em `/sitemap.xml` (robots.txt atualizado)
- [x] Schema.org: WebPage, Psychologist, FAQPage e Service
- [x] Todas as imagens com `alt`
- [x] Links internos sem 404
- [ ] Revisar `streetAddress` do Schema (hoje = bairro "Penha") com a Claudete
- [ ] Adicionar Google Business Profile ao `sameAs` (quando existir)

---

### 6. Otimizações Adicionais
- [ ] **Imagens**: já feito (AVIF + srcset + densities)
- [ ] **Fontes**: self-host (baixar Fraunces/Manrope → `/public/fonts/`) para evitar Google Fonts request
- [ ] **Service Worker** (Workbox) para cache offline
- [ ] **Critical CSS** inline (Astro já faz parcialmente)

---

## 🟢 Prioridade Baixa / Nice to Have

### 7. Blog / Artigos (SEO Long Tail)
Sitemap em `sitemap.xml.js` já pronto (RSS precisaria ser criado).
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

## 🐛 Correções Críticas Aplicadas (doc prompt-correcoes.md)

| Item | Status | O que foi corrigido |
|------|--------|---------------------|
| 1. Formulário de contato | ✅ | successMessage/errorMessage via data-\*, endpoint sem hardcode, honeypot _gotcha, checkbox LGPD obrigatório, autocomplete do telefone, link WhatsApp via getWhatsAppUrl, textarea full-width, fallback silencioso, envio via fetch sem sair da página |
| 2. Analytics | ✅ | Remove placeholder base64 (InvalidCharacterError), define:vars do Astro, flag __analyticsLoaded contra carregamento duplo, não renderiza sem IDs |
| 3. Banner cookies LGPD | ✅ | Remove details/summary duplicado, div#cookie-details controlada por botão, textContent em vez de querySelector('span'), textos via data-\*, sem acceptBtn.focus(), renderiza só se há analytics, link privacidade com BASE_URL, botão Preferências de cookies no Footer, remove categoria Marketing |
| 4. Página de Privacidade | ✅ | src/pages/privacidade.astro criada com Layout, conteúdo LGPD (art. 18, sigilo, dados coletados, terceiros, direitos), link no footer e sitemap |
| 5. Atributos com aspas | ✅ | href tel em template literal (index.astro + Footer), data-\* sem aspas no CookieConsent |
| 6. Ícone do WhatsApp | ✅ | Componente WhatsAppIcon.astro com path oficial do Simple Icons, substituído em 3 locais, fill personalizável |
| 7. Valores hardcoded/schema | ✅ | Schema usa /og-image.jpg, remove WhatsApp do sameAs, manifest sem maskable, remove meta keywords e RSS, apaga rss.xml.js, remove deps não usadas |
| 8. Header mobile | ✅ | Fecha com Escape + devolve foco, restaura aria-label ao fechar por clique em link |
| 9. Fontes self-hosted | ✅ | @fontsource-variable/fraunces + manrope, remove Google Fonts, variáveis CSS atualizadas, remove Google Fonts da política de privacidade |
| 10. Bloquear indexação | ✅ | isPreview via BASE_URL/PUBLIC_NOINDEX, meta robots noindex no preview |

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

## ⚠️ Pré-produção / Domínio oficial (não técnico)

Antes de substituir o Wix e apontar o DNS para `claudetenunes.com`:

1. **Revisão de texto** — A Claudete deve revisar `src/pages/privacidade.astro` e confirmar com o CRP a seção de avaliações do Google (índice 4 do PENDENCIAS.md original).
2. **DNS / e-mail** — Antes de trocar o DNS, anotar as URLs antigas do sitemap do Wix e os registros MX de e-mail, para não perder atendimento nem tráfego existente.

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