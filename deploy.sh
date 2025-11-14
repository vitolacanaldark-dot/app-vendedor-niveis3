#!/bin/bash

echo "🚀 Preparando deploy do App Vendedor em Níveis..."

# Verificar se está na branch main
current_branch=$(git branch --show-current)
if [ "$current_branch" != "main" ]; then
    echo "⚠️  Você não está na branch main. Mude para main antes de fazer deploy."
    exit 1
fi

# Verificar se há mudanças não commitadas
if [ -n "$(git status --porcelain)" ]; then
    echo "⚠️  Existem mudanças não commitadas. Faça commit antes de continuar."
    exit 1
fi

# Instalar dependências
echo "📦 Instalando dependências..."
npm install

# Rodar lint
echo "🔍 Verificando código com ESLint..."
npm run lint
if [ $? -ne 0 ]; then
    echo "❌ Erros de lint encontrados. Corrija antes de fazer deploy."
    exit 1
fi

# Build do projeto
echo "🏗️  Buildando projeto..."
npm run build
if [ $? -ne 0 ]; then
    echo "❌ Erro no build. Verifique os erros acima."
    exit 1
fi

echo "✅ Build concluído com sucesso!"
echo ""
echo "📋 Próximos passos:"
echo "1. Configure as variáveis de ambiente na Vercel"
echo "2. Faça o deploy pela Vercel CLI ou painel"
echo "3. Teste a aplicação em produção"
echo ""
echo "🔗 Variáveis de ambiente necessárias:"
echo "- DATABASE_URL"
echo "- JWT_SECRET"
echo "- NEXT_PUBLIC_APP_URL"
echo ""
echo "🎉 Projeto pronto para deploy!"