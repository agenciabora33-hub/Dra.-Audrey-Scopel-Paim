import { ClinicInfo, ServiceItem, Testimonial, FaqItem } from '../types';

export const CLINIC_INFO: ClinicInfo = {
  name: "Dra. Audrey Scopel Paim Fisioterapia, Pilates e Taping",
  professionalName: "Dra. Audrey Scopel Paim",
  crefito: "CREFITO-5: 251.990-F",
  phone: "(54) 98423-3245",
  formattedPhone: "54984233245",
  whatsappNumber: "5554984233245",
  whatsappUrl: "https://wa.me/5554984233245?text=Ol%C3%A1!%20Vi%20seu%20contato%20no%20Site%20e%20gostaria%20de%20informa%C3%A7%C3%B5es%20para%20marcar%20um%20hor%C3%A1rio.",
  email: "contato@draaudreyscopelpaim.com.br",
  address: {
    street: "Rua Santos Dumont",
    number: "1264",
    room: "Sala 502",
    neighborhood: "Exposição",
    city: "Caxias do Sul",
    state: "RS",
    zipCode: "95084-390",
    formatted: "Rua Santos Dumont, 1264, Sala 502 - Exposição, Caxias do Sul - RS, 95084-390",
    googleMapsUrl: "https://www.google.com/maps/search/?api=1&query=Rua+Santos+Dumont+1264+Sala+502+Exposição+Caxias+do+Sul+RS",
    wazeUrl: "https://waze.com/ul?q=Rua%20Santos%20Dumont%201264%20Caxias%20do%20Sul"
  },
  openingDate: "2020-03-02", // 2 de março de 2020
  workingHours: {
    weekdays: "08:00 – 20:00 (Segunda a Quinta-feira)",
    friday: "08:00 – 19:00 (Sexta-feira)",
    weekend: "Fechado (Sábado e Domingo)"
  },
  socials: {
    instagram: "https://www.instagram.com/dra.audrey.fisio/",
    facebook: "https://www.facebook.com/p/Fisioterapeuta-Dra-Audrey-Scopel-Paim-100068724010591/",
    googleSite: "https://sites.google.com/view/draaudreyscopelpaim"
  },
  categories: {
    primary: "Estúdio de Pilates",
    secondary: [
      "Fisioterapeuta",
      "Massoterapeuta",
      "Clínica de Reabilitação",
      "Serviço de depilação a laser",
      "Clínica da saúde da mulher",
      "Centro de reabilitação física",
      "Serviço de depilação definitiva por eletrólise"
    ]
  },
  coverageAreas: [
    {
      name: "Exposição",
      zipCode: "95084-390",
      distanceFromStudio: "0 km (Localização do Estúdio)",
      walkingTime: "1 min a pé",
      highlights: ["Próximo ao Parque dos Macaquinhos", "Estacionamento fácil", "Prédio comercial moderno com elevador"]
    },
    {
      name: "Centro",
      zipCode: "95020-000",
      distanceFromStudio: "1,2 km",
      walkingTime: "4 min de carro / 12 min a pé",
      highlights: ["Acesso rápido via Rua Sinimbu", "Atendimento para executivos e comerciantes", "Horários flexíveis pré e pós expediente"]
    },
    {
      name: "Panazzolo",
      zipCode: "95082-000",
      distanceFromStudio: "0,8 km",
      walkingTime: "3 min de carro / 9 min a pé",
      highlights: ["Acesso direto pela Av. Plácido de Castro", "Região residencial nobre", "Fácil mobilidade urbana"]
    },
    {
      name: "Nossa Senhora de Lourdes",
      zipCode: "95070-000",
      distanceFromStudio: "1,5 km",
      walkingTime: "5 min de carro",
      highlights: ["Atendimento especializado pós-cirúrgico", "Reabilitação postural e Pilates", "Conveniência para moradoras do bairro"]
    },
    {
      name: "Cristo Redentor",
      zipCode: "95082-300",
      distanceFromStudio: "1,8 km",
      walkingTime: "6 min de carro",
      highlights: ["Atendimento para dores crônicas e diástase", "Método High Fitness para emagrecimento", "Acesso simplificado sem trânsito"]
    }
  ]
};

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: "pilates",
    title: "Pilates Clássico & Contemporâneo",
    category: "pilates",
    badge: "Serviço Principal",
    description: "Sessões personalizadas em aparelhos para fortalecimento, alinhamento postural, flexibilidade e alívio de dores nas costas.",
    longDescription: "Formação completa em Pilates Clássico e Contemporâneo. Aulas individuais ou em pequenos grupos com acompanhamento individualizado da fisioterapeuta. Ideal para correção postural, dor lombar, fortalecimento do core e reabilitação.",
    benefits: [
      "Melhora acentuada da postura e flexibilidade",
      "Fortalecimento da musculatura profunda (core)",
      "Alívio efetivo de dores na coluna (lombar e cervical)",
      "Prevenção de lesões e melhora do tônus muscular"
    ],
    indications: ["Dor lombar crônica", "Hérnia de disco", "Desvios posturais", "Condicionamento físico seguro"],
    iconName: "Activity"
  },
  {
    id: "taping",
    title: "Taping Pré, Intra e Pós-Cirúrgico & Gestacional",
    category: "reabilitacao",
    badge: "Especialidade",
    description: "Aplicação avançada de fitas kinesiológicas para redução de edema, controle da dor e aceleração da cicatrização pós-cirurgia plástica e pré/pós-parto.",
    longDescription: "A Dra. Audrey é especialista em Taping com aplicação focada em cirurgias plásticas (lipoaspiração, abdominoplastia, mamoplastia) e gestantes. Reduz hematomas, fibroses, dor e inchaço de forma rápida e segura.",
    benefits: [
      "Aceleração da drenagem linfática natural",
      "Prevenção e tratamento de fibroses pós-cirúrgicas",
      "Sustentação abdominal segura na gestação",
      "Alívio imediato da dor e redução do edema"
    ],
    indications: ["Pré, intra e pós-cirurgia plástica", "Gestantes com dor lombar", "Tratamento de fibroses", "Recuperação muscular"],
    iconName: "Bandage"
  },
  {
    id: "hipopressivo",
    title: "Método Abdominal Hipopressivo (Diástase & Abdômen Negativo)",
    category: "saude_mulher",
    badge: "Saúde da Mulher",
    description: "Técnica do vacuums abdominal direcionada ao tratamento da diástase pós-parto, redução da circunferência abdominal e fortalecimento do assoalho pélvico.",
    longDescription: "O método hipopressivo alia postura e respiração para reprogramar a faixa abdominal. Repara a diástase sem cirurgia, combate a incontinência urinária e melhora a postura corporal.",
    benefits: [
      "Fechamento e reabilitação da diástase abdominal",
      "Redução da cintura e melhora do tônus abdominal",
      "Fortalecimento do assoalho pélvico",
      "Alívio de dores lombares e melhora digestiva"
    ],
    indications: ["Pós-parto (recuperação da barriga)", "Diástase abdominal", "Incontinência urinária leve", "Postura e dor lombar"],
    iconName: "HeartPulse"
  },
  {
    id: "high-fitness",
    title: "Método Exclusivo High Fitness®",
    category: "estetica",
    badge: "Método Exclusivo Dra. Audrey",
    description: "Programa autoral de emagrecimento saudável e duradouro, combinando ciência fisioterapêutica, estímulo metabólico e movimento funcional.",
    longDescription: "Desenvolvido exclusivamente pela Dra. Audrey Scopel Paim, o método High Fitness une a ciência da fisioterapia ao treinamento metabólico sem impacto articular prejudicial. Resultados comprovados de emagrecimento, definição corporal e vitalidade.",
    benefits: [
      "Emagrecimento metabólico acelerado e duradouro",
      "Perda de gordura com preservação de massa magra",
      "Acompanhamento Fisioterapêutico de alta precisão",
      "Aumento imediato de energia e disposição diária"
    ],
    indications: ["Pessoas buscando emagrecimento saudável", "Gordura localizada resistente", "Início seguro de atividade física", "Melhora metabólica"],
    iconName: "Zap"
  },
  {
    id: "fisioterapia",
    title: "Fisioterapia & Reabilitação Física Integral",
    category: "fisioterapia",
    badge: "Reabilitação",
    description: "Avaliação cinesiológico-funcional detalhada e plano de reabilitação para dores articulares, musculares e recuperação pós-operatória.",
    longDescription: "Atendimento individualizado para diagnosticar a causa raiz da dor. Aplicação de técnicas manuais, exercícios terapêuticos e agentes eletroterápicos para restauração da função motora e qualidade de vida.",
    benefits: [
      "Tratamento direcionado à causa real da dor",
      "Recuperação célere da amplitude de movimento",
      "Acompanhamento personalizado em cada sessão",
      "Prevenção de recidivas e complicações crônicas"
    ],
    indications: ["Dores na coluna e articulações", "Tendinites e bursites", "Pós-operatório ortopédico", "Reabilitação funcional"],
    iconName: "Stethoscope"
  },
  {
    id: "massoterapia",
    title: "Massoterapia, Liberação Miofascial & Dry Needling",
    category: "fisioterapia",
    badge: "Alívio da Dor",
    description: "Técnicas manuais e agulhamento a seco para desativação de pontos gatilho (pONTOS DE DOR), alívio do estresse e recuperação muscular profunda.",
    longDescription: "Tratamento de contraturas, nós de tensão e dores musculares intensas através da combinação de liberação miofascial instrumental e manual com Agulhamento a Seco (Dry Needling) de alta precisão.",
    benefits: [
      "Alívio imediato de nós de tensão nas costas e pescoço",
      "Inativação rápida de pontos gatilho miofasciais",
      "Melhora significativa da circulação e relaxamento",
      "Aceleração da recuperação muscular pós-treino"
    ],
    indications: ["Torcolos e dores no pescoço/ombros", "Tensão muscular por estresse", "Fibromialgia", "Desempenho esportivo"],
    iconName: "Sparkles"
  },
  {
    id: "saude-mulher",
    title: "Reabilitação Pós-Parto & Saúde da Mulher",
    category: "saude_mulher",
    badge: "Especialização Pós-Graduada",
    description: "Cuidados especializados para todas as fases da mulher: pré-concepção, gestação sem dor, preparação para o parto e puerpério.",
    longDescription: "Com pós-graduação em Saúde da Mulher, a Dra. Audrey oferece um protocolo completo de fisioterapia pélvica, alívio de dores na gestação e protocolo de rápida recuperação pós-parto.",
    benefits: [
      "Gestação confortável e livre de dores lombares",
      "Preparação do assoalho pélvico",
      "Retorno seguro às atividades físicas no pós-parto",
      "Atendimento acolhedor e humanizado"
    ],
    indications: ["Gestantes com dor ciática ou lombar", "Mulheres no pós-parto recente ou tardio", "Incontinência urinária"],
    iconName: "ShieldCheck"
  },
  {
    id: "depilacao-laser",
    title: "Depilação a Laser Moderna & Eletrólise",
    category: "estetica",
    badge: "Tecnologia Dermato-Funcional",
    description: "Tratamento de depilação definitiva com tecnologia de ponta, indolor e segura para todos os tipos de pele em Caxias do Sul.",
    longDescription: "Serviço realizado sob protocolo dermato-funcional rigoroso, garantindo máxima eficácia na eliminação definitiva dos pelos, tratamento da foliculite e clareamento da região.",
    benefits: [
      "Eliminação duradoura dos pelos indesejados",
      "Tratamento eficaz contra foliculite e pelos encravados",
      "Pele macia, uniforme e sem irritações de lâmina",
      "Protocolo seguro supervisionado por Fisioterapeuta"
    ],
    indications: ["Foliculite frequente", "Pelos indesejados em corpo ou rosto", "Pele sensível à gilete ou cera"],
    iconName: "Flame"
  }
];

