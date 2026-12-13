# El col·leccionista digital

Aplicació web feta amb **Nuxt 4** per explorar receptes de cuina: cercar-les, navegar per categories, consultar-ne els detalls i guardar una col·lecció personal de favorits.

## Temàtica i API

- **Temàtica:** receptes de cuina.
- **API:** [TheMealDB](https://www.themealdb.com/api.php) (gratuïta, sense clau).
- Endpoints utilitzats:
  - `categories.php` — llistat de categories
  - `search.php?s=` — cerca per nom
  - `filter.php?c=` — receptes d'una categoria
  - `lookup.php?i=` — detall d'una recepta

## Tecnologies

Nuxt 4, Vue 3 (Composition API), Axios, Pinia i JavaScript.

## Instal·lació i execució

Requisits: Node.js 20 o superior.

```bash
git clone <URL_DEL_REPOSITORI>
cd colleccionista
npm install
npm run dev
```

L'aplicació s'obre a `http://localhost:3000`.

## Estructura de carpetes

```
app/
├── app.vue                    # Punt d'entrada: NuxtLayout + NuxtPage
├── layouts/default.vue        # Estructura comuna: menú, contingut (slot) i peu
├── pages/
│   ├── index.vue              # Inici: llistat de categories
│   ├── search.vue             # Cercador de receptes
│   ├── favorites.vue          # Col·lecció de favorits
│   ├── category/[name].vue    # Receptes d'una categoria (ruta dinàmica)
│   └── item/[id].vue          # Detall d'una recepta (ruta dinàmica)
├── components/
│   ├── ItemCard.vue           # Targeta reutilitzable (props + slot "actions")
│   └── SearchBar.vue          # Barra de cerca (v-model + emit "search")
├── services/
│   └── communicationManager.js  # Peticions HTTP amb Axios
├── composables/
│   ├── useSearch.js           # Lògica reactiva de la cerca
│   ├── useCategories.js       # Lògica de categories
│   └── useItem.js             # Detall amb useAsyncData
└── stores/
    └── favoritesStore.js      # Estat global dels favorits (Pinia)
server/api/hello.js            # Endpoint de prova (ampliació)
nuxt.config.ts                 # Configuració: mòduls, autoimports i runtimeConfig
```

Les rutes es generen automàticament a partir de `app/pages/`, sense definir cap router manualment.

## Responsabilitats

**CommunicationManager** (`services/communicationManager.js`)
Centralitza tota la comunicació HTTP amb l'API. Crea una instància d'Axios amb `axios.create()` i la URL base definida a `runtimeConfig.public.apiBase`. Coneix els endpoints i retorna dades (promeses). No té estat reactiu ni depèn de cap component.

**Composables** (`composables/`)
Organitzen la lògica de l'aplicació amb la reactivitat de Vue. Fan servir el CommunicationManager i gestionen les dades, l'estat de càrrega i els errors. Retornen refs, computeds i funcions perquè les pàgines només s'ocupin de mostrar la interfície. Nuxt els importa automàticament.

**Pinia** (`stores/favoritesStore.js`)
Guarda l'estat global dels favorits, compartit entre totes les pàgines. Permet afegir, eliminar i consultar favorits evitant duplicats. A més, els desa a `localStorage` perquè es conservin en recarregar el navegador. Com que `localStorage` només existeix al client, es carrega dins d'`onMounted` al layout.

**Components**
`ItemCard` només rep dades per props i no accedeix ni a l'store ni a l'API. Cada pàgina hi afegeix els seus botons mitjançant el slot `actions`. `SearchBar` sincronitza el text amb `v-model` i emet `search`.

## Ús de useAsyncData()

S'utilitza a `composables/useItem.js`, que fa servir la pàgina de detall `item/[id].vue`.

**Per què:** a la pàgina de detall s'hi pot accedir directament per URL (per exemple, `/item/52772`). Amb `useAsyncData()`, Nuxt fa la petició **al servidor (SSR)** i envia l'HTML ja amb el contingut de la recepta, cosa que millora la indexació i fa que el contingut sigui visible abans. Després transfereix les dades al navegador durant la hidratació, de manera que **la petició no es repeteix**. També ens dona els estats `status` i `error` i la funció `refresh()` per tornar-ho a provar.

No calia canviar Axios per `$fetch`: dins d'`useAsyncData()` es reutilitza el CommunicationManager.

En canvi, la cerca es fa al navegador, perquè depèn del que escriu l'usuari en cada moment. Es pot comprovar amb `Ctrl+U`: el codi font de `/item/52772` conté la recepta, mentre que el de `/search` no conté els resultats.