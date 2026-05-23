# SOFRAGRÂNCIA — Frontend React

Sistema gerencial de vendas/financeiro migrado do protótipo HTML (`sofragancia.html`) para **React + JavaScript (Vite)**.

## Como rodar

```bash
cd sofragancia-web
npm install
npm run dev
```

Acesse o endereço exibido no terminal (geralmente `http://localhost:5173`).

## Login (simulado)

- **Usuário:** `admin`
- **Senha:** `admin`

## Estrutura

```
src/
  components/   # Layout (sidebar, topbar, filtros) e UI
  context/      # Estado global (auth, navegação, filtros)
  data/         # Dados mock — substituir por API no backend
  pages/        # Telas do sistema (dashboard, cotas, BI, etc.)
  styles/       # CSS extraído do HTML original
  utils/        # Formatação de valores
```

## Integração com backend

Os dados estão em `src/data/mockData.js`. Para conectar à API:

1. Criar `src/services/api.js` com `fetch` ou axios.
2. Substituir imports de `mockData` por hooks que carregam dados da API.
3. Manter `AppContext` para filtros (canal, período) e enviar como query params nas requisições.

## Telas incluídas

- Dashboard, Cotas, Estoque, Pedidos, Faturamento
- Por Vendedor, Produto, Cliente
- BI: Risco, Margem por Canal, Produtos Isolados, Pareto
- Variação de Preços, Ranking por Qtd, Central de Alertas

## Build para produção

```bash
npm run build
npm run preview
```
