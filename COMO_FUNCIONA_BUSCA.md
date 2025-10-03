# 🔍 Como Funciona a Busca de Posts

## 📊 Fontes de Dados

### 1. **Posts Agendados** (Firestore)
- **Fonte**: Banco de dados interno (Firestore)
- **Quando**: Posts que foram agendados mas ainda não publicados
- **Status**: `scheduled`, `pending`, `failed`
- **Busca**: Query direta no Firestore

### 2. **Posts Publicados** (Instagram API)
- **Fonte**: Instagram Graph API
- **Quando**: Posts que já foram publicados no Instagram
- **Status**: `published`
- **Busca**: API do Instagram usando token da página

## 🔑 Tokens Utilizados

### **Token da Página** (Recomendado)
```typescript
// Usa o accessToken específico da página
const response = await fetch(
  `https://graph.facebook.com/v23.0/${pageId}/media?access_token=${pageAccessToken}`
);
```

**Vantagens:**
- ✅ Mais seguro
- ✅ Permissões específicas da página
- ✅ Melhor performance
- ✅ Menos rate limiting

### **Token Geral** (Alternativa)
```typescript
// Usa o token geral do app
const response = await fetch(
  `https://graph.facebook.com/v23.0/${pageId}/media?access_token=${appAccessToken}`
);
```

**Desvantagens:**
- ❌ Menos seguro
- ❌ Rate limiting mais restritivo
- ❌ Pode ter limitações de permissão

## 🎯 Como Está Configurado

### **Atualmente:**
- ✅ **Posts Agendados**: Busca no Firestore
- ✅ **Posts Publicados**: Busca via Instagram API
- ✅ **Token**: Usa o `accessToken` específico da página
- ✅ **Combinação**: Posts agendados + posts publicados

### **Fluxo de Busca:**
1. **Busca posts agendados** no Firestore
2. **Filtra por cliente** se necessário
3. **Busca posts publicados** via Instagram API
4. **Combina** os dois resultados
5. **Ordena** por data
6. **Retorna** lista completa

## 🔧 Configuração dos Tokens

### **No arquivo `import-clinica-gama.ts`:**
```typescript
const CLINICA_GAMA_DATA = {
  pageId: '401347113060769',
  pageName: 'Clínica Gama - Ribeira do Pombal',
  accessToken: 'EAASCiZBZBPmPgBPlVIZCIrzWZAZAmNJVvugfKR6doN5Eu9ZCOHfBxfZBQmj1fs7gRmgu1AOqdF3gmW95fObmSC8ESClLKcEPn2Pxu0drOZCPDHEoHEqF5IAj0uhTaoxjKKUg1b8VRqlFtOX6SO7yJkgtvbzHZAl5XztsC4TjZABC8IWORTy596ZBQCjykFRiAU9qDlzZBdu06qwwZBA2LbazQIYFZC5iGZCimvtgrsRa5ZCmJ43UBB2QHILvCHgEi4jJQuPW'
};
```

### **No banco de dados:**
```typescript
// Cliente salvo com accessToken
{
  id: '401347113060769',
  name: 'Clínica Gama - Ribeira do Pombal',
  instagramPages: ['401347113060769'],
  accessToken: 'EAASCiZBZBPmPgBPlVIZCIrzWZAZAmNJVvugfKR6doN5Eu9ZCOHfBxfZBQmj1fs7gRmgu1AOqdF3gmW95fObmSC8ESClLKcEPn2Pxu0drOZCPDHEoHEqF5IAj0uhTaoxjKKUg1b8VRqlFtOX6SO7yJkgtvbzHZAl5XztsC4TjZABC8IWORTy596ZBQCjykFRiAU9qDlzZBdu06qwwZBA2LbazQIYFZC5iGZCimvtgrsRa5ZCmJ43UBB2QHILvCHgEi4jJQuPW'
}
```

## 🧪 Testar a Busca

### **1. Verificar Token:**
```javascript
// No console do navegador
console.log('Token da Clínica Gama:', localStorage.getItem('clientAccessToken'));
```

### **2. Testar API Diretamente:**
```javascript
// Testar busca de posts
fetch('https://graph.facebook.com/v23.0/401347113060769/media?fields=id,media_type,media_url,caption,timestamp&access_token=SEU_TOKEN')
  .then(response => response.json())
  .then(data => console.log('Posts encontrados:', data));
```

### **3. Verificar Logs:**
- **Console**: Procure por "Buscando posts publicados..."
- **Network**: Verifique as chamadas para a API do Instagram

## 🎯 Resultado Esperado

Após implementar:
- ✅ **Posts agendados** aparecem (do Firestore)
- ✅ **Posts publicados** aparecem (do Instagram)
- ✅ **Lista completa** ordenada por data
- ✅ **Status correto** para cada post

## 🆘 Se não estiver funcionando

1. **Verifique o token** da página
2. **Teste a API** diretamente
3. **Verifique as permissões** do token
4. **Confirme** se a página tem posts publicados
