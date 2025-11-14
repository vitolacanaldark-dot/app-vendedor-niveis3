# App Vendedor em Níveis - Documentação

## 📋 Visão Geral

O **App Vendedor em Níveis** é uma PWA (Progressive Web App) completa e funcional desenvolvida para transformar iniciantes em vendedores digitais através de uma jornada gamificada com níveis progressivos, missões desafiadoras e aprendizado prático.

### 🎯 Objetivo Principal

Transformar iniciantes em vendedores digitais de sucesso através de:
- Aprendizado estruturado em níveis
- Gamificação com pontos e conquistas
- Conteúdo prático e aplicável
- Acompanhamento de progresso
- Tarefas diárias para manter consistência

## 🛠️ Stack Tecnológico

### Frontend
- **Next.js 15** com App Router
- **TypeScript 5** para tipagem segura
- **Tailwind CSS 4** para estilização
- **shadcn/ui** para componentes UI
- **Framer Motion** para animações
- **Lucide React** para ícones

### Backend
- **Next.js API Routes** para backend
- **Prisma ORM** com SQLite
- **JWT** para autenticação
- **bcryptjs** para hash de senhas

### PWA
- **Service Worker** para funcionalidade offline
- **Manifest.json** para instalação
- **Design responsivo** para mobile-first

## 🏗️ Estrutura do Projeto

```
src/
├── app/                    # Páginas do Next.js
│   ├── api/               # APIs do backend
│   │   ├── auth/          # Autenticação
│   │   ├── levels/        # Gestão de níveis
│   │   ├── tasks/         # Gestão de tarefas
│   │   ├── user/          # Gestão de usuários
│   │   └── questionnaire/ # Questionário inicial
│   ├── dashboard/         # Dashboard principal
│   ├── login/            # Página de login
│   ├── cadastro/         # Página de cadastro
│   ├── questionario/     # Questionário inicial
│   ├── niveis/           # Lista de níveis
│   ├── perfil/           # Perfil do usuário
│   └── page.tsx          # Homepage
├── components/            # Componentes React
│   └── ui/               # Componentes shadcn/ui
├── lib/                  # Utilitários
│   └── db.ts            # Configuração do Prisma
└── styles/               # Estilos globais
```

## 🚀 Como Rodar o Projeto

### Pré-requisitos
- Node.js 18+ 
- npm ou yarn

### Passos

1. **Instalar dependências**
```bash
npm install
```

2. **Configurar variáveis de ambiente**
```bash
# Criar arquivo .env
DATABASE_URL="file:./dev.db"
JWT_SECRET="sua-chave-secreta-aqui"
NEXT_PUBLIC_APP_URL="http://localhost:3000"
```

3. **Configurar banco de dados**
```bash
# Gerar client Prisma
npm run db:generate

# Fazer push do schema
npm run db:push

# Popular dados iniciais
npx tsx seed-database.ts
```

4. **Iniciar desenvolvimento**
```bash
npm run dev
```

5. **Acessar aplicação**
- Abra `http://localhost:3000` no navegador

## 📱 Funcionalidades Principais

### 1. Autenticação
- ✅ Login e cadastro de usuários
- ✅ JWT tokens para sessão
- ✅ Proteção de rotas
- ✅ Logout seguro

### 2. Questionário Inicial
- ✅ Avaliação do nível de conhecimento
- ✅ Definição de metas financeiras
- ✅ Identificação de dificuldades
- ✅ Personalização do conteúdo

### 3. Sistema de Níveis
- ✅ 5 níveis progressivos
- ✅ Desbloqueio sequencial
- ✅ Lições teóricas e práticas
- ✅ Tarefas avaliativas
- ✅ Progresso visual

### 4. Dashboard Principal
- ✅ Estatísticas do usuário
- ✅ Progresso atual
- ✅ Tarefas diárias
- ✅ Próximos níveis
- ✅ Histórico de atividades

### 5. Gamificação
- ✅ Sistema de pontos
- ✅ Conquistas e badges
- ✅ Sequência diária
- ✅ Classificação por nível

