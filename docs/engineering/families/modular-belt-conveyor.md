# Modelo de ingeniería — Conveyor de Banda Modular

## 1. Alcance y estado

Este documento define la primera especificación de familia para ConveyorQuote. La aplicación cotiza el equipo; el vendedor captura requerimientos del cliente y el motor calcula internamente geometría, componentes, fabricación y costos.

Los estados de información se deben conservar por dato: `provided`, `catalog`, `calculated`, `assumed`, `validated` o `unknown`. Una cantidad extraída de una BOM de referencia no se convierte automáticamente en una regla paramétrica.

### Decisiones confirmadas por el responsable del modelo

| Tema | Regla aprobada | Estado |
|---|---|---|
| Soportes | Separación máxima de 1,500 mm y mínimo de dos ensambles por conveyor. | Confirmado |
| Motorreductor | Forma parte de la cotización y debe calcularse/seleccionarse. | Confirmado; selección pendiente de datos y catálogo |
| Banda | Se calcula automáticamente desde el recorrido y se redondea a pasos enteros compatibles con el catálogo del fabricante. | Confirmado; geometría y catálogo pendientes |
| BOM de referencia | El BOM del ZIP mezcla cantidades reales y provisionales. Se usa para contraste, no como fuente maestra de cantidades. | Confirmado |

## 2. Captura comercial

La captura del vendedor debe limitarse a datos que el cliente puede definir o validar. Como mínimo, el modelo deberá contemplar:

- Largo total requerido.
- Ancho útil requerido.
- Altura de trabajo.
- Tipo de banda modular disponible en el catálogo.
- Características del producto: dimensiones, masa/peso y forma de apoyo.
- Velocidad o producción requerida.
- Condiciones de operación y ambiente que afecten la selección.
- Accesorios solicitados: guías, guardas, topes y otros complementos.

La lista definitiva de campos y unidades se validará con el responsable comercial. No exponer al vendedor parámetros internos de fabricación como formatos de lámina, kerf, factor K, radios de doblez, tolerancias de taller, separaciones de nesting ni tarifas de proceso.

## 3. Parámetros internos

Los siguientes datos pertenecen al motor y a los catálogos administrados por ingeniería:

- Formatos y espesores de materia prima.
- Materiales, grados, perfiles y dimensiones comerciales.
- Reglas de corte, doblez, maquinado y soldadura.
- Tolerancias y criterios de fabricación.
- Catálogo de bandas: familia, paso, geometría de articulación, ancho modular, límites de corte y reglas de longitud.
- Catálogo de sprockets: paso compatible, número de dientes, diámetro de paso y geometría de montaje.
- Catálogo de chumaceras, flechas, acoplamientos y motorreductores.
- Costos y tiempos estándar.

Cada parámetro debe tener unidad, fuente, versión, fecha de vigencia y estado de validación.

## 4. Submodelo de soportes

### Regla aprobada

- Debe haber al menos dos ensambles de soporte.
- La distancia entre soportes consecutivos no debe superar 1,500 mm.

### Lógica de cálculo

La cantidad se determina por la longitud efectiva que realmente debe quedar soportada, la separación máxima y la geometría de colocación. No usar redondeo al entero más cercano.

Si ingeniería confirma que los soportes se distribuyen desde ambos extremos del tramo efectivo, sin voladizos adicionales, la regla geométrica inicial es:

- intervalos requeridos = techo(longitud efectiva / 1,500 mm)
- cantidad de soportes = máximo(2, intervalos requeridos + 1)

Esta expresión queda condicionada a validar los retiros de extremo, voladizos, posiciones permitidas y si existen soportes compartidos entre módulos. La longitud efectiva y las posiciones deberán quedar explícitas en el resultado del cálculo.

## 5. Submodelo de banda modular

### Regla aprobada

La banda se calcula automáticamente a partir del recorrido geométrico y debe ajustarse a un número entero de pasos del producto seleccionado.

### Secuencia requerida

1. Resolver la geometría del recorrido completo de la banda, incluyendo tramos rectos, envolvimientos, retornos, tensado y cualquier desviación que exista en el diseño.
2. Obtener la longitud requerida sobre la línea de paso definida por el fabricante.
3. Convertir la longitud a pasos usando el paso nominal de la banda seleccionada.
4. Aplicar únicamente los criterios de ajuste permitidos por el fabricante y por el diseño de tensado.
5. Entregar cantidad entera de pasos, longitud resultante, diferencia respecto al recorrido teórico y referencias del catálogo usadas.

No usar como regla universal la aproximación “dos veces el largo más el diámetro del sprocket”. Esa expresión solo podría aplicar a una geometría simplificada y no sustituye el recorrido real. No generar una cantidad de compra definitiva hasta cargar el catálogo del fabricante y validar el método de ajuste.

## 6. Submodelo de motorreductor

El motorreductor forma parte de la cotización. El motor de ingeniería deberá seleccionar una combinación compatible con la aplicación, no limitarse a asignar una potencia fija.

Datos necesarios para cerrar el dimensionamiento:

