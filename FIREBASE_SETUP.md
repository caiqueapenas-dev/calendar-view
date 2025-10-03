# Configuração do Firebase

## 1. Criar projeto no Firebase

1. Acesse [console.firebase.google.com](https://console.firebase.google.com)
2. Clique em "Criar um projeto"
3. Digite o nome do projeto: "instagram-calendar"
4. Configure as opções conforme necessário
5. Aguarde a criação do projeto

## 2. Configurar Firestore

1. No console do Firebase, vá para "Firestore Database"
2. Clique em "Criar banco de dados"
3. Escolha "Começar no modo de teste" (para desenvolvimento)
4. Selecione uma localização (recomendado: us-central1)

## 3. Configurar Autenticação

1. Vá para "Authentication" no console
2. Clique em "Começar"
3. Vá para a aba "Sign-in method"
4. Ative "Anônimo" (Anonymous)

## 4. Obter configurações do projeto

1. Vá para "Configurações do projeto" (ícone de engrenagem)
2. Role para baixo até "Seus aplicativos"
3. Clique em "Adicionar app" e escolha "Web"
4. Registre o app com o nome "instagram-calendar-web"
5. Copie as configurações do Firebase

## 5. Atualizar arquivo de configuração

Substitua as configurações em `src/lib/firebase.ts`:

```typescript
const firebaseConfig = {
  apiKey: "sua-api-key-aqui",
  authDomain: "seu-projeto.firebaseapp.com",
  projectId: "seu-projeto-id",
  storageBucket: "seu-projeto.appspot.com",
  messagingSenderId: "seu-sender-id",
  appId: "seu-app-id"
};
```

## 6. Configurar regras do Firestore

No console do Firebase, vá para "Firestore Database" > "Regras" e substitua por:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Permitir leitura e escrita para todos os usuários autenticados
    match /{document=**} {
      allow read, write: if request.auth != null;
    }
    
    // Regras específicas para as coleções
    match /scheduled_posts/{postId} {
      allow read, write: if request.auth != null;
    }
    
    match /clients/{clientId} {
      allow read, write: if request.auth != null;
    }
  }
}
```

**IMPORTANTE**: Certifique-se de que a autenticação anônima está habilitada no Firebase Auth, pois o app usa autenticação anônima.

## 7. Testar a aplicação

1. Execute `npm run dev`
2. Acesse `http://localhost:3000`
3. Teste a criação de clientes em `/admin/clients`
4. Teste o login do cliente em `/client`

## Estrutura do banco de dados

O Firestore será organizado da seguinte forma:

```
instagram-calendar/
├── clients/
│   └── {clientId}/
│       ├── id: string
│       ├── name: string
│       ├── instagramPages: string[]
│       └── createdAt: timestamp
└── scheduled_posts/
    └── {postId}/
        ├── pageId: string
        ├── pageName: string
        ├── mediaUrl: string
        ├── caption: string
        ├── scheduledAt: timestamp
        ├── createdAt: timestamp
        ├── status: string
        └── clientId: string (opcional)
```