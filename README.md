# Multi‑Step Business Form

Este proyecto es una **aplicación web construida con Next.js (App Router)** que implementa un **formulario multi‑paso** para la carga y revisión de información empresarial y de contacto, siguiendo buenas prácticas de **UX, estado global y validaciones**.

El objetivo principal es demostrar una arquitectura clara, manejo correcto de estado, navegación controlada entre pasos y una experiencia de usuario consistente tanto en desktop como en mobile.

---

## ✨ Features principales

- 🧭 **Formulario multi‑step guiado**
  - Business structure
  - Contact person
  - Review & submit
- 🔒 **Bloqueo de navegación** a pasos no completados
- 💾 **Persistencia de datos** entre páginas
- ⚡ **Estado global con Zustand** (ligero y performante)
- 🧪 **Validaciones de campos** con feedback inmediato
- 🧠 **Hidratación controlada del estado** (evita parpadeos y bugs de navegación)
- 📱 **Diseño responsive** (mobile‑first)
- 🎨 **Styled Components** para estilos encapsulados
- 🚀 **Server Actions** para el submit final

---

## 🧱 Stack tecnológico

- **Next.js** (App Router)
- **React 18**
- **TypeScript**
- **Zustand** (state management)
- **styled-components**
- **Server Actions**
- **CSS Grid & Flexbox**

---

## 🧠 Manejo de estado (Zustand)

El proyecto utiliza **Zustand** para manejar el estado global de:

- Datos del formulario de empresa
- Datos del formulario de contacto
- Progreso de pasos (steps)

### Características clave:

- Stores separados por dominio
- Acciones genéricas (`setField`, `setError`, `hydrate`)
- Flags de hidratación (`isHydrating`, `isHydrated`)
- Selectores eficientes

Esto permite:

- Evitar prop‑drilling
- Compartir estado entre páginas
- Controlar correctamente la navegación

---

## 🧭 Navegación y control de pasos

La navegación entre pasos está controlada por el **steps-store**:

- Cada paso se marca como completado al enviar el formulario
- No se permite navegar manualmente a pasos futuros
- Si el usuario intenta acceder a un paso inválido, se redirige automáticamente

El componente **`StepsHydrator`** se encarga de:

- Esperar la hidratación del estado
- Detectar el primer paso incompleto
- Redirigir sin parpadeos ni loops

---

## 🧪 Validaciones

Las validaciones se realizan de forma explícita y legible:

- Campos requeridos
- ZIP: numérico de 5 dígitos
- Email: formato válido
- Phone: `(000) 000-0000`

Los errores:

- Se almacenan por campo
- Se limpian automáticamente al reescribir
- Se muestran mediante el componente reutilizable `FieldError`

---

## 📱 UX & UI

- Diseño **mobile‑first**
- Sidebar colapsable en mobile (solo números)
- Inputs alineados mediante **CSS Grid**
- Estados visuales claros para errores y progreso

Se priorizó una experiencia:

- Clara
- Predecible
- Sin cambios inesperados de estado

---

## 🚀 Server Actions

El submit final se realiza mediante **Server Actions**, lo que permite:

- Separar lógica cliente/servidor
- Validar datos del lado del servidor
- Preparar fácilmente la integración con una API real

---

## 🛠️ Instalación y ejecución

```bash
# Instalar dependencias
npm install

# Modo desarrollo
npm run dev

# Build de producción
npm run build
npm start
```

---

## 📌 Decisiones técnicas destacadas

- **Zustand vs Redux**: menor boilerplate y mejor DX para este caso
- **Styled Components**: encapsulación de estilos y theming
- **Stores por dominio**: mejor escalabilidad
- **Hidratación explícita**: evita bugs comunes en App Router

---

## 📄 Licencia

Este proyecto fue desarrollado como **challenge técnico** y puede ser reutilizado con fines educativos.

---

## 👤 Autor

**Oscar Armoa**  
Senior Mobile / Frontend Developer  
React · React Native · Next.js · TypeScript

---

Si tienes feedback o sugerencias, ¡son bienvenidas! 🙌
