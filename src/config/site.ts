/**
 * Configuração centralizada do site
 * Única fonte de verdade para textos, contatos, SEO, etc.
 */

export const siteConfig = {
  // Informações básicas
  name: 'Claudete Nunes - Psicologia',
  shortName: 'Claudete Nunes',
  description: 'Psicóloga TCC - 13 anos de experiência em ansiedade, autoestima, depressão e conflitos. Atendimento online para todo o Brasil e presencial às quartas-feiras na Penha, Zona Leste SP.',
  url: 'https://claudetenunes.com',
  baseUrl: '/',
  language: 'pt-BR',

  // Psicóloga
  psychologist: {
    name: 'Claudete Nunes',
    crp: '06/116555',
    experienceYears: 13,
    approach: 'Terapia Cognitivo-Comportamental (TCC)',
    specialties: ['Ansiedade', 'Autoestima', 'Depressão leve a moderada', 'Conflitos'],
  },

  // Contatos
  contact: {
    whatsapp: {
      phone: '5511981847166',
      phoneFormatted: '(11) 98184-7166',
      message: 'Olá Claudete, gostaria de agendar uma sessão',
      messageOnline: 'Olá Claudete, gostaria de agendar uma sessão online',
    },
    telephone: '+55-11-98184-7166',
    telephoneE164: '+5511981847166',
    email: '', // opcional
    // Formulário de contato (Formspree configurado)
    form: {
      enabled: true,
      endpoint: 'https://formspree.io/f/moewvwyr',
      method: 'POST',
      netlify: false, // true se usando Netlify Forms
      honeypot: true,
      fields: [
        { name: 'name', label: 'Nome', type: 'text', required: true, placeholder: 'Seu nome' },
        { name: 'email', label: 'E-mail', type: 'email', required: true, placeholder: 'seu@email.com' },
        { name: 'phone', label: 'WhatsApp/Telefone', type: 'tel', required: false, placeholder: '(11) 99999-9999' },
        { name: 'subject', label: 'Assunto', type: 'select', required: true, options: [
          { value: 'agendamento', label: 'Agendar sessão' },
          { value: 'duvida', label: 'Dúvida sobre atendimento' },
          { value: 'outro', label: 'Outro' },
        ]},
        { name: 'message', label: 'Mensagem', type: 'textarea', required: true, placeholder: 'Conte brevemente o que procura...', rows: 5 },
      ],
      successMessage: 'Obrigado! Sua mensagem foi enviada. Retornaremos em breve via WhatsApp ou e-mail.',
      errorMessage: 'Ops, não foi possível enviar. Tente novamente ou fale direto pelo WhatsApp.',
    },
  },

  // Endereços
  locations: {
    presencial: {
      neighborhood: 'Penha',
      zone: 'Zona Leste',
      city: 'São Paulo',
      state: 'SP',
      country: 'BR',
      days: 'Quartas-feiras',
      latitude: -23.5333,
      longitude: -46.5167,
      mapsQuery: 'Penha, Zona Leste, São Paulo - SP',
    },
    guarulhos: {
      city: 'Guarulhos',
      state: 'SP',
      note: 'Casos pontuais, com agendamento prévio',
    },
    online: {
      areaServed: 'Brasil',
      note: 'Atendimento por videochamada para todo o Brasil',
    },
  },

  // Redes sociais / Perfis
  social: {
    googleReviews: 'https://www.google.com/search?q=Claudete+Nunes+Psic%C3%B3loga+Penha+avalia%C3%A7%C3%B5es',
    whatsapp: 'https://wa.me/5511981847166',
    instagram: 'https://www.instagram.com/claudetepsicologa/',
  },

  // SEO / Schema
  seo: {
    defaultTitle: 'Psicóloga Claudete Nunes | TCC na Zona Leste e Online',
    defaultDescription: 'Psicóloga Claudete Nunes: 13 anos de experiência em TCC para ansiedade, autoestima e conflitos. Online para todo o Brasil e presencial às quartas na Penha, SP.',
    ogImage: '/og-image.jpg',
    twitterHandle: '',
    author: 'Claudete Nunes',
    keywords: ['psicologia', 'terapia', 'TCC', 'ansiedade', 'autoestima', 'depressão', 'conflitos', 'psicóloga online', 'Penha', 'Zona Leste SP'],
  },

  // Schema.org - LocalBusiness / Psychologist
  schema: {
    priceRange: '$$',
    currenciesAccepted: 'BRL',
    paymentAccepted: 'PIX, Cartão de Crédito, Dinheiro',
    areaServedRadius: '50000', // metros
    knowsAbout: [
      'Terapia Cognitivo-Comportamental',
      'Ansiedade',
      'Autoestima',
      'Depressão',
      'Conflitos familiares',
      'Conflitos no trabalho',
      'Psicoterapia online',
    ],
    services: [
      {
        name: 'Psicoterapia para Ansiedade',
        description: 'Tratamento para preocupação excessiva, pensamentos acelerados, tensão constante e sensação de sobrecarga.',
      },
      {
        name: 'Psicoterapia para Conflitos',
        description: 'Conflitos no trabalho, relacionamentos e família. Desenvolvimento de formas equilibradas de se posicionar.',
      },
      {
        name: 'Psicoterapia para Depressão Leve a Moderada',
        description: 'Espaço de cuidado para desânimo, perda de interesse, cansaço emocional e dificuldade na rotina.',
      },
      {
        name: 'Psicoterapia para Baixa Autoestima',
        description: 'Identificação de crenças negativas e construção de relação mais realista e respeitosa consigo mesma.',
      },
    ],
  },

  // Analytics (configurar ID depois)
  analytics: {
    plausibleDomain: '', // ex: 'claudetenunes.com'
    gaMeasurementId: '', // ex: 'G-XXXXXXXXXX'
    umamiWebsiteId: '', // ex: 'xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx'
  },

  // LGPD / Consentimento de cookies
  consent: {
    enabled: true,
    // Categorias de cookies
    categories: {
      necessary: {
        name: 'Necessários',
        description: 'Essenciais para o funcionamento do site (navegação, acesso a áreas seguras). Não podem ser desativados.',
        required: true,
      },
      analytics: {
        name: 'Analytics',
        description: 'Ajudam a entender como os visitantes interagem com o site (páginas visitadas, tempo de permanência).',
        required: false,
      },
      marketing: {
        name: 'Marketing',
        description: 'Usados para exibir anúncios relevantes e medir eficácia de campanhas.',
        required: false,
      },
    },
    // Textos do banner
    texts: {
      title: 'Preferências de cookies',
      description: 'Este site usa cookies para melhorar sua experiência. Alguns são essenciais, outros nos ajudam a analisar o uso do site. Você pode aceitar todos ou configurar suas preferências.',
      acceptAll: 'Aceitar todos',
      rejectAll: 'Rejeitar não essenciais',
      savePreferences: 'Salvar preferências',
      showDetails: 'Ver detalhes',
      hideDetails: 'Ocultar detalhes',
      poweredBy: 'Política de privacidade',
      privacyUrl: '/privacidade/',
    },
  },

  // PWA
  pwa: {
    themeColor: '#24413C',
    backgroundColor: '#faf7f1',
    display: 'standalone',
    orientation: 'portrait-primary',
    categories: ['health', 'medical', 'lifestyle'] as const,
  },

  // Navegação
  navigation: {
    links: [
      { label: 'Início', href: '/', anchor: false },
      { label: 'Especialidades', href: '/', anchor: 'especialidades' },
      { label: 'Sobre', href: '/', anchor: 'sobre' },
      { label: 'Psicóloga Online', href: '/psicologaonline/', anchor: false },
      { label: 'Contato', href: '/', anchor: 'contato' },
    ],
  },

  // Footer
  footer: {
    disclaimer: 'Este site tem caráter informativo e não substitui consulta psicológica ou médica.',
  },
} as const;

// Helpers para URLs
export const getWhatsAppUrl = (message?: string) => {
  const msg = message || siteConfig.contact.whatsapp.message;
  return `https://wa.me/${siteConfig.contact.whatsapp.phone}?text=${encodeURIComponent(msg)}`;
};

export const getMapsUrl = () => {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(siteConfig.locations.presencial.mapsQuery)}`;
};

export const getGoogleReviewsUrl = () => siteConfig.social.googleReviews;

// Tipos TypeScript para uso nos componentes
export type SiteConfig = typeof siteConfig;
export type Psychologist = typeof siteConfig.psychologist;
export type Contact = typeof siteConfig.contact;
export type Locations = typeof siteConfig.locations;
export type Schema = typeof siteConfig.schema;