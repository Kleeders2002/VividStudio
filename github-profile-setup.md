# GitHub Profile Setup — Guía completa de ejecución (26-oct-2026)

> ⚡ **AUDITORÍA + EJECUCIÓN (19-dic-2026, gh CLI autenticado):**
> - **VISIBILIDAD APLICADA POR CLAUDE:** 9 repos pasados a privado (landingpage.github.io,
>   LoMejorParaMiNovia, VividStudioBazar, Alcancia, Proyecto_Grupo6, grupo6, pdos, p2,
>   Entrega-Final-Desarrollo-Admin). **Públicos quedan EXACTAMENTE 7:** Kleeders2002 ·
>   PharmaMonitorAPI/Web/App · VividStudio · AkahlClub · Akahl-Cataloge.
> - **PINS ✅ ya estaban configurados** (API → Web → App → VividStudio → AkahlClub →
>   Akahl-Cataloge) — verificado por GraphQL. Nota: `pinItem` NO existe en la API.
> - gh CLI instalado (v2.108, winget) + autenticado como Kleeders2002 (token con
>   refresh automático; expira en 8h pero se renueva solo).
> - Dato: repo `PharmaMonitor` (meta) EXISTE pero privado → no pineable, irrelevante.
> - **FALTAN:** (1) READMEs internos — PharmaMonitorAPI sin README, App sin README
>   (branch `master`), Web con default de CRA → los redacta y pushea Claude;
>   (2) Settings→Emails: confirmar "Block command line pushes" ON;
>   (3) permiso WhatsApp de Akahl (Club/Cataloge públicos).
> - Pre-requisito original: auditoría de seguridad ✅ (9 repos limpios, cero
>   secretos — verificado 26-oct).

---

## PASO 1 — Perfil básico (5 min)

**github.com → tu avatar → Settings → Profile (o tu perfil → Edit profile):**

| Campo | Valor |
|---|---|
| **Name** | `Kleeders Ortiz` |
| **Bio** | `Software & IoT Developer — UCAB. I build end-to-end products: hardware, API, web & mobile. Creator of PharmaMonitor (graded 19/20).` |
| **Location** | `Caracas, Venezuela` |
| **Website** | `https://vividstudio.dev` |
| **Social accounts** | LinkedIn: tu URL (linkedin.com/in/kleedersortiz cuando esté) · Upwork: tu URL |
| **Avatar** | La MISMA headshot de Upwork y LinkedIn (consistencia total de marca) |

⚠️ **El nombre en GitHub = "Kleeders Ortiz"** — la decisión que cerraste: ese nombre en TODO.

---

## PASO 2 — El Repo de Perfil (Kleeders2002/Kleeders2002) (15 min)

GitHub muestra el README de un repo con TU MISMO NOMBRE arriba de tu perfil. Es tu escaparate principal.

**Cómo crearlo:**
1. github.com → **New repository** (botón verde)
2. Repository name: `Kleeders2002` (exacto — igual a tu usuario)
3. ✅ **Public**
4. ✅ **Add a README file**
5. **Create repository**
6. Edit (lápiz) del README → borra todo → pega esto:

```markdown
# Kleeders Ortiz — Software & IoT Developer

I build complete products: hardware, API, web and mobile — from sensors on a
real pharmacy shelf to SaaS subscription platforms.

🎓 Computer Engineering, UCAB (Caracas, Venezuela) — thesis **PharmaMonitor**,
an IoT platform for pharmaceutical cold-chain monitoring, graded **19/20**.

## 🔬 Featured Project — PharmaMonitor

An end-to-end IoT system for pharmaceutical cold-chain storage, validated by
a 7-day live pilot in a real pharmacy:

- **1,008 readings** collected with **100% data integrity**
- Critical temperature alert **detected and notified in under 3 seconds**
- ESP8266 sensor nodes · **FastAPI + PostgreSQL** API · React dashboard ·
  React Native (Expo) mobile app

| Repo | Description |
|---|---|
| [PharmaMonitorAPI](https://github.com/Kleeders2002/PharmaMonitorAPI) | FastAPI + PostgreSQL REST API — sensor ingestion, alerting, auth |
| [PharmaMonitorWeb](https://github.com/Kleeders2002/PharmaMonitorWeb) | React dashboard — real-time monitoring with critical alerts |
| [PharmaMonitorApp](https://github.com/Kleeders2002/PharmaMonitorApp) | React Native (Expo) app — on-site monitoring with notifications |

## 🛠️ Other Built Products

| Project | Stack | Status |
|---|---|---|
| [Vivid Studio](https://github.com/Kleeders2002/VividStudio) | React · Vite · Tailwind CSS | 🌐 Live — [vividstudio.dev](https://vividstudio.dev) |
| Akahl Catalogue | Laravel · MySQL · Tailwind | 🟢 Live in production (client: Akahl Style) |
| Akahl Club | Next.js · FastAPI · Stripe | 🟡 Ready for launch (client: Akahl Style) |

## 🧰 Stack

**Frontend:** React · React Native (Expo) · Next.js · Tailwind CSS · JavaScript
**Backend:** Python · FastAPI · Node.js · PostgreSQL · MySQL
**IoT/Hardware:** ESP8266/ESP32 · Arduino · Modbus · sensors & actuators
**Payments/Infra:** Stripe · Render · Vercel · Docker

## 📫 Contact

- **Upwork:** [upwork.com — Kleeders Ortiz](https://www.upwork.com/freelancers/~01fa7bbc7a4130d0b8)
- **Portfolio:** [vividstudio.dev](https://vividstudio.dev)
- **Email:** kleeders@vividstudio.dev
```

