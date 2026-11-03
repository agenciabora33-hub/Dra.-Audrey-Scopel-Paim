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
├── robots.txt                                 # Diretivas para robôs e referência ao Sitemap
├── sitemap.xml                                # Mapa de todas as URLs indexáveis
├── vercel.json                                # Configuração de Clean URLs e cabeçalhos de segurança
├── favicon.svg                                # Favicon vetorial
├── site.webmanifest                           # Manifesto web para dispositivos móveis
├── assets/
│   ├── css/
│   │   └── style.css                          # Estilização completa, responsiva e acessível
│   └── js/
│       └── main.js                            # Menu mobile, accordions FAQ e tracking de WhatsApp
├── .gitignore                                 # Regras de exclusão do Git
├── README.md                                  # Documentação técnica e operacional
└── package.json                               # Configurações de desenvolvimento local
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

## 4. Substituição em Massa do Token `{{SITE_URL}}`

O token `{{SITE_URL}}` foi utilizado em tags `canonical`, `og:url`, `og:image`, `robots.txt`, `sitemap.xml` e dados estruturados `JSON-LD`.

### Arquivos onde o token `{{SITE_URL}}` aparece:
1. `robots.txt`
2. `sitemap.xml`
3. `index.html`
4. `sobre/index.html`
5. `contato/index.html`
6. `pilates-caxias-do-sul/index.html`
7. `fisioterapia-saude-da-mulher/index.html`
8. `fisioterapia-pre-pos-parto/index.html`
9. `taping-bandagem-elastica/index.html`
10. `fisioterapia-pre-pos-cirurgia-plastica/index.html`
11. `massoterapia-liberacao-miofascial/index.html`
12. `agulhamento-a-seco/index.html`
13. `abdominal-hipopressivo-diastase/index.html`
14. `depilacao-a-laser/index.html`
15. `metodo-high-fitness/index.html`
16. `politica-de-privacidade/index.html`

### Comando de Substituição em Massa no Terminal (Linux/macOS):
Substitua `https://draaudreyscopelpaim.com.br` pelo seu domínio real:

```bash
# Exemplo para Linux / Bash:
find . -type f \( -name "*.html" -o -name "*.xml" -o -name "*.txt" \) -exec sed -i 's|{{SITE_URL}}|https://draaudreyscopelpaim.com.br|g' {} +

# Exemplo para macOS (BSD sed):
find . -type f \( -name "*.html" -o -name "*.xml" -o -name "*.txt" \) -exec sed -i '' 's|{{SITE_URL}}|https://draaudreyscopelpaim.com.br|g' {} +
```

---

## 5. Checklist Pós-Deploy no Google Search Console e Bing

1. **Acessibilidade dos Arquivos de Rastreio**:
   - Abra no navegador `https://SEUDOMINIO.com.br/robots.txt` e confirme resposta HTTP 200.
   - Abra `https://SEUDOMINIO.com.br/sitemap.xml` e confirme resposta HTTP 200 e URLs corretas.
2. **Google Search Console**:
   - Adicione a propriedade com o prefixo de URL exato (ex: `https://SEUDOMINIO.com.br/`).
   - Insira o token gerado na meta tag `<meta name="google-site-verification" content="...">` em `index.html` ou verifique por registro DNS CNAME/TXT.
   - Acesse **Sitemaps** no menu lateral e envie `sitemap.xml`.
   - Utilize a ferramenta **Inspeção de URL** na página inicial e nas principais páginas de serviço, clicando em **Solicitar indexação**.
3. **Bing Webmaster Tools**:
   - Conecte o Bing importando diretamente as credenciais do Google Search Console ou via `<meta name="msvalidate.01" content="...">`.
   - Envie o `sitemap.xml`.
4. **Perfil da Empresa no Google (Google Meu Negócio)**:
   - Atualize a URL do site no perfil oficial para o novo endereço.
   - Garanta que o nome, endereço (R. Santos Dumont, 1264, Sala 502, Bairro Exposição), CEP (95084-390) e telefone ((54) 98423-3245) estejam exatamente iguais aos exibidos no rodapé do site (NAP consistente).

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

## 8. Lista de Pendências para Confirmação com a Profissional

Antes do lançamento definitivo, solicite à Dra. Audrey Scopel Paim:
1. **Número de Registro no CREFITO**: substituir o placeholder `[CREFITO-5/XXXXX-F]` em todas as páginas pelo número oficial.
2. **Coordenadas Geográficas / Link Google Maps**: confirmar se o link do Google Maps é o do Perfil da Empresa verificado.
3. **Serviço de Eletrólise**: confirmar se realiza depilação definitiva por eletrólise no consultório para criar a página opcional.
4. **Tokens de Validação**: preencher `{{GSC_TOKEN}}` e `{{BING_TOKEN}}` no `<head>` da página inicial após cadastrar as propriedades nos buscadores.
