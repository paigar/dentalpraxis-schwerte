# Midjourney Prompts — Dental Praxis Schwerte

Este documento contiene todos los prompts para generar las imágenes necesarias
para la web de **Dental Praxis Schwerte**. Están diseñados para mantener una
identidad visual cohesiva: **editorial luxury, quiet sophistication, warm natural
light**, paleta cálida de crema / verde bosque / dorados sutiles.

---

## Carpeta destino

Guardar todas las imágenes en:

```
src/assets/photos/
```

Una vez generadas, reemplazar en el código las URLs de `picsum.photos/seed/...`
por `/assets/photos/<filename>.jpg`.

---

## Workflow recomendado en Midjourney

1. **Versión**: `--v 6.1` (última estable; `--v 7` si ya tienes acceso beta y te va bien)
2. **Style raw**: todos los prompts llevan `--style raw` → menos "estilizado" de MJ,
   más fotográfico
3. **Stylize**: `--s 100` por defecto; bajar a `--s 50` si los resultados se ven
   demasiado "arty"
4. **Aspect ratios**:
   - `--ar 3:4` → retratos, hero slider, visuales verticales (uso principal)
   - `--ar 4:5` → feature splits de la home
   - `--ar 16:9` → no se usa actualmente
5. **Variations**: generar 4 imágenes por prompt, escoger la mejor, hacer upscale
6. **Resolución final**: exportar al tamaño máximo disponible (2048px o más),
   luego redimensionar a 1600px ancho máx. al comprimir
7. **Compresión**: exportar a `.jpg` calidad 82-85, o `.webp` calidad 80
   (recomendado) con `cwebp` o `squoosh`
8. **Consistencia de rostros**: para los retratos del equipo, usar `--cref <URL>`
   con un retrato base para mantener coherencia facial si se generan múltiples
   tomas del mismo personaje

---

## Estilo visual base (se repite en cada prompt)

Todos los prompts comparten esta capa estilística para que las imágenes se
sientan como una misma sesión fotográfica:

- **Lighting**: warm natural morning light, soft golden hour, indirect diffuse
- **Color palette**: warm cream, sage green, brass accents, muted earth tones,
  deep forest green, avoid cold blue clinical lighting
- **Camera**: Leica SL2 with 35mm / 50mm / 85mm f/1.4 (según composición),
  shallow depth of field
- **Style reference**: editorial magazine photography (Cereal, Kinfolk,
  Wallpaper\*), Aesop brand photography, boutique hotel aesthetic
- **Quality**: photorealistic, hyperdetailed, cinematic color grading, subtle
  film grain, natural skin texture, candid feel
- **Avoid**: cold blue medical lighting, fake smiles, rendered CGI look,
  clinical sterility, stock photo aesthetic

---

# 🎬 HERO SLIDER (4 imágenes)

El hero de la home rota 4 imágenes. Todas en `--ar 3:4` para llenar la columna
derecha del split.

---

## 1. `hero-01-praxis-exterior.jpg`

**Uso**: Slide 1 del hero — "Zentral in Schwerte — Bahnhofstraße 12"

```
A modern dental clinic entrance on a quiet residential street in a small
German town, early morning warm golden light, warm cream-colored facade with
large floor-to-ceiling glass windows, elegant minimalist signage reading
"Dental Praxis" in subtle serif typography, a single potted olive tree beside
the entrance, warm natural sunlight casting long soft shadows on the pavement,
boutique hotel architectural aesthetic, editorial exterior photography, shot
on Leica SL2 with 35mm f/1.4, shallow depth of field, muted warm tones with
cream and sage palette, cinematic color grading, photorealistic, hyperdetailed,
Kinfolk magazine aesthetic --ar 3:4 --style raw --v 6.1
```

---

## 2. `hero-02-treatment-room.jpg`

**Uso**: Slide 2 — "Moderne Behandlungszimmer mit ruhiger Atmosphäre"

