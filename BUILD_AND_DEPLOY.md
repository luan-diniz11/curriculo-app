# 🚀 Build e Deploy - Guia Completo

## 📋 Sumário

- [Build Web](#build-web)
- [Build Android (APK)](#build-android)
- [Build iOS (IPA)](#build-ios)
- [Publicar no Expo](#publicar-no-expo)
- [Distribuir via GitHub](#distribuir-via-github)

---

## 🌐 Build Web

### Executar Localmente

```bash
npm start
# Pressione 'w' para abrir no navegador
```

### Fazer Build Estático para Web

```bash
npm run web
```

Isso cria uma pasta `web-build/` com o site pronto para hospedagem.

### Fazer Deploy no Vercel (Recomendado para Web)

1. Instale Vercel CLI:
   ```bash
   npm i -g vercel
   ```

2. Execute:
   ```bash
   vercel
   ```

3. Siga as instruções

### Fazer Deploy no Netlify

1. Instale Netlify CLI:
   ```bash
   npm i -g netlify-cli
   ```

2. Execute:
   ```bash
   netlify deploy
   ```

---

## 📱 Build Android (APK)

### Pré-requisitos

- Conta Expo (criar em https://expo.dev)
- EAS CLI instalado:
  ```bash
  npm install -g eas-cli
  ```

### Gerar APK

1. Configure o projeto:
   ```bash
   eas build --platform android --local
   ```

2. Ou use o EAS (na nuvem):
   ```bash
   eas build --platform android
   ```

3. Após o build, você receberá um link para download do APK

4. Instale no seu dispositivo:
   ```bash
   adb install app-release.apk
   ```

### Assinar com Chave Privada

Para distribuir na Play Store, você precisa assinar o APK:

```bash
eas build --platform android --release
```

---

## 🍎 Build iOS (IPA)

### Pré-requisitos

- Mac com macOS 11+
- Xcode instalado
- Conta Apple Developer (US$ 99/ano)
- Certificado de desenvolvimento Apple

### Gerar IPA

1. Crie seu perfil de provisionamento na Apple Developer:
   https://developer.apple.com/account/resources/certificates/list

2. Execute:
   ```bash
   eas build --platform ios
   ```

3. Escolha entre:
   - `Release` - Para App Store
   - `Preview` - Para TestFlight

### Enviar para TestFlight

```bash
eas build --platform ios --release
```

### Enviar para App Store

```bash
eas submit --platform ios
```

---

## 🌍 Publicar no Expo

O Expo permite publicar seu app para que outros usuários do Expo Go possam acessar instantaneamente.

### Fazer Login

```bash
expo login
```

Ou registre-se:
```bash
expo register
```

### Publicar

```bash
expo publish
```

Seu app estará disponível em:
```
https://expo.dev/@seu-usuario/curriculo-app
```

### Compartilhar

- Escaneie o código QR no seu dispositivo
- Ou envie o link direto
- Qualquer pessoa com Expo Go pode acessar

---

## 📦 Distribuir via GitHub

### 1. Criar Repositório

```bash
git init
git add .
git commit -m "Initial commit: Currículo App"
git branch -M main
git remote add origin https://github.com/seu-usuario/curriculo-app.git
git push -u origin main
```

### 2. Criar Release com APK

```bash
git tag v1.0.0
git push origin v1.0.0
```

Depois upload do APK manualmente na seção "Releases"

### 3. Setup CI/CD com GitHub Actions

Crie `.github/workflows/build.yml`:

```yaml
name: Build APK

on:
  push:
    tags:
      - 'v*'

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm install
      - run: npm install -g eas-cli
      - run: eas build --platform android --release
```

---

## 📊 Checklist de Deploy

### Antes de Buildar

- [ ] Versão atualizada em `app.json` (versão)
- [ ] Todos os dados em `data/curriculumData.ts` corretos
- [ ] Testado em dispositivo/emulador
- [ ] Sem erro de console
- [ ] Imagem de perfil acessível

### Configuração do app.json

```json
{
  "expo": {
    "name": "Currículo App",
    "version": "1.0.0",
    "slug": "curriculo-app",
    "icon": "./assets/icon.png",
    "splash": {
      "image": "./assets/splash.png"
    }
  }
}
```

### Icons e Splash

Você pode gerar automaticamente:

```bash
expo-cli prebuild --clean
```

Ou faça upload de:
- Icon: 1024x1024px (PNG, sem transparência se for iOS)
- Splash: 1080x1920px (PNG ou SVG)

---

## 🔐 Variáveis de Ambiente

Para esconder dados sensíveis, use `.env`:

```bash
# .env
REACT_APP_API_URL=https://api.example.com
```

Acesse em código:

```typescript
const apiUrl = process.env.REACT_APP_API_URL;
```

**Nota**: Variáveis no `.env` **não** são secretas em apps públicos. Use um servidor backend para dados sensíveis.

---

## 📈 Monitorar Performance

### Analisar Bundle Size

```bash
npx react-native-bundle-visualizer
```

### Testar Performance

```bash
npm run web -- --profile
```

---

## 🐛 Troubleshooting de Build

### "EAS not logged in"

```bash
eas login
```

### "Build failed: Android SDK"

Instale Android Studio e configure:

```bash
export ANDROID_SDK_ROOT=$HOME/Android/Sdk
export PATH=$PATH:$ANDROID_SDK_ROOT/tools/bin
```

### "iOS Provisioning Profile"

Gere automaticamente:

```bash
eas build --platform ios --auto-submit
```

---

## 💡 Dicas Finais

1. **Teste antes de publicar** - Use emuladores e dispositivos reais
2. **Mantenha versões** - Sempre incremente a versão antes de build
3. **Documentação** - Adicione CHANGELOG.md para rastrear atualizações
4. **Feedback** - Use ferramentas como TestFlight (iOS) antes de público
5. **Segurança** - Nunca commit `.env` com dados sensíveis

---

**Pronto para deploy? Comece com `eas build --platform android`! 🚀**
