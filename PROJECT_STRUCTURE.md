# 📋 Estrutura do Projeto Currículo App

```
curriculo-app/
│
├── 📁 app/
│   └── index.tsx                    # Tela principal da aplicação
│
├── 📁 components/
│   ├── ProfileHeader.tsx            # Cabeçalho com foto, nome e título
│   ├── About.tsx                    # Seção "Sobre" com resumo profissional
│   ├── Experience.tsx               # Experiências profissionais (expandível)
│   ├── Education.tsx                # Formação acadêmica
│   ├── Skills.tsx                   # Habilidades com barras de proficiência
│   └── Contact.tsx                  # Informações de contato (links clicáveis)
│
├── 📁 data/
│   ├── curriculumData.ts            # ⭐ DADOS PRINCIPAIS DO CURRÍCULO
│   └── curriculumDataExample.ts     # Exemplo com dados de teste
│
├── 📁 assets/
│   └── (espaço para imagens)         # Coloque suas imagens aqui
│
├── 📄 package.json                  # Dependências do projeto
├── 📄 tsconfig.json                 # Configuração TypeScript
├── 📄 app.json                      # Configuração Expo
├── 📄 .babelrc                      # Configuração Babel
├── 📄 .gitignore                    # Arquivos ignorados pelo Git
├── 📄 .env.example                  # Exemplo de variáveis de ambiente
│
├── 📖 README.md                     # Documentação principal
├── 📖 GETTING_STARTED.md            # Guia de instalação
├── 📖 CUSTOMIZATION.md              # Guia de customização
└── 📖 PROJECT_STRUCTURE.md          # Este arquivo
```

## 🎯 Arquivos Importantes para Customização

### 1. **data/curriculumData.ts** ⭐ PRINCIPAL
   - Contém todos os dados do currículo
   - Edite este arquivo com suas informações
   - Formato:
     ```typescript
     export const CurriculumData = {
       profile: { ... },
       about: { ... },
       experience: [ ... ],
       education: [ ... ],
       skills: [ ... ],
       contact: [ ... ]
     }
     ```

### 2. **components/** - Componentes Reutilizáveis
   - **ProfileHeader.tsx**: Foto, nome, título
   - **About.tsx**: Resumo profissional
   - **Experience.tsx**: Experiências com animação de expansão
   - **Education.tsx**: Formação acadêmica
   - **Skills.tsx**: Hard skills + Soft skills com barras de proficiência
   - **Contact.tsx**: Links clicáveis para contato

### 3. **app/index.tsx** - Tela Principal
   - Importa todos os componentes
   - Estrutura a ordem das seções
   - Gerencia scroll principal

## 🔄 Fluxo de Dados

```
app/index.tsx (tela principal)
    │
    ├─> ProfileHeader.tsx  ← data.profile
    ├─> About.tsx          ← data.about
    ├─> Experience.tsx     ← data.experience
    ├─> Education.tsx      ← data.education
    ├─> Skills.tsx         ← data.skills
    └─> Contact.tsx        ← data.contact
         
    (todos recebem dados de data/curriculumData.ts)
```

## 📦 Componentes e Props

### ProfileHeader
- **Props**: `data` com `profile` object
- **Props.profile**: `{ name, title, photo }`
- **Funcionalidade**: Foto clicável para visualizar em tela cheia

### About
- **Props**: `data` com `about` object
- **Props.about**: `{ summary }`

### Experience
- **Props**: `data` com array `experience`
- **Props.experience[n]**: `{ id, company, position, period, description }`
- **Funcionalidade**: Itens expandíveis ao clicar

### Education
- **Props**: `data` com array `education`
- **Props.education[n]**: `{ id, institution, course, year }`

### Skills
- **Props**: `data` com array `skills`
- **Props.skills[n]**: `{ id, name, level (1-5), type ('hard'|'soft') }`
- **Funcionalidade**: Barras de proficiência coloridas

### Contact
- **Props**: `data` com array `contact`
- **Props.contact[n]**: `{ id, type, label, value, icon }`
- **Funcionalidade**: Links clicáveis (mailto, tel, WhatsApp, LinkedIn, GitHub, website)

## 🎨 Sistema de Cores

| Seção | Cor | Código |
|-------|-----|--------|
| Primária | Azul | `#007AFF` |
| Experiência | Azul | `#007AFF` |
| Educação | Verde | `#34C759` |
| Skills | Laranja | `#FF9500` |
| Contato | Vermelho | `#FF3B30` |
| Fundo | Cinza Claro | `#f8f9fa` |
| Cards | Branco | `#ffffff` |

## 🚀 Guia Rápido

### Para editar informações:
1. Abra `data/curriculumData.ts`
2. Edite os dados
3. Salve e veja as mudanças automaticamente

### Para adicionar mais experiências:
```typescript
experience: [
  { id: '1', company: '...', position: '...', period: '...', description: '...' },
  { id: '2', company: '...', position: '...', period: '...', description: '...' },
  { id: '3', company: '...', position: '...', period: '...', description: '...' }, // Novo
]
```

### Para personalizar cores:
Procure pelos StyleSheets em cada componente (ex: `#007AFF`) e substitua pelo código de cor desejado.

## 📱 Dimensões e Layouts

- **Foto de Perfil**: 140x140px
- **Border Radius Padrão**: 8px para cards, 70px para foto circular
- **Padding Padrão**: 16px horizontal, 12px vertical
- **Gaps**: 4px entre elementos pequenos, 12px entre seções

## ✅ Verificação Final

Após clonar/baixar o projeto, certifique-se de:

- [ ] Node.js instalado (`node --version` retorna versão)
- [ ] npm instalado (`npm --version` retorna versão)
- [ ] Executou `npm install` com sucesso
- [ ] `npm start` funciona sem erros
- [ ] Consegue ver o app no emulador/dispositivo
- [ ] Editou `data/curriculumData.ts` com seus dados
- [ ] Salvou e viu as mudanças refletirem no app

---

**Dúvidas? Veja os outros arquivos de documentação (README.md, GETTING_STARTED.md, CUSTOMIZATION.md)**
