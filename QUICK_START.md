# 🎯 Currículo App - Quick Start Guide

Bem-vindo ao seu novo aplicativo de currículo! Aqui está tudo que você precisa saber para começar.

## 📚 Documentação

| Documento | Conteúdo |
|-----------|----------|
| **README.md** | Visão geral do projeto |
| **GETTING_STARTED.md** | ⭐ **COMECE AQUI** - Instalação e primeira execução |
| **CUSTOMIZATION.md** | Como customizar com seus dados |
| **PROJECT_STRUCTURE.md** | Estrutura de pastas e componentes |
| **BUILD_AND_DEPLOY.md** | Como fazer build para produção |

## 🚀 Quick Start (5 minutos)

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento
npm start

# 3. Escolha uma opção:
# Pressione 'a' para Android
# Pressione 'i' para iOS
# Pressione 'w' para Web
# Ou escaneie o QR code com Expo Go
```

## 📝 Customizar Seus Dados (3 passos)

1. **Abra**: `data/curriculumData.ts`
2. **Edite**: Seu nome, email, experiências, etc.
3. **Salve**: O app recarrega automaticamente!

## ✨ Recursos Principais

### ✅ Já Implementado
- ✓ Foto de perfil com zoom
- ✓ Nome e título profissional
- ✓ Seção "Sobre" com resumo
- ✓ Experiências expandíveis
- ✓ Formação acadêmica
- ✓ Habilidades com barras de proficiência
- ✓ Contatos clicáveis (email, WhatsApp, LinkedIn, GitHub, etc)
- ✓ Design responsivo
- ✓ TypeScript
- ✓ Dark mode ready

### 🎯 Arquitetura
- React Hooks
- Componentes reutilizáveis
- Tipagem completa em TypeScript
- Sem dependências externas desnecessárias

## 🎨 Paleta de Cores

```
Primária: #007AFF (Azul)
Educação: #34C759 (Verde)  
Skills:   #FF9500 (Laranja)
Contato:  #FF3B30 (Vermelho)
```

## 📱 Dispositivos Suportados

- ✓ Android 5.0+
- ✓ iOS 12.0+
- ✓ Web (navegadores modernos)
- ✓ Tablets
- ✓ Dispositivos de diferentes tamanhos de tela

## 🗂️ Estrutura de Pastas

```
├── app/               # Telas da aplicação
├── components/        # Componentes reutilizáveis
├── data/              # Dados do currículo ⭐
├── assets/            # Imagens e ícones
├── docs/              # Documentação
└── package.json       # Dependências
```

## 🔧 Configuração Necessária

### Variáveis de Ambiente (Opcional)
Crie arquivo `.env` baseado em `.env.example`

### Ícones e Splash (Opcional)
Adicione em `assets/`:
- `icon.png` (1024x1024px)
- `splash.png` (1080x1920px)

## 📊 Dados do Currículo

### Estrutura Completa
```typescript
CurriculumData = {
  profile: { name, title, photo },
  about: { summary },
  experience: [ { company, position, period, description } ],
  education: [ { institution, course, year } ],
  skills: [ { name, level (1-5), type ('hard'|'soft') } ],
  contact: [ { type, label, value, icon } ]
}
```

## 🎓 Exemplos

### Adicionar Experiência
```typescript
{
  id: '1',
  company: 'Empresa XYZ',
  position: 'Desenvolvedor',
  period: 'Jan 2020 - Presente',
  description: 'Descreva o que você fez...'
}
```

### Adicionar Habilidade
```typescript
{
  id: '1',
  name: 'React',
  level: 5,
  type: 'hard'
}
```

### Adicionar Contato
```typescript
{
  id: '1',
  type: 'linkedin',
  label: 'LinkedIn',
  value: 'seu-username',
  icon: '🔗'
}
```

## 🚀 Próximos Passos

- [ ] Leia **CUSTOMIZATION.md** para personalizar dados
- [ ] Adicione sua foto
- [ ] Customize cores e layout
- [ ] Teste em dispositivo real
- [ ] Faça build com **BUILD_AND_DEPLOY.md**
- [ ] Compartilhe seu currículo!

## 🐛 Suporte Rápido

| Problema | Solução |
|----------|---------|
| App não inicia | Execute `npm install` e `npm start` |
| App não atualiza | Pressione `r` no terminal |
| Metro bundle crash | Execute `npm start -- --reset-cache` |
| Módulos faltando | Execute `npm install` novamente |

## 📞 Recursos Úteis

- [Expo Documentation](https://docs.expo.dev)
- [React Native Docs](https://reactnative.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs)

## 💡 Dicas Profissionais

1. **Use URLs HTTPS** para suas fotos
2. **Descreva suas responsabilidades**, não apenas tarefas
3. **Ordene experiências** da mais recente para a mais antiga
4. **Mantenha resumo conciso** (2-3 linhas na seção "Sobre")
5. **Use emojis** apropriados para melhorar visual

## 📈 Roadmap (Futuro)

- [ ] Dark mode completo
- [ ] Temas customizáveis
- [ ] Exportar para PDF
- [ ] Compartilhar via QR code
- [ ] Múltiplas versões de CV
- [ ] Integração com APIs sociais
- [ ] Sincronização em nuvem

## ⚖️ Licença

MIT - Use livremente para fins pessoais e comerciais

---

## 🎉 Bom Trabalho!

Seu novo currículo está pronto para impressionar! 

**Próximo passo**: Abra `CUSTOMIZATION.md` e comece a personalizar! 🚀

---

*Última atualização: 17/11/2025*
