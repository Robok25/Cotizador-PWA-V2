# Modelo inicial — Conveyor de banda modular

**Identificador:** `modular-belt-conveyor`  
**Versión:** `0.1.0-draft`  
**Estado:** prototipo de reglas; no autorizado todavía para liberar fabricación.  
**Fuente rectora:** Excel de codificación proporcionado por ingeniería.  
**Referencia de contraste:** ensamble ZIP y BOM del conveyor especial real de 1900 mm.

## 1. Jerarquía de información

1. El Excel define las reglas generales de fabricación, geometría y cantidades.
2. Los datos CAD/STEP sirven para entender ensambles y contrastar geometría.
3. La BOM del ZIP corresponde a una aplicación especial real; se usa como caso de comparación y no sustituye las reglas del Excel.
4. Las tablas de fabricante y las tablas adicionales de ingeniería gobiernan las selecciones comerciales y compatibilidades cuando sean proporcionadas.
5. Ninguna cantidad de la BOM especial se convierte automáticamente en regla general.

Cada dato debe conservar su procedencia y estado: `confirmed`, `provisional`, `pending` o `catalog`.

## 2. Reglas confirmadas para el prototipo

### 2.0 Entradas del vendedor y parámetros internos

- El vendedor captura largo, ancho útil y altura de trabajo en metros.
- El motor convierte internamente a milímetros/pulgadas cuando la regla o el catálogo lo requiera; las unidades internas siempre deben ser explícitas.
- Márgenes de corte, kerf, separaciones, tolerancias, formatos de lámina, nesting y longitudes comerciales son parámetros internos. Se seleccionan desde tablas/catálogos por material, calibre y proceso; nunca se solicitan al vendedor.
- La tabla de márgenes por material/calibre será suministrada por ingeniería e integrada como catálogo versionado.
- El flujo de cotización inicia con un equipo nuevo sin CAD/BOM. La geometría y el despiece se generan paramétricamente desde requerimientos y reglas. No existe paso de carga de archivos SolidWorks para ventas.


### 2.1 Bastidor

- Patín superior e inferior: dimensiones estándar definidas por el Excel.
- Peralte: variable; depende de la geometría de paso de la banda y del sprocket seleccionado.
- Referencia inicial: sprocket identificado con diámetro de paso de 5.1 in → peralte de referencia 5.5 in.
- No extrapolar linealmente ni crear una fórmula de peralte para otros sprockets hasta disponer de la relación geométrica o tabla de ingeniería.
- El modelo debe exponer el peralte como parámetro derivado y mostrar la fuente/estado de la regla.

### 2.2 Soportes

Regla inicial acordada para la cantidad:

`supportAssemblies = max(2, ceil(conveyorLengthMm / 1500))` (conversión interna: largo capturado en m × 1000)

- El vendedor captura el largo en metros; el motor lo convierte a milímetros para aplicar la regla.
- Separación nominal máxima indicada: 1500 mm.
- Cantidad mínima: dos ensambles.
- Redondeo siempre hacia arriba.
- La distribución y los retiros de los extremos deben verificarse en la vista geométrica. Si la regla de cantidad y la posición propuesta producen una separación real mayor a 1500 mm, el resultado debe mostrar advertencia/bloqueo; no ocultar la discrepancia.

### 2.3 Banda modular

- Calcular el recorrido geométrico completo de la banda.
- Convertir recorrido a un número entero de pasos/enlaces según el paso real del catálogo seleccionado.
- La longitud final debe respetar las reglas de montaje, unión, tensión y ajuste del fabricante.
- No asumir que `2 × largo + diámetro de sprocket` es universal.
- Mientras falten geometría, catálogo y reglas de ajuste, entregar recorrido preliminar o estado `needs_information`; no declarar longitud de compra validada.

### 2.4 Motorreductor

- Forma parte de la cotización y debe seleccionarse.
- Será un submódulo que recibe requisitos de velocidad, carga, régimen de trabajo y configuración mecánica.
- La selección requiere catálogo de motorreductores y datos de carga/arranque/servicio, además de relación de transmisión y compatibilidad de montaje.
- No inventar potencia, factor de servicio, relación, modelo ni precio. Mostrar datos faltantes y estado de selección.

### 2.5 Flecha, chumacera y sprocket

- La flecha de fabricación indicada por el Excel es de 1.5 in.
- La chumacera mencionada corresponde a un eje/barreno nominal de 1.25 in.
- No igualar ambos diámetros ni modificar el Excel para hacerlos coincidir.
- La solución de interfaz (por ejemplo, escalón, muñón, adaptador u otra configuración) queda pendiente de plano/detalle mecánico y verificación de montaje.
- La compatibilidad debe quedar como incidencia técnica visible, no resolverse mediante una suposición silenciosa.

### 2.6 Tornillería

- No inferir cantidades generales a partir de la BOM especial.
- Se agregará una tabla de tornillería por componente/ensamble proporcionada por ingeniería.
- Hasta recibirla, marcar tornillería como pendiente o excluir su cantidad detallada del cálculo, dejando advertencia explícita.

## 3. Uso del caso especial de 1900 mm

El conveyor del ZIP es una aplicación especial real. Se utilizará para:
- comparar el resultado del modelo general contra la fabricación especial;
- identificar piezas adicionales, omisiones y variantes;
- registrar excepciones específicas del caso;
- validar geometría cuando existan planos/dimensiones confirmadas.

No se utilizará para calibrar automáticamente las reglas generales ni para forzar coincidencia de cantidades.

## 4. Estrategia del primer prototipo visible

El prototipo debe permitir capturar dimensiones comerciales básicas y generar un resultado explicable por componente:

- valor calculado o cantidad;
- regla aplicada;
- datos de entrada usados;
- unidad;
- fuente;
- estado de validación;
- advertencias y datos faltantes.

Se debe poder ejecutar aunque existan componentes pendientes, siempre que la salida se identifique como preliminar y no se presente como cotización de fabricación validada.

## 5. Pendientes que el prototipo debe hacer visibles

| Área | Información necesaria | Comportamiento provisional |
|---|---|---|
| Peralte | Relación geométrica entre diámetro de paso, sprocket y peralte | Solo referencia 5.1 in → 5.5 in; otras variantes pendientes |
| Soportes | Ubicación/retiros y criterio de distribución | Calcular cantidad; validar separación geométrica y advertir si excede |
| Banda | Catálogo/paso, geometría de retorno, centros, tensión y unión | Recorrido preliminar; pasos enteros solo con paso de catálogo |
| Motorreductor | Carga, velocidad, ciclo, servicio, catálogo y montaje | Selección pendiente; no inventar modelo |
| Flecha/chumacera | Detalle de transición 1.5 in a 1.25 in y plano de montaje | Incidencia de compatibilidad visible |
| Tornillería | Tabla de cantidad por componente | Pendiente |
| Materiales/procesos | Especificación completa y parámetros de fabricación | Pendiente cuando no exista fuente aprobada |

## 6. Criterio de salida

Estados permitidos:
- `preliminary`: resultado útil para revisar el comportamiento del modelo, con pendientes visibles.
- `technical_review`: requiere decisión de ingeniería.
- `validated`: reglas, geometría, catálogos y compatibilidades validados.
- `blocked`: falta un dato crítico para producir un resultado seguro.

El objetivo de esta versión es hacer visible qué calcula el sistema y dónde necesita información adicional. No debe ocultar faltantes ni presentar hipótesis como datos confirmados.