```
Modern minimalist dental treatment room interior, warm natural morning light
streaming through tall linen-curtained windows, matte cream walls, warm oak
wood cabinetry, single dental chair upholstered in soft sage green fabric,
sleek overhead examination lamp with brushed brass details, warm wooden floor,
a potted monstera plant in the corner, folded white linen towel, soft shadows
on the floor, no people, absolute calm, editorial architectural interior
photography, shot on Leica SL2 with 35mm f/1.4, warm cinematic color grading,
Cereal magazine aesthetic, photorealistic, hyperdetailed --ar 3:4 --style raw
--v 6.1
```

---

## 3. `hero-03-implant-planning.jpg`

**Uso**: Slide 3 — "Individuelle Implantatberatung & 3D-Planung"

```
Over-the-shoulder view of a dentist and a patient looking together at a
detailed 3D dental scan on a large matte monitor in a modern warm-toned
consultation room, warm afternoon sunlight filtering through a side window,
dentist wearing a tailored warm white medical coat gesturing at the screen,
patient seated in a sage green upholstered chair, muted cream walls, warm
wooden desk, brushed brass desk lamp, candid documentary moment, no posed
smiles, editorial documentary photography, shallow depth of field, shot on
Leica SL2 with 50mm f/1.4, warm cinematic color grading, photorealistic,
hyperdetailed, natural and authentic --ar 3:4 --style raw --v 6.1
```

---

## 4. `hero-04-calm-space.jpg`

**Uso**: Slide 4 — "Einfühlsame Begleitung — auch bei Zahnarztangst"

```
A peaceful waiting corner in a modern dental clinic, soft warm morning light
filtering through sheer linen curtains, single cream linen armchair with a
folded warm wool throw, small round wooden side table with a single ceramic
cup of herbal tea and a single white flower in a minimalist vase, soft grey
wool rug, matte sage green wall, warm brushed brass wall sconce glowing
softly, no people, absolute serenity, editorial architectural interior
photography, shot on Leica SL2 with 35mm f/1.4, warm cinematic color grading,
Aesop brand photography aesthetic, boutique hotel feel, photorealistic,
hyperdetailed --ar 3:4 --style raw --v 6.1
```

---

# 🏛 PRAXIS / PAGINA INTERIOR (2 imágenes)

## 5. `practice-reception.jpg`

**Uso**: /praxis/ — imagen del feature-split "Zahnmedizin mit Anspruch"

```
A welcoming modern dental clinic reception area, warm cream walls, curved
natural oak wood reception desk with subtle brass details, a single ikebana
flower arrangement on the counter, soft pendant lighting glowing warmly,
warm natural daylight from tall windows, linen curtains, comfortable cream
linen waiting chairs visible in the background, soft wool rug on warm wooden
floor, editorial architectural photography, no people, absolute calm and
welcoming feel, shot on Leica SL2 with 35mm f/1.4, warm cinematic color
grading, boutique hotel lobby aesthetic, photorealistic, hyperdetailed
--ar 4:5 --style raw --v 6.1
```

---

## 6. `practice-treatment-detail.jpg`

**Uso**: /praxis/ — segundo feature-split "Ein Dach, viele Möglichkeiten"

```
Detail shot of a modern dental treatment room from a low editorial angle,
focus on the warm wood cabinetry and brushed brass instrument tray, single
sage green dental chair softly blurred in background, warm morning light
glowing from a side window, soft shadows on the floor, folded crisp white
linen towel on the tray, single orchid plant in a ceramic pot, no people,
editorial architectural detail photography, shot on Leica SL2 with 50mm f/1.4,
shallow depth of field, warm cinematic color grading, photorealistic,
hyperdetailed --ar 4:5 --style raw --v 6.1
```

---

# 💎 IMPLANTATE / HOME FEATURE + LANDING (1 imagen principal)

## 7. `feature-implants.jpg`

**Uso**: Home feature-split "Implantate und Zahnersatz in Schwerte" +
/implantate-schwerte/ hero

