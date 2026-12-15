import type { LiveCompetition } from "./types";

// Verified snapshots of announced 2027 seasons. Keep dates tied to the specific
// edition; do not infer new deadlines from generic or previous-edition pages.
const entries: Omit<LiveCompetition, "slug">[] = [
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2026-12-20",
    "eventDate": null,
    "free": false,
    "confidence": 100,
    "id": "acsl-brasil-2027",
    "name": "ACSL Brasil 2026–2027 — American Computer Science League",
    "organizer": "ACSL / Clube Amplexo",
    "description": "Temporada de desafios de computação, lógica e programação em inglês.",
    "type": "Olimpíada",
    "areas": [
      "Programação",
      "Computação",
      "Matemática"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Online",
    "modalities": [
      "Programação",
      "Raciocínio Lógico"
    ],
    "eligibility": "Estudantes nas divisões da ACSL, inscritos pelo organizador brasileiro; provas em inglês.",
    "stages": [
      "Inscrição",
      "Quatro rodadas",
      "Final internacional"
    ],
    "officialUrl": "https://amplexoedu.com/en/acsl/",
    "evidence": "Verificado em 15/12/2026. Organizador brasileiro informa inscrições até 20/12/2026, às 23h59 de Brasília.",
    "status": "OPEN",
    "task": "Resolver questões de computação e desafios individuais de programação que compõem a pontuação da equipe.",
    "level": "Internacional",
    "sourceName": "ACSL / Clube Amplexo — fonte oficial",
    "registrationUrl": "https://amplexoedu.com/en/acsl/",
    "regulationUrl": "https://amplexoedu.com/en/acsl/"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-12-01",
    "registrationEnd": "2027-01-05",
    "eventDate": "2027-01-16",
    "free": true,
    "confidence": 100,
    "id": "aicd-global-hackathon-brasil-2027",
    "name": "AICD Global Hackathon 2027 — Brasil",
    "organizer": "AI Community Days",
    "description": "Desafio internacional para construir um aplicativo que incorpore um agente de inteligência artificial.",
    "type": "Hackathon",
    "areas": [
      "Inteligência Artificial",
      "Programação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Online",
    "modalities": [
      "Apps",
      "Agentes de IA"
    ],
    "eligibility": "Equipes de 2 a 5 pessoas; selecionar Brasil na inscrição e observar o regulamento.",
    "stages": [
      "Inscrição",
      "Seleção",
      "Etapa nacional",
      "Final continental",
      "Final mundial"
    ],
    "officialUrl": "https://aicommunitydays.ai/hackathon/brazil",
    "regulationUrl": "https://www.aicommunitydays.ai/hackathon/rules",
    "evidence": "Verificado em 15/12/2026. Calendário da etapa brasileira: inscrições de 01/12/2026 a 05/01/2027; demonstrações em fevereiro.",
    "status": "OPEN",
    "task": "Desenvolver um aplicativo funcional e um agente de IA e demonstrar a solução ao júri.",
    "level": "Internacional",
    "sourceName": "AI Community Days — fonte oficial",
    "registrationUrl": "https://aicommunitydays.ai/hackathon/brazil"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": 13,
    "maxAge": 19,
    "registrationStart": "2026-01-11",
    "registrationEnd": "2027-01-10",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "id": "the-earth-prize-2027",
    "name": "The Earth Prize 2027",
    "organizer": "The Earth Foundation",
    "description": "Competição mundial de soluções ambientais lideradas por estudantes.",
    "type": "Desafio",
    "areas": [
      "Sustentabilidade",
      "Meio ambiente",
      "Inovação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Online",
    "modalities": [
      "Projetos",
      "Sustentabilidade"
    ],
    "eligibility": "Jovens de 13 a 19 anos matriculados em uma instituição ou programa educacional.",
    "stages": [
      "Inscrição",
      "Envio de solução",
      "Seleção",
      "Mentoria",
      "Premiação"
    ],
    "officialUrl": "https://www.theearthprize.org/competition",
    "evidence": "Verificado em 15/12/2026. Regulamento oficial confirma inscrições até 10/01/2027 e envio das propostas até 31/01/2027.",
    "status": "OPEN",
    "task": "Propor uma solução ambiental e apresentar seu potencial de impacto.",
    "prize": "Mais de US$ 100 mil em premiação compartilhada, conforme regras oficiais.",
    "level": "Internacional",
    "sourceName": "The Earth Foundation — fonte oficial",
    "registrationUrl": "https://www.theearthprize.org/competition",
    "regulationUrl": "https://www.theearthprize.org/competition"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-10-01",
    "registrationEnd": "2027-01-10",
    "eventDate": "2027-05-18",
    "free": null,
    "confidence": 100,
    "id": "desafio-cob-startups-2027",
    "name": "2º Desafio COB de Startups",
    "organizer": "Comitê Olímpico do Brasil / Arena Hub",
    "description": "Competição de inovação para soluções voltadas ao esporte e sua cadeia de negócios.",
    "type": "Desafio",
    "areas": [
      "Empreendedorismo",
      "Startup",
      "Inovação",
      "Inteligência Artificial"
    ],
    "targetAudience": [
      "Startups"
    ],
    "participation": "Equipe",
    "scope": "Nacional",
    "format": "Híbrida",
    "modalities": [
      "Pitch",
      "Inovação esportiva"
    ],
    "eligibility": "Startups formalmente constituídas no Brasil, da ideação à escala.",
    "stages": [
      "Inscrição",
      "Classificatória",
      "Semifinal online",
      "Final presencial"
    ],
    "officialUrl": "https://www.cob.org.br/comunicacao/noticias/desafio-cob-de-startups-abre-2-edicao-com-11-teses-e-foco-no-ciclo-rumo-a-los-angeles-2028",
    "registrationUrl": "https://desafiocobdestartups.com.br/",
    "evidence": "Verificado em 15/12/2026. Comunicado do COB confirma inscrições até 10/01/2027 e final em 18/05/2027.",
    "status": "OPEN",
    "task": "Apresentar uma solução de inovação aplicável ao esporte.",
    "prize": "Premiação a ser anunciada pela organização.",
    "level": "Nacional",
    "sourceName": "Comitê Olímpico do Brasil / Arena Hub — fonte oficial",
    "regulationUrl": "https://www.cob.org.br/comunicacao/noticias/desafio-cob-de-startups-abre-2-edicao-com-11-teses-e-foco-no-ciclo-rumo-a-los-angeles-2028"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-02-07",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "id": "ai-innovator-student-challenge-2027",
    "name": "AI Innovator Student Challenge 2027",
    "organizer": "ISTE+ASCD",
    "description": "Desafio global de projetos estudantis com inteligência artificial e impacto comunitário.",
    "type": "Desafio",
    "areas": [
      "Inteligência Artificial",
      "Impacto social",
      "Educação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Online",
    "modalities": [
      "IA",
      "Projetos"
    ],
    "eligibility": "Equipes estudantis acompanhadas por educador, conforme critérios do guia de 2027.",
    "stages": [
      "Envio de projeto",
      "Avaliação",
      "Anúncio dos vencedores"
    ],
    "officialUrl": "https://iste-ascd.org/ai-innovator",
    "evidence": "Verificado em 15/12/2026. Página oficial anuncia submissões abertas até 07/02/2027 às 23h59 ET.",
    "status": "OPEN",
    "task": "Criar solução com IA vinculada a um Objetivo de Desenvolvimento Sustentável.",
    "level": "Internacional",
    "sourceName": "ISTE+ASCD — fonte oficial",
    "registrationUrl": "https://iste-ascd.org/ai-innovator",
    "regulationUrl": "https://iste-ascd.org/ai-innovator"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-11-02",
    "registrationEnd": "2027-02-28",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "id": "imagine-cup-2027",
    "name": "Microsoft Imagine Cup 2027",
    "organizer": "Microsoft",
    "description": "Competição internacional de startups tecnológicas com soluções baseadas em tecnologias Microsoft.",
    "type": "Desafio",
    "areas": [
      "Startup",
      "Empreendedorismo",
      "Inteligência Artificial",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Startups"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "modalities": [
      "Pitch",
      "Produtos tecnológicos",
      "Cloud"
    ],
    "eligibility": "Startups elegíveis conforme categoria e regulamento; é exigida uma assinatura Azure válida na submissão.",
    "stages": [
      "Inscrição",
      "Avaliação",
      "Entrevista",
      "Seleção",
      "Campeonato mundial"
    ],
    "officialUrl": "https://imaginecup.microsoft.com/Default.aspx",
    "regulationUrl": "https://imaginecup.microsoft.com/pt-br/support/faq",
    "evidence": "Verificado em 15/12/2026. Microsoft informa submissões de 02/11/2026 a 28/02/2027 às 23h59 CST.",
    "status": "OPEN",
    "task": "Apresentar uma startup, seu produto, demonstração e materiais exigidos pela categoria.",
    "level": "Internacional",
    "sourceName": "Microsoft — fonte oficial",
    "registrationUrl": "https://imaginecup.microsoft.com/Default.aspx"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": 8,
    "maxAge": 18,
    "registrationStart": null,
    "registrationEnd": "2027-03-11",
    "eventDate": null,
    "free": true,
    "confidence": 100,
    "id": "technovation-challenge-2027",
    "name": "Technovation Challenge 2027",
    "organizer": "Technovation",
    "description": "Programa internacional em que jovens criam soluções tecnológicas para problemas reais da comunidade.",
    "type": "Desafio",
    "areas": [
      "Programação",
      "Inteligência Artificial",
      "Empreendedorismo",
      "Impacto social"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "modalities": [
      "Apps",
      "IA",
      "Pitch"
    ],
    "eligibility": "Participantes de 8 a 18 anos; trilhas feminina e mista conforme regras específicas da temporada.",
    "stages": [
      "Inscrição",
      "Desenvolvimento",
      "Submissão",
      "Quartas de final",
      "Semifinal",
      "Final"
    ],
    "officialUrl": "https://technovationchallenge.org/br/competition/",
    "registrationUrl": "https://technovationchallenge.org/br/get-involved/students/",
    "evidence": "Verificado em 15/12/2026. Calendário global confirma registro até 11/03/2027 (23h59 UTC) e entrega do projeto até 05/05/2027.",
    "status": "OPEN",
    "task": "Desenvolver uma solução digital, elaborar sua proposta de negócio e apresentar o projeto.",
    "level": "Internacional",
    "sourceName": "Technovation — fonte oficial",
    "regulationUrl": "https://technovationchallenge.org/br/competition/"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-11-19",
    "registrationEnd": "2027-03-26",
    "eventDate": null,
    "free": true,
    "confidence": 100,
    "id": "solar-decathlon-brasil-2027",
    "name": "Solar Decathlon Brasil 2027 — Design Challenge",
    "organizer": "MME / Procel / ENBPar / CBCS",
    "description": "Desafio universitário latino-americano de projeto de edificações com consumo de energia próximo de zero.",
    "type": "Desafio",
    "areas": [
      "Engenharia",
      "Energia",
      "Sustentabilidade",
      "Design"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "modalities": [
      "Arquitetura",
      "Eficiência Energética",
      "Projetos"
    ],
    "eligibility": "Equipes de estudantes universitários da América Latina e Caribe com orientação e anuência institucional previstas no regulamento.",
    "stages": [
      "Inscrição",
      "Capacitação",
      "Desenvolvimento",
      "Defesa final"
    ],
    "officialUrl": "https://solardecathlonbrasil.com.br/",
    "registrationUrl": "https://solardecathlonbrasil.com.br/participe/como-se-inscrever",
    "evidence": "Verificado em 15/12/2026. Organização confirma inscrições gratuitas até 26/03/2027 e final presencial prevista para outubro.",
    "status": "OPEN",
    "task": "Projetar uma edificação sustentável para atender às dez provas do desafio.",
    "level": "Internacional",
    "sourceName": "MME / Procel / ENBPar / CBCS — fonte oficial",
    "regulationUrl": "https://solardecathlonbrasil.com.br/"
  },
  {
    "city": "Curitiba",
    "state": "PR",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-12-01",
    "registrationEnd": null,
    "eventDate": "2027-04-16",
    "free": null,
    "confidence": 100,
    "id": "hsil-hackathon-curitiba-2027",
    "name": "HSIL Hackathon 2027 — Curitiba",
    "organizer": "FEMPAR / HUB In.Mack / HSIL",
    "description": "Etapa regional de um hackathon internacional dedicado à inovação nos sistemas de saúde.",
    "type": "Hackathon",
    "areas": [
      "Saúde",
      "Tecnologia",
      "Inovação"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Presencial",
    "modalities": [
      "Saúde digital",
      "Projetos"
    ],
    "eligibility": "Estudantes e profissionais de diferentes áreas, conforme regras da sede regional.",
    "stages": [
      "Inscrição",
      "Hackathon",
      "Apresentação"
    ],
    "officialUrl": "https://www.mackenzie.br/fempar/graduacao/hackathon",
    "evidence": "Verificado em 15/12/2026. A FEMPAR anuncia inscrições abertas desde 01/12/2026 e evento em 16 e 17/04/2027; prazo final não informado na fonte consultada.",
    "status": "OPEN",
    "task": "Criar soluções para desafios dos sistemas de saúde.",
    "level": "Internacional",
    "sourceName": "FEMPAR / HUB In.Mack / HSIL — fonte oficial",
    "registrationUrl": "https://www.mackenzie.br/fempar/graduacao/hackathon",
    "regulationUrl": "https://www.mackenzie.br/fempar/graduacao/hackathon"
  },
  {
    "city": "Brasil",
    "state": "",
    "country": "Brasil",
    "minAge": 8,
    "maxAge": 19,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "id": "wro-brasil-2027",
    "name": "World Robot Olympiad Brasil 2027",
    "organizer": "Robomind / World Robot Olympiad",
    "description": "Temporada brasileira da olimpíada mundial de robótica educacional.",
    "type": "Olimpíada",
    "areas": [
      "Robótica",
      "Programação",
      "Engenharia"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Presencial",
    "modalities": [
      "Robótica educacional"
    ],
    "eligibility": "Equipes de jovens de 8 a 19 anos conforme categorias e futuras regras da temporada.",
    "stages": [
      "Inscrição",
      "Etapas nacionais",
      "Final mundial"
    ],
    "officialUrl": "https://robomind.com.br/wro-brasil/",
    "evidence": "Verificado em 15/12/2026. Organizadora oficial anuncia abertura da temporada em 2027 após divulgação do tema e regras; sem data exata.",
    "status": "UPCOMING",
    "task": "Construir e programar robôs para desafios da categoria.",
    "level": "Internacional",
    "sourceName": "Robomind / World Robot Olympiad — fonte oficial",
    "registrationUrl": "https://robomind.com.br/wro-brasil/",
    "regulationUrl": "https://robomind.com.br/wro-brasil/"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-01-21",
    "eventDate": null,
    "free": true,
    "confidence": 100,
    "id": "yfl-global-innovation-challenge-2027",
    "name": "YFL Global Innovation Challenge 2027",
    "organizer": "Young Founders Lab",
    "description": "Desafio de inovação e empreendedorismo para estudantes do ensino médio de todo o mundo.",
    "type": "Desafio",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Impacto social"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "participation": "Individual",
    "scope": "Internacional",
    "format": "Online",
    "modalities": [
      "Ideação",
      "Projetos"
    ],
    "eligibility": "Estudantes do ensino médio, conforme critérios do site oficial.",
    "stages": [
      "Inscrição",
      "Envio de proposta",
      "Avaliação",
      "Premiação"
    ],
    "officialUrl": "https://www.yflinnovationchallenge.org/",
    "evidence": "Verificado em 15/12/2026. Site da competição confirma inscrições e submissões até 21/01/2027 às 23h59 ET.",
    "status": "OPEN",
    "task": "Identificar um problema da comunidade e apresentar uma proposta para resolvê-lo.",
    "prize": "Prêmios em dinheiro em cada trilha e créditos de participação no programa, conforme regulamento.",
    "level": "Internacional",
    "sourceName": "Young Founders Lab — fonte oficial",
    "registrationUrl": "https://www.yflinnovationchallenge.org/",
    "regulationUrl": "https://www.yflinnovationchallenge.org/"
  },
  {
    "city": "Londres (final)",
    "state": "",
    "country": "Reino Unido",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-10-29",
    "registrationEnd": "2027-01-17",
    "eventDate": "2027-04-16",
    "free": null,
    "confidence": 100,
    "id": "sustainable-investing-challenge-2027",
    "name": "Kellogg–Morgan Stanley Sustainable Investing Challenge 2027",
    "organizer": "Kellogg School of Management / Morgan Stanley",
    "description": "Desafio internacional de investimento sustentável para equipes de pós-graduação.",
    "type": "Desafio",
    "areas": [
      "Sustentabilidade",
      "Empreendedorismo",
      "Impacto social"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Pós-graduação"
    ],
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "modalities": [
      "Finanças",
      "Pitch",
      "Investimento sustentável"
    ],
    "eligibility": "Equipes de estudantes de pós-graduação de qualquer país, conforme regulamento.",
    "stages": [
      "Inscrição",
      "Envio de proposta",
      "Seleção",
      "Final"
    ],
    "officialUrl": "https://www.sustainableinvestingchallenge.org/",
    "evidence": "Verificado em 15/12/2026. Cronograma oficial: registro até 17/01/2027, proposta até 14/02 e final em Londres em 16/04.",
    "status": "OPEN",
    "task": "Criar e apresentar uma abordagem financeira para um problema social ou ambiental.",
    "level": "Internacional",
    "sourceName": "Kellogg School of Management / Morgan Stanley — fonte oficial",
    "registrationUrl": "https://www.sustainableinvestingchallenge.org/",
    "regulationUrl": "https://www.sustainableinvestingchallenge.org/"
  }
];

export const VERIFIED_COMPETITION_CATALOG_2027: LiveCompetition[] = entries.map((entry) => ({
  ...entry,
  slug: Buffer.from(entry.id, "utf8").toString("base64url"),
}));
