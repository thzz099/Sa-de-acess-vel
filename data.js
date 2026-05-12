const POSTOS = [
  {
    id: 1, nome: "UBS Central", status: "aberto",
    endereco: "Av. Getúlio Vargas, 500 — Centro",
    telefone: "(66) 3301-1000", distancia: "0,4 km",
    horario: "Seg–Sex: 7h–19h | Sáb: 7h–13h",
    servicos: ["Clínico Geral","Pediatria","Enfermagem","Vacinação","Curativos"],
    lat: -17.522, lng: -52.340,
    obs: "Médico ausente hoje. Enfermagem disponível normalmente.",
    aviso: true
  },
  {
    id: 2, nome: "Posto Norte — Jardim Primavera", status: "aberto",
    endereco: "Rua das Flores, 120 — Jd. Primavera",
    telefone: "(66) 3301-2100", distancia: "1,2 km",
    horario: "Seg–Sex: 7h–17h",
    servicos: ["Clínico Geral","Odontologia","Vacinação","Pré-natal"],
    lat: -17.505, lng: -52.328,
    obs: "Vacina da gripe indisponível temporariamente.",
    aviso: true
  },
  {
    id: 3, nome: "UPA 24h — Zona Sul", status: "urgencia",
    endereco: "Rodovia MT-100, km 3 — Zona Sul",
    telefone: "(66) 3301-9900", distancia: "2,8 km",
    horario: "24 horas — 7 dias por semana",
    servicos: ["Urgência/Emergência","Raio-X","Laboratório","Observação","Medicação"],
    lat: -17.540, lng: -52.355,
    obs: "Atendimento contínuo. Levar documento de identidade e cartão SUS.",
    aviso: false
  },
  {
    id: 4, nome: "Posto Sul — Residencial Verde", status: "aberto",
    endereco: "Rua Esperança, 77 — Res. Verde",
    telefone: "(66) 3301-3300", distancia: "1,7 km",
    horario: "Seg–Sex: 7h–17h | Sáb: 7h–11h",
    servicos: ["Fisioterapia","Clínico Geral","Enfermagem","Psicologia"],
    lat: -17.535, lng: -52.345,
    obs: "Fisioterapia retoma amanhã, 13/05.",
    aviso: false
  },
  {
    id: 5, nome: "Clínica da Família — Setor Leste", status: "fechado",
    endereco: "Av. Brasil, 1200 — Setor Leste",
    telefone: "(66) 3301-4400", distancia: "3,1 km",
    horario: "Seg–Sex: 8h–16h",
    servicos: ["Clínico Geral","Nutrição","Serviço Social","Vacinação"],
    lat: -17.512, lng: -52.315,
    obs: "Fechado hoje para manutenção. Retorna segunda-feira.",
    aviso: false
  },
  {
    id: 6, nome: "UBS Oeste — Vila Nova", status: "aberto",
    endereco: "Rua São José, 230 — Vila Nova",
    telefone: "(66) 3301-5500", distancia: "2,2 km",
    horario: "Seg–Sex: 7h–18h",
    servicos: ["Ginecologia","Pediatria","Vacinação","Enfermagem"],
    lat: -17.519, lng: -52.362,
    obs: "Ginecologista disponível às terças e quintas.",
    aviso: false
  },
];

const CAMPANHAS = [
  {
    id: 1, nome: "Campanha Dengue 2025",
    icone: "🦟", cor: "#f39c12", corBg: "#fffbea",
    desc: "Vacinação contra dengue para crianças de 10 a 14 anos. Procure o posto mais próximo.",
    status: "ativa", inicio: "15/04/2025", fim: "30/06/2025",
    postos: ["UBS Central","Posto Norte","UBS Oeste"]
  },
  {
    id: 2, nome: "Vacinação Contra Gripe",
    icone: "🤧", cor: "#3b82f6", corBg: "#e8f4fd",
    desc: "Campanha nacional para idosos (60+), gestantes, crianças até 6 anos e trabalhadores da saúde.",
    status: "ativa", inicio: "01/04/2025", fim: "31/05/2025",
    postos: ["UBS Central","UBS Oeste","Posto Sul"]
  },
  {
    id: 3, nome: "Multivacinação Infantil",
    icone: "👶", cor: "#27ae60", corBg: "#eafaf1",
    desc: "Atualização do cartão vacinal para crianças de 0 a 5 anos. Sem agendamento necessário.",
    status: "ativa", inicio: "20/05/2025", fim: "20/06/2025",
    postos: ["Todos os postos"]
  },
  {
    id: 4, nome: "Hepatite B — Adultos",
    icone: "💉", cor: "#8e44ad", corBg: "#f5eef8",
    desc: "Imunização contra hepatite B para adultos que ainda não completaram o esquema vacinal.",
    status: "breve", inicio: "01/06/2025", fim: "31/07/2025",
    postos: ["A definir"]
  },
  {
    id: 5, nome: "Vacina BCG Neonatal",
    icone: "🍼", cor: "#0dbdad", corBg: "#e0f7f5",
    desc: "Aplicação da BCG em recém-nascidos. Realizada na maternidade ou no posto nas primeiras 24h.",
    status: "ativa", inicio: "Permanente", fim: "Permanente",
    postos: ["UBS Central","UPA 24h","Posto Norte"]
  },
  {
    id: 6, nome: "HPV — Meninas e Meninos",
    icone: "🎀", cor: "#e74c3c", corBg: "#fdecea",
    desc: "Vacina HPV quadrivalente para meninas (9–14 anos) e meninos (11–14 anos). Duas doses.",
    status: "encerrada", inicio: "01/01/2025", fim: "30/03/2025",
    postos: ["Encerrada — aguardar próxima edição"]
  },
];

