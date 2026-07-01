/* ============================================================
   PRODUCTOS
   Este es el ÚNICO archivo que necesitás editar para agregar,
   quitar o modificar productos. No hace falta tocar HTML ni CSS.

   Para agregar un producto nuevo, copiá un bloque { ... } completo,
   pegalo antes del ] de cierre, y completá los campos.

   Campos:
   - id:       un número único (nunca repetido)
   - name:     nombre del producto
   - category: categoría (se usa para generar los filtros solo)
   - blurb:    1-2 frases contando por qué lo recomendás
   - image:    URL de una imagen del producto (dejá "" si no tenés
               una todavía y se muestra un cuadro de reemplazo)
   - link:     tu enlace de afiliado de Amazon (el que genera
               SiteStripe cuando estás logueado en Amazon Asociados)
   - badge:    (opcional) texto corto tipo "Más vendido" — dejá ""
               si no querés mostrar nada
   ============================================================ */

const PRODUCTS = [
  {
    id: 1,
    name: "Cafetera de goteo compacta",
    category: "Cocina",
    blurb: "La uso todas las mañanas hace un año. Simple, silenciosa y no ocupa lugar.",
    image: "",
    link: "https://www.amazon.com/tu-enlace-de-afiliado-1",
    badge: "Favorito"
  },
  {
    id: 2,
    name: "Auriculares con cancelación de ruido",
    category: "Tecnología",
    blurb: "Ideales para viajar o para concentrarte en casa. Buena batería.",
    image: "",
    link: "https://www.amazon.com/tu-enlace-de-afiliado-2",
    badge: ""
  },
  {
    id: 3,
    name: "Set de sábanas de algodón",
    category: "Hogar",
    blurb: "Relación precio-calidad muy buena, se sienten premium sin serlo.",
    image: "",
    link: "https://www.amazon.com/tu-enlace-de-afiliado-3",
    badge: ""
  },
  {
    id: 4,
    name: "Botella térmica de acero",
    category: "Deporte",
    blurb: "Mantiene el frío todo el día. La llevo a todos lados.",
    image: "",
    link: "https://www.amazon.com/tu-enlace-de-afiliado-4",
    badge: "Más vendido"
  },
  {
    id: 5,
    name: "Lámpara de escritorio regulable",
    category: "Hogar",
    blurb: "Tres niveles de luz, ideal para trabajar de noche sin cansar la vista.",
    image: "",
    link: "https://www.amazon.com/tu-enlace-de-afiliado-5",
    badge: ""
  },
  {
    id: 6,
    name: "Mochila para notebook",
    category: "Tecnología",
    blurb: "Compartimento acolchado, resistente al agua. Aguantó dos años de uso diario.",
    image: "",
    link: "https://www.amazon.com/tu-enlace-de-afiliado-6",
    badge: ""
  }
];
