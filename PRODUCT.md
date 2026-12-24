# Wotafak23 Boutique · producto

Catálogo en línea de Wotafak23 Boutique, tienda mexicana de sneakers (sobre
todo), gorras, playeras, bolsas y otra ropa, para quien sigue el streetwear.
Enseña el drop de la semana para que cada quien elija un modelo y pregunte por
él en WhatsApp con su REF, sin prometer precio ni talla. Lema: «Sneakers
exclusivos para tu estilo».

## Quién lo usa

| Persona                 | Qué hace con la app                                     | Con qué frecuencia     | Qué sabe de tecnología                  |
| ----------------------- | ------------------------------------------------------- | ---------------------- | --------------------------------------- |
| Quien compra streetwear | Ve el drop, busca o filtra, y manda la REF por WhatsApp | Con cada drop, semanal | Medio: llega desde Instagram y WhatsApp |

Sólo compradores. La tienda no se administra desde aquí.

## Dónde y con qué

- **Dispositivo:** teléfono, sobre todo.
- **Entorno:** en la calle o con prisa.
- **Conexión:** datos del teléfono; sin confirmar si es intermitente.
- **Edad o vista:** no se sabe si hay personas mayores o con la vista cansada.
  Mientras no se sepa, la letra se queda en los valores de la plantilla.

## Tareas por frecuencia

1. Ver el drop de la semana: tiene que quedar a un toque.
2. Elegir un modelo y mandar su REF por WhatsApp para confirmar talla, precio y
   disponibilidad.
3. Buscar y filtrar por tipo (sneakers, gorras, playeras, bolsas, ropa) y por
   marca. Nunca por talla ni por precio. Las fotos aún no traen tipo ni marca
   (`docs/catalog-contract.md`): el filtro espera a que los traigan.
4. Saber cómo apartar: con un anticipo de $300 como mínimo, por transferencia o
   en efectivo, después de confirmar con el proveedor. El resto se abona a su
   ritmo, en máximo 4 semanas, y se entrega al liquidar (D-10).
5. Ver los drops anteriores, semana por semana, desde el primero (D-7).

## Restricciones

Las rules de `frontend-standards` leen estos valores. Cámbialos aquí, no en el código.

| Restricción          | Valor                          | Por qué                                                                            |
| -------------------- | ------------------------------ | ---------------------------------------------------------------------------------- |
| Cuerpo de texto      | 16 px                          | El de la plantilla, mientras no se sepa si hay vista cansada                       |
| Letra mínima         | 12 px                          | Ídem                                                                               |
| Objetivo táctil      | 48 px                          | Se usa en la calle y con prisa                                                     |
| Anchos               | 360–1920 px                    | El teléfono es el uso principal, desde 360 px                                      |
| Diseño base          | Teléfono primero               | Se usa sobre todo en el teléfono (`CONFIG.mobileFirst` en Stylelint)               |
| Temas                | Oscuro primero; claro a elegir | La marca es negra («noche» de las publicaciones); el claro sale de «estudio» (D-5) |
| Encabezado de página | Admite acciones                | Buscar y filtrar por tipo y marca                                                  |
| Zona horaria         | America/Mexico_City, 24 h      |                                                                                    |
| Moneda               | MXN                            | El único monto visible es el anticipo                                              |
| Idioma y tono        | Español, de tú                 | Hype streetwear, frases cortas; la urgencia va en el drop, nunca en existencias    |
| Movimiento           | Normal                         |                                                                                    |

## Lo que no es

- Ni marketplace: sólo vende Wotafak23 Boutique.
- Sin cobro en línea: se aparta con anticipo, por transferencia o en efectivo,
  después de confirmar con el proveedor.
- Sin cuentas de cliente.
- Sin precios ni tallas: no se conocen hasta preguntarle al proveedor, y
  publicarlos es prometer algo que puede no existir. El único monto visible es
  el anticipo.
- Sin existencias: nunca «quedan 3 pares» ni «hay todas las tallas».
- Sin panel de pedidos: los pedidos se llevan en Google Sheets y Telegram.