const CALENDARIO_VACINAL = [
  { faixa: "Ao nascer", vacina: "BCG + Hepatite B", doses: "Dose única + 1ª dose", obs: "Aplicar na maternidade" },
  { faixa: "2 meses",   vacina: "Pentavalente + VIP + Pneumocócica 10V + Rotavírus", doses: "1ª dose", obs: "" },
  { faixa: "3 meses",   vacina: "Meningocócica C", doses: "1ª dose", obs: "" },
  { faixa: "4 meses",   vacina: "Pentavalente + VIP + Pneumocócica 10V + Rotavírus", doses: "2ª dose", obs: "" },
  { faixa: "6 meses",   vacina: "Pentavalente + VIP + Hepatite B", doses: "3ª dose", obs: "" },
  { faixa: "9 meses",   vacina: "Febre Amarela", doses: "Dose única", obs: "Reforço aos 4 anos" },
  { faixa: "12 meses",  vacina: "Tríplice viral + Pneumocócica 10V + Meningocócica C", doses: "1ª dose / Reforço", obs: "" },
  { faixa: "15 meses",  vacina: "DTP + VOP + Varicela + Hepatite A", doses: "1º reforço / Dose única", obs: "" },
  { faixa: "4 anos",    vacina: "DTP + VOP + Febre Amarela + Tríplice viral", doses: "2º reforço / Reforço", obs: "" },
  { faixa: "Adultos",   vacina: "dT + Hepatite B + Febre Amarela", doses: "Conforme cartão", obs: "Verificar caderneta" },
  { faixa: "Gestantes", vacina: "dTpa + Hepatite B + Influenza", doses: "Obrigatórias", obs: "A partir do 5º mês" },
  { faixa: "Idosos 60+","vacina": "Influenza anual + Pneumocócica 23V", doses: "1× ao ano", obs: "Campanha nacional" },
];

const HISTORICO = [
  { vacina: "BCG",           data: "15/03/2000", posto: "Maternidade Municipal",    dose: "Dose única" },
  { vacina: "Hepatite B",    data: "15/03/2000", posto: "UBS Central",              dose: "1ª dose" },
  { vacina: "Pentavalente",  data: "10/05/2000", posto: "UBS Central",              dose: "1ª dose" },
  { vacina: "Tríplice Viral",data: "20/03/2001", posto: "Posto Norte",              dose: "1ª dose" },
  { vacina: "dT",            data: "12/08/2018", posto: "UBS Oeste — Vila Nova",    dose: "Reforço" },
  { vacina: "Febre Amarela", data: "05/02/2020", posto: "UBS Central",              dose: "Dose única" },
  { vacina: "Covid-19",      data: "14/04/2021", posto: "Drive-thru Ginásio Mun.", dose: "1ª dose" },
  { vacina: "Covid-19",      data: "09/06/2021", posto: "Drive-thru Ginásio Mun.", dose: "2ª dose" },
  { vacina: "Influenza 2024",data: "18/04/2024", posto: "Posto Sul — Res. Verde",  dose: "1× ao ano" },
];

