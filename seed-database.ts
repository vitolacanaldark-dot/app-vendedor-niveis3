import { db } from './src/lib/db'

async function seedDatabase() {
  try {
    console.log('🌱 Iniciando seed do banco de dados...')

    // Criar níveis
    const levels = [
      {
        number: 1,
        title: 'Iniciante em Vendas Digitais',
        description: 'Aprenda os fundamentos básicos de vendas online e marketing digital',
        requiredPoints: 0,
        color: '#8b5cf6',
        order: 0
      },
      {
        number: 2,
        title: 'Copywriting Essencial',
        description: 'Domine a arte de escrever textos que vendem',
        requiredPoints: 100,
        color: '#a855f7',
        order: 1
      },
      {
        number: 3,
        title: 'Tráfego e Atração',
        description: 'Aprenda a atrair clientes qualificados para suas ofertas',
        requiredPoints: 250,
        color: '#c084fc',
        order: 2
      },
      {
        number: 4,
        title: 'Vendas em Alto Nível',
        description: 'Técnicas avançadas para maximizar suas conversões',
        requiredPoints: 500,
        color: '#d8b4fe',
        order: 3
      },
      {
        number: 5,
        title: 'Escala e Automação',
        description: 'Construa um sistema de vendas que trabalhe para você',
        requiredPoints: 1000,
        color: '#e9d5ff',
        order: 4
      }
    ]

    console.log('📚 Criando níveis...')
    for (const levelData of levels) {
      await db.level.upsert({
        where: { number: levelData.number },
        update: levelData,
        create: levelData
      })
    }

    // Criar lições para o nível 1
    const level1 = await db.level.findUnique({ where: { number: 1 } })
    if (level1) {
      const lessons = [
        {
          levelId: level1.id,
          title: 'O que são Vendas Digitais?',
          content: `
# O que são Vendas Digitais?

Vendas digitais são o processo de comercializar produtos ou serviços através de canais online. Isso inclui redes sociais, sites, e-mail marketing, entre outras plataformas digitais.

## Por que vendas digitais são importantes?

1. **Alcance Global**: Você pode vender para qualquer pessoa em qualquer lugar do mundo
2. **Custo Baixo**: Comparado com vendas físicas, o investimento inicial é muito menor
3. **Mensuração**: Tudo pode ser medido e otimizado
4. **Automação**: É possível criar sistemas que vendem 24/7

## Tipos de Vendas Digitais

- **E-commerce**: Venda de produtos físicos online
- **Produtos Digitais**: Cursos, e-books, softwares
- **Serviços Online**: Consultoria, coaching, freelancing
- **Marketing de Afiliados**: Vendendo produtos de outros

## Principais Plataformas

- Redes Sociais (Instagram, Facebook, TikTok)
- Sites e Blogs
- E-mail Marketing
- Marketplaces (Amazon, Mercado Livre)
          `,
          order: 0,
          isRequired: true
        },
        {
          levelId: level1.id,
          title: 'Mentalidade de Vendedor',
          content: `
# Mentalidade de Vendedor Digital

Para ter sucesso em vendas digitais, você precisa desenvolver a mentalidade certa.

## Características Essenciais

### 1. Resiliência
Você vai ouvir muitos "nãos". É normal! Cada não te aproxima de um sim.

### 2. Aprendizado Contínuo
O mercado digital muda rapidamente. Esteja sempre aprendendo.

### 3. Foco no Cliente
Entenda profundamente as dores e desejos do seu cliente.

### 4. Paciência
Resultados não aparecem da noite para o dia. Seja consistente.

## Erros Comuns de Mentalidade

- **Perfeccionismo**: "Lançar só quando estiver perfeito"
- **Medo de Vender**: Achar que vender é algo ruim
- **Comparação**: Comparar seu início com o meio de outros

## Como Desenvolver a Mentalidade Certa

1. **Leia livros** sobre vendas e marketing
2. **Siga especialistas** da área
3. **Pratique todos os dias**
4. **Celebre pequenas vitórias**

Lembre-se: todo vendedor de sucesso foi um dia um iniciante!
          `,
          order: 1,
          isRequired: true
        },
        {
          levelId: level1.id,
          title: 'Primeiros Passos Práticos',
          content: `
# Primeiros Passos Práticos

Agora é hora de colocar a mão na massa!

## Passo 1: Defina seu Nicho

Um nicho é um segmento específico de mercado. Exemplos:
- Vendas digitais para coaches
- Marketing para dentistas
- E-commerce de moda plus size

## Passo 2: Conheça seu Cliente Ideal

Crie um avatar detalhado:
- Idade, gênero, localização
- Dores e desejos
- Onde consome conteúdo
- Quanto pode gastar

## Passo 3: Escolha sua Plataforma

Comece com uma plataforma:
- **Instagram**: Visual e para público jovem
- **Facebook**: Amplo alcance, bom para B2B
- **YouTube**: Conteúdo em vídeo, ótimo para educação
- **Blog**: SEO, conteúdo perene

## Passo 4: Crie seu Primeiro Conteúdo

- Produza valor antes de vender
- Seja autêntico
- Mantenha consistência
- Interaja com seu público

## Passo 5: Faça sua Primeira Venda

Não tenha medo! Sua primeira venda é a mais importante.

## Exercício Prático

1. Escolha um nicho que você domina
2. Crie um perfil em uma rede social
3. Publique 10 posts de valor
4. Faça sua primeira oferta

Lembre-se: feito é melhor que perfeito!
          `,
          order: 2,
          isRequired: true
        }
      ]

      console.log('📖 Criando lições do nível 1...')
      for (const lessonData of lessons) {
        await db.lesson.upsert({
          where: {
            id: `${level1.id}-lesson-${lessonData.order}`
          },
          update: lessonData,
          create: {
            ...lessonData,
            id: `${level1.id}-lesson-${lessonData.order}`
          }
        })
      }

      // Criar tarefas para o nível 1
      const tasks = [
        {
          levelId: level1.id,
          title: 'Assistir à aula introdutória',
          description: 'Assista ao vídeo de introdução sobre vendas digitais',
          type: 'video',
          content: 'Assista ao vídeo completo e anote os principais pontos',
          requiredTime: 15,
          points: 10,
          order: 0,
          isRequired: true
        },
        {
          levelId: level1.id,
          title: 'Definir seu nicho',
          description: 'Escreva em um caderno qual nicho você quer atuar e por quê',
          type: 'exercise',
          content: 'Responda: 1) Qual área você mais domina? 2) Qual problema você gosta de resolver? 3) Quem você quer ajudar?',
          requiredTime: 30,
          points: 15,
          order: 1,
          isRequired: true
        },
        {
          levelId: level1.id,
          title: 'Criar perfil em rede social',
          description: 'Crie ou otimize seu perfil na rede social escolhida',
          type: 'practice',
          content: 'Faça: bio clara, foto de perfil profissional, link para contato',
          requiredTime: 45,
          points: 20,
          order: 2,
          isRequired: true
        },
        {
          levelId: level1.id,
          title: 'Publicar primeiro conteúdo',
          description: 'Publique seu primeiro post de valor',
          type: 'practice',
          content: 'Crie um post que ajude alguém no seu nicho. Não precisa vender, apenas ajudar.',
          requiredTime: 60,
          points: 25,
          order: 3,
          isRequired: true
        }
      ]

      console.log('✅ Criando tarefas do nível 1...')
      for (const taskData of tasks) {
        await db.task.upsert({
          where: {
            id: `${level1.id}-task-${taskData.order}`
          },
          update: taskData,
          create: {
            ...taskData,
            id: `${level1.id}-task-${taskData.order}`
          }
        })
      }
    }

    // Criar conquistas
    const achievements = [
      {
        title: 'Primeiros Passos',
        description: 'Complete o primeiro nível',
        icon: '🎯',
        points: 50,
        type: 'level',
        condition: JSON.stringify({ level: 1 })
      },
      {
        title: 'Escritor Iniciante',
        description: 'Complete 5 tarefas',
        icon: '✍️',
        points: 25,
        type: 'points',
        condition: JSON.stringify({ tasks: 5 })
      },
      {
        title: 'Dedicado',
        description: 'Mantenha uma sequência de 7 dias',
        icon: '🔥',
        points: 35,
        type: 'streak',
        condition: JSON.stringify({ streak: 7 })
      },
      {
        title: 'Acumulador',
        description: 'Atinja 100 pontos',
        icon: '💎',
        points: 20,
        type: 'points',
        condition: JSON.stringify({ points: 100 })
      },
      {
        title: 'Vendedor Digital',
        description: 'Complete o nível 2',
        icon: '🚀',
        points: 100,
        type: 'level',
        condition: JSON.stringify({ level: 2 })
      }
    ]

    console.log('🏆 Criando conquistas...')
    for (const achievementData of achievements) {
      const existing = await db.achievement.findFirst({
        where: { title: achievementData.title }
      })
      
      if (!existing) {
        await db.achievement.create({
          data: achievementData
        })
      }
    }

    console.log('✅ Seed do banco de dados concluído com sucesso!')

  } catch (error) {
    console.error('❌ Erro no seed do banco:', error)
    process.exit(1)
  } finally {
    await db.$disconnect()
  }
}

seedDatabase()