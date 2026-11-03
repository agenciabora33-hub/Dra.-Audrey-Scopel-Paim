# Site Dra. Audrey Scopel Paim — Fisioterapia, Pilates e Taping

Website profissional completo, estático e multipágina desenvolvido em **HTML5 semântico, CSS3 e JavaScript puro**, especialmente otimizado para **SEO Local (Caxias do Sul - RS)**, **Google Search Console**, **Bing Webmaster Tools**, **acessibilidade** e estrita conformidade com o **Código de Ética do COFFITO/CREFITO**.

---

## 1. Árvore Completa do Projeto

```
/
├── index.html                                 # Página Inicial (Home)
├── sobre/
│   └── index.html                             # Página Sobre a Dra. Audrey Scopel Paim
├── contato/
│   └── index.html                             # Contato, Horários, NAP e Mapa Interativo
├── pilates-caxias-do-sul/
│   └── index.html                             # Estúdio de Pilates Clássico e Contemporâneo
├── fisioterapia-saude-da-mulher/
│   └── index.html                             # Fisioterapia na Saúde da Mulher
├── fisioterapia-pre-pos-parto/
│   └── index.html                             # Fisioterapia Pré e Pós-Parto (Obstétrica/Puerperal)
├── taping-bandagem-elastica/
│   └── index.html                             # Taping Funcional, Linfático e Bandagem Elástica
├── fisioterapia-pre-pos-cirurgia-plastica/
│   └── index.html                             # Fisioterapia Pré, Intra e Pós-Cirurgia Plástica
├── massoterapia-liberacao-miofascial/
│   └── index.html                             # Massoterapia e Liberação Miofascial
├── agulhamento-a-seco/
│   └── index.html                             # Agulhamento a Seco (Dry Needling)
├── abdominal-hipopressivo-diastase/
│   └── index.html                             # Método Abdominal Hipopressivo e Diástase
├── depilacao-a-laser/
│   └── index.html                             # Depilação a Laser Dermato-Funcional
├── metodo-high-fitness/
│   └── index.html                             # Método Exclusivo High Fitness®
├── politica-de-privacidade/
│   └── index.html                             # Política de Privacidade (LGPD)
├── 404.html                                   # Página 404 customizada com noindex
├── public/                                    # Pasta estática do Vite (copiada intacta para dist/)
│   ├── sitemap.xml                            # Mapa XML para o Google Search Console
│   ├── robots.txt                             # Diretivas de rastreamento com link do sitemap
│   ├── favicon.svg                            # Favicon vetorial
│   └── site.webmanifest                       # Manifesto PWA
├── robots.txt                                 # Cópia na raiz para compatibilidade estática
├── sitemap.xml                                # Cópia na raiz para compatibilidade estática
├── vercel.json                                # Configuração de Clean URLs, Content-Types e segurança
├── favicon.svg                                # Favicon vetorial na raiz
├── site.webmanifest                           # Manifesto web na raiz
├── assets/
│   ├── css/
│   │   └── style.css                          # Estilização completa, responsiva e acessível
│   └── js/
│       └── main.js                            # Menu mobile, accordions FAQ e tracking de WhatsApp
├── .gitignore                                 # Regras de exclusão do Git
├── README.md                                  # Documentação técnica e operacional
├── vite.config.ts                             # Configuração multi-página do Vite
└── package.json                               # Scripts de build e dependências
```

---

## 2. Como Rodar Localmente

### Opção 1: Servidor estático leve (Recomendado para simular a Vercel)
```bash
npx serve .
```
Acesse no navegador: `http://localhost:3000`

### Opção 2: Vite (Ambiente de desenvolvimento)
```bash
npm install
npm run dev
```

---

## 3. Publicação e Deploy na Vercel