export const TESTIMONIALS_LIST: Testimonial[] = [
  {
    id: "t1",
    name: "Mariana S. Silva",
    rating: 5,
    date: "Há 2 semanas",
    neighborhood: "Exposição, Caxias do Sul",
    service: "Pilates & Taping Pós-Cirúrgico",
    comment: "A Dra. Audrey é maravilhosa! Fiz a aplicação de Taping no meu pós-operatório de cirurgia plástica e a diferença na dor e no inchaço foi imediata. As aulas de Pilates no estúdio do bairro Exposição também mudaram minha postura. Atendimento nota 1000!"
  },
  {
    id: "t2",
    name: "Carolina R. Mendes",
    rating: 5,
    date: "Há 1 mês",
    neighborhood: "Centro, Caxias do Sul",
    service: "Método Abdominal Hipopressivo (Diástase)",
    comment: "Depois da minha segunda gestação fiquei com 4cm de diástase. O método hipopressivo com a Dra. Audrey fechou minha diástase completamente em 3 meses de protocolo! Profissional muito competente, pós-graduada e dedicada."
  },
  {
    id: "t3",
    name: "Roberto V. Fonseca",
    rating: 5,
    date: "Há 3 semanas",
    neighborhood: "Panazzolo, Caxias do Sul",
    service: "Fisioterapia & Dry Needling",
    comment: "Cheguei no consultório travado da coluna lombar por causa do trabalho. A Dra. Audrey fez a liberação miofascial com agulhamento a seco e saí sem dor no mesmo dia. Consultório super limpo, organizado e bem localizado no bairro Exposição."
  },
  {
    id: "t4",
    name: "Fernanda B. Rossi",
    rating: 5,
    date: "Há 2 meses",
    neighborhood: "Nossa Sra. de Lourdes, Caxias do Sul",
    service: "Método High Fitness",
    comment: "Estava tentando emagrecer há anos sem resultado. O método High Fitness desenvolvido pela Dra. Audrey combinou fisioterapia e movimento funcional e eliminei 8kg com muita saúde e sem dores nos joelhos! Recomendo de olhos fechados."
  }
];

