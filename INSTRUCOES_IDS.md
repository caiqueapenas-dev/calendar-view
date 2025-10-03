# 📋 Instruções para IDs de Clientes

## 🎯 Como Funciona

O sistema agora usa os **IDs das páginas do Instagram** como IDs de cliente. Isso significa que:

- ✅ **Clínica Gama** tem ID: `401347113060769`
- ✅ **Panther Blazz** tem ID: `839433682576086`
- ✅ **Ice Savor** tem ID: `778543002001668`
- ✅ E assim por diante...

## 🚀 Como Usar

### 1. Importar Clientes

1. Acesse `/admin/import-clients`
2. Clique em **"Importar Todas"** para importar todas as páginas da sua lista
3. Ou clique em **"Buscar via API"** para buscar via Instagram Graph API

### 2. IDs Disponíveis

Baseado na sua lista de páginas, estes são os IDs que podem ser usados para login:

| Nome da Página | ID do Cliente |
|----------------|---------------|
| Clínica Gama - Ribeira do Pombal | `401347113060769` |
| Panther Blazz | `839433682576086` |
| Ice Savor | `778543002001668` |
| Clínica Otto+ | `768337943019641` |
| Pagina de teste | `704589799407686` |
| Shopping da Criança | `524393897434613` |
| Farmácia Megafarma Multmais | `623328377520302` |
| Clean Saúde Rio Real | `511600935380953` |
| Centro Médico Bressan Bonfim | `301561133034232` |
| Dr. Bressan Bonfim | `140860502443681` |
| Carlos Henrique Silva | `102986028799656` |
| Clean Saúde Esplanada | `338921743423931` |

### 3. Testar Login do Cliente

1. Acesse `/client`
2. Digite um dos IDs acima (ex: `401347113060769`)
3. Clique em "Entrar"
4. Visualize os posts agendados para essa página

### 4. Agendar Posts

1. Acesse `/admin`
2. Clique em "Agendar Novo Post"
3. Selecione a página desejada
4. O post será automaticamente associado ao cliente correspondente

## 🔧 Configuração

### Firebase
1. Configure o Firebase seguindo `FIREBASE_SETUP.md`
2. Atualize as credenciais em `src/lib/firebase.ts`

### Instagram API
1. Atualize o token em `src/lib/instagram.ts`
2. Use o token principal para buscar páginas

## 📱 Fluxo Completo

1. **Admin importa clientes** → Páginas viram clientes automaticamente
2. **Admin agenda posts** → Posts são associados aos clientes
3. **Cliente faz login** → Usa o ID da página para acessar
4. **Cliente visualiza posts** → Vê apenas os posts da sua página

## 🎉 Vantagens

- ✅ **Simplicidade**: ID da página = ID do cliente
- ✅ **Automação**: Importação em massa
- ✅ **Organização**: Cada página tem seus próprios posts
- ✅ **Segurança**: Clientes só veem seus próprios posts

## 🆘 Suporte

Se precisar de ajuda:
1. Verifique se o Firebase está configurado
2. Confirme se o token do Instagram está correto
3. Teste com a Clínica Gama primeiro (ID: `401347113060769`)