1. Crie ou acesse seu repositório no **GitHub** e envie os arquivos (`git push origin main`).
2. Acesse o painel da **Vercel** ([vercel.com](https://vercel.com)).
3. Clique em **Add New Project** e selecione o repositório importado.
4. Na tela de configuração:
   - **Framework Preset**: Escolha **Other** (ou deixe Vite se preferir compilar pela pasta `dist`).
   - **Root Directory**: `.` (raiz do repositório).
   - **Build Command**: Deixe em branco caso publique os arquivos estáticos diretamente.
   - **Output Directory**: Deixe em branco (a Vercel servirá os arquivos HTML a partir da raiz).
5. O arquivo `vercel.json` já configurará automaticamente as **Clean URLs** (fazendo com que `/pilates-caxias-do-sul/index.html` responda limpa em `/pilates-caxias-do-sul`), headers de segurança (CSP, X-Frame-Options, HSTS) e cache imutável de assets.

---

## 4. Domínio de Produção Configurado

O domínio definitivo da Vercel foi configurado em todas as tags `canonical`, `og:url`, `og:image`, `robots.txt`, `sitemap.xml` e dados estruturados `JSON-LD`:

**URL Oficial de Produção:**  
`https://dra-audrey-scopel-paim.vercel.app/`

### Caso o site venha a utilizar um domínio próprio personalizado no futuro (ex: `https://draaudreyscopelpaim.com.br`):
Execute o comando de substituição em lote no terminal:

```bash
# Para Linux / Bash:
find . -type f \( -name "*.html" -o -name "*.xml" -o -name "*.txt" \) -exec sed -i 's|https://dra-audrey-scopel-paim.vercel.app|https://NOVO-DOMINIO.com.br|g' {} +

# Para macOS (BSD sed):
find . -type f \( -name "*.html" -o -name "*.xml" -o -name "*.txt" \) -exec sed -i '' 's|https://dra-audrey-scopel-paim.vercel.app|https://NOVO-DOMINIO.com.br|g' {} +
```

---

## 5. Checklist de Indexação Imediata no Google Search Console e Bing

1. **Acessibilidade dos Arquivos de Rastreio**:
   - `https://dra-audrey-scopel-paim.vercel.app/robots.txt` (status 200 OK)
   - `https://dra-audrey-scopel-paim.vercel.app/sitemap.xml` (status 200 OK)
2. **Google Search Console**:
   - Adicione a propriedade com o prefixo: `https://dra-audrey-scopel-paim.vercel.app/`
   - Acesse **Sitemaps** no menu lateral e envie: `sitemap.xml`
   - Utilize a ferramenta **Inspeção de URL** e solicite a indexação prioritária para:
     - `https://dra-audrey-scopel-paim.vercel.app/`
     - `https://dra-audrey-scopel-paim.vercel.app/pilates-caxias-do-sul`
     - `https://dra-audrey-scopel-paim.vercel.app/fisioterapia-saude-da-mulher`
     - `https://dra-audrey-scopel-paim.vercel.app/fisioterapia-pre-pos-cirurgia-plastica`
     - `https://dra-audrey-scopel-paim.vercel.app/taping-bandagem-elastica`
     - `https://dra-audrey-scopel-paim.vercel.app/sobre`
     - `https://dra-audrey-scopel-paim.vercel.app/contato`
3. **Bing Webmaster Tools**:
   - Conecte o Bing importando do Google Search Console ou enviando o sitemap `https://dra-audrey-scopel-paim.vercel.app/sitemap.xml`.
4. **Perfil da Empresa no Google (Google Meu Negócio)**:
   - Atualize a URL do site no perfil oficial da empresa para `https://dra-audrey-scopel-paim.vercel.app/`.

---

## 6. Checklist de Conformidade com o COFFITO/CREFITO

- [x] **Sem Promessas de Resultado**: nenhum texto utiliza termos como "garantido", "resultados comprovados", "100% eficaz" ou "cura".
- [x] **Sem Imagens de Antes e Depois**: nenhuma imagem compara evolução clínica ou sensacionalista.
- [x] **Sem Comparações ou Superlativos**: ausência de frases como "o melhor estúdio de Caxias", "número 1" ou valores promocionais.
- [x] **Linguagem Fisioterapêutica Educativa**: todas as técnicas destacam a obrigatoriedade de avaliação clínica individual prévia.
- [x] **Identificação Profissional**: presença do nome da fisioterapeuta em todas as páginas e indicação de inscrição profissional no CREFITO-5.
- [x] **Canal Ético de Contato**: ausência de consulta diagnóstica online; o WhatsApp é utilizado para agendamento de consultas presenciais.

---

## 7. Resumo das Correções em Relação ao Google Sites Antigo

| Item | Google Sites Antigo | Novo Site Estático |
|---|---|---|
| **Arquitetura** | Conteúdo dependente de scripts JS pesados | 100% HTML5 estático pré-renderizado |
| **SEO & Títulos** | Título genérico "Home", sem meta description | Titles únicos por serviço com "Caxias do Sul" e descrições otimizadas |
| **Sitemap & Robots** | Inexistente e sem controle | `sitemap.xml` e `robots.txt` canônicos e indexáveis |
| **Páginas Dedicadas** | Página única e URLs genéricas | 10 páginas específicas por serviço com URLs amigáveis |
| **Dados Estruturados** | Nenhum schema Schema.org | JSON-LD completo: `Physiotherapy`, `Service`, `BreadcrumbList`, `FAQPage` |
| **Conversão** | Contatos dispersos | WhatsApp em pontos estratégicos com mensagens personalizadas por serviço |
| **Velocidade & Core Web Vitals** | Lento no mobile | LCP < 2,0s, zero dependências externas bloqueantes |

---

## 8. Status das Informações da Profissional

- [x] **Número de Registro no CREFITO**: `CREFITO-5: 251.990-F` devidamente inserido em todas as páginas e rodapés.
- [x] **Token de Verificação do Google Search Console**: `<meta name="google-site-verification" content="zh45CJj-9q98u4wZT4AMJa3dw9fvwlX4uNVkrJZ2x2Q" />` adicionado ao `<head>` da página inicial.
- [x] **Mensagens de WhatsApp Padronizadas**: Todos os botões configurados para enviar "Olá! Vi seu contato no Site e gostaria de informações para marcar um horário.".
- [ ] **Coordenadas Geográficas / Link Google Maps**: confirmar se o link do Google Maps é o do Perfil da Empresa verificado.
- [ ] **Serviço de Eletrólise**: confirmar se realiza depilação definitiva por eletrólise no consultório para criar a página opcional.
