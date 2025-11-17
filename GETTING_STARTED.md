# 📱 Guia de Instalação e Primeira Execução

## ✅ Pré-requisitos

- **Node.js** (v16 ou superior)
- **npm** (geralmente vem com Node.js) ou **yarn**
- **Expo CLI** (será instalado via npm)

## 🚀 Passo 1: Instalar Dependências

Abra um terminal na pasta do projeto e execute:

```bash
npm install
```

Ou se usar yarn:

```bash
yarn install
```

Isso instalará todas as dependências listadas em `package.json`.

## 🔧 Passo 2: Configurar Expo (Primeira Vez)

Se não tiver o Expo instalado globalmente, você pode usar via npx:

```bash
npx expo --version
```

## 💻 Passo 3: Iniciar o Servidor de Desenvolvimento

```bash
npm start
```

Você verá uma saída como:

```
  ○ Accessing development server via http://localhost:8081
    ✓ Metro was already running. This command will just start Expo.
    ✓ Expo successfully started.

  ▄█████▄ [QR CODE AQUI] ▄█████▄
  
  › Press i to open iOS simulator
  › Press a to open Android emulator
  › Press w to open web app
  › Press j to open debugger
  › Press r to reload app
  › Press m to toggle menu
  › Press s to send to a phone
  › Press q to quit
```

## 📲 Passo 4: Executar o App

### Opção 1: Emulador Android

```bash
Press a
```

Pré-requisitos:
- Android Studio instalado
- Android emulator configurado
- SDK Manager do Android

### Opção 2: Emulador iOS (Mac apenas)

```bash
Press i
```

Pré-requisitos:
- Xcode instalado
- Versão macOS atualizada

### Opção 3: Dispositivo Físico

1. Instale o app **Expo Go** no seu celular:
   - [iOS App Store](https://apps.apple.com/app/expo-go/id982107779)
   - [Google Play](https://play.google.com/store/apps/details?id=host.exp.exponent)

2. No terminal, no seu projeto, execute:
   ```bash
   npm start
   ```

3. Escaneie o código QR com seu dispositivo/câmera

### Opção 4: Web (para testar no navegador)

```bash
Press w
```

## 🎨 Passo 5: Customizar com Seus Dados

1. Abra `data/curriculumData.ts`
2. Edite as informações com seus dados pessoais
3. Salve o arquivo
4. O app recarregará automaticamente (Fast Refresh do Expo)

Para mais detalhes, veja `CUSTOMIZATION.md`.

## 🐛 Troubleshooting

### Erro: "Metro bundler crashed"

Solução:
```bash
npm start -- --reset-cache
```

### Erro: "Cannot find module 'react'"

Solução:
```bash
npm install
npm start
```

### Erro ao conectar com emulador Android

Solução:
```bash
adb reverse tcp:8081 tcp:8081
npm start
```

### Aplicativo não atualiza após editar código

Solução:
- Pressione `r` no terminal para recarregar
- Ou ative "Fast Refresh" nas configurações do Expo

## 📦 Build para Produção

### Gerar APK para Android

```bash
eas build --platform android
```

Pré-requisito: Conta no Expo (free)

### Gerar IPA para iOS

```bash
eas build --platform ios
```

Pré-requisito: Conta Apple Developer

## 📚 Recursos Úteis

- [Documentação Expo](https://docs.expo.dev/)
- [Documentação React Native](https://reactnative.dev/)
- [Community Stack Overflow](https://stackoverflow.com/questions/tagged/react-native)

## ✨ Dicas Gerais

- Use `console.log()` para debug no terminal
- Aprenda atalhos do Expo (pressione `m` para menu)
- Mantenha o Fast Refresh ativado para desenvolvimento rápido
- Teste em dispositivo real quando possível para melhor experience

---

**Pronto para começar? Execute `npm start` e boa sorte! 🚀**
