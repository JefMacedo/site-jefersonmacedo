import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    id: "01",
    title: "Modernização de Ecossistema Financeiro",
    description:
      "Trabalhei na migração de um monolito legado para .NET 8. Meu principal desafio foi orquestrar filas de mensageria assíncrona com RabbitMQ sem perder dados críticos nas transações.",
    technologies: [".NET 8", "RabbitMQ", "AWS", "Docker"],
  },
  {
    id: "02",
    title: "Gateway de Integrações Financeiras",
    description:
      "Desenvolvi uma camada de APIs para centralizar integrações com serviços financeiros. O resultado foi menor tempo de resposta e uma evolução mais simples dos fluxos de negócio.",
    technologies: ["C#", "ASP.NET Core", "Redis", "MongoDB"],
  },
];
