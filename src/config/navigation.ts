export type NavItem = { label: string; href: string };

export const publicNav: NavItem[] = [
  { label: "Funcionalidades", href: "/#funcionalidades" },
  { label: "Como funciona", href: "/#como-funciona" },
  { label: "Para quem", href: "/#para-quem" },
  { label: "Perguntas", href: "/#faq" },
  { label: "Sobre", href: "/about" },
  { label: "Contacto", href: "/contact" },
];

export const footerNav: { title: string; links: NavItem[] }[] = [
  {
    title: "Produto",
    links: [
      { label: "Funcionalidades", href: "/#funcionalidades" },
      { label: "Como funciona", href: "/#como-funciona" },
      { label: "Em breve", href: "/about#proximos-passos" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { label: "Sobre", href: "/about" },
      { label: "Contacto", href: "/contact" },
    ],
  },
  {
    title: "Conta",
    links: [
      { label: "Entrar", href: "/login" },
      { label: "Criar conta", href: "/register" },
    ],
  },
];
/* --------------------------- Área autenticada --------------------------- */

export const appNav: NavItem[] = [{ label: "Obras", href: "/projects" }];

/**
 * Menu da obra (/projects/[id]/...). `available` diz se o endpoint de que o
 * ecrã depende já existe na API (Backend_Obriva, main). Enquanto for false, o
 * item aparece no menu mas sem link.
 */
export type ProjectNavItem = { label: string; segment: string; available: boolean };

export const projectNav: ProjectNavItem[] = [
  { label: "Painel", segment: "", available: false }, // GET /projects/{id}/dashboard
  { label: "Documentos", segment: "documents", available: false }, // /projects/{id}/documents
  { label: "Diário de obra", segment: "daily-logs", available: false }, // /projects/{id}/daily-logs
  { label: "Galeria", segment: "gallery", available: false }, // /projects/{id}/gallery
  { label: "Tarefas", segment: "tasks", available: false }, // /projects/{id}/tasks
  { label: "Não conformidades", segment: "non-conformities", available: false }, // /projects/{id}/non-conformities
  { label: "Participantes", segment: "members", available: false }, // /projects/{id}/members
];