```
Close-up editorial hands photography: a dentist's hands in neutral beige
nitrile gloves delicately placing a small titanium dental implant onto a
white anatomical jaw model on a warm natural oak desk, single shaft of warm
morning sunlight illuminating the implant, brushed brass precision
instruments blurred in the background, muted cream wall out of focus,
editorial hands-at-work documentary photography, shot on Leica SL2 with
90mm macro f/2.8, very shallow depth of field, warm cinematic color grading,
photorealistic, hyperdetailed, craftsmanship aesthetic --ar 4:5 --style raw
--v 6.1
```

---

# 🦷 ZAHNERSATZ (1 imagen)

## 8. `service-zahnersatz.jpg`

**Uso**: /zahnersatz-schwerte/ — feature split

```
Editorial detail photograph of a dental laboratory scene: a ceramic dental
crown being crafted on a natural oak wood workbench, warm morning light
falling from a side window, a single brass precision tool beside the crown,
soft-focus background with a sage green ceramic plant pot, folded white
linen cloth, editorial craftsmanship photography, no people, shot on Leica
SL2 with 90mm macro f/2.8, very shallow depth of field, warm cinematic color
grading, photorealistic, hyperdetailed, Kinfolk magazine aesthetic
--ar 4:5 --style raw --v 6.1
```

---

# ✨ ÄSTHETISCHE ZAHNMEDIZIN (1 imagen)

## 9. `service-aesthetics.jpg`

**Uso**: /aesthetische-zahnmedizin-schwerte/ — feature split

```
Editorial beauty photography: a clean elegant flat lay on a warm natural
oak surface, showcasing a single translucent ceramic veneer, a fine brush,
a small ceramic palette with subtle white tones, a single white peony flower
in soft focus, warm morning light from above, soft shadows, no people,
editorial still life photography, shot on Leica SL2 with 50mm f/1.4, shallow
depth of field, warm cinematic color grading, muted cream and brass palette,
photorealistic, hyperdetailed --ar 4:5 --style raw --v 6.1
```

---

# 😰 ANGSTPATIENTEN (1 imagen)

## 10. `feature-anxious-atmosphere.jpg`

**Uso**: Home feature-split "Einfühlsame Zahnbehandlung" +
/angstpatienten-schwerte/ feature split

```
A serene empty dental treatment room bathed in soft warm afternoon light,
single sage green upholstered dental chair with a folded cream wool blanket
draped over it, warm wooden floor, linen curtains gently glowing from the
window light, small wooden side table with a glass of water and a single
olive branch in a minimalist vase, matte cream walls, absolute tranquility,
no people, editorial interior photography, peaceful and inviting atmosphere,
shot on Leica SL2 with 35mm f/1.4, warm cinematic color grading, Aesop
boutique aesthetic, photorealistic, hyperdetailed --ar 4:5 --style raw --v 6.1
```

---

# 💅 DETAIL-SEITEN DE LEISTUNGEN (5 imágenes)

## 11. `service-veneers.jpg`

**Uso**: /veneers-schwerte/

```
Editorial close-up flat lay: a set of ultra-thin translucent ceramic dental
veneers arranged neatly on a white linen cloth on a warm natural oak surface,
a fine sable artist brush beside them, warm morning light from above casting
soft shadows, a single subtle shadow of a plant leaf on the background, no
people, editorial still life craftsmanship photography, shot on Leica SL2
with 90mm macro f/2.8, very shallow depth of field, warm cinematic color
grading, photorealistic, hyperdetailed --ar 4:5 --style raw --v 6.1
```

---

## 12. `service-bleaching.jpg`

**Uso**: /bleaching-schwerte/

```
Elegant editorial still life on a warm natural oak table: a single glass
vial with a translucent cool-white gel, a delicate brush, a small white
ceramic tray, soft morning light from a side window, a single dried white
flower as accent, folded linen cloth, no people, editorial product
photography for a luxury brand, shot on Leica SL2 with 50mm f/1.4, shallow
depth of field, warm cinematic color grading, muted cream and white palette,
photorealistic, hyperdetailed --ar 4:5 --style raw --v 6.1
```