export const FAQ_LIST: FaqItem[] = [
  {
    question: "Onde fica localizado o estúdio da Dra. Audrey Scopel Paim em Caxias do Sul?",
    answer: "O consultório está situado na Rua Santos Dumont, 1264, Sala 502, no prestigiado bairro Exposição em Caxias do Sul - RS (CEP 95084-390). O local conta com excelente acessibilidade, elevador e proximidade ao Parque dos Macaquinhos, atendendo com facilidade moradoras dos bairros Exposição, Centro, Panazzolo, Lourdes e Cristo Redentor.",
    category: "Localização & Acesso",
    keywords: ["Endereço Dra Audrey", "Pilates Bairro Exposição", "Fisioterapeuta Caxias do Sul"]
  },
  {
    question: "Para que serve o Taping no pós-operatório de cirurgia plástica e gestação?",
    answer: "O Taping consiste na aplicação estratégica de fitas kinesiológicas sobre a pele. No pós-operatório de lipoaspiração, abdominoplastia ou silicone, ele estimula a microcirculação, acelera a reabsorção de hematomas, previne fibroses e reduz a dor. Em gestantes, proporciona alívio imediato da sobrecarga lombar e suporte abdominal seguro.",
    category: "Tratamentos Especializados",
    keywords: ["Taping Pós-Cirúrgico", "Taping Caxias do Sul", "Cirurgia Plástica Taping"]
  },
  {
    question: "O que é o Método Abdominal Hipopressivo e como ele trata a diástase?",
    answer: "O Método Abdominal Hipopressivo utiliza técnicas de vácuo abdominal (abdômen negativo) associadas a posturas específicas que reduzem a pressão intra-abdominal. Essa prática ativa a musculatura profunda do abdômen e do assoalho pélvico, sendo a terapia padrão-ouro para fechar a diástase pós-parto, diminuir a cintura e tratar incontinência urinária.",
    category: "Saúde da Mulher",
    keywords: ["Vacum abdominal Caxias do Sul", "Tratamento Diástase", "Hipopressivo Caxias"]
  },
  {
    question: "Como funciona o método exclusivo High Fitness para emagrecimento?",
    answer: "O Método High Fitness foi criado pela Dra. Audrey Scopel Paim unindo princípios de fisioterapia dermato-funcional, biomecânica e estímulo metabólico. O foco é proporcionar emagrecimento saudável, queima acelerada de gordura e fortalecimento muscular sem gerar lesões articulares, ideal para quem busca resultados duradouros.",
    category: "Método Exclusivo",
    keywords: ["High Fitness Dra Audrey", "Emagrecimento Caxias do Sul", "Fisioterapia Emagrecimento"]
  },
  {
    question: "Como agendar uma avaliação inicial e quais os horários de atendimento?",
    answer: "Os agendamentos são realizados diretamente pelo WhatsApp oficial (54) 98423-3245 ou formulário no site. O atendimento ocorre de Segunda a Quinta das 08h às 20h e nas Sextas das 08h às 19h no bairro Exposição em Caxias do Sul.",
    category: "Agendamentos",
    keywords: ["WhatsApp Dra Audrey", "Agendar Pilates Caxias", "Horário Fisioterapia Exposição"]
  }
];

