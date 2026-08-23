import type { Project } from "../types/portfolio";

export const projects: Project[] = [
  {
    id: "01",
    title: "Orquestração de Operações Financeiras",
    description:
      "Arquitetura de microsserviços para desacoplar operações críticas, reduzir gargalos de processamento e aumentar a resiliência das integrações bancárias.",
    technologies: [".NET 8", "RabbitMQ", "AWS", "Docker"],
  },
  {
    id: "02",
    title: "Gateway de Integrações em Escala",
    description:
      "Plataforma de APIs para centralizar integrações com serviços financeiros, diminuindo o tempo de resposta e simplificando a evolução dos fluxos de negócio.",
    technologies: ["C#", "ASP.NET Core", "Redis", "MongoDB"],
  },
];