const PROFISSIONAIS = [
  { nome: "Dr. Rodrigo Mendes",    esp: "Clínico Geral", categoria: "clinico",  horario: "Seg–Sex: 8h–12h / 13h–17h", posto: "UBS Central",           disponivel: true,  init: "RM" },
  { nome: "Dra. Ana Lima",         esp: "Pediatra",      categoria: "pediatra", horario: "Seg/Qua/Sex: 14h–18h",       posto: "Posto Norte",           disponivel: true,  init: "AL" },
  { nome: "Dr. Carlos Souza",      esp: "Dentista",      categoria: "dentista", horario: "Seg–Sex: 8h–12h",             posto: "UBS Central",           disponivel: true,  init: "CS" },
  { nome: "Dra. Fernanda Costa",   esp: "Cardiologista", categoria: "cardio",   horario: "Ter/Qui: 9h–12h",             posto: "UBS Oeste — Vila Nova", disponivel: true,  init: "FC" },
  { nome: "Dra. Patrícia Rocha",   esp: "Ginecologista", categoria: "gineco",   horario: "Ter/Qui: 7h–12h",             posto: "UBS Oeste — Vila Nova", disponivel: true,  init: "PR" },
  { nome: "Dr. Leonardo Faria",    esp: "Clínico Geral", categoria: "clinico",  horario: "Seg–Sex: 13h–18h",            posto: "Posto Sul — Res. Verde",disponivel: false, init: "LF" },
  { nome: "Dra. Juliana Torres",   esp: "Pediatra",      categoria: "pediatra", horario: "Seg/Qua/Sex: 8h–12h",        posto: "UBS Central",           disponivel: true,  init: "JT" },
  { nome: "Dr. Marcos Vieira",     esp: "Dentista",      categoria: "dentista", horario: "Ter/Qui/Sex: 8h–12h",         posto: "Posto Norte",           disponivel: false, init: "MV" },
  { nome: "Dra. Simone Alves",     esp: "Clínica Geral", categoria: "clinico",  horario: "Seg–Sex: 7h–11h",             posto: "Clínica da Família",    disponivel: false, init: "SA" },
  { nome: "Dr. Thiago Batista",    esp: "Cardiologista", categoria: "cardio",   horario: "Seg/Qua: 9h–13h",             posto: "UBS Central",           disponivel: true,  init: "TB" },
  { nome: "Dra. Camila Nunes",     esp: "Ginecologista", categoria: "gineco",   horario: "Seg/Qua/Sex: 13h–17h",       posto: "Posto Norte",           disponivel: true,  init: "CN" },
  { nome: "Dr. Eduardo Pires",     esp: "Dentista",      categoria: "dentista", horario: "Seg–Sex: 13h–17h",            posto: "UBS Oeste — Vila Nova", disponivel: true,  init: "EP" },
];

const EVENTOS_CALENDARIO = [
  { data: "2025-05-13", titulo: "Retorno Fisioterapia — Posto Sul",   tipo: "evento",    desc: "Atendimentos de fisioterapia retomam normalmente." },
  { data: "2025-05-20", titulo: "Início Campanha Dengue",             tipo: "campanha",  desc: "Vacinação para crianças de 10–14 anos. Todos os postos." },
  { data: "2025-05-31", titulo: "Encerramento Campanha Gripe",        tipo: "campanha",  desc: "Último dia da campanha de vacinação contra gripe 2025." },
  { data: "2025-06-01", titulo: "Dia Mundial Sem Tabaco",             tipo: "evento",    desc: "Ações de conscientização em todos os postos." },
  { data: "2025-06-05", titulo: "Feriado — Corpus Christi",           tipo: "feriado",   desc: "Postos fechados. UPA 24h funciona normalmente." },
  { data: "2025-06-12", titulo: "Campanha Multivacinação",            tipo: "campanha",  desc: "Atualização do cartão de crianças 0–5 anos. Sem agendamento." },
  { data: "2025-06-21", titulo: "Dia Mundial da Saúde Mental",        tipo: "evento",    desc: "Palestras e atendimento psicológico nas UBS." },
  { data: "2025-07-04", titulo: "Feriado — Dia da Independência MT",  tipo: "feriado",   desc: "Postos fechados. UPA 24h funciona normalmente." },
  { data: "2025-07-09", titulo: "Campanha Hepatite B — Adultos",      tipo: "campanha",  desc: "Início da campanha para adultos sem esquema completo." },
  { data: "2025-05-12", titulo: "Hoje — Dia da Enfermagem",           tipo: "evento",    desc: "Comemoração do Dia Internacional da Enfermagem!" },
];

const SEARCH_INDEX = [
  { label: "Postos Próximos",       page: "postos",        icon: "fas fa-map-marked-alt" },
  { label: "Vacinação — Campanhas", page: "vacinacao",     icon: "fas fa-syringe" },
  { label: "Calendário Vacinal",    page: "vacinacao",     icon: "fas fa-calendar-check" },
  { label: "Meu Histórico Vacinal", page: "vacinacao",     icon: "fas fa-history" },
  { label: "Profissionais Hoje",    page: "profissionais", icon: "fas fa-user-md" },
  { label: "Calendário da Saúde",   page: "calendario",    icon: "fas fa-calendar-alt" },
  { label: "Dentista",              page: "profissionais", icon: "fas fa-tooth" },
  { label: "Pediatra",              page: "profissionais", icon: "fas fa-baby" },
  { label: "Cardiologista",         page: "profissionais", icon: "fas fa-heartbeat" },
  { label: "Ginecologista",         page: "profissionais", icon: "fas fa-venus" },
  { label: "UPA 24 Horas",          page: "postos",        icon: "fas fa-ambulance" },
  { label: "Vacina Dengue",         page: "vacinacao",     icon: "fas fa-syringe" },
  { label: "Vacina Gripe",          page: "vacinacao",     icon: "fas fa-syringe" },
  { label: "Avisos",                page: "home",          icon: "fas fa-bullhorn" },
  { label: "Horários de Hoje",      page: "home",          icon: "fas fa-clock" },
];