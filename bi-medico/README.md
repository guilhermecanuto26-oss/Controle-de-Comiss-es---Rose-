# BI Produtividade Médica

Sistema de BI para acompanhamento de produtividade médica e cálculo de comissão comercial.

---

## Credenciais padrão

| Usuário | Senha | Acesso |
|---------|-------|--------|
| `admin` | `admin2024` | Painel completo |
| `comercial` | `comercial2024` | Painel comercial |

> **Importante:** Altere as senhas antes de publicar. Edite o arquivo `src/components/Login.jsx` e localize o objeto `CREDENTIALS`.

---

## Deploy no Vercel (passo a passo)

### Opção 1 — Via GitHub (recomendado)

1. Crie um repositório no [github.com](https://github.com) (pode ser privado)
2. Faça upload de todos os arquivos desta pasta para o repositório
3. Acesse [vercel.com](https://vercel.com) e faça login com sua conta GitHub
4. Clique em **"Add New Project"**
5. Selecione o repositório criado
6. Clique em **"Deploy"** — o Vercel detecta automaticamente que é um projeto Vite/React
7. Aguarde o build (cerca de 1 minuto)
8. Acesse a URL gerada (ex: `https://bi-medico-xxxx.vercel.app`)

### Opção 2 — Via Vercel CLI

```bash
npm install -g vercel
npm install
npm run build
vercel --prod
```

---

## Rodar localmente

```bash
npm install
npm run dev
```

Acesse: http://localhost:5173

---

## Estrutura do CSV esperado

O arquivo CSV deve ter separador ponto e vírgula (`;`) com as colunas:

```
CRMs ; Médicos ; Descricao ; Código do convênio ; Nome do convênio ; Data Cadastro ; Código da OS ; Nome do paciente ; Valor bruto ; Desconto ; Valor liquido
```

---

## Regra de comissão implementada

```
Base = Faturamento Líquido × (1 - 28%)
Comissão = Base × 15%
```

---

## Personalização

- **Senhas:** `src/components/Login.jsx` → objeto `CREDENTIALS`
- **Regra de comissão:** `src/utils.js` → função `calcComissao`
- **Cores/tema:** `tailwind.config.js` → paleta `brand` e `surface`