7. **Commit changes** (botón verde abajo)

---

## PASO 3 — Descripciones y Topics de cada repo (15 min)

Entra a cada repo → **lápiz (Edit) junto al nombre** → agrega la Description y los Topics (abajo del nombre). Los topics hacen tus repos **descubribles por búsqueda**.

| Repo | Description (pegar) | Topics (agregar en Settings/About) |
|---|---|---|
| **VividStudio** | 🌐 Vivid Studio — my freelance portfolio site (React + Vite + Tailwind). Web, mobile & IoT products, end to end. Live: vividstudio.dev | `react` `vite` `tailwindcss` `portfolio` `javascript` |
| **PharmaMonitorAPI** | 🧊 PharmaMonitor API — FastAPI + PostgreSQL REST API for IoT pharmaceutical cold-chain monitoring (ESP8266 sensor nodes, auth, critical alerting). Thesis project graded 19/20. | `fastapi` `postgresql` `iot` `rest-api` `healthcare` `alerting` `python` |
| **PharmaMonitorWeb** | 📊 PharmaMonitor Web — React dashboard for real-time pharmaceutical cold-chain monitoring (temp/humidity/light, critical alerts). IoT thesis graded 19/20. | `react` `dashboard` `iot` `monitoring` `javascript` `vite` |
| **PharmaMonitorApp** | 📱 PharmaMonitor App — React Native (Expo) mobile app for on-site pharmaceutical cold-chain monitoring with alert notifications. IoT thesis graded 19/20. | `react-native` `expo` `iot` `mobile` `healthcare` `javascript` |
| **PharmaMonitor** | 🧠 PharmaMonitor — complete IoT platform for pharmaceutical cold-chain monitoring: ESP8266 nodes + FastAPI/PostgreSQL API + React dashboard + React Native app. UCAB thesis graded 19/20. | `iot` `embedded` `fastapi` `react` `react-native` `esp8266` `healthcare` |
| **AkahlClub / portal-vip** | 🛍️ Akahl Club — Stripe-based subscription platform for premium content (Next.js portal + FastAPI backend). Built for Akahl Style. Ready for launch. | `nextjs` `fastapi` `stripe` `subscription` `ecommerce` |
| **Akahl Atelier** | ✂️ AKAHL Atelier — internal quotation system for Akahl Style custom suits. Built for Akahl Style. | `dashboard` `internal-tool` |

⚠️ **Akahl repos públicos:** CONTEXTO pendiente — confirmar con Akahl que pueden estar públicos. Si dicen que no: los haces privados (dejan de estar pineados pero el resto sigue).

---

## PASO 4 — Pinear 6 repos (2 min)

Tu perfil → **Customize your pins** → elige estos 6 (el orden importa — los 3 PharmaMonitor primero):

1. PharmaMonitor
2. PharmaMonitorAPI
3. PharmaMonitorWeb
4. PharmaMonitorApp
5. VividStudio
6. AkahlClub

---

## PASO 5 — READMEs de los 3 PharmaMonitor (yo los redacto después si quieres)

Cada repo de PharmaMonitor merece un README profesional con arquitectura. **Dime cuando llegues a este paso y te redacto los 3 READMEs completos** (con diagrama de arquitectura, endpoints, pilot data y screenshots de la tesis). Es 15 min de mi trabajo y convierte cada repo en una demo técnica.

---

## PASO 6 — Seguridad continua (ya auditado ✅)

- ✅ 9 repos escaneados: cero secretos en toda la historia de git (26-oct)
- ✅ **Git local corregido (26-oct):** `user.name "Kleeders Ortiz"` + `user.email 85421863+Kleeders2002@users.noreply.github.com` — todos los commits futuros usan el noreply (tu Gmail ya no se expone en los metadatos de repos públicos) · **en la página Emails: activa "Block command line pushes that expose my email" → ON** (bloquea cualquier push que filtre el correo real)
- ⚠️ Nota: los commits ANTERIORES a hoy siguen mostrando kleesteban27@gmail.com en sus metadatos — reescribir historia no vale la pena; de hoy en adelante está protegido
- ⚠️ Regla futura: jamás commits de virtualenvs (PharmaMonitorAPI tiene `pharmamonitorapi-env/` commiteado — inofensivo pero engorda el repo; para repos nuevos: .gitignore con `venv/` y `*.env`)
- ⚠️ Akahl Atelier: el .env real está bien gitignoreado ✓ — no lo agregues nunca

---

## CHECKLIST FINAL

- [ ] Perfil: nombre + bio + avatar + links
- [ ] Repo Kleeders2002/Kleeders2002 con README
- [ ] Descripciones + topics en cada repo
- [ ] 6 repos pineados
- [ ] Akahl confirmó permiso público de sus repos (o los haces privados)
- [ ] Screenshot final → mándamelo para revisión

**Tiempo total: 45-60 minutos. El resultado: tu GitHub se convierte en el segundo argumento de venta después de tu entrevista — visible para reclutadores, clientes de Upwork, y cualquiera que googlee tu nombre.**