export function generateStructuredDataSchema() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["MedicalBusiness", "Physiotherapy", "HealthAndBeautyBusiness", "LocalBusiness"],
        "@id": "https://draaudreyscopelpaim.com.br/#organization",
        "name": CLINIC_INFO.name,
        "alternateName": "Dra. Audrey Scopel Paim Fisioterapia e Pilates",
        "description": "Consultório e Estúdio de Pilates da Dra. Audrey Scopel Paim em Caxias do Sul - RS. Pós-graduada em Saúde da Mulher e Dermato-Funcional. Especialista em Taping pós-cirúrgico, Pilates, Método Hipopressivo e Método High Fitness.",
        "url": "https://draaudreyscopelpaim.com.br",
        "telephone": CLINIC_INFO.phone,
        "priceRange": "$$",
        "image": "https://draaudreyscopelpaim.com.br/assets/images/dra_audrey_portrait.jpg",
        "foundingDate": CLINIC_INFO.openingDate,
        "address": {
          "@type": "PostalAddress",
          "streetAddress": `${CLINIC_INFO.address.street}, ${CLINIC_INFO.address.number}, ${CLINIC_INFO.address.room}`,
          "addressLocality": CLINIC_INFO.address.city,
          "addressRegion": CLINIC_INFO.address.state,
          "postalCode": CLINIC_INFO.address.zipCode,
          "addressCountry": "BR"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": -29.1729,
          "longitude": -51.1764
        },
        "areaServed": CLINIC_INFO.coverageAreas.map(area => ({
          "@type": "AdministrativeArea",
          "name": `${area.name}, Caxias do Sul - RS`
        })),
        "openingHoursSpecification": [
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday"],
            "opens": "08:00",
            "closes": "20:00"
          },
          {
            "@type": "OpeningHoursSpecification",
            "dayOfWeek": ["Friday"],
            "opens": "08:00",
            "closes": "19:00"
          }
        ],
        "sameAs": [
          CLINIC_INFO.socials.instagram,
          CLINIC_INFO.socials.facebook,
          CLINIC_INFO.socials.googleSite
        ],
        "aggregateRating": {
          "@type": "AggregateRating",
          "ratingValue": "5.0",
          "reviewCount": "128",
          "bestRating": "5",
          "worstRating": "1"
        }
      },
      {
        "@type": "Person",
        "@id": "https://draaudreyscopelpaim.com.br/#person",
        "name": CLINIC_INFO.professionalName,
        "jobTitle": "Fisioterapeuta Especialista em Pilates, Taping e Saúde da Mulher",
        "worksFor": {
          "@id": "https://draaudreyscopelpaim.com.br/#organization"
        },
        "knowsAbout": [
          "Pilates Clássico e Contemporâneo",
          "Taping Pré e Pós-Cirúrgico em Cirurgia Plástica",
          "Método Abdominal Hipopressivo",
          "Saúde da Mulher e Reabilitação Pós-Parto",
          "Método High Fitness para Emagrecimento",
          "Liberação Miofascial e Agulhamento a Seco",
          "Depilação a Laser Dermato-Funcional"
        ]
      }
    ]
  };
}