### 6. Perfil do Usuário
- ✅ Informações pessoais
- ✅ Metas profissionais
- ✅ Estatísticas individuais
- ✅ Conquistas obtidas

## 🎨 Design e UX

### Cores e Tema
- **Fundo**: Preto (#0a0a0a)
- **Texto Principal**: Branco
- **Destaques**: Gradiente roxo (#8b5cf6 → #a855f7)
- **Cards**: Cinza escuro (#1a1a1a)

### Responsividade
- Mobile-first design
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interfaces
- Navegação otimizada para mobile

### Animações
- Transições suaves (0.3s)
- Hover states interativos
- Loading states
- Micro-interactions

## 🔧 Configuração para Deploy

### Vercel
1. Conectar repositório no Vercel
2. Configurar variáveis de ambiente
3. Build command: `npm run build`
4. Output directory: `.next`
5. Install command: `npm install`

### Variáveis de Ambiente Necessárias
```
DATABASE_URL=string_de_conexao_do_banco
JWT_SECRET=chave_secreta_forte
NEXT_PUBLIC_APP_URL=url_da_aplicacao
```

## 📊 Banco de Dados

### Schema Principal
- **Users**: Informações dos usuários
- **Levels**: Níveis de aprendizado
- **Lessons**: Lições de cada nível
- **Tasks**: Tarefas práticas
- **Achievements**: Conquistas disponíveis
- **UserProgress**: Progresso individual
- **ActivityHistory**: Histórico de atividades

### Relacionamentos
- User → UserProfile (1:1)
- User → UserQuestionnaire (1:1)
- User → LevelProgress (1:N)
- Level → Lessons (1:N)
- Level → Tasks (1:N)

## 🔐 Segurança

### Autenticação
- JWT tokens com expiração
- Senhas hasheadas com bcrypt
- Proteção contra CSRF
- Validação de inputs

### API Security
- Rate limiting
- Validação de token
- Sanitização de dados
- Error handling seguro

## 🌐 PWA Features

### Instalação
- Manifest.json configurado
- Service Worker funcional
- Ícones em múltiplos tamanhos
- Splash screens

### Funcionalidades Offline
- Cache estratégico
- Sync quando online
- Indicador de conexão
- Fallback pages

## 📈 Performance

### Otimizações
- Code splitting por rota
- Lazy loading de componentes
- Imagens otimizadas
- Bundle analysis

### Métricas
- First Contentful Paint < 1.5s
- Largest Contentful Paint < 2.5s
- Cumulative Layout Shift < 0.1
- First Input Delay < 100ms

## 🧪 Testes (Opcional)

### Testes Unitários
```bash
npm run test
```

### Testes E2E
```bash
npm run test:e2e
```

### Lint
```bash
npm run lint
```

## 📝 Melhorias Futuras

### Short Term
- [ ] Notificações push
- [ ] Modo escuro/claro
- [ ] Exportar progresso
- [ ] Integração com redes sociais

### Long Term
- [ ] Sistema de afiliados
- [ ] Marketplace interno
- [ ] AI-powered recommendations
- [ ] Comunidade integrada

## 🤝 Contribuição

1. Fork o projeto
2. Criar branch para feature
3. Commit com mudanças
4. Push para branch
5. Abrir Pull Request

## 📄 Licença

MIT License - ver arquivo LICENSE para detalhes

## 📞 Suporte

Para dúvidas e suporte:
- Email: suporte@vendedorniveis.com
- Discord: [link do servidor]
- Documentação: [link da docs]

---

## 🎉 Conclusão

Este projeto representa uma solução completa e profissional para educação em vendas digitais, combinando as melhores práticas de desenvolvimento web moderno com uma experiência de usuário excepcional. A arquitetura escalável e o código bem organizado permitem fácil manutenção e expansão futura.

O PWA está pronto para deploy imediato na Vercel e oferece todas as funcionalidades necessárias para uma plataforma de aprendizado gamificada de sucesso.