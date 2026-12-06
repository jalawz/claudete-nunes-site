import rss from '@astrojs/rss';

export async function GET(context) {
  return rss({
    title: 'Claudete Nunes - Psicologia',
    description: 'Conteúdos sobre psicologia, Terapia Cognitivo-Comportamental, ansiedade, autoestima, depressão e relacionamentos.',
    site: context.site,
    items: [
      {
        title: 'Psicóloga online para todo o Brasil',
        link: '/psicologaonline/',
        pubDate: new Date('2026-12-06'),
        description: 'Atendimento psicológico online por videochamada, com base na Terapia Cognitivo-Comportamental, para adultos em todo o Brasil.',
      },
      {
        title: 'Especialidades: ansiedade, autoestima, depressão e conflitos',
        link: '/#especialidades',
        pubDate: new Date('2026-12-06'),
        description: 'Conheça os temas trabalhados na psicoterapia com a psicóloga Claudete Nunes.',
      },
    ],
    customData: `<language>pt-BR</language>`,
  });
}