---

## 13. `service-aligner.jpg`

**Uso**: /aligner-schwerte/

```
Elegant editorial still life: a single transparent dental aligner tray
resting on a folded cream linen cloth on a warm oak surface, soft warm
morning light from a side window creating subtle refractions through the
clear plastic, minimalist white ceramic bowl in soft focus background,
a single olive leaf as accent, no people, editorial product photography,
shot on Leica SL2 with 90mm macro f/2.8, shallow depth of field, warm
cinematic color grading, photorealistic, hyperdetailed --ar 4:5 --style raw
--v 6.1
```

---

## 14. `service-prophylaxe.jpg`

**Uso**: /prophylaxe-schwerte/ — imagen nueva para añadir al feature split

```
Editorial close-up of dental hygienist hands in neutral beige gloves holding
a modern ultrasonic scaler beside a small ceramic dish with sea salt crystals,
on a warm oak wood surface, warm morning light, a single folded white linen
towel, minimalist and clean composition, no face visible, editorial
documentary photography, shot on Leica SL2 with 50mm f/1.4, shallow depth
of field, warm cinematic color grading, photorealistic, hyperdetailed
--ar 4:5 --style raw --v 6.1
```

---

## 15. `service-vollnarkose.jpg`

**Uso**: /vollnarkose-zahnarzt-schwerte/ — imagen nueva para el hero

```
A calming dental operating room bathed in soft warm evening light, modern
anesthesia equipment in muted sage and cream tones, organized surgical
instruments on a brushed brass tray, warm wooden floor, a single potted
olive plant in the corner, absolute serenity and professionalism, no people,
editorial architectural photography, shot on Leica SL2 with 35mm f/1.4,
warm cinematic color grading, photorealistic, hyperdetailed --ar 4:5
--style raw --v 6.1
```

---

# 👥 TEAM — RETRATOS (6 imágenes)

**Nota importante sobre los retratos del equipo:**

El briefing del cliente pide **fotos reales del equipo real**. Estas imágenes
de Midjourney son **placeholders** para presentar la maquetación hasta que el
cliente haga la sesión fotográfica. Cuando haya fotos reales, se reemplazarán
estas.

**Tip para consistencia**: una vez generes el retrato de Dr. Turhan y estés
contento, guarda el URL de esa imagen. Luego usa `--cref <URL>` al generar
otras imágenes donde aparezca el mismo personaje.

Todos los retratos: `--ar 3:4` (formato vertical estándar).

---

## 16. `team-01-turgay-turhan.jpg`

**Rol**: Dr. Turgay Turhan — Inhaber / Zahnarzt mit Schwerpunkt Implantologie

```
Professional editorial portrait of a confident Turkish-German male dentist
in his late 40s, warm olive complexion, short salt-and-pepper hair, neatly
trimmed beard, warm genuine half-smile (not a toothy grin), wearing a crisp
tailored warm-white medical coat over a soft grey shirt, standing against a
matte warm cream wall with a soft sage green plant slightly out of focus in
background, warm afternoon natural light from a side window, dignified yet
approachable expression, magazine editorial portrait photography, shot on
Leica SL2 with 85mm f/1.4, shallow depth of field, warm cinematic color
grading, photorealistic, hyperdetailed, natural skin texture with visible
pores and subtle age lines, no plastic skin, candid feel --ar 3:4 --style
raw --v 6.1
```

---

## 17. `team-02-dentist-female.jpg`

**Rol**: Zahnärztin — Ästhetik Schwerpunkt

```
Professional editorial portrait of a European female dentist in her mid
30s, brunette hair tied back in a soft low bun, subtle makeup, warm genuine
half-smile, wearing a crisp tailored warm-white medical coat over a sage
green shirt, standing against a warm cream wall, warm morning natural light
from a side window, confident and warm expression, editorial magazine
portrait photography, shot on Leica SL2 with 85mm f/1.4, shallow depth of
field, warm cinematic color grading, photorealistic, hyperdetailed, natural
skin texture with visible pores, no plastic skin, candid and authentic feel
--ar 3:4 --style raw --v 6.1
```

