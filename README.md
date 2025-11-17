# Currículo App - React Native + Expo

Um aplicativo completo de currículo (CV) desenvolvido com React Native e Expo, apresentando informações profissionais de forma elegante e interativa.

## 📱 Funcionalidades

- **Perfil do Candidato**: Foto de perfil (clicável para visualização em tela cheia), nome completo e título profissional
- **Seção Sobre**: Resumo/objetivo profissional
- **Experiência Profissional**: Lista com empresa, cargo, período e descrição expandível ao clicar
- **Formação Acadêmica**: Instituição, curso e ano de conclusão
- **Habilidades**: 
  - Hard skills e Soft skills separadas
  - Indicadores de proficiência em 5 níveis com barras coloridas
- **Contato**: Email, telefone, WhatsApp, LinkedIn, GitHub, Site pessoal - todos clicáveis

## 🛠️ Tech Stack

- React Native
- Expo
- TypeScript
- React Hooks

## 🚀 Como Iniciar

```bash
npm install
npm start
```

Depois pressione:
- `i` para iOS
- `a` para Android
- `w` para Web

## 📁 Estrutura

```
curriculo-app/
├── app/
│   └── index.tsx
├── components/
│   ├── ProfileHeader.tsx
│   ├── About.tsx
│   ├── Experience.tsx
│   ├── Education.tsx
│   ├── Skills.tsx
│   └── Contact.tsx
├── data/
│   └── curriculumData.ts
└── package.json
```

## ✏️ Customização

Edite `data/curriculumData.ts` com suas informações pessoais.
