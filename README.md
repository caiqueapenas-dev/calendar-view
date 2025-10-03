# 📅 Instagram Calendar Dashboard

Dashboard completo para agendamento e visualização de posts do Instagram com interface moderna e funcionalidades avançadas.

## 🚀 Funcionalidades

### Para Administradores
- ✅ Agendamento de posts com mídia e legendas
- ✅ Integração com Instagram Graph API
- ✅ Visualização em grade e calendário
- ✅ Gerenciamento de clientes
- ✅ Estatísticas de posts (agendados/publicados)
- ✅ Interface responsiva e moderna

### Para Clientes
- ✅ Login por ID único
- ✅ Visualização de posts agendados e publicados
- ✅ Visualização em calendário mensal
- ✅ Filtros por data e status
- ✅ Interface amigável e intuitiva

## 🛠️ Tecnologias

- **Frontend**: Next.js 14, TypeScript, Tailwind CSS
- **Backend**: Firebase Firestore
- **Autenticação**: Firebase Auth (Anônima)
- **API**: Instagram Graph API
- **Ícones**: Lucide React
- **Datas**: date-fns

## 📦 Instalação

1. **Clone o repositório**
```bash
git clone <url-do-repositorio>
cd calendario
```

2. **Instale as dependências**
```bash
npm install
```

3. **Configure o Firebase**
   - Siga as instruções em `FIREBASE_SETUP.md`
   - Atualize as configurações em `src/lib/firebase.ts`

4. **Configure o Instagram API**
   - Atualize o token de acesso em `src/lib/instagram.ts`
   - Configure as permissões necessárias

5. **Execute o projeto**
```bash
npm run dev
```

6. **Acesse a aplicação**
   - Abra `http://localhost:3000` no navegador

## 🔧 Configuração

### Instagram Graph API

1. Acesse o [Facebook Developers](https://developers.facebook.com/)
2. Crie um aplicativo
3. Configure as permissões necessárias:
   - `publish_video`
   - `pages_show_list`
   - `business_management`
   - `instagram_basic`
   - `instagram_content_publish`
   - `pages_read_engagement`
   - `pages_manage_posts`

4. Gere um token de acesso de longa duração
5. Atualize o token em `src/lib/instagram.ts`

### Firebase

Siga as instruções detalhadas em `FIREBASE_SETUP.md`

## 📱 Como Usar

### 1. Configuração Inicial (Admin)

1. Acesse `/admin/clients`
2. Crie um cliente com o nome desejado
3. Copie o ID gerado
4. Compartilhe o ID com o cliente

### 2. Agendamento de Posts (Admin)

1. Acesse `/admin`
2. Clique em "Agendar Novo Post"
3. Preencha os dados:
   - Selecione a página do Instagram
   - Adicione a URL da mídia
   - Escreva a legenda
   - Defina data e hora
4. Salve o agendamento

### 3. Visualização do Cliente

1. Acesse `/client`
2. Digite o ID do cliente
3. Visualize os posts agendados e publicados
4. Use os filtros e visualizações disponíveis

## 🎨 Interface

### Tema Escuro
- Design moderno com tema escuro
- Cores contrastantes para melhor legibilidade
- Animações suaves e transições

### Responsivo
- Funciona em desktop, tablet e mobile
- Layout adaptativo
- Navegação otimizada para touch

### Componentes
- Cards de posts com preview de mídia
- Calendário interativo
- Modais para formulários
- Filtros e controles intuitivos

## 🔒 Segurança

- Autenticação anônima do Firebase
- IDs únicos para cada cliente
- Dados isolados por cliente
- Validação de formulários

## 📊 Estrutura do Projeto

```
src/
├── app/
│   ├── admin/
│   │   ├── page.tsx          # Dashboard admin
│   │   └── clients/
│   │       └── page.tsx      # Gerenciar clientes
│   ├── client/
│   │   ├── page.tsx          # Página inicial cliente
│   │   ├── login/
│   │   │   └── page.tsx      # Login cliente
│   │   └── dashboard/
│   │       └── page.tsx      # Dashboard cliente
│   ├── layout.tsx            # Layout principal
│   └── page.tsx              # Página inicial
├── components/
│   ├── Layout.tsx            # Componente de layout
│   ├── ScheduleModal.tsx     # Modal de agendamento
│   ├── PostCard.tsx          # Card de post
│   └── CalendarView.tsx      # Visualização calendário
├── lib/
│   ├── firebase.ts           # Configuração Firebase
│   ├── firestore.ts          # Serviços Firestore
│   ├── instagram.ts          # API Instagram
│   └── client-generator.ts   # Gerador de IDs
└── types/
    └── index.ts              # Tipos TypeScript
```

## 🚀 Deploy

### Vercel (Recomendado)

1. Conecte o repositório ao Vercel
2. Configure as variáveis de ambiente
3. Deploy automático

### Outras plataformas

O projeto é compatível com qualquer plataforma que suporte Next.js:
- Netlify
- Railway
- Heroku
- AWS Amplify

## 🤝 Contribuição

1. Fork o projeto
2. Crie uma branch para sua feature
3. Commit suas mudanças
4. Push para a branch
5. Abra um Pull Request

## 📝 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 🆘 Suporte

Para dúvidas ou problemas:
1. Verifique a documentação
2. Abra uma issue no GitHub
3. Entre em contato com o desenvolvedor

---

Desenvolvido com ❤️ para facilitar o gerenciamento de conteúdo no Instagram