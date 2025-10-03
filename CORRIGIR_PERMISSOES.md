# 🔧 Corrigir Erro de Permissões do Firestore

## ❌ Erro Atual
```
FirebaseError: [code=permission-denied]: Missing or insufficient permissions.
```

## ✅ Solução

### 1. Configurar Regras do Firestore

1. Acesse o [Console do Firebase](https://console.firebase.google.com/)
2. Selecione seu projeto: `instagram-calendar-d4ddf`
3. Vá para **Firestore Database** → **Regras**
4. Substitua as regras atuais por:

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

5. Clique em **Publicar**

### 2. Verificar Autenticação Anônima

1. No Console do Firebase, vá para **Authentication** → **Sign-in method**
2. Certifique-se de que **Anônimo** está **Habilitado**
3. Se não estiver, clique em **Anônimo** e depois em **Habilitar**

### 3. Testar a Aplicação

1. Execute `npm run dev`
2. Acesse `http://localhost:3000`
3. Vá para `/admin/import-clients`
4. Clique em "Importar Todas"

### 4. Verificar no Console do Firebase

1. Vá para **Firestore Database** → **Dados**
2. Você deve ver as coleções:
   - `clients`
   - `scheduled_posts`

## 🔍 Debug

Se ainda houver problemas:

1. **Verifique o Console do Navegador** para outros erros
2. **Verifique as Regras** no Firebase Console
3. **Teste a Autenticação** no Firebase Console → Authentication → Users

## 📋 Checklist

- [ ] Regras do Firestore configuradas
- [ ] Autenticação anônima habilitada
- [ ] Projeto rodando sem erros
- [ ] Coleções aparecendo no Firebase Console

## 🆘 Se ainda não funcionar

1. Verifique se o projeto Firebase está correto
2. Confirme se as credenciais em `src/lib/firebase.ts` estão corretas
3. Teste com um projeto Firebase novo se necessário
