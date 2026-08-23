# 🚀 Jeferson Macedo | Engenheiro de Software Sênior

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=blue)

> **Portfólio Web Dinâmico & Currículo Interativo**
> 
> Uma aplicação front-end desenvolvida para apresentar minha trajetória profissional, competências técnicas e visão sobre engenharia e arquitetura de software.

🔗 **Acesse o projeto em produção [aqui](https://site-jefersonmacedo.vercel.app/)**

---

## 🎯 Sobre o Projeto

Este projeto foi desenhado sob a estética **Corporate Clean**, focando em minimalismo funcional, alto contraste e tipografia expressiva. O objetivo não é apenas exibir um currículo estático, mas demonstrar domínio técnico através da própria plataforma, utilizando padrões modernos de UI/UX, como o Bento Grid, micro-interações e animações orientadas ao scroll.

### 🧠 Decisões de Arquitetura e Engenharia

Como um profissional com foco em backend e arquitetura, busquei aplicar os mesmos princípios de organização e manutenibilidade neste projeto front-end:

*   **Separação de Preocupações (Separation of Concerns):** Os dados (experiência, skills, projetos) estão totalmente isolados na camada `src/data/`, garantindo que os componentes React foquem exclusivamente na renderização da interface.
*   **Design System Consistente:** Configuração rigorosa do Tailwind CSS (`tailwind.config.js`) para garantir fidelidade à paleta de cores e tipografia (Satoshi/Inter).
*   **Wrappers de Animação (Framer Motion):** Para evitar a poluição dos componentes de UI com lógica de animação, foram criados utilitários reutilizáveis (`FadeUp`, `StaggerContainer`), garantindo a escalabilidade e limpeza do código (Clean Code).
*   **Tipagem Estrita:** Uso rigoroso de TypeScript para garantir a integridade dos dados trafegados entre os componentes.

---

## 🛠️ Tecnologias Utilizadas

*   **Core:** React.js + TypeScript
*   **Build Tool:** Vite (Para HMR rápido e build otimizado)
*   **Estilização:** Tailwind CSS
*   **Animações:** Framer Motion
*   **Ícones:** Lucide React

---

## 📂 Estrutura do Projeto

A arquitetura de pastas foi projetada para ser escalável e de fácil navegação:

```text
src/
├── components/ 
│   └── animations/      # Wrappers reutilizáveis (FadeUp, Stagger, etc.)
├── data/                # Mock de banco de dados (projects.ts, experience.ts, etc.)
├── sections/            # Componentes de seção inteira (Hero, BentoSkills, Footer)
├── types/               # Definições globais de interfaces TypeScript
├── App.tsx              # Ponto de entrada e orquestração das seções
└── index.css            # Configurações base do Tailwind e variáveis globais

```

---

## 🚀 Executando Localmente

### Pré-requisitos

* Node.js (v18+ recomendado)
* NPM ou Yarn

### Instalação

1. Clone o repositório:

```bash
git clone [https://github.com/JefMacedo/site-jefersonmacedo.git](https://github.com/JefMacedo/site-jefersonmacedo.git)

```

2. Instale as dependências:

```bash
npm install

```

3. Inicie o servidor de desenvolvimento:

```bash
npm run dev

```

O projeto estará disponível em `http://localhost:5173`.

---

## Autor & Contato

**Jeferson Macedo**
Engenheiro de Software Sênior no BTG Pactual

* **LinkedIn:** [linkedin.com/in/jeferson-macedo](https://www.linkedin.com/in/jeferson-macedo/)
* **GitHub:** [github.com/JefMacedo](https://github.com/JefMacedo)
* **E-mail:** [jhef.salles@gmail.com](https://www.google.com/search?q=mailto%3Ajhef.salles%40gmail.com)

---

*Feito com ☕ e código limpo.*

```
