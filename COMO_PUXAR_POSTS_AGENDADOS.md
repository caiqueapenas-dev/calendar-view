# 📅 Como Puxar Posts Agendados

## 🎯 **Para puxar posts agendados, você precisa:**

### 1. **Criar posts agendados primeiro**
- Acesse `/admin` (painel administrativo)
- Clique em "Agendar Post" 
- Preencha os dados:
  - **Página**: Selecione a Clínica Gama
  - **Mídia**: URL da imagem/vídeo
  - **Legenda**: Texto do post
  - **Data/Hora**: Quando publicar
- Clique em "Agendar"

### 2. **Os posts agendados aparecem automaticamente**
- **Dashboard Admin** (`/admin`): Todos os posts agendados
- **Dashboard Cliente** (`/client/dashboard`): Posts do cliente específico

## 🔧 **Como funciona o sistema:**

### **Posts Agendados** (Firestore)
- ✅ **Salvos no banco**: Firestore Database
- ✅ **Status**: `scheduled`, `pending`, `failed`
- ✅ **Busca**: Query direta no Firestore
- ✅ **Tempo real**: Atualiza automaticamente

### **Posts Publicados** (Instagram API)
- ✅ **Salvos no Instagram**: Já publicados
- ✅ **Status**: `published`
- ✅ **Busca**: Instagram Graph API
- ✅ **Token**: Usa o token da página específica

## 🧪 **Para testar:**

### **1. Criar um post agendado:**
1. Acesse `http://localhost:3000/admin`
2. Clique em "Agendar Post"
3. Preencha os dados
4. Clique em "Agendar"

### **2. Verificar no dashboard:**
1. Acesse `http://localhost:3000/client/login`
2. Digite `401347113060769`
3. Clique em "Entrar"
4. Veja os posts agendados

### **3. Verificar no admin:**
1. Acesse `http://localhost:3000/admin`
2. Veja todos os posts agendados

## 🔍 **Debug:**

### **Verificar se há posts agendados:**
```javascript
// No console do navegador
console.log('Posts agendados:', localStorage.getItem('scheduledPosts'));
```

### **Verificar Firestore:**
1. Acesse [Console Firebase](https://console.firebase.google.com/)
2. Vá para Firestore Database → Dados
3. Verifique a coleção `scheduled_posts`

### **Verificar logs:**
- **Console**: Procure por "Posts agendados encontrados"
- **Network**: Verifique as chamadas para Firestore

## 📊 **Estrutura dos dados:**

### **Post Agendado:**
```typescript
{
  id: string,
  pageId: string,
  pageName: string,
  mediaUrl: string,
  caption: string,
  scheduledAt: Date,
  createdAt: Date,
  status: 'scheduled' | 'pending' | 'failed',
  clientId: string
}
```

### **Post Publicado:**
```typescript
{
  id: string,
  pageId: string,
  mediaUrl: string,
  caption: string,
  scheduledAt: Date,
  status: 'published',
  permalink: string,
  mediaType: string
}
```

## 🎯 **Resultado esperado:**

Após criar posts agendados:
- ✅ **Posts aparecem** no dashboard admin
- ✅ **Posts aparecem** no dashboard cliente
- ✅ **Atualização em tempo real** quando há mudanças
- ✅ **Status correto** para cada post

## 🆘 **Se não estiver funcionando:**

1. **Verifique** se o post foi criado no Firestore
2. **Confirme** se o cliente está logado corretamente
3. **Teste** a página `/admin/test-clients`
4. **Verifique** os logs no console
