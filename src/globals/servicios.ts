export interface Servicio {
  icon: string;
  title: string;
  description: string;
  features: string[];
}

export const SERVICIOS_DATA: Servicio[] = [
  {
    icon: "code-icon",
    title: "Desarrollo de Software",
    description:
      "Construcción de aplicaciones web, plataformas empresariales y APIs robustas optimizadas para alta disponibilidad.",
    features: [
      "Aplicaciones web y plataformas empresariales",
      "Diseño de arquitecturas en la nube",
      "Desarrollo e integración de APIs",
      "Automatización de procesos de negocio",
    ],
  },
  {
    icon: "network-icon",
    title: "Asesorías Informáticas",
    description:
      "Consultoría técnica estratégica para optimizar tu infraestructura de TI, migración de servidores y bases de datos.",
    features: [
      "Evaluación de infraestructura y redes",
      "Planificación de mejoras tecnológicas",
      "Asesoría en migración de servidores",
      "Optimización de procesos digitales",
    ],
  },
  {
    icon: "shield-check-icon",
    title: "Ciberseguridad & Normativa Legal",
    description:
      "Evaluación de vulnerabilidades, planes de respuesta a incidentes y adecuación a leyes de protección de datos.",
    features: [
      "Evaluación de vulnerabilidades y pentesting",
      "Análisis de riesgos de seguridad",
      "Planes de respuesta a incidentes",
      "Asesoría en normativa y protección de datos",
    ],
  },
  {
    icon: "terminal-icon",
    title: "Soporte Técnico Computacional",
    description:
      "Mantenimiento preventivo y correctivo de hardware/software, administración de servidores y soporte remoto.",
    features: [
      "Mantenimiento de hardware y software",
      "Administración y monitoreo de servidores",
      "Mesa de ayuda y asistencia remota",
      "Respaldos y continuidad operativa",
    ],
  },
  {
    icon: "video-icon",
    title: "Videovigilancia con IA",
    description:
      "Instalación y configuración de cámaras de seguridad para hogares y empresas, con acceso remoto y análisis inteligente según las capacidades de los equipos instalados.",
    features: [
      "Detección inteligente de personas y vehículos",
      "Alertas por intrusión y control perimetral",
      "Configuración de NVR y acceso remoto",
      "Instalación y puesta en marcha de cámaras",
    ],
  },
  {
    icon: "lan-connect-icon",
    title: "Redes Alámbricas e Inalámbricas",
    description:
      "Diseño, instalación y configuración de infraestructura de red para conectar tus equipos y mejorar la cobertura Wi-Fi de tu hogar o empresa.",
    features: [
      "Cableado estructurado y puntos de red",
      "Instalación de racks, switches y routers",
      "Redes Wi-Fi y puntos de acceso",
      "Segmentación de red y configuración segura",
    ],
  },
];
