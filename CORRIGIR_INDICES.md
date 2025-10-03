# 🔧 Corrigir Erro de Índices do Firestore

## ❌ Erro Atual
```
d4ddf/firestore/indexes?create_composite=...
```

## ✅ Solução

### 1. **Criar Índices no Firebase Console**

1. **Acesse** [Console Firebase](https://console.firebase.google.com/)
2. **Selecione** seu projeto: `instagram-calendar-d4ddf`
3. **Vá para** Firestore Database → **Índices**
4. **Clique em** "Criar Índice"

### 2. **Índice para `scheduled_posts`**

**Configuração:**
- **Coleção:** `scheduled_posts`
- **Campos:**
  - `clientId` (Ascendente)
  - `scheduledAt` (Ascendente)
- **Tipo:** Composto

### 3. **Índice para `clients`**

**Configuração:**
- **Coleção:** `clients`
- **Campos:**
  - `id` (Ascendente)
- **Tipo:** Simples

## 🚀 Alternativa Rápida

### **Remover Filtros Temporariamente**

Se você quiser testar rapidamente, pode remover os filtros que causam o problema:

1. **Edite** `src/lib/firestore.ts`
2. **Comente** as linhas com `where` e `orderBy`:

```typescript
// Versão simplificada para teste
export function listenToScheduledPosts(
  callback: (posts: (ScheduledPost & { id: string })[]) => void,
  clientId?: string
) {
  let unsubscribe: (() => void) | null = null;

  ensureAuth().then(() => {
    // Versão simplificada - sem filtros
    const q = query(collection(db, 'scheduled_posts'));
    
    unsubscribe = onSnapshot(q, (snapshot) => {
      const posts: (ScheduledPost & { id: string })[] = [];
      snapshot.forEach((doc) => {
        const data = doc.data();
        posts.push({
          id: doc.id,
          ...data,
          scheduledAt: data.scheduledAt.toDate(),
          createdAt: data.createdAt.toDate()
        } as ScheduledPost & { id: string });
      });
      
      // Filtrar no cliente se necessário
      const filteredPosts = clientId 
        ? posts.filter(post => post.clientId === clientId)
        : posts;
        
      callback(filteredPosts);
    });
  }).catch((error) => {
    console.error('Erro de autenticação:', error);
    callback([]);
  });

  return () => {
    if (unsubscribe) {
      unsubscribe();
    }
  };
}
```

## 📋 Checklist

- [ ] Índices criados no Firebase Console
- [ ] Ou filtros removidos temporariamente
- [ ] Aplicação funcionando sem erros
- [ ] Listeners funcionando corretamente

## 🎯 Resultado Esperado

Após criar os índices ou remover os filtros:
- ✅ **Sem erros de índices**
- ✅ **Listeners funcionando**
- ✅ **Posts carregando corretamente**
- ✅ **Dashboard funcionando**

## 🆘 Se ainda não funcionar

1. **Verifique** se os índices foram criados corretamente
2. **Aguarde** alguns minutos para os índices serem processados
3. **Teste** a versão simplificada sem filtros
4. **Verifique** o console para outros erros