- Masa del producto y carga máxima simultánea sobre el transportador.
- Velocidad lineal solicitada.
- Ancho, longitud, inclinación y configuración del conveyor.
- Masa y resistencia al movimiento de la banda y elementos móviles.
- Condiciones de arranque, frecuencia de arranques y régimen de servicio.
- Tipo de transmisión entre reductor y flecha motriz.
- Alimentación eléctrica, montaje, orientación y restricciones físicas.
- Factores de servicio y criterios de diseño aprobados.

Resultados requeridos: potencia calculada, velocidad de salida, relación de reducción, torque requerido/disponible, margen de selección, modelo comercial candidato y justificación. Fórmulas, factores y catálogo deben tener fuente verificable y aprobación de ingeniería antes de usarse para cotizaciones vinculantes.

## 7. Bastidor, módulos y piezas

El Excel de codificación y el ZIP de SolidWorks/STEP son fuentes de referencia para identificar componentes y dependencias. De la especificación preliminar recibida:

- Lámina de referencia: 48 × 120 pulgadas.
- Módulos longitudinales de bastidor: hasta 120 pulgadas.
- Bastidor tipo C con patín superior nominal de 1 pulgada, patín inferior nominal de 2.5 pulgadas y peralte nominal de 5.5 pulgadas; el peralte depende de la geometría de banda/sprocket.
- Bastidor y pieza simétrica: uno de cada uno por módulo, sujeto a confirmar uniones y extremos.
- Separadores, placas, flechas, sufrideras, guías y soportes se calcularán desde reglas parametrizadas, no copiando cantidades de una BOM mixta.

Estas dimensiones y relaciones se conservan como datos recibidos o reglas preliminares hasta que se validen con planos y criterios de fabricación. No son todavía parámetros liberados para fabricación.

## 8. BOM de referencia y trazabilidad

La BOM del equipo de 1,900 mm contiene una mezcla de cantidades reales y provisionales. Por ello:

- Las cantidades de BOM son datos de contraste, no constantes del motor.
- Cada línea debe marcarse como confirmada, provisional o pendiente.
- Las cantidades calculadas deben compararse contra BOM y mostrar diferencias; no forzar el cálculo para que coincida.
- Una cantidad solo pasa a confirmada cuando se conoce su regla, sus dependencias y la fuente de validación.
- Las discrepancias deben registrarse como incidencias de ingeniería con referencia a pieza, ensamble y revisión.

El BOM reportado incluye, entre otros: bastidor y simétrico, separadores y placas, chumaceras, flechas conducida/motriz, soportes de carga, sufrideras, sprockets, guías laterales, ensambles de soporte, tornillería, espárragos y banda modular. Las cantidades exactas no deben fijarse en el modelo paramétrico hasta clasificar las líneas de la BOM.

## 9. Pendientes técnicos que bloquean liberación de reglas

1. Confirmar posiciones/retiros de soportes y si la separación se mide entre centros.
2. Completar geometría del recorrido de banda y cargar catálogo del fabricante con paso y restricciones de ajuste.
3. Definir carga, velocidad, régimen de servicio, transmisión y catálogo para selección de motorreductor.
4. Resolver compatibilidad de chumacera MUCNFL206-20 con flecha cuadrada de 1.5 pulgadas y sistema de fijación.
5. Conciliar reglas y cantidades de separadores, soportes de carga, sufrideras inferiores y complementos.
6. Definir empalmes y distribución de tramos para guías laterales.
7. Integrar tornillería y elementos de unión mediante reglas de ensamble.
8. Confirmar materiales, grados, espesores, radios/factores de doblez, tolerancias y rutas de fabricación.
9. Definir unidad canónica interna y conversiones; conservar unidades originales de la fuente.

## 10. Pruebas de aceptación del motor

- Nunca generar menos de dos ensambles de soporte.
- Ninguna separación entre soportes consecutivos excede 1,500 mm.
- Los soportes se ubican según retiros y voladizos aprobados.
- La banda siempre termina en un número entero de pasos compatible con el catálogo seleccionado.
- El recorrido de banda incluye todos los tramos y envolvimientos de la geometría.
- El motorreductor seleccionado satisface las condiciones de carga, velocidad y servicio registradas.
- Las cantidades de BOM provisional no alteran silenciosamente los resultados calculados.
- Cada resultado conserva entradas, parámetros, fuentes, versión de reglas y estado de validación.
- Si falta un dato crítico, el cálculo queda bloqueado o en revisión técnica; no se inventa un valor.

## 11. Fuentes del modelo

- Archivo de codificación proporcionado: `Codificacion para plataforma.xlsx`.
- Paquete CAD proporcionado: `PC-1743-PM-E-00(1).zip`, con ensambles, piezas, planos, STEP y BOM CSV.
- Confirmaciones del responsable del modelo en la conversación de definición del primer ConveyorQuote.

Las fuentes CAD y BOM describen el prototipo de referencia; no sustituyen planos liberados ni especificaciones del fabricante. Las fórmulas de dimensionamiento y selección deberán añadir referencias técnicas concretas antes de validarse.
