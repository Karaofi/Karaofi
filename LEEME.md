# 🎤 Karaoke de la oficina (versión web)

Web estática en **GitHub Pages** que guarda la cola y los votos en **Firebase** (gratis).
Funciona desde la oficina y desde casa, días antes y el mismo día, sin dejar ningún ordenador encendido.

| Página | Para quién |
|---|---|
| `https://<tu-usuario>.github.io/karaoke/` | La gente: pedir canciones y votar (a donde lleva el QR) |
| `…/pantalla.html` | Proyector/TV: quién canta, las siguientes y el QR |
| `…/presentador.html` | Tú: cola por votos, YouTube, ▶ Cantar, 📌, 🗑 (entras con tu Google) |

---

## 1. Firebase (unos 10 minutos, una sola vez)

1. Entra en <https://console.firebase.google.com> → **Crear proyecto** → nombre `karaoke-oficina`
   (puedes desactivar Google Analytics).
2. **Firestore Database** → **Crear base de datos** → ubicación en Europa (p. ej. `eur3`) → **modo producción**.
3. En Firestore, pestaña **Reglas**: borra lo que haya, pega el contenido de `firestore.rules` y pulsa **Publicar**.
4. **Authentication** → **Comenzar** → **Método de acceso**: activa **Anónimo** y **Google**.
5. ⚙️ **Configuración del proyecto** → **Tus apps** → icono web `</>` → nombre `karaoke`
   (sin Firebase Hosting) → copia el bloque `firebaseConfig` y pégalo en `firebase-config.js`.

## 2. GitHub Pages (5 minutos)

1. <https://github.com/new> → nombre `karaoke` → **Public** → **Create repository**.
2. Pulsa **uploading an existing file** y arrastra **todos los archivos de esta carpeta** → **Commit changes**.
3. **Settings** → **Pages** → *Source*: **Deploy from a branch** → rama `main`, carpeta `/ (root)` → **Save**.
   En 1–2 minutos estará en `https://<tu-usuario>.github.io/karaoke/`.
4. De vuelta en Firebase: **Authentication** → **Configuración** → **Dominios autorizados** →
   **Agregar dominio** → `<tu-usuario>.github.io` (sin `https://` ni `/karaoke`).

## 3. Reclamar el panel (una vez, antes de compartir el enlace)

Abre `…/presentador.html`, entra con Google y pulsa **Soy el presentador**.
A partir de ahí solo tu cuenta puede gestionar la cola.

---

## Reglas del juego
- Cada canción tiene dos botones: **👍 me gusta** y **🎤 me apunto a cantarla** (apuntarse cuenta también como 👍).
- **Lista para cantar**: solo las canciones con algún 🎤, ordenadas por 👍. Varias personas con 🎤 = la cantan juntas.
- **💡 Propuestas**: tienen 👍 pero nadie se ha apuntado; no entran en la lista hasta que alguien pulse 🎤.
- Los nombres de quien canta **solo los ves tú** en el panel; el público ve “🎤 2”.
- Cada persona vota y se apunta una sola vez por canción. Si alguien pide una que ya existe, se suma a ella.
- Máximo 5 canciones propuestas por persona. Quien la propuso puede quitarla mientras nadie más la haya votado.
- **🧹 Vaciar todo** en el panel borra canciones, votos y apuntados para la siguiente sesión.

## Cambiar cosas
- Sugerencias de canciones: `catalog.js`. Sube el archivo cambiado a GitHub (Add file → Upload files).
- El QR siempre apunta a la misma dirección: puedes imprimirlo ya.
- Lo que puede leer cualquiera: el código (repositorio público) y la lista (títulos y número de 👍 y 🎤, nunca los nombres).
  Nadie puede modificar la cola ni votar por otros salvo lo que permiten las reglas.
