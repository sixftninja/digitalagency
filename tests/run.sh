#!/bin/bash
set -e

echo "🧪 MDA Test Suite"
echo "================="
echo ""

# Check we're in the right directory
if [ ! -f "package.json" ]; then
  echo "❌ Error: Run this from /Users/anand/Desktop/MDA/product"
  exit 1
fi

# Check server is running
echo "Checking dev server at http://localhost:3000..."
if ! curl -s http://localhost:3000/api/projects > /dev/null 2>&1; then
  echo "❌ Dev server not running. Start it with: npm run dev"
  exit 1
fi
echo "✅ Dev server is running"
echo ""

# Step 1: Seed the database
echo "📦 Seeding Byke project..."
npx ts-node --project tests/tsconfig-tests.json tests/seed-byke.ts
echo ""

# Step 2: Run agent flow tests
echo "🤖 Running agent flow tests..."
echo "Note: Claude API calls may take 30-90 seconds each."
echo ""
npx ts-node --project tests/tsconfig-tests.json tests/run-agent-flow.ts