---

## 18. `team-03-hygienist.jpg`

**Rol**: Dentalhygienikerin

```
Professional editorial portrait of a European female dental hygienist in
her late 20s, blonde hair loosely braided over one shoulder, natural light
makeup, warm genuine smile showing slight dimples, wearing a soft cream
scrub uniform, standing against a warm cream wall with sage green plant
slightly out of focus in background, warm morning natural light from a side
window, friendly and approachable expression, editorial magazine portrait
photography, shot on Leica SL2 with 85mm f/1.4, shallow depth of field,
warm cinematic color grading, photorealistic, hyperdetailed, natural skin
texture with visible pores, authentic and candid feel --ar 3:4 --style raw
--v 6.1
```

---

## 19. `team-04-assistant-01.jpg`

**Rol**: Zahnmedizinische Fachangestellte

```
Professional editorial portrait of a European female dental assistant in
her early 30s, dark hair in a modern shoulder-length cut, minimal natural
makeup, warm genuine smile, wearing a soft warm-white scrub uniform,
standing against a warm cream wall, warm natural afternoon light from a
side window, kind and competent expression, editorial magazine portrait
photography, shot on Leica SL2 with 85mm f/1.4, shallow depth of field,
warm cinematic color grading, photorealistic, hyperdetailed, natural skin
texture, authentic feel --ar 3:4 --style raw --v 6.1
```

---

## 20. `team-05-assistant-02.jpg`

**Rol**: Zahnmedizinische Fachangestellte

```
Professional editorial portrait of a European female dental assistant in
her mid 40s, natural grey-blonde hair in a short modern cut, minimal
makeup, warm genuine half-smile, wearing a soft cream scrub uniform,
standing against a warm cream wall with subtle brass lamp visible in
background, warm morning natural light from a side window, experienced
and calming presence, editorial magazine portrait photography, shot on
Leica SL2 with 85mm f/1.4, shallow depth of field, warm cinematic color
grading, photorealistic, hyperdetailed, natural skin texture with visible
age lines, authentic and candid feel --ar 3:4 --style raw --v 6.1
```

---

## 21. `team-06-reception.jpg`

**Rol**: Praxismanagement / Rezeption

```
Professional editorial portrait of a European female receptionist in her
early 30s, warm auburn hair in a soft modern cut, natural light makeup,
warm genuine welcoming smile, wearing a soft sage green blouse, standing
against a warm cream wall, warm morning natural light from a side window,
organized and welcoming expression, editorial magazine portrait photography,
shot on Leica SL2 with 85mm f/1.4, shallow depth of field, warm cinematic
color grading, photorealistic, hyperdetailed, natural skin texture,
authentic feel --ar 3:4 --style raw --v 6.1
```

---

# 📋 REGIONAL LANDING PAGES

**No se necesitan imágenes nuevas** para las 20 landing pages regionales
(Zahnarzt Dortmund, Implantate Hagen, etc.).

**Razón**: el briefing del cliente dice explícitamente *"keine irreführenden
Stadtbilder für Orte ohne Praxisstandort"* — no mostrar imágenes de ciudades
donde no tenemos consulta. Las landing pages regionales van al mismo sitio
(Schwerte) así que deben mostrar fotos reales de la consulta de Schwerte,
no de Dortmund, Hagen, etc.

**Qué hacer**: reutilizar en todas las landings regionales una o dos de las
fotos del bloque "Praxis" o "Hero". Por ejemplo `practice-reception.jpg` o
`hero-02-treatment-room.jpg`.

En el código actual todas apuntan a `picsum.photos/seed/dps-<ciudad>-...`. Cuando
tengas las fotos finales, cambias todas esas URLs por la misma foto de consulta
(o 2-3 rotativas).

