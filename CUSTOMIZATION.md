# Como Customizar Seu Currículo

## 📝 Editando as Informações

### 1. Dados Principais

Abra o arquivo `data/curriculumData.ts` e edite os seguintes campos:

#### Perfil
```typescript
profile: {
  name: 'Seu Nome Completo',
  title: 'Seu Título Profissional',
  photo: 'https://via.placeholder.com/140x140?text=Seu+Nome', // URL da sua foto
}
```

#### Sobre
```typescript
about: {
  summary: 'Escreva um resumo sobre você, suas habilidades e objetivos profissionais.'
}
```

#### Experiência
```typescript
experience: [
  {
    id: '1',
    company: 'Nome da Empresa',
    position: 'Seu Cargo',
    period: 'Mês Ano - Presente',
    description: 'Descrição do que você fez na empresa...',
  },
  // Adicione mais experiências
]
```

#### Educação
```typescript
education: [
  {
    id: '1',
    institution: 'Nome da Universidade',
    course: 'Nome do Curso',
    year: '2023',
  },
  // Adicione mais cursos
]
```

#### Habilidades
```typescript
skills: [
  {
    id: '1',
    name: 'React',
    level: 5, // De 1 a 5
    type: 'hard', // 'hard' ou 'soft'
  },
  // Adicione mais habilidades
]
```

#### Contato
```typescript
contact: [
  {
    id: '1',
    type: 'email',
    label: 'Email',
    value: 'seu.email@example.com',
    icon: '✉️',
  },
  // Adicione mais contatos
]
```

## 🖼️ Usando Foto Local

### Opção 1: URL Pública
Use a URL direta de uma foto hospedada online (ex: Gravatar, Imgur, etc.)

### Opção 2: Foto Local
1. Coloque sua foto em `assets/your-photo.png`
2. Edite `components/ProfileHeader.tsx`:

```typescript
import { Image } from 'react-native';

// Remova a linha que faz upload de URL
// E use:
const photoSource = require('../assets/your-photo.png');

// No componente:
<Image
  source={photoSource}
  style={styles.photo}
/>
```

## 🎨 Customizando Cores

Você pode customizar as cores editando os arquivos de estilo em cada componente:

### Cores Principais
- **Primária**: `#007AFF` (Azul)
- **Educação**: `#34C759` (Verde)
- **Skills**: `#FF9500` (Laranja)
- **Contato**: `#FF3B30` (Vermelho)

Para mudar a cor primária, procure por `#007AFF` e substitua em:
- `components/ProfileHeader.tsx`
- `components/Experience.tsx`

## 📱 Testando Mudanças

Depois de editar `curriculumData.ts`:

1. Salve o arquivo
2. O Expo recarregará automaticamente (Fast Refresh)
3. Você verá as mudanças no seu dispositivo/emulador

## 🔗 Formatos de Contato Suportados

### Email
```typescript
type: 'email',
value: 'seu.email@example.com'
```

### Telefone
```typescript
type: 'phone',
value: '+55 (21) 9999-9999'
```

### WhatsApp
```typescript
type: 'whatsapp',
value: '+5521999999999' // Sem formatação
```

### LinkedIn
```typescript
type: 'linkedin',
value: 'seu-username' // Apenas o username
// ou
value: 'https://linkedin.com/in/seu-username' // URL completa
```

### GitHub
```typescript
type: 'github',
value: 'seu-username' // Apenas o username
// ou
value: 'https://github.com/seu-username' // URL completa
```

### Website
```typescript
type: 'website',
value: 'seu-site.com'
// ou
value: 'https://seu-site.com'
```

## 💡 Dicas

1. **Níveis de Habilidade**: Use 1-5, onde 5 é especialista
2. **Períodos**: Use o formato "Mês Ano - Mês Ano" ou "Mês Ano - Presente"
3. **IDs Únicos**: Cada item deve ter um `id` único (ex: '1', '2', '3')
4. **Emojis**: Os ícones de contato usam emojis, você pode personalizá-los

## 🚀 Próximos Passos

- Compile para Android APK: `npm run android`
- Compile para iOS IPA: `npm run ios`
- Publique no Expo: `expo publish`
