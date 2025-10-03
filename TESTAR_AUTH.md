# 🔐 Testar Autenticação Firebase

## ✅ Solução Implementada

Agora todas as operações do Firestore garantem autenticação **antes** de executar:

1. **`ensureAuth()`** - Verifica se já está logado, senão faz login anônimo
2. **Todas as funções** chamam `ensureAuth()` antes de acessar o Firestore
3. **Listeners** só são criados após autenticação bem-sucedida

## 🧪 Como Testar

### 1. Abrir Console do Navegador
- Pressione `F12` ou `Ctrl+Shift+I`
- Vá para a aba **Console**

### 2. Verificar Autenticação
Execute no console:
```javascript
// Verificar se está autenticado
console.log('Usuário atual:', firebase.auth().currentUser);

// Ou se estiver usando a nova versão:
import { auth } from './src/lib/firebase';
console.log('Usuário atual:', auth.currentUser);
```

### 3. Testar Importação
1. Acesse `/admin/import-clients`
2. Clique em "Importar Todas"
3. **Verifique no console** se aparecem erros de permissão

### 4. Verificar Firebase Console
1. Acesse [Console Firebase](https://console.firebase.google.com/)
2. Vá para **Authentication** → **Users**
3. Deve aparecer um usuário anônimo

## 🔍 Debug

### Se ainda houver erro de permissão:

1. **Verificar Regras do Firestore**:
   ```javascript
   // Regras devem estar assim:
   match /{document=**} {
     allow read, write: if request.auth != null;
   }
   ```

2. **Verificar Autenticação Anônima**:
   - Firebase Console → Authentication → Sign-in method
   - **Anônimo** deve estar **Habilitado**

3. **Testar Login Manual**:
   ```javascript
   // No console do navegador:
   import { signInAnonymously, auth } from './src/lib/firebase';
   
   signInAnonymously(auth)
     .then(user => console.log('Login OK:', user))
     .catch(err => console.error('Login ERRO:', err));
   ```

## 📋 Checklist

- [ ] Regras do Firestore configuradas
- [ ] Autenticação anônima habilitada
- [ ] `ensureAuth()` sendo chamado antes de cada operação
- [ ] Usuário anônimo aparecendo no Firebase Console
- [ ] Sem erros de permissão no console do navegador

## 🎯 Resultado Esperado

Após implementar essas correções:
- ✅ **Sem erros de `permission-denied`**
- ✅ **Usuário anônimo criado automaticamente**
- ✅ **Operações do Firestore funcionando**
- ✅ **Importação de clientes funcionando**
