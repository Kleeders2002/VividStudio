/* ============================================================
   DATOS QUE NO CAMBIAN ENTRE IDIOMAS
   ------------------------------------------------------------
   ✅ github (29-sep): github.com/Kleeders2002
   ❌ upwork REMOVIDO del sitio (8-dic): decisión estratégica — el inbound va
      directo por WhatsApp/email; el perfil sigue vivo pero sin botón aquí
   ✅ linkedin (8-dic): linkedin.com/in/kleedersortiz
   ✅ whatsapp (8-dic): +58 424-1739462 (WhatsApp Business — Vivid Studio)
   ============================================================ */

export const LINKS = {
  email: "kleeders@vividstudio.dev",
  linkedin: "https://www.linkedin.com/in/kleedersortiz/", // ✅ 8-dic
  github: "https://github.com/Kleeders2002",
  bazar: "https://bazar.vividstudio.dev",
  whatsapp: "584241739462", // sin "+" — formato wa.me
};

// wa.me con mensaje prellenado (el texto viene de content.<lang>.js)
export const whatsappUrl = (text) =>
  `https://wa.me/${LINKS.whatsapp}?text=${encodeURIComponent(text)}`;

export const PROJECT_IMAGES = [
  // `real` = tu screenshot en /public/images/projects/ — si el archivo no
  // existe todavía, el sitio cae automáticamente al mockup SVG.
  { real: "/images/projects/proyecto-iot.png", mockup: "/images/proyecto-iot.svg" },
  { real: "/images/projects/akahl-catalogue.png", mockup: "/images/akahl-catalogue.svg" },
  { real: "/images/projects/akahl-club.png", mockup: "/images/akahl-club.svg" },
];