---

# 🗂 RESUMEN — Lista de archivos a generar

| # | Filename | Dónde se usa | Aspect ratio |
|---|----------|--------------|--------------|
| 1 | `hero-01-praxis-exterior.jpg` | Home hero slide 1 | 3:4 |
| 2 | `hero-02-treatment-room.jpg` | Home hero slide 2 | 3:4 |
| 3 | `hero-03-implant-planning.jpg` | Home hero slide 3 | 3:4 |
| 4 | `hero-04-calm-space.jpg` | Home hero slide 4 | 3:4 |
| 5 | `practice-reception.jpg` | /praxis/ | 4:5 |
| 6 | `practice-treatment-detail.jpg` | /praxis/ | 4:5 |
| 7 | `feature-implants.jpg` | Home + /implantate-schwerte/ | 4:5 |
| 8 | `service-zahnersatz.jpg` | /zahnersatz-schwerte/ | 4:5 |
| 9 | `service-aesthetics.jpg` | /aesthetische-zahnmedizin-schwerte/ | 4:5 |
| 10 | `feature-anxious-atmosphere.jpg` | Home + /angstpatienten-schwerte/ | 4:5 |
| 11 | `service-veneers.jpg` | /veneers-schwerte/ | 4:5 |
| 12 | `service-bleaching.jpg` | /bleaching-schwerte/ | 4:5 |
| 13 | `service-aligner.jpg` | /aligner-schwerte/ | 4:5 |
| 14 | `service-prophylaxe.jpg` | /prophylaxe-schwerte/ | 4:5 |
| 15 | `service-vollnarkose.jpg` | /vollnarkose-zahnarzt-schwerte/ | 4:5 |
| 16 | `team-01-turgay-turhan.jpg` | /team/ + home team preview | 3:4 |
| 17 | `team-02-dentist-female.jpg` | /team/ + home team preview | 3:4 |
| 18 | `team-03-hygienist.jpg` | /team/ + home team preview | 3:4 |
| 19 | `team-04-assistant-01.jpg` | /team/ | 3:4 |
| 20 | `team-05-assistant-02.jpg` | /team/ | 3:4 |
| 21 | `team-06-reception.jpg` | /team/ | 3:4 |

**Total: 21 imágenes**

---

# 🎯 Priorización (si no generas todas de golpe)

**Prioridad 1** (impacto inmediato para presentar al cliente):
1-4 — Hero slider (4 imágenes)
7 — Feature implants
10 — Feature anxious atmosphere
16 — Dr. Turgay Turhan

**Prioridad 2** (segunda ronda):
5-6 — Praxis pages
8-9 — Zahnersatz y aesthetics overview
17-18 — Otros 2 miembros del team

**Prioridad 3** (cuando todo lo demás esté):
11-15 — Detail pages (Veneers, Bleaching, Aligner, Prophylaxe, Vollnarkose)
19-21 — Resto del team

---

# 🛠 Post-procesado sugerido

Una vez generadas, si quieres darles un toque aún más cohesivo:

1. **Lightroom / Photoshop**:
   - Temperatura: +5 a +10 (más cálido)
   - Tinte: +3 a +5 hacia magenta (carne más natural)
   - Exposición: -0.1 a -0.2 (ligeramente más oscuro, feel editorial)
   - Claridad: +5 a +10
   - Vibrancia: -5 (desaturar ligeramente)
   - Sombras: +10 (recuperar detalle)
   - Destacados: -15 (evitar clipping)

2. **Compresión**:
   - Exportar a WebP calidad 82 (ideal) o JPG calidad 85
   - Max width 1600px para las que son full-width, 1200px para las cards
   - Usar `cwebp` CLI o https://squoosh.app/

3. **Sustitución en el código**:
   Una vez tengas los archivos en `src/assets/photos/`, te puedo preparar un
   commit que reemplace todas las URLs de picsum por las rutas locales en
   una pasada.

---

**Última actualización**: generado durante el desarrollo del relaunch.
