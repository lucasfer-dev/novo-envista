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
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova",
      "Resultados"
    ],
    "id": "obgp-2027",
    "name": "OBGP — Olimpíada Brasileira de GeoPolítica 2027",
    "organizer": "Seleta Educação",
    "type": "Olimpíada",
    "areas": [
      "Geografia",
      "Ciências Humanas",
      "Meio ambiente"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico",
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "6º ano do Fundamental em diante, incluindo níveis para adultos. Gratuidade para escola pública mediante inscrição institucional; outras modalidades podem ter taxa.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-03-10",
    "eventDate": "2027-03-17",
    "officialUrl": "https://www.seletaeducacao.com.br/obgp.html",
    "evidence": "Verificado em 15/12/2026. Calendário oficial da Seleta: inscrições desde 23/11/2026 até 10/03/2027 e prova em 17/03/2027.",
    "task": "Analisar relações internacionais, conflitos, fronteiras e território.",
    "description": "Analisar relações internacionais, conflitos, fronteiras e território.",
    "modalities": [
      "Geografia",
      "Ciências Humanas",
      "Meio ambiente"
    ],
    "level": "Nacional",
    "sourceName": "Seleta Educação — fonte oficial",
    "registrationUrl": "https://www.seletaeducacao.com.br/obgp.html",
    "regulationUrl": "https://www.seletaeducacao.com.br/obgp.html"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova",
      "Resultados"
    ],
    "id": "obmf-2027",
    "name": "OBMF — Olimpíada Brasileira de Matemática Financeira 2027",
    "organizer": "Seleta Educação",
    "type": "Olimpíada",
    "areas": [
      "Matemática",
      "Educação financeira"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico",
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "4º ano do Fundamental em diante, incluindo níveis para adultos. Gratuidade para escola pública mediante inscrição institucional; outras modalidades podem ter taxa.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-03-31",
    "eventDate": "2027-04-07",
    "officialUrl": "https://www.seletaeducacao.com.br/obmf.html",
    "evidence": "Verificado em 15/12/2026. Calendário oficial da Seleta: inscrições desde 23/11/2026 até 31/03/2027 e prova em 07/04/2027.",
    "task": "Resolver problemas sobre finanças e matemática aplicada.",
    "description": "Resolver problemas sobre finanças e matemática aplicada.",
    "modalities": [
      "Matemática",
      "Educação financeira"
    ],
    "level": "Nacional",
    "sourceName": "Seleta Educação — fonte oficial",
    "registrationUrl": "https://www.seletaeducacao.com.br/obmf.html",
    "regulationUrl": "https://www.seletaeducacao.com.br/obmf.html"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova",
      "Resultados e fase de projetos"
    ],
    "id": "obiatec-2027",
    "name": "OBIATEC — Olimpíada Brasileira de IA e Tecnologia 2027",
    "organizer": "Seleta Educação",
    "type": "Olimpíada",
    "areas": [
      "Inteligência Artificial",
      "Tecnologia",
      "Segurança cibernética"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico",
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "8º ano do Fundamental em diante, incluindo Ensino Médio, EJA elegível e adultos. Gratuidade para escola pública mediante inscrição institucional; outras modalidades podem ter taxa.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-04-28",
    "eventDate": "2027-05-05",
    "officialUrl": "https://www.seletaeducacao.com.br/obiatec.html",
    "evidence": "Verificado em 15/12/2026. Calendário oficial da Seleta: inscrições desde 23/11/2026 até 28/04/2027 e prova em 05/05/2027.",
    "task": "Resolver a prova de IA e tecnologia; medalhistas de ouro avançam para projetos práticos.",
    "description": "Resolver a prova de IA e tecnologia; medalhistas de ouro avançam para projetos práticos.",
    "modalities": [
      "Inteligência Artificial",
      "Tecnologia",
      "Segurança cibernética"
    ],
    "level": "Nacional",
    "sourceName": "Seleta Educação — fonte oficial",
    "registrationUrl": "https://www.seletaeducacao.com.br/obiatec.html",
    "regulationUrl": "https://www.seletaeducacao.com.br/obiatec.html"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova",
      "Resultados"
    ],
    "id": "obli-2027",
    "name": "OBLI — Olimpíada Brasileira de Língua Inglesa 2027",
    "organizer": "Seleta Educação",
    "type": "Olimpíada",
    "areas": [
      "Idiomas",
      "Educação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico",
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "4º ano do Fundamental em diante, incluindo níveis para adultos. Gratuidade para escola pública mediante inscrição institucional; outras modalidades podem ter taxa.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-05-12",
    "eventDate": "2027-05-19",
    "officialUrl": "https://www.seletaeducacao.com.br/obli.html",
    "evidence": "Verificado em 15/12/2026. Calendário oficial da Seleta: inscrições desde 23/11/2026 até 12/05/2027 e prova em 19/05/2027.",
    "task": "Resolver questões de compreensão e uso de inglês.",
    "description": "Resolver questões de compreensão e uso de inglês.",
    "modalities": [
      "Idiomas",
      "Educação"
    ],
    "level": "Nacional",
    "sourceName": "Seleta Educação — fonte oficial",
    "registrationUrl": "https://www.seletaeducacao.com.br/obli.html",
    "regulationUrl": "https://www.seletaeducacao.com.br/obli.html"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova",
      "Resultados e fase de projetos"
    ],
    "id": "obne-2027",
    "name": "OBNE — Olimpíada Brasileira de Negócios e Empreendedorismo 2027",
    "organizer": "Seleta Educação",
    "type": "Olimpíada",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Startup"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico",
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "8º ano do Fundamental em diante, incluindo Ensino Médio, EJA elegível e adultos. Gratuidade para escola pública mediante inscrição institucional; outras modalidades podem ter taxa.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-05-26",
    "eventDate": "2027-06-02",
    "officialUrl": "https://www.seletaeducacao.com.br/obne.html",
    "evidence": "Verificado em 15/12/2026. Calendário oficial da Seleta: inscrições desde 23/11/2026 até 26/05/2027 e prova em 02/06/2027.",
    "task": "Resolver prova de negócios; medalhistas de ouro avançam para projetos com mentorias.",
    "description": "Resolver prova de negócios; medalhistas de ouro avançam para projetos com mentorias.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Startup"
    ],
    "level": "Nacional",
    "sourceName": "Seleta Educação — fonte oficial",
    "registrationUrl": "https://www.seletaeducacao.com.br/obne.html",
    "regulationUrl": "https://www.seletaeducacao.com.br/obne.html"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova",
      "Resultados"
    ],
    "id": "tnbio-2027",
    "name": "TNBio — Torneio Nacional de Biologia 2027",
    "organizer": "Seleta Educação",
    "type": "Olimpíada",
    "areas": [
      "Biologia",
      "Ciência",
      "Meio ambiente"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Técnico",
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "6º ano do Fundamental em diante, incluindo níveis para adultos. Gratuidade para escola pública mediante inscrição institucional; outras modalidades podem ter taxa.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-08-25",
    "eventDate": "2027-09-01",
    "officialUrl": "https://www.seletaeducacao.com.br/tnbio.html",
    "evidence": "Verificado em 15/12/2026. Calendário oficial da Seleta: inscrições desde 23/11/2026 até 25/08/2027 e prova em 01/09/2027.",
    "task": "Resolver questões de biologia e suas aplicações.",
    "description": "Resolver questões de biologia e suas aplicações.",
    "modalities": [
      "Biologia",
      "Ciência",
      "Meio ambiente"
    ],
    "level": "Nacional",
    "sourceName": "Seleta Educação — fonte oficial",
    "registrationUrl": "https://www.seletaeducacao.com.br/tnbio.html",
    "regulationUrl": "https://www.seletaeducacao.com.br/tnbio.html"
  },
  {
    "city": "Brasil",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Primeira fase",
      "Fases classificatórias",
      "Final"
    ],
    "id": "iypt-brasil-2027",
    "name": "IYPT Brasil 2027 — Torneio de Jovens Físicos",
    "organizer": "Comissão Organizadora do IYPT Brasil",
    "type": "Torneio",
    "areas": [
      "Física",
      "Ciência",
      "Pesquisa"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "eligibility": "Equipes estudantis conforme critérios e composição previstos no regulamento da edição.",
    "participation": "Equipe",
    "scope": "Nacional",
    "format": "Híbrida",
    "registrationStart": "2026-11-09",
    "registrationEnd": "2026-12-18",
    "eventDate": null,
    "officialUrl": "https://www.iyptbrasil.com/",
    "evidence": "Verificado em 15/12/2026. Calendário oficial confirma formulário da primeira fase em 09/11 e encerramento em 18/12/2026.",
    "task": "Investigar problemas experimentais de física e defender soluções em equipe.",
    "regulationUrl": "https://www.iyptbrasil.com/regras-do-torneio",
    "description": "Investigar problemas experimentais de física e defender soluções em equipe.",
    "modalities": [
      "Física",
      "Ciência",
      "Pesquisa"
    ],
    "level": "Nacional",
    "sourceName": "Comissão Organizadora do IYPT Brasil — fonte oficial",
    "registrationUrl": "https://www.iyptbrasil.com/"
  },
  {
    "city": "Brasil",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": true,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Cadastro escolar",
      "Jornada educacional",
      "Prova",
      "Resultados"
    ],
    "id": "olitef-2027",
    "name": "OLITEF 2027 — Olimpíada do Tesouro Direto de Educação Financeira",
    "organizer": "Tesouro Nacional / B3 / UpMat Educacional",
    "type": "Olimpíada",
    "areas": [
      "Matemática",
      "Educação financeira"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "eligibility": "Alunos do 3º ano do Fundamental ao 3º do Médio, inclusive EJA conforme regulamento; inscrição pela escola.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Presencial",
    "registrationStart": null,
    "registrationEnd": "2027-09-01",
    "eventDate": null,
    "officialUrl": "https://www.olitef.com.br/",
    "evidence": "Verificado em 15/12/2026. Ministério da Fazenda confirma inscrições abertas; regulamento de premiação estabelece cadastro institucional até 01/09/2027.",
    "task": "Realizar atividades e prova de educação financeira.",
    "regulationUrl": "https://upmat-gestao.s3.us-west-2.amazonaws.com/Olitef/2027/Regulamento_da_Olimpiada_OLITEF_2027.pdf",
    "description": "Realizar atividades e prova de educação financeira.",
    "modalities": [
      "Matemática",
      "Educação financeira"
    ],
    "level": "Nacional",
    "sourceName": "Tesouro Nacional / B3 / UpMat Educacional — fonte oficial",
    "registrationUrl": "https://www.olitef.com.br/"
  },
  {
    "city": "Brasil",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Participação",
      "Avaliação",
      "Resultados"
    ],
    "id": "canguru-matematica-brasil-2027",
    "name": "Concurso Canguru de Matemática Brasil 2027",
    "organizer": "Canguru de Matemática Brasil",
    "type": "Olimpíada",
    "areas": [
      "Matemática",
      "Raciocínio Lógico"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "eligibility": "Alunos do 3º ano do Ensino Fundamental ao 3º do Ensino Médio; inscrição por escola cadastrada.",
    "participation": "Individual",
    "scope": "Nacional",
    "format": "Presencial",
    "registrationStart": "2026-11-17",
    "registrationEnd": "2027-03-12",
    "eventDate": "2027-03-18",
    "officialUrl": "https://www.cangurudematematicabrasil.com.br/pt-br",
    "evidence": "Verificado em 15/12/2026. Cronograma oficial 2027: prazo final de inscrição em 12/03 e prova em 18/03, com datas alternativas.",
    "task": "Resolver desafios matemáticos adequados ao nível escolar.",
    "regulationUrl": "https://www.cangurudematematicabrasil.com.br/pt-br/o-concurso/regulamento",
    "description": "Resolver desafios matemáticos adequados ao nível escolar.",
    "modalities": [
      "Matemática",
      "Raciocínio Lógico"
    ],
    "level": "Nacional",
    "sourceName": "Canguru de Matemática Brasil — fonte oficial",
    "registrationUrl": "https://www.cangurudematematicabrasil.com.br/pt-br"
  },
  {
    "city": "",
    "state": "",
    "country": "Internacional",
    "minAge": 18,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Qualificação",
      "Etapas globais",
      "Final"
    ],
    "id": "hult-prize-2027",
    "name": "EF Hult Prize 2027",
    "organizer": "EF Hult Prize Foundation",
    "type": "Desafio",
    "areas": [
      "Empreendedorismo",
      "Startup",
      "Impacto social",
      "Sustentabilidade"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "eligibility": "Equipes de 2 a 4 integrantes universitários, com idade mínima de 18 anos conforme regras da temporada.",
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": null,
    "registrationEnd": "2027-02-28",
    "eventDate": null,
    "officialUrl": "https://www.hultprize.org/register",
    "evidence": "Verificado em 15/12/2026. FAQ oficial da edição: prazo de candidatura em 28/02/2027 às 23h59 GMT; etapas locais podem ter prazos diferentes.",
    "task": "Construir e apresentar uma startup de impacto alinhada a um ODS.",
    "regulationUrl": "https://hultprizefoundation.notion.site/FAQs-23e5dd17a06b81a58e70e8e54cc97b48",
    "description": "Construir e apresentar uma startup de impacto alinhada a um ODS.",
    "modalities": [
      "Empreendedorismo",
      "Startup",
      "Impacto social",
      "Sustentabilidade"
    ],
    "level": "Internacional",
    "sourceName": "EF Hult Prize Foundation — fonte oficial",
    "registrationUrl": "https://www.hultprize.org/register"
  },
  {
    "city": "Brasil",
    "state": "",
    "country": "Brasil",
    "minAge": 18,
    "maxAge": 30,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Participação",
      "Avaliação",
      "Resultados"
    ],
    "id": "loreal-brandstorm-2027",
    "name": "L’Oréal Brandstorm 2027 — Brasil",
    "organizer": "L’Oréal",
    "type": "Desafio",
    "areas": [
      "Inteligência Artificial",
      "Inovação",
      "Saúde",
      "Empreendedorismo"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "eligibility": "Jovens de 18 a 30 anos, sem exigência de formação ou experiência prévia conforme página da edição; regras da etapa brasileira aplicáveis.",
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "officialUrl": "https://brandstorm.loreal.com/pt",
    "evidence": "Verificado em 15/12/2026. Página institucional anuncia inscrições de 2027; Brasil está entre os países participantes. Prazo brasileiro não confirmado na fonte pública.",
    "task": "Propor uma inovação para saúde e beleza da pele unindo IA e ciência.",
    "registrationUrl": "https://brandstorm.loreal.com/pt/challenges/brazil",
    "description": "Propor uma inovação para saúde e beleza da pele unindo IA e ciência.",
    "modalities": [
      "Inteligência Artificial",
      "Inovação",
      "Saúde",
      "Empreendedorismo"
    ],
    "level": "Internacional",
    "sourceName": "L’Oréal — fonte oficial",
    "regulationUrl": "https://brandstorm.loreal.com/pt"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Avaliação técnica",
      "Seleção",
      "Aceleração"
    ],
    "id": "inovacar-2027",
    "name": "InovaCAR — Soluções para o Futuro do Cadastro Ambiental Rural",
    "organizer": "MGI / Enap",
    "type": "Desafio",
    "areas": [
      "Tecnologia",
      "Sustentabilidade",
      "Dados",
      "Inovação"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "eligibility": "Pessoas físicas e jurídicas brasileiras ou estrangeiras que atendam ao edital, individualmente ou em grupo.",
    "participation": "Ambos",
    "scope": "Nacional",
    "format": "Online",
    "registrationStart": "2026-11-12",
    "registrationEnd": "2027-01-22",
    "eventDate": null,
    "officialUrl": "https://desafios.enap.gov.br/desafios/inova-car/",
    "evidence": "Verificado em 15/12/2026. Edital na Plataforma Desafios informa janela de 12/11/2026 a 22/01/2027.",
    "task": "Propor e demonstrar protótipo para aprimorar o Cadastro Ambiental Rural.",
    "prize": "R$ 990 mil em premiações totais previstas e aceleração de até 15 soluções.",
    "description": "Propor e demonstrar protótipo para aprimorar o Cadastro Ambiental Rural.",
    "modalities": [
      "Tecnologia",
      "Sustentabilidade",
      "Dados",
      "Inovação"
    ],
    "level": "Nacional",
    "sourceName": "MGI / Enap — fonte oficial",
    "registrationUrl": "https://desafios.enap.gov.br/desafios/inova-car/",
    "regulationUrl": "https://desafios.enap.gov.br/desafios/inova-car/"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "free": true,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Desenvolvimento",
      "Submissão",
      "Avaliação",
      "Premiação"
    ],
    "id": "global-appathon-2027",
    "name": "Global Appathon 2027 — MIT App Inventor",
    "organizer": "appinventor.org / MIT App Inventor",
    "type": "Hackathon",
    "areas": [
      "Programação",
      "Tecnologia",
      "Impacto social",
      "Sustentabilidade"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior",
      "Público geral"
    ],
    "eligibility": "Equipes de 1 a 5 participantes; categorias infantil, juvenil e adulta conforme idade ou escolaridade.",
    "participation": "Ambos",
    "scope": "Internacional",
    "format": "Online",
    "registrationStart": "2026-10-29",
    "registrationEnd": "2027-04-02",
    "eventDate": null,
    "officialUrl": "https://globalappathon.org/",
    "evidence": "Verificado em 15/12/2026. Organizadores confirmam registro desde 29/10 e entrega até 02/04/2027 às 23h59 AOE; formulário conjunto de inscrição e submissão.",
    "task": "Criar um aplicativo com MIT App Inventor para um dos ODS.",
    "registrationUrl": "https://appathon.makeapps.org",
    "description": "Criar um aplicativo com MIT App Inventor para um dos ODS.",
    "modalities": [
      "Programação",
      "Tecnologia",
      "Impacto social",
      "Sustentabilidade"
    ],
    "level": "Internacional",
    "sourceName": "appinventor.org / MIT App Inventor — fonte oficial",
    "regulationUrl": "https://globalappathon.org/"
  },
  {
    "city": "",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Fase local",
      "Fase regional",
      "Final mundial"
    ],
    "id": "ieee-cass-student-design-2027",
    "name": "IEEE CASS Student Design Competition 2027",
    "organizer": "IEEE Circuits and Systems Society",
    "type": "Desafio",
    "areas": [
      "Engenharia",
      "Eletrônica",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Médio",
      "Ensino Superior"
    ],
    "eligibility": "Equipes de 3 a 10 estudantes com mentor; pelo menos três integrantes devem atender ao requisito de associação IEEE CASS em 2026 e 2027.",
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": null,
    "registrationEnd": "2027-01-10",
    "eventDate": null,
    "officialUrl": "https://ieee-cas.org/post/news/2027-student-design-competition",
    "evidence": "Verificado em 15/12/2026. Regulamento oficial informa fase local aberta até 10/01/2027 e final mundial durante ISCAS em Bordeaux.",
    "task": "Desenvolver um projeto de circuitos e sistemas que resolva um problema real.",
    "prize": "US$ 3 mil para a equipe vencedora mundial, conforme regulamento.",
    "description": "Desenvolver um projeto de circuitos e sistemas que resolva um problema real.",
    "modalities": [
      "Engenharia",
      "Eletrônica",
      "Tecnologia"
    ],
    "level": "Internacional",
    "sourceName": "IEEE Circuits and Systems Society — fonte oficial",
    "registrationUrl": "https://ieee-cas.org/post/news/2027-student-design-competition",
    "regulationUrl": "https://ieee-cas.org/post/news/2027-student-design-competition"
  },
  {
    "city": "",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "free": true,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Proposta",
      "Protótipo",
      "Final"
    ],
    "id": "siemens-expedite-2027",
    "name": "Siemens Expedite Design Challenge 2027",
    "organizer": "Siemens Digital Industries Software / The Global Learning Expedition",
    "type": "Desafio",
    "areas": [
      "Design",
      "Engenharia",
      "Inteligência Artificial",
      "Sustentabilidade"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "eligibility": "Estudantes de diferentes disciplinas; trilha de design em equipe e trilha individual de habilidades.",
    "participation": "Ambos",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": null,
    "registrationEnd": "2027-01-28",
    "eventDate": null,
    "officialUrl": "https://blogs.sw.siemens.com/academic/the-2027-expedite-design-challenge-is-live-two-tracks-one-global-community/",
    "evidence": "Verificado em 15/12/2026. Siemens confirma inscrições abertas e entrega da primeira rodada de design em 28/01/2027 às 12h EST.",
    "task": "Criar uma ideia e protótipo para tornar produtos ou processos mais sustentáveis.",
    "registrationUrl": "https://register.expedite-design-challenge.com",
    "description": "Criar uma ideia e protótipo para tornar produtos ou processos mais sustentáveis.",
    "modalities": [
      "Design",
      "Engenharia",
      "Inteligência Artificial",
      "Sustentabilidade"
    ],
    "level": "Internacional",
    "sourceName": "Siemens Digital Industries Software / The Global Learning Expedition — fonte oficial",
    "regulationUrl": "https://blogs.sw.siemens.com/academic/the-2027-expedite-design-challenge-is-live-two-tracks-one-global-community/"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Classificação",
      "Pré-final",
      "Final"
    ],
    "id": "iaac-2027",
    "name": "International Astronomy and Astrophysics Competition 2027 (IAAC)",
    "organizer": "IAAC",
    "type": "Olimpíada",
    "areas": [
      "Astronomia",
      "Física",
      "Ciência"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior"
    ],
    "eligibility": "Estudantes de diferentes níveis, conforme grupos definidos na página oficial.",
    "participation": "Individual",
    "scope": "Internacional",
    "format": "Online",
    "registrationStart": null,
    "registrationEnd": "2027-03-14",
    "eventDate": null,
    "officialUrl": "https://iaac.space/en/",
    "evidence": "Verificado em 15/12/2026. Problemas da classificação publicados; envio até 14/03/2027 às 23h59 UTC.",
    "task": "Resolver problemas de astronomia e astrofísica.",
    "regulationUrl": "https://iaac.space/pt/rounds",
    "description": "Resolver problemas de astronomia e astrofísica.",
    "modalities": [
      "Astronomia",
      "Física",
      "Ciência"
    ],
    "level": "Internacional",
    "sourceName": "IAAC — fonte oficial",
    "registrationUrl": "https://iaac.space/en/"
  },
  {
    "city": "",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "free": false,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Prova online",
      "Semifinal online",
      "Final presencial"
    ],
    "id": "iro-2027",
    "name": "International Research Olympiad 2027 (IRO)",
    "organizer": "International Research Olympiad",
    "type": "Olimpíada",
    "areas": [
      "Ciência",
      "Pesquisa",
      "Dados"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "eligibility": "Estudantes do 6º ao 12º ano ou equivalentes de qualquer país e recém-formados em intervalo antes da universidade.",
    "participation": "Individual",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": "2026-11-23",
    "registrationEnd": "2027-02-20",
    "eventDate": "2027-03-14",
    "officialUrl": "https://www.internationalresearcholympiad.org/registration-and-eligibility",
    "evidence": "Verificado em 15/12/2026. Página oficial confirma registro até 20/02/2027, prova inicial em 14/03 e possibilidade de auxílio financeiro.",
    "task": "Resolver avaliações de raciocínio científico e metodologia de pesquisa.",
    "regulationUrl": "https://www.internationalresearcholympiad.org/rules-and-regulations",
    "description": "Resolver avaliações de raciocínio científico e metodologia de pesquisa.",
    "modalities": [
      "Ciência",
      "Pesquisa",
      "Dados"
    ],
    "level": "Internacional",
    "sourceName": "International Research Olympiad — fonte oficial",
    "registrationUrl": "https://www.internationalresearcholympiad.org/registration-and-eligibility"
  },
  {
    "city": "Kuala Lumpur (final)",
    "state": "",
    "country": "Malásia",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Rodadas preliminares online",
      "Final presencial"
    ],
    "id": "brainiacs-stem-2027",
    "name": "Brainiacs Olympiad STEM 2026–2027",
    "organizer": "Brainiacs Olympiad",
    "type": "Olimpíada",
    "areas": [
      "Robótica",
      "Programação",
      "Matemática",
      "Ciência",
      "Inteligência Artificial"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "eligibility": "Estudantes elegíveis por disciplina e série; final depende de classificação conforme regras.",
    "participation": "Ambos",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": null,
    "registrationEnd": "2027-02-11",
    "eventDate": "2027-03-25",
    "officialUrl": "https://www.brainiacsolympiad.com/en",
    "evidence": "Verificado em 15/12/2026. Calendário STEM informa últimas preliminares em fevereiro; prazo de inscrição para a 4ª rodada em 11/02 e final de 25 a 31/03/2027.",
    "task": "Participar de desafios por disciplina, incluindo robótica, programação e ciência.",
    "description": "Participar de desafios por disciplina, incluindo robótica, programação e ciência.",
    "modalities": [
      "Robótica",
      "Programação",
      "Matemática",
      "Ciência",
      "Inteligência Artificial"
    ],
    "level": "Internacional",
    "sourceName": "Brainiacs Olympiad — fonte oficial",
    "registrationUrl": "https://www.brainiacsolympiad.com/en",
    "regulationUrl": "https://www.brainiacsolympiad.com/en"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Desenvolvimento",
      "Submissão",
      "Avaliação"
    ],
    "id": "ai-human-impact-2027",
    "name": "AI for Human Impact Hackathon 2027",
    "organizer": "Organização AI for Human Impact",
    "type": "Hackathon",
    "areas": [
      "Inteligência Artificial",
      "Saúde",
      "Educação",
      "Impacto social"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "eligibility": "Estudantes do 9º ao 12º ano de qualquer país, em equipes de 2 a 4; exige e-mail institucional da escola.",
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Online",
    "registrationStart": "2026-11-22",
    "registrationEnd": "2027-01-16",
    "eventDate": "2027-02-06",
    "officialUrl": "https://aiforhumanimpact.devpost.com/rules",
    "evidence": "Verificado em 15/12/2026. Regulamento confirma inscrições até 16/01/2027 e desenvolvimento de 06 a 12/02.",
    "task": "Construir ferramenta de IA com impacto social em uma das áreas propostas.",
    "registrationUrl": "https://aiforhumanimpact.devpost.com/",
    "description": "Construir ferramenta de IA com impacto social em uma das áreas propostas.",
    "modalities": [
      "Inteligência Artificial",
      "Saúde",
      "Educação",
      "Impacto social"
    ],
    "level": "Internacional",
    "sourceName": "Organização AI for Human Impact — fonte oficial",
    "regulationUrl": "https://aiforhumanimpact.devpost.com/rules"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": 18,
    "maxAge": null,
    "free": true,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Participação",
      "Avaliação",
      "Resultados"
    ],
    "id": "callin-io-hackathon-2027-01",
    "name": "Callin.io Hackathon — Janeiro 2027",
    "organizer": "Callin.io",
    "type": "Hackathon",
    "areas": [
      "Programação",
      "Inteligência Artificial",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "eligibility": "Maiores de 18 anos, individualmente ou em equipes de até 4 pessoas, conforme regras.",
    "participation": "Ambos",
    "scope": "Internacional",
    "format": "Online",
    "registrationStart": null,
    "registrationEnd": "2027-01-07",
    "eventDate": "2027-01-08",
    "officialUrl": "https://callin.io/pt-br/hackathon",
    "evidence": "Verificado em 15/12/2026. Regulamento confirma inscrições até 07/01/2027 às 23h59 de Roma; evento de 08 a 10/01.",
    "task": "Construir solução funcional usando a plataforma de agentes de voz da organização.",
    "prize": "US$ 1 mil para o primeiro lugar; créditos da plataforma para segundo e terceiro.",
    "description": "Construir solução funcional usando a plataforma de agentes de voz da organização.",
    "modalities": [
      "Programação",
      "Inteligência Artificial",
      "Tecnologia"
    ],
    "level": "Internacional",
    "sourceName": "Callin.io — fonte oficial",
    "registrationUrl": "https://callin.io/pt-br/hackathon",
    "regulationUrl": "https://callin.io/pt-br/hackathon"
  },
  {
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "minAge": 13,
    "maxAge": null,
    "free": true,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Inscrição",
      "Desenvolvimento",
      "Submissão"
    ],
    "id": "sunnyhacks-2027-01",
    "name": "SunnyHacks — Janeiro 2027",
    "organizer": "SunnyHacks",
    "type": "Hackathon",
    "areas": [
      "Programação",
      "Tecnologia",
      "Impacto social"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior"
    ],
    "eligibility": "Estudantes a partir de 13 anos, individualmente ou em equipes de até quatro; menores devem ter autorização responsável.",
    "participation": "Ambos",
    "scope": "Internacional",
    "format": "Online",
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-01-25",
    "officialUrl": "https://sunnyhacks-jan-2027.devpost.com/rules",
    "evidence": "Verificado em 15/12/2026. Página de participação disponível; submissões de 25 a 31/01/2027, prazo de registro separado não informado.",
    "task": "Criar software original que ajude pessoas a começar o novo ano.",
    "registrationUrl": "https://sunnyhacks-jan-2027.devpost.com/",
    "description": "Criar software original que ajude pessoas a começar o novo ano.",
    "modalities": [
      "Programação",
      "Tecnologia",
      "Impacto social"
    ],
    "level": "Internacional",
    "sourceName": "SunnyHacks — fonte oficial",
    "regulationUrl": "https://sunnyhacks-jan-2027.devpost.com/rules"
  },
  {
    "city": "Istambul",
    "state": "",
    "country": "Turquia",
    "minAge": null,
    "maxAge": null,
    "free": false,
    "confidence": 100,
    "status": "OPEN",
    "stages": [
      "Pré-inscrição",
      "Confirmação",
      "Prova"
    ],
    "id": "gyso-2027",
    "name": "Global Youth Science Olympiad 2027",
    "organizer": "GYSO",
    "type": "Olimpíada",
    "areas": [
      "Física",
      "Biologia",
      "Matemática",
      "Programação",
      "Astronomia"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior"
    ],
    "eligibility": "Estudantes da educação básica e graduação, conforme regras e categorias da edição.",
    "participation": "Individual",
    "scope": "Internacional",
    "format": "Híbrida",
    "registrationStart": "2026-11-10",
    "registrationEnd": "2027-03-01",
    "eventDate": null,
    "officialUrl": "https://gysolympiad.com/",
    "evidence": "Verificado em 15/12/2026. Organização informa pré-inscrição de 10/11/2026 até 01/03/2027 e finalização com pagamento até 10/03.",
    "task": "Resolver desafios científicos interdisciplinares.",
    "description": "Resolver desafios científicos interdisciplinares.",
    "modalities": [
      "Física",
      "Biologia",
      "Matemática",
      "Programação",
      "Astronomia"
    ],
    "level": "Internacional",
    "sourceName": "GYSO — fonte oficial",
    "registrationUrl": "https://gysolympiad.com/",
    "regulationUrl": "https://gysolympiad.com/"
  },
  {
    "city": "São Carlos",
    "state": "SP",
    "country": "Brasil",
    "minAge": null,
    "maxAge": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "stages": [
      "Publicação de regras",
      "Registro de equipe",
      "Relatório técnico",
      "Competição"
    ],
    "id": "imav-sao-carlos-2027",
    "name": "IMAV 2027 — International Micro Air Vehicle Competition",
    "organizer": "IMAV Steering Committee / EESC-USP",
    "type": "Torneio",
    "areas": [
      "Robótica",
      "Engenharia",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais"
    ],
    "eligibility": "Equipes de pesquisa e desenvolvimento de microveículos aéreos, conforme regulamento da competição.",
    "participation": "Equipe",
    "scope": "Internacional",
    "format": "Presencial",
    "registrationStart": null,
    "registrationEnd": "2027-06-01",
    "eventDate": "2027-09-20",
    "officialUrl": "https://www.imavs.org/2027/",
    "evidence": "Verificado em 15/12/2026. Organização anuncia regulamento previsto para fevereiro, confirmação de equipes em 01/06 e competição de 20 a 24/09/2027.",
    "task": "Desenvolver projetos de robótica aérea e participar das provas previstas no regulamento.",
    "registrationUrl": "https://imav20272.mobilerobotics.com.br/",
    "description": "Desenvolver projetos de robótica aérea e participar das provas previstas no regulamento.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Tecnologia"
    ],
    "level": "Internacional",
    "sourceName": "IMAV Steering Committee / EESC-USP — fonte oficial",
    "regulationUrl": "https://www.imavs.org/2027/"
  },
  {
    "id": "entrepreneurship-world-cup-2027",
    "name": "Entrepreneurship World Cup 2027",
    "organizer": "Global Entrepreneurship Network",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores"
    ],
    "city": "Riad",
    "state": "",
    "country": "Arábia Saudita",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-05-31",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Copa mundial de empreendedorismo com participantes de mais de 166 países.",
    "eligibility": "Empreendedores e startups de diferentes estágios; consultar regras da edição.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://entrepreneurshipworldcup.com/ewc-registration-window-extended/",
    "sourceName": "Global Entrepreneurship Network — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Prazo prorrogado até 31/05/2027; final global anunciada para novembro de 2027.",
    "task": "Copa mundial de empreendedorismo com participantes de mais de 166 países.",
    "registrationUrl": "https://entrepreneurshipworldcup.com/ewc-registration-window-extended/"
  },
  {
    "id": "blue-ocean-2027",
    "name": "Blue Ocean Student Entrepreneur Competition 2027",
    "organizer": "Blue Ocean Student Entrepreneurs",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Online",
    "participation": "Ambos",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-02-21",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Competição global de pitches empreendedores para estudantes do ensino médio.",
    "eligibility": "Estudantes do ensino médio; apresentar pitch seguindo as regras.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://blueoceancompetition.org/",
    "sourceName": "Blue Ocean Student Entrepreneurs — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Entrega até 21/02/2027 na página oficial.",
    "task": "Competição global de pitches empreendedores para estudantes do ensino médio.",
    "registrationUrl": "https://blueoceancompetition.org/"
  },
  {
    "id": "wmf-startup-competition-2027",
    "name": "WMF International Startup Competition 2027",
    "organizer": "We Make Future / Search On Media Group",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores"
    ],
    "city": "Bolonha",
    "state": "",
    "country": "Itália",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-09-16",
    "registrationEnd": "2027-03-12",
    "eventDate": "2027-06-12",
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Competição internacional de startups com seleção e apresentação para investidores.",
    "eligibility": "Startups e pequenas empresas inovadoras, nacionais e internacionais.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://en.wemakefuture.it/call/startup-competition/",
    "sourceName": "We Make Future / Search On Media Group — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Regulamento confirma abertura em 16/09/2026; primeira fase até 12/03/2027, segunda até 09/04/2027 e final em 12/06/2027.",
    "task": "Competição internacional de startups com seleção e apresentação para investidores.",
    "registrationUrl": "https://en.wemakefuture.it/call/startup-competition/",
    "regulationUrl": "https://en.wemakefuture.it/startup-competition/instructions/"
  },
  {
    "id": "web-summit-rio-pitch-2027",
    "name": "Web Summit Rio — PITCH 2027",
    "organizer": "Web Summit",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores"
    ],
    "city": "Rio de Janeiro",
    "state": "RJ",
    "country": "Brasil",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-06-14",
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Competição internacional de pitches durante o Web Summit Rio.",
    "eligibility": "Startups expositoras ALPHA/BETA, com captação inferior a €5 milhões e demais critérios do programa.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://rio.websummit.com/pt-br/startups/pitch/",
    "sourceName": "Web Summit — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Aplicação para o programa de startups de 2027 disponível; PITCH reservado a startups expositoras elegíveis, sem prazo próprio publicado. Evento 14–17/06/2027.",
    "task": "Competição internacional de pitches durante o Web Summit Rio.",
    "registrationUrl": "https://rio.websummit.com/pt-br/startups/pitch/"
  },
  {
    "id": "south-summit-madrid-2027",
    "name": "South Summit Madrid — Startup Competition 2027",
    "organizer": "South Summit",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores"
    ],
    "city": "Madrid",
    "state": "",
    "country": "Espanha",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-01-31",
    "eventDate": "2027-06-02",
    "free": true,
    "confidence": 100,
    "status": "OPEN",
    "description": "Seleção de 100 startups para apresentar seus negócios a investidores e empresas.",
    "eligibility": "Startups legalmente constituídas de qualquer país, em qualquer estágio.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://www.southsummit.io/en/content/startup-competition",
    "sourceName": "South Summit — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Inscrição gratuita até 31/01/2027; evento de 02 a 04/06/2027.",
    "task": "Seleção de 100 startups para apresentar seus negócios a investidores e empresas.",
    "registrationUrl": "https://www.southsummit.io/en/content/startup-competition"
  },
  {
    "id": "south-summit-brazil-2027",
    "name": "South Summit Brazil — Startup Competition 2027",
    "organizer": "South Summit",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores"
    ],
    "city": "Porto Alegre",
    "state": "RS",
    "country": "Brasil",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-04-14",
    "free": true,
    "confidence": 80,
    "status": "UNKNOWN",
    "description": "Competição global de startups com 50 finalistas em Porto Alegre.",
    "eligibility": "Startups de diferentes setores, países e estágios, conforme regulamento.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://www.southsummit.io/e/brazil-2027/en/content/startup-competition-2027",
    "sourceName": "South Summit — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Página pública informa prazo de 14/12/2026, mas o portal de submissão exibe 20/12/2026; confirme diretamente. Evento 14–16/04/2027.",
    "task": "Competição global de startups com 50 finalistas em Porto Alegre.",
    "registrationUrl": "https://www.southsummit.io/e/brazil-2027/en/content/startup-competition-2027"
  },
  {
    "id": "mit-solve-global-2027",
    "name": "MIT Solve — Global Challenges 2027",
    "organizer": "MIT Solve",
    "type": "Desafio de Inovação",
    "areas": [
      "Tecnologia",
      "Impacto Social",
      "Inovação"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores",
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": "2026-09-22",
    "registrationEnd": "2026-11-06",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "CLOSED",
    "description": "Seleção global de soluções tecnológicas para desafios sociais.",
    "eligibility": "Equipes e organizações com soluções alinhadas aos desafios oficiais.",
    "modalities": [
      "Tecnologia",
      "Impacto Social",
      "Inovação"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://solve.mit.edu/events/2027-global-application-clinic-1-1-3-2-3-1-1-2",
    "sourceName": "MIT Solve — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Janela de submissão anunciada de 22/09 a 06/11/2026.",
    "task": "Seleção global de soluções tecnológicas para desafios sociais.",
    "registrationUrl": "https://solve.mit.edu/events/2027-global-application-clinic-1-1-3-2-3-1-1-2"
  },
  {
    "id": "diamond-challenge-2027",
    "name": "Diamond Challenge 2027",
    "organizer": "University of Delaware — Horn Entrepreneurship",
    "type": "Competição de Startups",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Newark",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": 14,
    "maxAge": 18,
    "registrationStart": "2026-09-16",
    "registrationEnd": "2027-01-14",
    "eventDate": "2027-04-29",
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Competição internacional de empreendedorismo jovem com premiação total anunciada de US$100 mil.",
    "eligibility": "Jovens de 14 a 18 anos, equipes de 2 a 4 estudantes com orientador adulto.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://diamondchallenge.org/competition/",
    "sourceName": "University of Delaware — Horn Entrepreneurship — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Submissões de 16/09/2026 até 14/01/2027; final em 29–30/04/2027.",
    "task": "Competição internacional de empreendedorismo jovem com premiação total anunciada de US$100 mil.",
    "registrationUrl": "https://diamondchallenge.org/competition/",
    "regulationUrl": "https://horn.udel.edu/participant-toolkit-2627"
  },
  {
    "id": "conrad-challenge-2027",
    "name": "Conrad Challenge 2026–2027",
    "organizer": "Space Center Houston / Conrad Challenge",
    "type": "Desafio de Inovação",
    "areas": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia",
      "Ciência"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "city": "Houston",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": 13,
    "maxAge": 18,
    "registrationStart": "2026-08-27",
    "registrationEnd": "2026-10-30",
    "eventDate": "2027-04-21",
    "free": null,
    "confidence": 100,
    "status": "CLOSED",
    "description": "Desafio global de ciência, inovação e empreendedorismo para jovens.",
    "eligibility": "Jovens de 13 a 18 anos; etapa de inovação restrita aos participantes já inscritos.",
    "modalities": [
      "Empreendedorismo",
      "Inovação",
      "Tecnologia",
      "Ciência"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://conrad.spacecenter.org/the-challenge/",
    "sourceName": "Space Center Houston / Conrad Challenge — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Inscrição inicial encerrou em 30/10/2026; etapa de inovação até 08/01/2027; summit 21–24/04/2027.",
    "task": "Desafio global de ciência, inovação e empreendedorismo para jovens.",
    "registrationUrl": "https://conrad.spacecenter.org/the-challenge/"
  },
  {
    "id": "climatelaunchpad-2027",
    "name": "ClimateLaunchpad 2027",
    "organizer": "ClimateLaunchpad",
    "type": "Competição de Startups",
    "areas": [
      "Sustentabilidade",
      "Tecnologia",
      "Empreendedorismo"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores"
    ],
    "city": "A definir",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Competição global de ideias de negócios com impacto climático.",
    "eligibility": "Empreendedores com ideias verdes; verificar critérios e países participantes.",
    "modalities": [
      "Sustentabilidade",
      "Tecnologia",
      "Empreendedorismo"
    ],
    "stages": [
      "Classificação ou inscrição conforme regulamento",
      "Competição"
    ],
    "officialUrl": "https://climatelaunchpad.org/application-form/",
    "sourceName": "ClimateLaunchpad — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Organizador anuncia a próxima edição de 2027; calendário de inscrições ainda não divulgado.",
    "task": "Competição global de ideias de negócios com impacto climático.",
    "registrationUrl": "https://climatelaunchpad.org/application-form/"
  },
  {
    "id": "nasa-space-apps-next",
    "name": "NASA International Space Apps Challenge — próxima edição",
    "organizer": "NASA",
    "type": "Hackathon",
    "areas": [
      "Espaço",
      "Ciência",
      "Programação",
      "Dados"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais",
      "Público geral",
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "city": "Várias cidades / Online",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Ambos",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 80,
    "status": "UNKNOWN",
    "description": "Hackathon global com dados abertos e desafios científicos da NASA.",
    "eligibility": "Público de diversas idades e experiências, conforme regras locais.",
    "modalities": [
      "Espaço",
      "Ciência",
      "Programação",
      "Dados"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://www.spaceappschallenge.org/resources/participant-faqs/",
    "sourceName": "NASA — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Última edição em 14–15/11/2026; calendário da próxima edição não confirmado.",
    "task": "Hackathon global com dados abertos e desafios científicos da NASA.",
    "registrationUrl": "https://www.spaceappschallenge.org/resources/participant-faqs/"
  },
  {
    "id": "robocup-world-2027",
    "name": "RoboCup 2027 — Campeonato Mundial",
    "organizer": "RoboCup Federation",
    "type": "Campeonato",
    "areas": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "targetAudience": [
      "Ensino Superior",
      "Profissionais"
    ],
    "city": "Nuremberg",
    "state": "",
    "country": "Alemanha",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-06-15",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Campeonato internacional de robótica autônoma, IA e pesquisa aplicada.",
    "eligibility": "Equipes de universidades, laboratórios e outros grupos; qualificação conforme liga.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "stages": [
      "Classificação ou inscrição conforme regulamento",
      "Competição"
    ],
    "officialUrl": "https://2027.robocup.org/",
    "sourceName": "RoboCup Federation — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Evento anunciado de 15 a 21/06/2027; regras de cada liga e inscrição específica.",
    "task": "Campeonato internacional de robótica autônoma, IA e pesquisa aplicada.",
    "registrationUrl": "https://2027.robocup.org/"
  },
  {
    "id": "robocup-junior-world-2027",
    "name": "RoboCupJunior 2027 — Mundial",
    "organizer": "RoboCupJunior",
    "type": "Campeonato",
    "areas": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "city": "Nuremberg",
    "state": "",
    "country": "Alemanha",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-06-17",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Campeonato mundial juvenil de robótica com desafios de resgate, futebol e apresentações.",
    "eligibility": "Equipes escolares qualificadas conforme seleção nacional e regras da modalidade.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "stages": [
      "Seleção nacional",
      "Mundial"
    ],
    "officialUrl": "https://junior.robocup.org/",
    "sourceName": "RoboCupJunior — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Mundial anunciado de 17 a 21/06/2027; não é inscrição direta para o mundial.",
    "task": "Campeonato mundial juvenil de robótica com desafios de resgate, futebol e apresentações.",
    "registrationUrl": "https://junior.robocup.org/"
  },
  {
    "id": "vex-worlds-2027",
    "name": "VEX Robotics World Championship 2027",
    "organizer": "Robotics Education & Competition Foundation",
    "type": "Campeonato",
    "areas": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior"
    ],
    "city": "Las Vegas",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-04-23",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Campeonato mundial de robótica educacional VEX.",
    "eligibility": "Equipes qualificadas por eventos reconhecidos da temporada; categorias por nível escolar.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "stages": [
      "Etapas regionais",
      "Classificação",
      "Mundial"
    ],
    "officialUrl": "https://www.vexworlds.com/",
    "sourceName": "Robotics Education & Competition Foundation — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Mundial anunciado de 23 a 30/04/2027; classificação via eventos oficiais.",
    "task": "Campeonato mundial de robótica educacional VEX.",
    "registrationUrl": "https://events.vex.com/"
  },
  {
    "id": "first-robotics-brasil-2027",
    "name": "FIRST Robotics Competition — Regional Salvador 2027",
    "organizer": "FIRST",
    "type": "Campeonato",
    "areas": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Salvador",
    "state": "BA",
    "country": "Brasil",
    "level": "Nacional",
    "scope": "Nacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-03-18",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Etapa regional brasileira de robótica industrial educacional da FIRST.",
    "eligibility": "Equipes escolares FRC cadastradas e habilitadas para a etapa.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "stages": [
      "Classificação ou inscrição conforme regulamento",
      "Competição"
    ],
    "officialUrl": "https://frc-events.firstinspires.org/2027/BRBA",
    "sourceName": "FIRST — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Regional listada no calendário oficial para 18–21/03/2027; inscrição não confirmada.",
    "task": "Etapa regional brasileira de robótica industrial educacional da FIRST.",
    "registrationUrl": "https://frc-events.firstinspires.org/2027/BRBA"
  },
  {
    "id": "first-world-championship-2027",
    "name": "FIRST Championship 2027 — Mundial de Robótica",
    "organizer": "FIRST",
    "type": "Campeonato",
    "areas": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio"
    ],
    "city": "Houston",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-04-28",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Final internacional das principais modalidades FIRST de robótica educacional.",
    "eligibility": "Equipes que avançam por critérios de classificação de cada programa; participação por convite.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "stages": [
      "Etapas classificatórias",
      "Convite",
      "Mundial"
    ],
    "officialUrl": "https://www.firstinspires.org/programs/first-championship",
    "sourceName": "FIRST — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Evento oficial 28/04 a 01/05/2027; acesso competitivo por classificação.",
    "task": "Final internacional das principais modalidades FIRST de robótica educacional.",
    "registrationUrl": "https://www.firstinspires.org/programs/first-championship"
  },
  {
    "id": "isef-2027",
    "name": "Regeneron International Science and Engineering Fair (ISEF) 2027",
    "organizer": "Society for Science",
    "type": "Feira Científica",
    "areas": [
      "Ciência",
      "Pesquisa",
      "Inovação",
      "Engenharia"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Los Angeles",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Ambos",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-05-08",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Feira científica internacional de referência para projetos de pesquisa de estudantes.",
    "eligibility": "Estudantes do ensino médio selecionados em feiras afiliadas; não há inscrição direta no mundial.",
    "modalities": [
      "Ciência",
      "Pesquisa",
      "Inovação",
      "Engenharia"
    ],
    "stages": [
      "Feira afiliada",
      "Classificação",
      "ISEF"
    ],
    "officialUrl": "https://www.societyforscience.org/isef/",
    "sourceName": "Society for Science — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Final oficial 08–14/05/2027; encaminhamento via feira afiliada.",
    "task": "Feira científica internacional de referência para projetos de pesquisa de estudantes.",
    "registrationUrl": "https://www.societyforscience.org/isef/",
    "regulationUrl": "https://www.societyforscience.org/isef/international-rules/"
  },
  {
    "id": "genius-olympiad-2027",
    "name": "GENIUS Olympiad 2027",
    "organizer": "GENIUS Olympiad",
    "type": "Feira Científica",
    "areas": [
      "Sustentabilidade",
      "Ciência",
      "Tecnologia",
      "Inovação"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Rochester",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Ambos",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-06-07",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Competição global de projetos estudantis relacionados a sustentabilidade e meio ambiente.",
    "eligibility": "Estudantes do ensino médio; respeitar critérios de cada categoria.",
    "modalities": [
      "Sustentabilidade",
      "Ciência",
      "Tecnologia",
      "Inovação"
    ],
    "stages": [
      "Classificação ou inscrição conforme regulamento",
      "Competição"
    ],
    "officialUrl": "https://geniusolympiad.org/",
    "sourceName": "GENIUS Olympiad — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Edição 2027 anunciada; não reutilizado o prazo de 2026.",
    "task": "Competição global de projetos estudantis relacionados a sustentabilidade e meio ambiente.",
    "registrationUrl": "https://geniusolympiad.org/"
  },
  {
    "id": "imo-world-2027",
    "name": "International Mathematical Olympiad (IMO) 2027",
    "organizer": "IMO / Comitê Organizador 2027",
    "type": "Olimpíada",
    "areas": [
      "Matemática",
      "Raciocínio Lógico"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Budapeste",
    "state": "",
    "country": "Hungria",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Individual",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-07-16",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Olimpíada mundial de matemática para equipes nacionais estudantis.",
    "eligibility": "Seleção pelo país; no Brasil, acompanhar o processo oficial da OBM.",
    "modalities": [
      "Matemática",
      "Raciocínio Lógico"
    ],
    "stages": [
      "Seleção nacional",
      "Mundial"
    ],
    "officialUrl": "https://imo2027.hu/",
    "sourceName": "IMO / Comitê Organizador 2027 — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Evento anunciado de 16 a 26/07/2027; sem inscrição direta internacional.",
    "task": "Olimpíada mundial de matemática para equipes nacionais estudantis.",
    "registrationUrl": "https://imo2027.hu/",
    "regulationUrl": "https://www.imo-official.org/regulations/"
  },
  {
    "id": "ioi-world-2027",
    "name": "International Olympiad in Informatics (IOI) 2027",
    "organizer": "IOI / Comitê Organizador 2027",
    "type": "Olimpíada",
    "areas": [
      "Programação",
      "Computação",
      "Algoritmos"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Potsdam",
    "state": "",
    "country": "Alemanha",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Individual",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Principal competição internacional de programação algorítmica para estudantes pré-universitários.",
    "eligibility": "Delegações nacionais selecionadas; acompanhar a OBI no Brasil.",
    "modalities": [
      "Programação",
      "Computação",
      "Algoritmos"
    ],
    "stages": [
      "Seleção nacional",
      "Mundial"
    ],
    "officialUrl": "https://ioi2027.de/",
    "sourceName": "IOI / Comitê Organizador 2027 — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Edição 2027 confirmada em Potsdam; participação por seleção nacional.",
    "task": "Principal competição internacional de programação algorítmica para estudantes pré-universitários.",
    "registrationUrl": "https://ioi2027.de/"
  },
  {
    "id": "icho-world-2027",
    "name": "International Chemistry Olympiad (IChO) 2027",
    "organizer": "IChO / Comitê Organizador 2027",
    "type": "Olimpíada",
    "areas": [
      "Química",
      "Ciência"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Taipei",
    "state": "",
    "country": "Taiwan",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Individual",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-07-19",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Olimpíada internacional de química com provas práticas e teóricas.",
    "eligibility": "Delegações nacionais de estudantes, selecionadas pelos respectivos países.",
    "modalities": [
      "Química",
      "Ciência"
    ],
    "stages": [
      "Seleção nacional",
      "Mundial"
    ],
    "officialUrl": "https://2027icho.k12ea.gov.tw/",
    "sourceName": "IChO / Comitê Organizador 2027 — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Evento anunciado para 19–28/07/2027; seleção nacional obrigatória.",
    "task": "Olimpíada internacional de química com provas práticas e teóricas.",
    "registrationUrl": "https://2027icho.k12ea.gov.tw/"
  },
  {
    "id": "ibo-world-2027",
    "name": "International Biology Olympiad (IBO) 2027",
    "organizer": "International Biology Olympiad",
    "type": "Olimpíada",
    "areas": [
      "Biologia",
      "Ciência"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "Varsóvia",
    "state": "",
    "country": "Polônia",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Individual",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-07-18",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Olimpíada mundial de biologia com avaliações teóricas e práticas.",
    "eligibility": "Estudantes selecionados em delegações nacionais; no Brasil, acompanhar a OBB.",
    "modalities": [
      "Biologia",
      "Ciência"
    ],
    "stages": [
      "Seleção nacional",
      "Mundial"
    ],
    "officialUrl": "https://www.ibo-info.org/en/contest/future-ibos.html",
    "sourceName": "International Biology Olympiad — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Calendário oficial indica 18–25/07/2027; sem inscrição direta internacional.",
    "task": "Olimpíada mundial de biologia com avaliações teóricas e práticas.",
    "registrationUrl": "https://www.ibo-info.org/en/contest/future-ibos.html"
  },
  {
    "id": "ipho-world-2027",
    "name": "International Physics Olympiad (IPhO) 2027",
    "organizer": "IPhO / Comitê Organizador",
    "type": "Olimpíada",
    "areas": [
      "Física",
      "Ciência",
      "Matemática"
    ],
    "targetAudience": [
      "Ensino Médio"
    ],
    "city": "A definir",
    "state": "",
    "country": "Arábia Saudita",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Individual",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Olimpíada internacional de física para estudantes pré-universitários.",
    "eligibility": "Delegações selecionadas pelos países; no Brasil, acompanhar a OBF.",
    "modalities": [
      "Física",
      "Ciência",
      "Matemática"
    ],
    "stages": [
      "Seleção nacional",
      "Mundial"
    ],
    "officialUrl": "https://www.spa.gov.sa/N2632590",
    "sourceName": "IPhO / Comitê Organizador — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Anúncio oficial do país anfitrião para 2027; datas ainda não confirmadas.",
    "task": "Olimpíada internacional de física para estudantes pré-universitários.",
    "registrationUrl": "https://www.spa.gov.sa/N2632590"
  },
  {
    "id": "icpc-world-finals-2027",
    "name": "ICPC World Finals 2027 — Maratona de Programação",
    "organizer": "ICPC Foundation",
    "type": "Campeonato",
    "areas": [
      "Programação",
      "Algoritmos",
      "Computação"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "city": "A definir",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Final mundial do campeonato universitário de programação competitiva.",
    "eligibility": "Equipes universitárias qualificadas por provas regionais; no Brasil, acompanhar a Maratona SBC.",
    "modalities": [
      "Programação",
      "Algoritmos",
      "Computação"
    ],
    "stages": [
      "Maratona regional",
      "Classificação",
      "Mundial"
    ],
    "officialUrl": "https://icpc.global/regionals/finder/World-Finals-2027",
    "sourceName": "ICPC Foundation — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Edição de 2027 listada pelo ICPC; participação mediante classificação e calendário regional.",
    "task": "Final mundial do campeonato universitário de programação competitiva.",
    "registrationUrl": "https://maratona.sbc.org.br/"
  },
  {
    "id": "formula-sae-brasil-2027",
    "name": "23ª Formula SAE Brasil 2027",
    "organizer": "SAE BRASIL",
    "type": "Campeonato",
    "areas": [
      "Engenharia",
      "Automobilismo",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "city": "Tatuí",
    "state": "SP",
    "country": "Brasil",
    "level": "Nacional",
    "scope": "Nacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2026-12-15",
    "eventDate": "2027-07-28",
    "free": false,
    "confidence": 100,
    "status": "OPEN",
    "description": "Competição universitária de projeto, construção e avaliação de carros de fórmula.",
    "eligibility": "Equipes universitárias com cadastro e pagamento conforme regulamento.",
    "modalities": [
      "Engenharia",
      "Automobilismo",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://saebrasil.org.br/formula-sae-brasil-informacoes/",
    "sourceName": "SAE BRASIL — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Documento oficial informa encerramento da segunda fase em 15/12/2026 às 23h59 de Brasília; evento 28/07 a 01/08/2027.",
    "task": "Competição universitária de projeto, construção e avaliação de carros de fórmula.",
    "registrationUrl": "https://saebrasil.org.br/formula-sae-brasil-informacoes/",
    "regulationUrl": "https://arquivos.saebrasil.org.br/2027/Formula/A01Registration23rdFSAEBCompetition.pdf"
  },
  {
    "id": "baja-sae-brasil-2027",
    "name": "Baja SAE Brasil — Nacional 2027",
    "organizer": "SAE BRASIL",
    "type": "Campeonato",
    "areas": [
      "Engenharia",
      "Automobilismo",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "city": "A definir",
    "state": "",
    "country": "Brasil",
    "level": "Nacional",
    "scope": "Nacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2026-09-15",
    "eventDate": "2027-03-31",
    "free": false,
    "confidence": 100,
    "status": "CLOSED",
    "description": "Competição nacional de engenharia para desenvolver veículos off-road universitários.",
    "eligibility": "Equipes de instituições de ensino superior conforme regulamento SAE.",
    "modalities": [
      "Engenharia",
      "Automobilismo",
      "Tecnologia"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://saebrasil.org.br/baja-nacional-inscricoes/",
    "sourceName": "SAE BRASIL — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Inscrições encerradas em 15/09/2026; evento nacional anunciado de 31/03 a 04/04/2027.",
    "task": "Competição nacional de engenharia para desenvolver veículos off-road universitários.",
    "registrationUrl": "https://saebrasil.org.br/baja-nacional-inscricoes/"
  },
  {
    "id": "aerodesign-sae-brasil-2027",
    "name": "AeroDesign SAE Brasil 2027",
    "organizer": "SAE BRASIL",
    "type": "Campeonato",
    "areas": [
      "Engenharia",
      "Aeronáutica",
      "Tecnologia"
    ],
    "targetAudience": [
      "Ensino Superior"
    ],
    "city": "A definir",
    "state": "",
    "country": "Brasil",
    "level": "Nacional",
    "scope": "Nacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": "2027-10-28",
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Competição universitária de projeto e construção de aeronaves rádio-controladas.",
    "eligibility": "Equipes universitárias; cumprir regulamento de engenharia e segurança.",
    "modalities": [
      "Engenharia",
      "Aeronáutica",
      "Tecnologia"
    ],
    "stages": [
      "Classificação ou inscrição conforme regulamento",
      "Competição"
    ],
    "officialUrl": "https://saebrasil.org.br/eventos/aero-design-sae-brasil/",
    "sourceName": "SAE BRASIL — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Calendário oficial indica 28–31/10/2027, sem prazo de inscrição confirmado.",
    "task": "Competição universitária de projeto e construção de aeronaves rádio-controladas.",
    "registrationUrl": "https://saebrasil.org.br/eventos/aero-design-sae-brasil/"
  },
  {
    "id": "wro-world-2027",
    "name": "World Robot Olympiad — Final Internacional 2027",
    "organizer": "WRO Association",
    "type": "Campeonato",
    "areas": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior"
    ],
    "city": "A definir",
    "state": "",
    "country": "Índia",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Final mundial de robótica educacional com categorias de missão, esportes, inovação e engenharia.",
    "eligibility": "Equipes qualificadas pelos organizadores nacionais; acompanhar WRO Brasil.",
    "modalities": [
      "Robótica",
      "Engenharia",
      "Programação"
    ],
    "stages": [
      "Classificação nacional",
      "Mundial"
    ],
    "officialUrl": "https://wro-association.org/world-robot-olympiad-international-final-2026-concludes-in-puerto-rico-india-announced-as-2027-host/",
    "sourceName": "WRO Association — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Índia anunciada como sede de 2027 em comunicado de 10/12/2026; datas pendentes.",
    "task": "Final mundial de robótica educacional com categorias de missão, esportes, inovação e engenharia.",
    "registrationUrl": "https://wro-association.org/world-robot-olympiad-international-final-2026-concludes-in-puerto-rico-india-announced-as-2027-host/"
  },
  {
    "id": "xprize-accelerate-learning-2027",
    "name": "XPRIZE Accelerate Learning — Core Track",
    "organizer": "XPRIZE Foundation",
    "type": "Desafio de Inovação",
    "areas": [
      "Educação",
      "Tecnologia",
      "Pesquisa"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores",
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-03-15",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Competição global de inovação para acelerar alfabetização e numeramento de crianças.",
    "eligibility": "Equipes e organizações multidisciplinares capazes de propor, testar e implementar soluções.",
    "modalities": [
      "Educação",
      "Tecnologia",
      "Pesquisa"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://www.xprize.org/competitions/accelerate-learning",
    "sourceName": "XPRIZE Foundation — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Core Track: inscrição e qualificação até 15/03/2027; Moonshot Track tem prazo diferente, em 15/02/2027. Datas preliminares.",
    "task": "Competição global de inovação para acelerar alfabetização e numeramento de crianças.",
    "registrationUrl": "https://www.xprize.org/competitions/accelerate-learning"
  },
  {
    "id": "xprize-accelerate-learning-moonshot-2027",
    "name": "XPRIZE Accelerate Learning — Moonshot Track",
    "organizer": "XPRIZE Foundation",
    "type": "Desafio de Inovação",
    "areas": [
      "Educação",
      "Tecnologia",
      "Pesquisa"
    ],
    "targetAudience": [
      "Startups",
      "Empreendedores",
      "Ensino Superior",
      "Profissionais",
      "Público geral"
    ],
    "city": "Online",
    "state": "",
    "country": "Internacional",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Híbrida",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2027-02-15",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "OPEN",
    "description": "Trilha de pesquisa e inovação transformadora da competição XPRIZE para aprendizagem inicial.",
    "eligibility": "Equipes e organizações que atendam aos critérios da trilha Moonshot.",
    "modalities": [
      "Educação",
      "Tecnologia",
      "Pesquisa"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://www.xprize.org/competitions/accelerate-learning",
    "sourceName": "XPRIZE Foundation — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Inscrição e submissão de qualificação até 15/02/2027; data preliminar sujeita a mudança.",
    "task": "Trilha de pesquisa e inovação transformadora da competição XPRIZE para aprendizagem inicial.",
    "registrationUrl": "https://www.xprize.org/competitions/accelerate-learning"
  },
  {
    "id": "nasa-herc-2027",
    "name": "NASA Human Exploration Rover Challenge 2027",
    "organizer": "NASA",
    "type": "Campeonato",
    "areas": [
      "Engenharia",
      "Robótica",
      "Espaço"
    ],
    "targetAudience": [
      "Ensino Fundamental",
      "Ensino Médio",
      "Ensino Superior"
    ],
    "city": "Huntsville",
    "state": "",
    "country": "Estados Unidos",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Equipe",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": "2026-09-17",
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "CLOSED",
    "description": "Desafio internacional educacional de construção e operação de rovers de exploração.",
    "eligibility": "Equipes escolares e universitárias, sujeitas às regras da NASA.",
    "modalities": [
      "Engenharia",
      "Robótica",
      "Espaço"
    ],
    "stages": [
      "Inscrição",
      "Avaliação",
      "Competição"
    ],
    "officialUrl": "https://www.nasa.gov/learning-resources/nasa-human-exploration-rover-challenge/",
    "sourceName": "NASA — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Propostas da edição 2027 até 17/09/2026; calendário de entregas publicado.",
    "task": "Desafio internacional educacional de construção e operação de rovers de exploração.",
    "registrationUrl": "https://www.nasa.gov/learning-resources/nasa-human-exploration-rover-challenge/"
  },
  {
    "id": "worldskills-americas-2027",
    "name": "WorldSkills Americas 2027",
    "organizer": "WorldSkills Americas",
    "type": "Campeonato",
    "areas": [
      "Tecnologia",
      "Engenharia",
      "Formação Profissional"
    ],
    "targetAudience": [
      "Ensino Técnico",
      "Ensino Superior"
    ],
    "city": "A definir",
    "state": "",
    "country": "Costa Rica",
    "level": "Internacional",
    "scope": "Internacional",
    "format": "Presencial",
    "participation": "Ambos",
    "minAge": null,
    "maxAge": null,
    "registrationStart": null,
    "registrationEnd": null,
    "eventDate": null,
    "free": null,
    "confidence": 100,
    "status": "UPCOMING",
    "description": "Competição continental de habilidades técnicas e profissionais, incluindo modalidades tecnológicas.",
    "eligibility": "Competidores selecionados pelas organizações nacionais participantes, como o SENAI no Brasil.",
    "modalities": [
      "Tecnologia",
      "Engenharia",
      "Formação Profissional"
    ],
    "stages": [
      "Classificação ou inscrição conforme regulamento",
      "Competição"
    ],
    "officialUrl": "https://worldskills.org/media/news/worldskills-americas-general-assembly-2026-sets-plan-transform-tvet-region/",
    "sourceName": "WorldSkills Americas — fonte oficial",
    "evidence": "Verificado em 15/12/2026. Organização confirma sede na Costa Rica em 2027; datas e seleções pendentes.",
    "task": "Competição continental de habilidades técnicas e profissionais, incluindo modalidades tecnológicas.",
    "registrationUrl": "https://worldskills.org/media/news/worldskills-americas-general-assembly-2026-sets-plan-transform-tvet-region/"
  }
];

export const VERIFIED_COMPETITION_CATALOG_2027: LiveCompetition[] = entries.map((entry) => ({
  ...entry,
  slug: Buffer.from(entry.id, "utf8").toString("base64url"),
}));
