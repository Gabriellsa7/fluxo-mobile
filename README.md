<div align="center">

# 📱 Fluxo Mobile

**O app mobile do [Fluxo](https://github.com/Gabriellsa7/fluxo): gestão financeira pessoal na palma da mão.**

![Expo SDK 58](https://img.shields.io/badge/Expo-SDK%2058-000020?logo=expo&logoColor=white)
![React Native 0.88](https://img.shields.io/badge/React%20Native-0.88-61DAFB?logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-6-3178C6?logo=typescript&logoColor=white)
![NativeWind](https://img.shields.io/badge/NativeWind-4-38BDF8?logo=tailwindcss&logoColor=white)
![TanStack Query](https://img.shields.io/badge/TanStack%20Query-5-FF4154?logo=reactquery&logoColor=white)
![Licença: MIT](https://img.shields.io/badge/licen%C3%A7a-MIT-black.svg)

</div>

---

## Sobre o projeto

O **Fluxo** é uma aplicação completa de gestão financeira pessoal. Ela reúne receitas, despesas, contas, cartões de
crédito, dívidas, limites de gastos, recorrências, objetivos, caixinhas, investimentos, calendário e relatórios com
insights automáticos.

O **Fluxo Mobile** é a versão para **Android e iOS** desse projeto, construída com **Expo** e **React Native**. A ideia
é oferecer, no celular, a mesma experiência minimalista da versão web: registrar uma movimentação em segundos,
acompanhar o saldo e receber os vencimentos sem abrir o computador.

| Projeto             | Repositório                                                   | Stack principal                         |
| ------------------- | ------------------------------------------------------------- | --------------------------------------- |
| 🌐 **Fluxo (web)**  | [Gabriellsa7/fluxo](https://github.com/Gabriellsa7/fluxo)     | Next.js 16, MongoDB, Tailwind CSS 4     |
| 📱 **Fluxo Mobile** | [Gabriellsa7/fluxo-mobile](https://github.com/Gabriellsa7/fluxo-mobile) | Expo SDK 58, React Native, NativeWind |

> [!NOTE]
> **Status: em desenvolvimento inicial.** A base do app já está pronta: navegação, cliente HTTP, cache de dados e
> estilização. As telas e funcionalidades estão sendo construídas, e o progresso de cada módulo está no
> [Roadmap](#roadmap).

---

## Sumário

- [Sobre o projeto](#sobre-o-projeto)
- [Funcionalidades planejadas](#funcionalidades-planejadas)
- [Stack](#stack)
- [Pré-requisitos](#pré-requisitos)
- [Como rodar](#como-rodar)
- [Variáveis de ambiente](#variáveis-de-ambiente)
- [Scripts](#scripts)
- [Arquitetura](#arquitetura)
- [Padrões de código](#padrões-de-código)
- [Build e distribuição (EAS)](#build-e-distribuição-eas)
- [Roadmap](#roadmap)
- [Contribuindo](#contribuindo)
- [Licença](#licença)

---

## Funcionalidades planejadas

O app vai seguir os mesmos módulos e regras de negócio do [Fluxo web](https://github.com/Gabriellsa7/fluxo), com a
interface pensada para o celular.

| Módulo                    | O que vai oferecer no app                                                                         |
| ------------------------- | ------------------------------------------------------------------------------------------------- |
| 🏠 **Dashboard**          | Saldo disponível e previsto, resultado do período, próximos vencimentos, alertas e insights.      |
| 💸 **Movimentações**      | Receitas, despesas e transferências com cadastro rápido, filtros, busca e anexo de comprovantes pela câmera. |
| 🏦 **Contas e carteiras** | Saldo de cada conta, extrato por período e transferências entre contas.                           |
| 🏷️ **Categorias**         | Categorias e subcategorias com ícone e cor.                                                       |
| 📊 **Limites mensais**    | Limite por categoria, com barras de progresso e alertas de 50/75/90/100%.                         |
| 🔁 **Recorrências**       | Contas fixas e assinaturas, cobradas em conta ou no cartão de crédito.                            |
| 💳 **Cartões de crédito** | Limite disponível, faturas, compras parceladas e pagamento da fatura.                             |
| 📉 **Dívidas**            | Empréstimos e financiamentos, com pagamento de parcelas, amortização e previsão de quitação.      |
| 🎯 **Objetivos**          | Metas com progresso, aporte mensal necessário e previsão de conclusão.                            |
| 🐷 **Caixinhas**          | Reservas com depósitos e resgates, sem contar como receita ou despesa.                            |
| 📈 **Investimentos**      | Carteira com valor aplicado, valor atual e rentabilidade.                                         |
| 📅 **Calendário**         | Contas a vencer, pagas e atrasadas, faturas e parcelas do mês.                                    |
| 📑 **Relatórios**         | Resultado financeiro, evolução patrimonial, gastos por categoria e previsões.                     |
| ⚙️ **Configurações**      | Perfil, senha, preferências, sessões ativas e exclusão da conta.                                  |

**Recursos nativos previstos:** login com biometria, notificações push de vencimentos, câmera para comprovantes,
modo escuro automático e suporte offline para consultas recentes.

---

## Stack

| Camada            | Tecnologia                                                                         |
| ----------------- | ---------------------------------------------------------------------------------- |
| Framework         | **Expo SDK 58** com **React Native 0.88** e **React 19** (React Compiler ativo)    |
| Linguagem         | **TypeScript** em modo `strict`                                                    |
| Navegação         | **Expo Router** (rotas baseadas em arquivos dentro de `src/app/`, rotas tipadas)  |
| Estilização       | **NativeWind 4** (Tailwind CSS 3 com `className` em componentes nativos)          |
| Dados do servidor | **TanStack Query 5** (cache, revalidação, mutations e scroll infinito)            |
| HTTP              | **Axios** com interceptors de resposta e de erro                                   |
| Animações         | **React Native Reanimated 4**                                                      |
| Qualidade         | **ESLint** (`eslint-config-expo`) e verificação de tipos com `tsc`                 |
| Build e deploy    | **EAS Build**, **EAS Submit** e **EAS Update** (atualizações over-the-air)         |

---

## Pré-requisitos

- **Node.js 20+** (recomendado: a versão LTS mais recente)
- **Yarn 1.x** (o projeto usa `yarn.lock`)
- Um destes ambientes para rodar o app:
  - 📲 **Expo Go** ou um **development build** instalado no seu celular, para testar no aparelho;
  - 🤖 **Android Studio**, para usar um emulador Android;
  - 🍎 **Xcode** (só no macOS), para usar o simulador de iOS.

> [!TIP]
> Não é preciso instalar Android Studio nem Xcode para gerar builds: o **EAS Build** compila o app na nuvem. Veja
> [Build e distribuição](#build-e-distribuição-eas).

---

## Como rodar

```bash
# 1. Clone o repositório
git clone https://github.com/Gabriellsa7/fluxo-mobile.git
cd fluxo-mobile

# 2. Instale as dependências
yarn install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# edite o .env e defina EXPO_PUBLIC_BASE_URL

# 4. Inicie o servidor de desenvolvimento
npx expo start
```

Com o servidor rodando, escolha onde abrir o app:

| Tecla | Abre em                                              |
| ----- | ---------------------------------------------------- |
| `a`   | Emulador Android                                     |
| `i`   | Simulador iOS (somente macOS)                        |
| `w`   | Navegador (web)                                      |
| QR    | Celular, escaneando o QR code com o Expo Go ou a câmera |

> [!IMPORTANT]
> Depois de alterar `babel.config.js`, `metro.config.js`, `tailwind.config.js` ou o `.env`, reinicie o servidor
> limpando o cache: `npx expo start --clear`.

---

## Variáveis de ambiente

Copie o `.env.example` para `.env`. O `.env` está no `.gitignore` e nunca deve ser commitado.

| Variável               | Obrigatória | Descrição                                                         |
| ---------------------- | ----------- | ----------------------------------------------------------------- |
| `EXPO_PUBLIC_BASE_URL` | **sim**     | URL base da API consumida pelo app (ex.: `https://api.exemplo.com`) |

> [!WARNING]
> Variáveis com o prefixo `EXPO_PUBLIC_` são **embutidas no bundle do app** e ficam visíveis para quem inspecionar o
> aplicativo. Nunca coloque segredos (tokens privados, chaves de API sensíveis) nelas.

Ao rodar no **celular físico**, `localhost` aponta para o próprio celular, e não para o seu computador. Para acessar
uma API local, use o IP do computador na rede (ex.: `http://192.168.0.10:3000`).

---

## Scripts

| Comando              | Descrição                                       |
| -------------------- | ----------------------------------------------- |
| `yarn start`         | Inicia o servidor de desenvolvimento do Expo    |
| `yarn android`       | Gera o development build e abre no Android      |
| `yarn ios`           | Gera o development build e abre no simulador iOS |
| `yarn web`           | Inicia e abre no navegador                      |
| `yarn lint`          | Roda o ESLint                                   |
| `npx tsc --noEmit`   | Verifica os tipos do TypeScript                 |
| `npx expo-doctor`    | Diagnostica problemas de dependências e config  |
| `npx expo install <pacote>` | Instala um pacote na versão compatível com o SDK |

> [!NOTE]
> Para adicionar dependências, use sempre `npx expo install <pacote>` em vez de `yarn add`. Ele escolhe a versão
> compatível com o Expo SDK do projeto.

---

## Arquitetura

```text
fluxo-mobile/
├── src/
│   ├── app/                        # 🧭 Rotas (Expo Router): cada arquivo é uma tela
│   │   ├── _layout.tsx             #    layout raiz: CSS global + providers + Stack
│   │   └── index.tsx               #    tela inicial
│   ├── api/                        # 🌐 Um arquivo por endpoint (criada com os primeiros endpoints)
│   ├── components/
│   │   └── additional-providers/   # 🧩 QueryClient e providers globais do app
│   ├── config/
│   │   └── axios/                  # 🔌 httpClient, token e interceptors
│   ├── constants/                  # 📌 ENVS e constantes globais
│   ├── helpers/
│   │   └── react-query/            # ⚙️ Geradores de hooks (query, mutation, infinite)
│   ├── interfaces/                 # 🧾 Tipos compartilhados
│   └── global.css                  # 🎨 Diretivas do Tailwind (NativeWind)
├── assets/                         # Ícones, splash e imagens
├── app.json                        # Configuração do Expo
├── babel.config.js                 # Preset do Expo + NativeWind
├── metro.config.js                 # Bundler com NativeWind
└── tailwind.config.js              # Tema e preset do NativeWind
```

### Princípios

- **Rotas só orquestram.** Tudo que é tela fica em `src/app/`; componentes, hooks e utilitários ficam fora dela.
- **Um arquivo por endpoint.** Cada chamada da API mora em `src/api/` (ou em `api/` dentro de uma feature) e exporta a
  função e o hook pronto para usar.
- **Um único cliente HTTP.** Toda requisição passa pelo `httpClient`, que centraliza a URL base, o token e o tratamento
  de erros.
- **Native-first.** As telas são pensadas primeiro para Android e iOS, com cuidado com desempenho e com o que existe em
  cada plataforma.
- **Continuous Native Generation.** As pastas `ios/` e `android/` são geradas pelo Expo e não são editadas à mão:
  configurações nativas ficam no `app.json` e em config plugins.

### Fluxo de dados

```mermaid
flowchart LR
    T[Tela] -->|useGetX / useCreateX| H[Hook gerado<br/>generateReactQuery]
    H --> Q[(Cache do<br/>React Query)]
    H -->|queryFn| F[Função da API<br/>src/api]
    F --> C[httpClient<br/>Axios]
    C -->|interceptors| API[(API do Fluxo)]
```

---

## Padrões de código

### Requisições HTTP (Axios)

O cliente fica em [`src/config/axios`](src/config/axios). Ele usa `EXPO_PUBLIC_BASE_URL` como URL base e registra
interceptors que:

- transformam respostas com `data.errors` em erro;
- colocam uma mensagem legível em `error.message`: a mensagem da API, `"Erro na solicitação!"` ou
  `"Erro de conexão."`;
- chamam a ação registrada com `setUnauthorizedHandler()` quando a API responde **401** ou **403**.

```ts
import { setTokenHttpClient } from '@/config/axios';
import { setUnauthorizedHandler } from '@/config/axios/interceptors';

// Depois do login
setTokenHttpClient(token);

// Logout automático quando a sessão expira
setUnauthorizedHandler(() => {
  setTokenHttpClient(undefined);
  router.replace('/login');
});
```

### Busca de dados (React Query)

Cada endpoint vira um arquivo em `src/api/` com: a **chave**, a **função** que chama a API, o **hook** gerado e, se
precisar, uma função de **invalidação**.

```ts
// src/api/get-account-by-id.ts
import { queryClient } from '@/components/additional-providers';
import { httpClient } from '@/config/axios';
import { generateReactQuery } from '@/helpers/react-query';

export const GET_ACCOUNT_BY_ID_KEY = 'GET_ACCOUNT_BY_ID_KEY';

interface GetAccountByIdParams {
  id: string;
}

export interface GetAccountByIdResponse {
  _id: string;
  name: string;
  balance: number;
}

export const getAccountById = async (
  params: GetAccountByIdParams,
): Promise<GetAccountByIdResponse> => {
  const path = `/accounts/${params.id}`;

  try {
    return (await httpClient.get(path)).data;
  } catch {
    throw new Error(path);
  }
};

export const invalidateGetAccountById = (params?: GetAccountByIdParams) => {
  queryClient.invalidateQueries({
    queryKey: params ? [GET_ACCOUNT_BY_ID_KEY, params] : [GET_ACCOUNT_BY_ID_KEY],
  });
};

export const useGetAccountById = generateReactQuery<
  GetAccountByIdResponse,
  GetAccountByIdParams
>(GET_ACCOUNT_BY_ID_KEY, getAccountById);
```

Na tela:

```tsx
const { data, isLoading, error } = useGetAccountById({ id }, { enabled: !!id });
```

Os geradores disponíveis em [`src/helpers/react-query`](src/helpers/react-query) são:

| Gerador                            | Para                                   | Prefixo do arquivo |
| ---------------------------------- | -------------------------------------- | ------------------ |
| `generateReactQuery`               | Leituras (`GET`)                       | `get-`             |
| `generateReactQueryMutation`       | Escritas (`POST`, `PUT`, `DELETE`)     | `post-`, `put-`, `delete-` |
| `generateReactQueryInfinityScroll` | Listas paginadas com scroll infinito   | `get-`             |

### Estilização (NativeWind)

Use classes do Tailwind direto no `className` dos componentes nativos:

```tsx
<View className="flex-1 items-center justify-center bg-white">
  <Text className="text-xl font-bold text-blue-500">Olá, Fluxo!</Text>
</View>
```

O tema (cores, fontes, espaçamentos) é estendido em [`tailwind.config.js`](tailwind.config.js).

---

## Build e distribuição (EAS)

Os builds são feitos na nuvem com o [EAS](https://docs.expo.dev/eas/), sem precisar de Android Studio ou Xcode na
máquina.

```bash
# Login na conta Expo
npx eas-cli@latest login

# Configuração inicial (gera o eas.json)
npx eas-cli@latest build:configure

# Development build (necessário ao usar bibliotecas com código nativo fora do Expo Go)
npx eas-cli@latest build --profile development --platform android

# Build de produção
npx eas-cli@latest build --profile production --platform all

# Envio para as lojas
npx eas-cli@latest submit --platform android
npx eas-cli@latest submit --platform ios

# Atualização over-the-air (só JavaScript e assets)
npx eas-cli@latest update --branch production --message "Descrição da atualização"
```

> [!NOTE]
> O **Expo Go** só inclui os módulos nativos que já vêm com ele. Ao adicionar uma biblioteca com código nativo, gere
> um **development build** (`npx expo run:android`, `npx expo run:ios` ou `eas build --profile development`).

---

## Roadmap

### Base do projeto

- [x] Expo Router com TypeScript strict e rotas tipadas
- [x] Cliente HTTP (Axios) com interceptors
- [x] React Query com geradores de hooks
- [x] NativeWind (Tailwind CSS)
- [x] ESLint
- [ ] Autenticação (login, cadastro e sessão com armazenamento seguro)
- [ ] Design system (botões, inputs, cards, modais e toasts)
- [ ] Navegação por abas
- [ ] Testes automatizados
- [ ] CI no GitHub Actions (lint e typecheck)
- [ ] Configuração do EAS (`eas.json`) e builds de preview

### Funcionalidades

- [ ] Dashboard
- [ ] Movimentações
- [ ] Contas e carteiras
- [ ] Categorias e limites mensais
- [ ] Recorrências
- [ ] Cartões de crédito e faturas
- [ ] Dívidas
- [ ] Objetivos e caixinhas
- [ ] Investimentos
- [ ] Calendário
- [ ] Relatórios
- [ ] Configurações

### Recursos nativos

- [ ] Login com biometria
- [ ] Notificações push de vencimentos
- [ ] Anexo de comprovantes pela câmera
- [ ] Modo escuro
- [ ] Cache offline

---

## Contribuindo

Contribuições são muito bem-vindas! O fluxo para subir alterações é:

1. Crie uma branch a partir da `main` no formato `<tipo>/<descrição>`, por exemplo `feat/dashboard-screen` ou
   `fix/login-crash`.
2. Separe os commits por responsabilidade e use [Conventional Commits](https://www.conventionalcommits.org/) em
   inglês: `feat:`, `fix:`, `chore:`, `refactor:`, `docs:`, `test:` ou `style:`.
3. Antes de subir, rode `yarn lint` e `npx tsc --noEmit`.
4. Abra um Pull Request para a `main` com título e descrição em inglês, incluindo um resumo, a lista de mudanças e como
   testar.

As regras completas estão no [AGENTS.md](AGENTS.md).

---

## Licença

Distribuído sob a licença [MIT](LICENSE).

<div align="center">

Feito com 💚 por [Gabriel Santana](https://github.com/Gabriellsa7)

</div>
