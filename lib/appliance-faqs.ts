/**
 * Preguntas específicas de cada aparato. Complementan las dos preguntas
 * generadas a partir del escenario (coste mensual y por qué varía) con dudas
 * propias del aparato: cómo leer su etiqueta, errores de cálculo frecuentes y
 * decisiones habituales.
 *
 * Criterio editorial: las respuestas solo usan definiciones de etiqueta,
 * física básica o aritmética sobre el ejemplo visible. Cualquier cifra es un
 * cálculo reproducible o un ejemplo identificado como tal, nunca un consumo
 * «típico» de mercado.
 */
export type ApplianceFaq = {
  question: string;
  answer: string;
};

export const APPLIANCE_FAQS: Record<string, ApplianceFaq[]> = {
  "aire-acondicionado": [
    {
      question: "¿Qué diferencia hay entre frigorías, BTU y vatios eléctricos?",
      answer:
        "Las frigorías y los BTU/h describen el calor que el equipo retira de la estancia, no la electricidad que consume. Un vatio térmico equivale a unos 3,41 BTU/h, así que un equipo de 9.000 BTU/h mueve alrededor de 2,6 kW de calor. La electricidad necesaria para hacerlo es bastante menor y depende de su eficiencia: es la potencia eléctrica de entrada la que debes usar en la calculadora.",
    },
    {
      question: "¿Qué significa el SEER de la etiqueta y cómo afecta a la factura?",
      answer:
        "El SEER es la eficiencia estacional en frío: cuántas unidades de calor retira el equipo por cada unidad de electricidad a lo largo de una temporada normalizada. Con la misma necesidad de frío, un equipo con SEER 8 consume un 25 % menos de electricidad que otro con SEER 6, porque 6 ÷ 8 = 0,75. Compara siempre modelos de capacidad parecida y en el mismo modo.",
    },
    {
      question: "¿Consume más encenderlo y apagarlo o dejarlo funcionando todo el día?",
      answer:
        "Depende de cuánto calor entra en la vivienda mientras está apagado. Si la estancia va a estar vacía varias horas, apagarlo suele evitar trabajo inútil. Si solo sales un rato en las horas de más calor, un inverter puede mantener la temperatura modulando a baja potencia en lugar de recuperar después varios grados a máxima potencia. Un medidor en la línea o los datos de consumo de la propia máquina permiten comparar ambos hábitos con tu casa real.",
    },
  ],
  ventilador: [
    {
      question: "¿Cuánto cuesta una hora de ventilador frente a una de aire acondicionado?",
      answer:
        "Con los ejemplos editables de VatioClaro, 50 W durante una hora son 0,05 kWh y, a 0,25 €/kWh, cuestan 0,0125 €. Un aire acondicionado de 1.000 W de entrada necesita 1 kWh y 0,25 € en esa misma hora, veinte veces más. La comparación solo tiene sentido si el ventilador te da el confort que necesitas; si no, seguirás encendiendo el aire.",
    },
    {
      question: "¿Sirve de algo dejar el ventilador encendido en una habitación vacía?",
      answer:
        "No para refrescar. El ventilador no baja la temperatura del aire: mejora la sensación térmica de las personas al mover el aire sobre la piel. En una habitación sin nadie solo gasta electricidad, y además el motor añade una pequeña cantidad de calor. La excepción es cuando lo usas para crear corriente con una ventana abierta por la noche.",
    },
    {
      question: "¿Cómo sé cuántos vatios consume mi ventilador en cada velocidad?",
      answer:
        "La etiqueta o el manual suelen indicar la potencia máxima, que corresponde a la velocidad más alta. Para conocer las velocidades intermedias, lo más fiable es medir con un medidor de enchufe durante unos minutos en cada posición. Si el ventilador tiene luz integrada, mide con ella encendida y apagada para separar ambos consumos.",
    },
  ],
  horno: [
    {
      question: "¿Qué indica la etiqueta energética de un horno eléctrico?",
      answer:
        "La etiqueta de los hornos eléctricos domésticos declara el consumo por ciclo en kWh en un ensayo normalizado, en modo convencional y, si lo tiene, en modo con ventilador. Ese dato es mejor punto de partida que la potencia máxima impresa en la placa, porque ya incluye que las resistencias se encienden y apagan para mantener la temperatura.",
    },
    {
      question: "¿Gasta menos el horno con ventilador que en modo convencional?",
      answer:
        "Con frecuencia sí, porque el aire en movimiento transmite el calor de forma más uniforme y permite cocinar a menor temperatura o durante menos tiempo. No es una regla fija: compara los dos kWh por ciclo de la etiqueta de tu modelo y ajusta la receta, ya que muchas indican temperaturas pensadas para el modo convencional.",
    },
    {
      question: "¿Por qué no debo multiplicar la potencia máxima por todo el tiempo de cocción?",
      answer:
        "Porque las resistencias solo funcionan a plena potencia mientras el horno sube de temperatura. Después, el termostato las activa por intervalos. Un horno de 2.500 W durante una hora daría 2,5 kWh con esa cuenta, pero el consumo real de una cocción suele ser inferior. Un medidor en la línea o el kWh por ciclo de la etiqueta dan una cifra más realista.",
    },
  ],
  "termo-electrico": [
    {
      question: "¿Cuánta energía hace falta para calentar el agua de una ducha?",
      answer:
        "Calentar 1 litro de agua 1 °C requiere unos 1,16 Wh, de modo que 1 kWh calienta unos 860 litros un grado. Si una ducha usa 50 litros que pasan de 15 °C a 40 °C, la energía útil es 50 × 25 ÷ 860 ≈ 1,45 kWh. El termo consume algo más por las pérdidas del depósito y de las tuberías. Litros y temperaturas son un ejemplo que puedes cambiar por los de tu casa.",
    },
    {
      question: "¿Conviene apagar el termo por la noche o cuando salgo de casa?",
      answer:
        "Apagarlo reduce las pérdidas de mantener el agua caliente, pero obliga a recalentar después todo el depósito. El ahorro será mayor cuanto peor aislado esté el termo y cuanto más tiempo pase apagado. Si tu tarifa tiene precios distintos por periodos, programarlo para que caliente en las horas más baratas puede ahorrar más que apagarlo. Sigue siempre las indicaciones sanitarias del fabricante sobre la temperatura mínima.",
    },
    {
      question: "¿Por qué el termo gasta más en invierno si me ducho igual?",
      answer:
        "Porque el agua de red llega más fría. Con la misma temperatura de ducha, el termo tiene que subir más grados cada litro. En el ejemplo anterior, pasar de 15 °C a 10 °C de entrada aumenta el salto de 25 °C a 30 °C, es decir, un 20 % más de energía para el mismo volumen de agua.",
    },
  ],
  ordenador: [
    {
      question: "Mi fuente de alimentación es de 750 W, ¿consume siempre eso?",
      answer:
        "No. Los 750 W son la potencia máxima que la fuente puede entregar a los componentes. El ordenador solo toma de la red lo que necesita en cada momento, más las pérdidas de la propia fuente. Escribiendo o navegando la demanda puede ser una fracción de ese valor; en un juego exigente o un renderizado se acerca más al límite.",
    },
    {
      question: "¿Consume mucho menos un portátil que un sobremesa?",
      answer:
        "Normalmente sí, porque sus componentes están diseñados para funcionar con batería y la pantalla es más pequeña. La forma de comprobarlo en tu caso es medir el cargador del portátil en el enchufe durante una sesión de trabajo y compararlo con el sobremesa más su monitor en la misma tarea.",
    },
    {
      question: "¿Cuánto cuesta dejar el ordenador encendido por la noche?",
      answer:
        "Depende de si queda en reposo, suspendido o apagado. Con un consumo en reposo de ejemplo de 60 W durante 8 horas se gastan 0,48 kWh, unos 0,12 € por noche a 0,25 €/kWh, y más de 40 € al año si ocurre todas las noches. La suspensión reduce ese consumo a unos pocos vatios. Mide el tuyo en cada estado para saber qué te conviene.",
    },
  ],
  secadora: [
    {
      question: "¿Cuánto cuesta un ciclo de secadora?",
      answer:
        "Divide los kWh por 100 ciclos de la etiqueta entre 100 y multiplica por tu precio de energía. Con el ejemplo de 140 kWh/100 ciclos, un ciclo son 1,4 kWh y cuesta 0,35 € a 0,25 €/kWh. Una carga pequeña o un programa de secado extra cambian el resultado, porque la etiqueta se refiere a los programas de ensayo.",
    },
    {
      question: "¿Qué ahorra una secadora de bomba de calor frente a una de condensación?",
      answer:
        "La bomba de calor reutiliza el calor del aire húmedo en lugar de calentar siempre aire nuevo con una resistencia, por lo que suele necesitar bastante menos electricidad por ciclo. Para saber cuánto ahorras tú, compara los kWh por 100 ciclos de los dos modelos y multiplica la diferencia por los ciclos que haces al año y tu precio por kWh. Los ciclos suelen ser más largos.",
    },
    {
      question: "¿Por qué influye el centrifugado de la lavadora en la secadora?",
      answer:
        "Porque la secadora gasta la mayor parte de su energía en evaporar el agua que queda en la ropa. Una lavadora que centrifuga más deja menos humedad residual y la secadora necesita menos tiempo. En la etiqueta de la lavadora, la clase de eficiencia de centrifugado resume ese dato.",
    },
  ],
  "router-wifi": [
    {
      question: "¿Cuánto consume un router al año?",
      answer:
        "Multiplica sus vatios por las 8.760 horas del año. Con el ejemplo de 10 W, son 87,6 kWh al año, unos 21,90 € a 0,25 €/kWh. Si tienes ONT de fibra, repetidores o nodos mesh, cada equipo suma su propio consumo y conviene medir la regleta completa.",
    },
    {
      question: "¿Merece la pena apagar el router por la noche?",
      answer:
        "Con 10 W, apagarlo 8 horas cada noche ahorra unos 29 kWh al año, alrededor de 7 € a 0,25 €/kWh. Es un ahorro pequeño, que puede no compensar si el router da servicio a teléfono fijo, alarma, cámaras o domótica. Muchos routers permiten programar el apagado solo del wifi, lo que mantiene los servicios cableados.",
    },
    {
      question: "¿Cómo mido el consumo real de mi router?",
      answer:
        "Conecta el transformador del router a un medidor de enchufe y deja que registre al menos un día completo, ya que el consumo sube cuando hay tráfico o varios dispositivos conectados. Divide los kWh registrados entre las horas medidas para obtener la potencia media que puedes introducir en la calculadora.",
    },
  ],
  frigorifico: [
    {
      question: "¿Cómo paso los kWh/año de la etiqueta a euros al mes?",
      answer:
        "Divide los kWh/año entre 12 y multiplica por tu precio de energía. Con la referencia de 181 kWh/año, la media es de 15,1 kWh al mes, unos 3,77 € a 0,25 €/kWh. El dato de etiqueta procede de un ensayo normalizado; en verano, junto a un horno o con muchas aperturas de puerta, el consumo real puede ser mayor.",
    },
    {
      question: "¿Cuánto ahorro cambiando un frigorífico antiguo por uno más eficiente?",
      answer:
        "Si tu frigorífico actual no tiene etiqueta visible, mide su consumo con un medidor de enchufe durante al menos una semana y extrapólalo a un año. Resta los kWh/año del modelo nuevo y multiplica la diferencia por tu precio. Para decidir, compara ese ahorro anual con el precio del aparato en la calculadora de amortización.",
    },
    {
      question: "¿Por qué el frigorífico hace ruido a ratos y a veces está en silencio?",
      answer:
        "Porque el compresor se enciende y se apaga según el termostato. Cuando está en marcha, consume su potencia de funcionamiento; en pausa, apenas consume. Por eso la potencia de la placa no sirve para estimar el gasto multiplicándola por 24 horas: el consumo anual de la etiqueta ya incluye ese funcionamiento a intervalos.",
    },
  ],
  lavadora: [
    {
      question: "¿Qué es el programa Eco 40-60 de la etiqueta?",
      answer:
        "Es el programa con el que se mide el consumo de la etiqueta energética europea de las lavadoras. Está pensado para ropa de algodón con suciedad normal que admite lavado a 40 °C o 60 °C y suele durar más que otros programas porque usa menos temperatura y más tiempo. Los kWh por 100 ciclos de la etiqueta se refieren a ese programa.",
    },
    {
      question: "¿Lavar con agua fría ahorra mucho?",
      answer:
        "Calentar el agua es una de las partes que más energía consume en un lavado. Por eso un programa en frío o a 30 °C suele gastar bastante menos que uno a 60 °C con la misma carga. Comprueba la diferencia en tu modelo con un medidor de enchufe durante dos lavados comparables.",
    },
    {
      question: "¿Qué otros datos da la etiqueta de una lavadora?",
      answer:
        "Además de la clase y los kWh por 100 ciclos, la etiqueta muestra la capacidad en kilos, el consumo de agua por ciclo, la duración del programa Eco 40-60, la clase de eficiencia del centrifugado y el ruido. La capacidad es importante al comparar: un tambor más grande usado a media carga gasta más por kilo de ropa.",
    },
  ],
  lavavajillas: [
    {
      question: "¿Cuánto cuesta un lavado en lavavajillas?",
      answer:
        "Divide los kWh por 100 ciclos del programa Eco entre 100 y multiplica por tu precio. Con el ejemplo de 85 kWh/100 ciclos, un lavado son 0,85 kWh y cuesta unos 0,21 € a 0,25 €/kWh. Los programas intensivos o rápidos pueden consumir más energía que el programa de etiqueta.",
    },
    {
      question: "¿Gasta menos el lavavajillas que fregar a mano?",
      answer:
        "Depende de cómo friegues. Si lo haces con agua caliente del grifo, estás pagando la energía que usa el termo o la caldera para calentarla. Un lavavajillas lleno en programa Eco suele usar poca agua por servicio. Para compararlo en tu casa, estima los litros de agua caliente que usas al fregar y aplica la fórmula del termo.",
    },
    {
      question: "¿Qué significan los servicios en la etiqueta?",
      answer:
        "Son el número de cubiertos estándar (platos, vasos y cubiertos para una persona) que caben en un lavado de ensayo. Un lavavajillas de más servicios puede consumir más por ciclo pero menos por plato si lo llenas. Por eso conviene comparar modelos de capacidad similar o calcular el coste por servicio.",
    },
  ],
  vitroceramica: [
    {
      question: "¿Cómo sé si mis ollas sirven para inducción?",
      answer:
        "La inducción necesita recipientes con base ferromagnética. Si un imán se adhiere con firmeza a la base, la olla funcionará. Un recipiente poco compatible o de base deformada calienta peor y alarga el tiempo de cocción, lo que resta parte de la ventaja de eficiencia de la placa.",
    },
    {
      question: "¿Cuánto cuesta hervir agua en la placa?",
      answer:
        "Calentar 1 litro de agua de 15 °C a 100 °C requiere unos 0,1 kWh de energía útil (1 × 85 ÷ 860). La placa consume algo más por las pérdidas hacia el aire y el recipiente; la inducción suele perder menos que una vitrocerámica radiante. A 0,25 €/kWh, estamos hablando de unos pocos céntimos por litro.",
    },
    {
      question: "¿Por qué la potencia máxima de la placa no es el consumo real?",
      answer:
        "La cifra máxima suele corresponder a la función de refuerzo o a todas las zonas a la vez. Al cocinar, cada zona se regula según el nivel elegido y, en vitrocerámica radiante, la resistencia se enciende y apaga. Además, casi nunca usas todas las zonas al máximo. Revisa también tu potencia contratada si vas a encender varias zonas y el horno a la vez.",
    },
  ],
  microondas: [
    {
      question: "Mi microondas es de 800 W, ¿es ese su consumo?",
      answer:
        "No siempre. En muchos microondas, la cifra destacada es la potencia de salida de microondas que llega a la comida. La potencia eléctrica de entrada, que es la que pagas, es mayor y suele figurar en la placa de características de la parte trasera o en el manual. Usa ese dato de entrada en la calculadora.",
    },
    {
      question: "¿Cuánto cuesta calentar un plato en el microondas?",
      answer:
        "Con el ejemplo de 1.000 W de entrada, dos minutos son 1.000 × 2 ÷ 60 = 33 Wh, es decir, 0,033 kWh, menos de un céntimo a 0,25 €/kWh. El coste individual es pequeño; lo relevante es cuántos usos suma al mes y si sustituye a un aparato de más consumo.",
    },
    {
      question: "¿Consume el microondas cuando no lo uso?",
      answer:
        "Si tiene reloj o pantalla encendida, mantiene un pequeño consumo en espera durante todas las horas del año. Puedes medirlo con un medidor de enchufe y calcularlo con la calculadora de standby. Desenchufarlo solo compensa si el aparato lo permite con comodidad y no necesitas el reloj.",
    },
  ],
  televisor: [
    {
      question: "¿Qué significan los kWh/1000 h de la etiqueta del televisor?",
      answer:
        "Es el consumo del televisor durante 1.000 horas de uso con contenido de rango dinámico estándar (SDR); la etiqueta muestra un segundo valor para contenido HDR. Para calcular tu coste, divide el valor entre 1.000 para obtener los kWh por hora y multiplícalo por tus horas de uso y tu precio. Si ves mucho HDR, usa la segunda cifra.",
    },
    {
      question: "¿Cuánto consume el televisor apagado con el mando?",
      answer:
        "En espera, un televisor moderno consume muy poco, aunque las funciones de encendido por red o asistente de voz pueden elevar esa cifra. Aunque sean pocos vatios, cuentan durante casi todas las horas del año. Mídelo con un medidor de enchufe y calcúlalo con la calculadora de standby si quieres conocer tu caso.",
    },
    {
      question: "¿Qué ajustes de imagen reducen el consumo?",
      answer:
        "Bajar el brillo de la retroiluminación, desactivar el modo de imagen «vívido» o «tienda» y activar el sensor de luz ambiental suelen reducir la potencia durante la reproducción. Puedes comprobar el efecto midiendo el televisor en el enchufe con el mismo contenido y distintos ajustes.",
    },
  ],
  "calefactor-electrico": [
    {
      question: "¿Todos los calefactores eléctricos de la misma potencia gastan igual?",
      answer:
        "Por cada hora a plena potencia, sí: un calefactor de aire, un radiador de aceite o un panel de 2.000 W de resistencia convierten 2 kWh de electricidad en 2 kWh de calor. Cambia cómo reparten el calor, la rapidez y lo bien que regula su termostato, y eso sí afecta a cuántas horas funcionan.",
    },
    {
      question: "¿Qué gasta menos, un calefactor o el aire acondicionado con bomba de calor?",
      answer:
        "Una bomba de calor puede entregar varias unidades de calor por cada unidad de electricidad, según su COP o SCOP. Si un equipo tiene un SCOP de 4, para el mismo calor necesita en torno a una cuarta parte de la electricidad que una resistencia en condiciones de temporada media. La guía de radiador frente a bomba de calor detalla el cálculo.",
    },
    {
      question: "¿Cuánto cuesta una hora de calefactor?",
      answer:
        "Multiplica los kilovatios por el precio. A 0,25 €/kWh, un calefactor de 1.500 W cuesta 0,375 € por hora a plena potencia y uno de 2.000 W, 0,50 €. Si el termostato corta cuando la habitación alcanza la temperatura, el coste real por hora será menor.",
    },
  ],
  deshumidificador: [
    {
      question: "¿Qué indican los litros por día de un deshumidificador?",
      answer:
        "Son el agua que puede extraer en 24 horas en unas condiciones de ensayo concretas, normalmente cálidas y muy húmedas. En tu casa, con menos temperatura o menos humedad, extraerá menos litros. Por eso no sirve para calcular el consumo: usa la potencia de entrada y las horas que realmente funciona el compresor.",
    },
    {
      question: "¿Qué humedad conviene fijar para no gastar de más?",
      answer:
        "Cuanto más baja sea la humedad objetivo, más horas trabajará el aparato. Fijar una consigna razonable y dejar que el higrostato lo pare evita consumo innecesario. Un termohigrómetro independiente te ayuda a comprobar si la estancia realmente necesita deshumidificación.",
    },
    {
      question: "¿Sirve un deshumidificador para secar ropa en casa?",
      answer:
        "Puede ayudar, porque retira del aire la humedad que desprende la ropa tendida. Si lo usas así, cuenta esas horas extra en la calculadora y compáralas con el coste por ciclo de una secadora. Colocar la ropa en una estancia pequeña y cerrada con el aparato suele acortar el tiempo necesario.",
    },
  ],
  "aire-acondicionado-portatil": [
    {
      question: "¿Por qué un portátil de un tubo rinde peor que un split?",
      answer:
        "Porque expulsa al exterior aire de la propia habitación. Ese aire se repone entrando por rendijas y puertas desde zonas más calientes, y el equipo tiene que volver a enfriarlo. Además, el compresor y parte del calor que genera están dentro de la estancia. Los modelos de doble tubo reducen el primer efecto.",
    },
    {
      question: "¿Cuánto cuesta una hora de aire acondicionado portátil?",
      answer:
        "Multiplica la potencia eléctrica de entrada en kilovatios por el precio. Con el ejemplo de 1.200 W y 0,25 €/kWh, una hora con el compresor a pleno rendimiento cuesta 0,30 €. Cuando alcanza la temperatura, el compresor para o reduce su trabajo y el coste por hora baja.",
    },
    {
      question: "¿Cómo puedo reducir el consumo de un portátil?",
      answer:
        "Sella el hueco de la ventana alrededor del tubo, acorta el tubo lo más posible y evita dobleces, cierra la puerta de la habitación y baja persianas en las horas de sol. Todo lo que reduce el calor que entra acorta las horas de compresor, que son las que marcan la factura.",
    },
  ],
  congelador: [
    {
      question: "¿A qué temperatura debe estar un congelador?",
      answer:
        "La referencia habitual para conservar alimentos congelados durante meses es −18 °C, que es también la temperatura con la que se clasifican los congeladores de cuatro estrellas. Una consigna más baja no mejora la conservación de forma apreciable y hace trabajar más al compresor.",
    },
    {
      question: "¿Gasta más un congelador vacío o lleno?",
      answer:
        "Un congelador razonablemente lleno pierde menos frío al abrir la puerta porque los alimentos congelados actúan como reserva térmica. Lo que sí aumenta el consumo es introducir mucha comida a temperatura ambiente de una vez o saturarlo hasta impedir la circulación del aire en modelos no frost.",
    },
    {
      question: "¿Cómo calculo el coste mensual de mi congelador?",
      answer:
        "Busca los kWh/año de su etiqueta, divídelos entre 12 y multiplícalos por tu precio. Con el ejemplo de 200 kWh/año, son 16,7 kWh al mes y unos 4,17 € a 0,25 €/kWh. Si está en un garaje con mucho calor en verano o frío en invierno, puede apartarse de ese dato; mídelo varios días para confirmarlo.",
    },
  ],
  "freidora-de-aire": [
    {
      question: "¿Cuánto cuesta usar la freidora de aire 20 minutos?",
      answer:
        "Con el ejemplo de 1.500 W, 20 minutos a plena potencia son 1.500 × 20 ÷ 60 = 500 Wh, es decir, 0,5 kWh y 0,125 € a 0,25 €/kWh. Como el termostato apaga la resistencia a ratos, el consumo real suele ser algo menor. Un medidor de enchufe te dará la cifra exacta de una receta.",
    },
    {
      question: "¿Consume menos la freidora de aire que el horno?",
      answer:
        "Para raciones pequeñas suele necesitar menos energía, porque calienta un volumen menor y en menos tiempo. Si tienes que cocinar varias tandas, o si el horno ya está encendido para otra preparación, la ventaja desaparece. La comparativa de horno frente a freidora de aire muestra el cálculo por ración.",
    },
    {
      question: "¿Hace falta precalentar la freidora de aire?",
      answer:
        "Algunas recetas lo piden para dorar mejor, pero en la mayoría de platos puedes añadir un par de minutos al tiempo de cocción en lugar de precalentar. Cada minuto de precalentado es energía que no llega a la comida; revisa el manual de tu modelo.",
    },
  ],
  "radiador-de-aceite": [
    {
      question: "¿Cuánto cuesta una hora de radiador de aceite?",
      answer:
        "Con el ejemplo de 2.000 W y la resistencia encendida toda la hora, son 2 kWh y 0,50 € a 0,25 €/kWh. Si el termostato corta la mitad del tiempo, el consumo baja a 1 kWh y 0,25 €. Para conocer tu caso, multiplica los vatios del nivel que usas por las horas reales de resistencia encendida.",
    },
    {
      question: "¿Gasta menos un radiador de aceite que un calefactor?",
      answer:
        "Para entregar la misma cantidad de calor, no. Ambos son aparatos de resistencia y convierten cada kWh eléctrico en un kWh de calor. El aceite acumula calor y lo cede poco a poco, lo que da una temperatura más estable y un calor menos seco, pero no reduce la energía necesaria. La diferencia en la factura procede de la potencia elegida, el termostato y las horas de uso.",
    },
    {
      question: "¿Cuánto cuesta dejarlo encendido toda la noche?",
      answer:
        "Ocho horas en un nivel de 1.000 W con la resistencia siempre encendida son 8 kWh y 2 € a 0,25 €/kWh. Con el termostato cortando, el gasto real será menor. Si duermes con la puerta cerrada y el dormitorio está bien aislado, programarlo solo para las primeras horas o usar una manta eléctrica puede reducir mucho esa cifra.",
    },
  ],
  "emisor-termico": [
    {
      question: "¿Los emisores térmicos de «bajo consumo» gastan menos?",
      answer:
        "No pueden producir más calor por cada kWh que otro aparato de resistencia: toda la electricidad se convierte en calor en la vivienda. Lo que sí puede ayudar es una buena electrónica de control, con termostato preciso, programación y detección de ventanas abiertas, porque reduce las horas en que la resistencia está encendida. Para multiplicar el calor por kWh hace falta una bomba de calor.",
    },
    {
      question: "¿Cómo calculo el gasto de toda la casa con emisores?",
      answer:
        "Calcula cada emisor con su potencia y sus horas reales de resistencia encendida y suma los resultados. Con el ejemplo de 1.000 W durante cinco horas diarias, cada emisor gasta 150 kWh y 37,50 € al mes a 0,25 €/kWh; tres emisores con el mismo uso serían 112,50 €. Los datos horarios de tu distribuidora te dirán si esas horas se parecen a las reales.",
    },
    {
      question: "¿Es mejor un emisor seco o uno de fluido?",
      answer:
        "En consumo, la diferencia es la inercia. El de fluido tarda más en calentarse y en enfriarse; el seco responde antes. Ninguno convierte la electricidad en más calor que el otro. Elige según el uso: para estancias ocupadas muchas horas seguidas importa la estabilidad; para usos cortos, la rapidez.",
    },
  ],
  "manta-electrica": [
    {
      question: "¿Cuánto cuesta dejar la manta eléctrica toda la noche?",
      answer:
        "Con el ejemplo de 100 W a máxima potencia, ocho horas son 0,8 kWh y 0,20 € a 0,25 €/kWh. En un nivel bajo o con apagado automático gastará menos. Consulta en el manual si el fabricante permite usarla durante toda la noche y en qué nivel.",
    },
    {
      question: "¿Es más barata una manta eléctrica que un calefactor?",
      answer:
        "Para calentar a una persona, normalmente sí, porque aporta el calor justo donde lo necesitas. Con los ejemplos de VatioClaro, una hora de calefactor a 1.500 W consume 1,5 kWh, lo mismo que quince horas de manta a 100 W. La manta no calienta la habitación, así que es una alternativa cuando el confort que buscas es estar caliente en la cama o el sofá.",
    },
    {
      question: "¿Qué potencia tiene una manta eléctrica?",
      answer:
        "Depende del tamaño y del tipo: manta para el sofá, calientacamas bajo la sábana o almohadilla. El dato está en la etiqueta cosida o en el manual y suele ser la potencia máxima. Si quieres saber cuánto gasta en el nivel que usas, mídela con un medidor de enchufe durante una hora.",
    },
  ],
  "brasero-electrico": [
    {
      question: "¿Cuánto cuesta una hora de brasero eléctrico?",
      answer:
        "Con el ejemplo de 800 W y la resistencia siempre encendida, una hora consume 0,8 kWh y cuesta 0,20 € a 0,25 €/kWh. Si tu brasero tiene un nivel de 400 W y lo usas así, serían 0,4 kWh y 0,10 € por hora.",
    },
    {
      question: "¿Gasta menos un brasero que un calefactor?",
      answer:
        "Por cada hora con la misma potencia, consumen lo mismo. La diferencia es que el brasero solo calienta el espacio cerrado bajo la mesa camilla y suele tener menos potencia, por lo que puede dar confort con menos energía si las personas están sentadas a la mesa. Para calentar toda la estancia no es la herramienta adecuada.",
    },
    {
      question: "¿Qué brasero eléctrico consume menos: halógeno, de cuarzo o de carbono?",
      answer:
        "Con la misma potencia en vatios, consumen la misma electricidad por hora. Cambian la rapidez con la que se nota el calor, la luz que emiten y la duración de los tubos. Compara la potencia de cada nivel y si incluye termostato, porque eso determina el consumo.",
    },
  ],
  "coche-electrico": [
    {
      question: "¿Cuánto cuesta cargar un coche eléctrico en casa por cada 100 km?",
      answer:
        "Multiplica los kWh que consume tu coche cada 100 km, medidos en la toma, por tu precio. Si el coche indica 16 kWh/100 km y las pérdidas de carga añaden un 10 %, necesitas unos 17,6 kWh de la red, que a 0,25 €/kWh son 4,40 €. Con un precio de 0,10 €/kWh en el periodo en que cargas, serían 1,76 €. Usa el precio real del periodo horario de tu contrato.",
    },
    {
      question: "¿Por qué el contador marca más kWh que el coche?",
      answer:
        "Porque una parte de la energía se pierde en el cargador del coche, en el cableado y en la gestión térmica de la batería. Por eso el consumo que muestra el ordenador de a bordo suele ser menor que la energía facturada. Compara varias recargas completas en el contador o en el punto de recarga con los kWh que indica el coche para conocer tus pérdidas reales.",
    },
    {
      question: "¿Necesito subir la potencia contratada para cargar en casa?",
      answer:
        "Depende de la potencia de carga y de lo que funcione a la vez. Un enchufe doméstico a 10 A entrega unos 2,3 kW y tardaría unas 13 horas en cargar 30 kWh; un punto de 7,4 kW lo haría en unas cuatro horas, pero sumado al horno o al termo puede superar tu potencia contratada. Muchos puntos de recarga permiten limitar la potencia o ajustarla al consumo de la casa. La instalación está regulada por la ITC-BT-52 y debe realizarla un instalador habilitado.",
    },
  ],
  "placa-de-induccion": [
    {
      question: "¿Cuánto cuesta cocinar con placa de inducción al mes?",
      answer:
        "Con el ejemplo de una potencia media de 1.500 W durante una hora diaria, son 45 kWh y 11,25 € al mes a 0,25 €/kWh. La cifra cambia mucho con lo que cocinas: hervir pasta a máxima potencia consume más por minuto que mantener un guiso a fuego bajo. Un medidor en la línea de la cocina o los datos horarios de la distribuidora te darán tu consumo real.",
    },
    {
      question: "¿Cuánta energía hace falta para hervir un litro de agua?",
      answer:
        "Calentar un litro de agua de 15 a 100 °C requiere unos 0,1 kWh en teoría, porque el agua necesita 4,186 kJ por kilo y grado. En la práctica hay que añadir las pérdidas del recipiente y del ambiente. Tapar la olla y usar una zona del tamaño del recipiente acerca el consumo real a esa cifra teórica.",
    },
    {
      question: "¿La inducción gasta más que la vitrocerámica?",
      answer:
        "Para la misma receta, la inducción suele necesitar menos energía porque calienta directamente el recipiente y pierde menos calor en la superficie. La potencia máxima de las placas puede ser parecida; lo que cambia es la energía que llega a la comida. La comparativa de inducción y vitrocerámica explica el cálculo paso a paso.",
    },
  ],
  cafetera: [
    {
      question: "¿Cuánto cuesta cada café hecho en casa?",
      answer:
        "Si tu cafetera de 1.400 W tiene la resistencia encendida dos minutos entre calentamiento y preparación, consume unos 0,047 kWh, que son algo más de 0,01 € a 0,25 €/kWh. El tiempo exacto depende del modelo y de si ya estaba caliente; un medidor de enchufe te dará la cifra de tu cafetera.",
    },
    {
      question: "¿Gasta mucho dejar la cafetera encendida?",
      answer:
        "Mientras está encendida, la resistencia vuelve a calentarse cada cierto tiempo para mantener la temperatura, y eso consume más que la espera. Una vez apagada o en espera, el consumo es pequeño: 1 W durante todo el año son 8,76 kWh y unos 2,19 € a 0,25 €/kWh. Ajusta el apagado automático al tiempo más corto que te resulte cómodo.",
    },
    {
      question: "¿Qué consume más, una cafetera de cápsulas o una de goteo?",
      answer:
        "Depende de cómo se use. La de cápsulas calienta una pequeña cantidad de agua a demanda. La de goteo prepara varias tazas a la vez, pero si deja la jarra sobre la placa calefactora durante una hora, esa placa sigue consumiendo. Pasar el café a un termo elimina ese gasto.",
    },
  ],
  "hervidor-de-agua": [
    {
      question: "¿Cuánto cuesta hervir un litro de agua en un hervidor?",
      answer:
        "En teoría, calentar un litro de 15 a 100 °C requiere unos 0,1 kWh, que son unos 0,025 € a 0,25 €/kWh. Un hervidor de 2.000 W tardaría unos tres minutos sin pérdidas; en la práctica tarda algo más por el calor que se escapa y la cal. Hervir medio litro necesita aproximadamente la mitad.",
    },
    {
      question: "¿Consume menos un hervidor de más potencia?",
      answer:
        "No necesariamente. Más vatios significa que termina antes, pero la energía para calentar la misma cantidad de agua es muy parecida. Un hervidor más rápido puede perder algo menos de calor por estar menos tiempo encendido, pero la cantidad de agua que calientas importa mucho más que su potencia.",
    },
    {
      question: "¿Es mejor calentar el agua en hervidor, microondas o vitrocerámica?",
      answer:
        "El hervidor calienta el agua con una resistencia en contacto directo y se apaga solo al hervir, lo que suele limitar las pérdidas. En la vitrocerámica parte del calor se queda en la placa y el recipiente; en el microondas depende del recipiente y del tiempo programado. Si quieres comparar, mide los kWh de cada método con un medidor para la misma cantidad de agua.",
    },
  ],
  plancha: [
    {
      question: "¿Cuánto cuesta una hora de plancha?",
      answer:
        "Con el ejemplo de 2.200 W y la resistencia encendida toda la hora, serían 2,2 kWh y 0,55 € a 0,25 €/kWh. Como el termostato apaga la resistencia cuando alcanza la temperatura, el consumo real suele ser menor. Un medidor de enchufe durante una sesión completa te dará la cifra exacta.",
    },
    {
      question: "¿Consume más un centro de planchado que una plancha normal?",
      answer:
        "Suele tener más potencia total porque añade una caldera para producir vapor a presión. A cambio, puede reducir el tiempo de planchado. Para compararlos, mide la energía de una sesión con la misma cantidad de ropa en lugar de fijarte solo en los vatios.",
    },
    {
      question: "¿Ahorra planchar todo de una vez?",
      answer:
        "Sí. Cada vez que enciendes la plancha, la resistencia trabaja a plena potencia durante el calentamiento inicial. Agrupar la ropa en una sola sesión evita repetir ese calentamiento y permite aprovechar el calor residual al final para las prendas delicadas.",
    },
  ],
  "secador-de-pelo": [
    {
      question: "¿Cuánto cuesta usar el secador diez minutos?",
      answer:
        "Con el ejemplo de 2.000 W al máximo, diez minutos son 2.000 × 10 ÷ 60 = 333 Wh, es decir, 0,33 kWh y unos 0,08 € a 0,25 €/kWh. En un nivel templado o frío, el gasto es menor.",
    },
    {
      question: "¿Gasta menos el secador con aire frío?",
      answer:
        "Sí. En aire frío solo funciona el motor y la resistencia permanece apagada, por lo que la potencia es una pequeña parte de la máxima. A cambio, el secado suele tardar más. Combinar calor al principio y aire frío al final reduce el gasto sin alargar demasiado el secado.",
    },
    {
      question: "¿Un secador de más vatios consume más?",
      answer:
        "Consume más por minuto, pero puede secar antes. Lo que cuenta en la factura son los vatios realmente usados por los minutos de uso. Si un secador más potente te permite usar un nivel de calor más bajo o terminar antes, la diferencia puede ser pequeña.",
    },
  ],
  aspiradora: [
    {
      question: "¿Cuánto cuesta pasar la aspiradora?",
      answer:
        "Con el ejemplo de 700 W durante media hora, cada sesión consume 0,35 kWh y unos 0,09 € a 0,25 €/kWh. Ocho sesiones al mes suman 2,8 kWh y 0,70 €. Es uno de los gastos más pequeños del hogar.",
    },
    {
      question: "¿Cuánto gasta cargar una aspiradora escoba sin cable?",
      answer:
        "Multiplica la tensión de la batería por su capacidad. Una batería de 25,2 V y 2,5 Ah almacena unos 63 Wh, que son 0,063 kWh y menos de 0,02 € por carga completa a 0,25 €/kWh, más algo de pérdidas en el cargador. Consulta la tensión y los Ah en la batería o el manual de tu modelo.",
    },
    {
      question: "¿Cuánto consume un robot aspirador en su base?",
      answer:
        "Al gasto de cada carga hay que sumar el consumo de la base mientras espera, que funciona las 24 horas. Si la base consumiera 2 W de forma continua, serían 17,5 kWh al año y unos 4,38 € a 0,25 €/kWh. Mide la base con un medidor de enchufe durante un día completo para conocer la cifra de tu modelo.",
    },
  ],
  "bombilla-led": [
    {
      question: "¿Cuánto se ahorra al cambiar una bombilla antigua por una LED?",
      answer:
        "Compara dos bombillas que den los mismos lúmenes. Si una incandescente de 60 W y una LED de 8 W indican la misma luz en sus envases, la LED consume 52 W menos. Encendida cinco horas al día, ahorra 7,8 kWh al mes, unos 1,95 € a 0,25 €/kWh y unos 23,40 € al año.",
    },
    {
      question: "¿Qué significa kWh/1000 h en la etiqueta de una bombilla?",
      answer:
        "Es la energía que consume la bombilla durante 1.000 horas encendida. Una bombilla de 8 W consume 8 kWh en 1.000 horas, por lo que la cifra coincide prácticamente con su potencia en vatios. Para calcular el coste, multiplica esos kWh por tu precio y ajusta por las horas de uso reales.",
    },
    {
      question: "¿Gasta más encender y apagar una LED que dejarla encendida?",
      answer:
        "No. Las bombillas LED no tienen un pico de consumo al encender que justifique dejarlas encendidas en una habitación vacía. Cada minuto apagada es energía que no se consume. Lo que puede reducir su vida útil son el calor excesivo y una mala calidad de fabricación, no el uso normal del interruptor.",
    },
  ],
  "consola-videojuegos": [
    {
      question: "¿Cuánto cuesta jugar a la consola dos horas al día?",
      answer:
        "Con el ejemplo de 150 W, dos horas diarias son 0,3 kWh al día, 9 kWh al mes y unos 2,25 € a 0,25 €/kWh. A esa cifra hay que sumar el televisor o el monitor. Si mides la potencia real con un medidor de enchufe durante tus juegos habituales, obtendrás un dato más preciso que el máximo de la fuente.",
    },
    {
      question: "¿Cuánto gasta una consola en modo reposo?",
      answer:
        "Depende de las funciones activas: descargas, actualizaciones, encendido remoto o carga de mandos. Como ejemplo, 10 W durante las 22 horas restantes del día suman 6,6 kWh al mes y unos 1,65 € a 0,25 €/kWh, una cantidad comparable a la de dos horas de juego. Revisa los ajustes de energía y mide el consumo en reposo para conocer el de tu consola.",
    },
    {
      question: "¿Consume más una consola que un ordenador para jugar?",
      answer:
        "Depende de los componentes y del juego. Un ordenador con una tarjeta gráfica potente puede superar con claridad a una consola, mientras que uno modesto o un portátil pueden consumir menos. La forma fiable de compararlos es medir los dos con el mismo juego y la misma duración.",
    },
  ],
  aerotermia: [
    {
      question: "¿Cómo calculo cuánto consumirá la aerotermia en mi casa?",
      answer:
        "Divide el calor que necesita tu vivienda en un año entre el rendimiento estacional del equipo. Con 8.000 kWh de calor y un SCOP de 4, son 2.000 kWh eléctricos al año; a 0,25 €/kWh, unos 500 €. La demanda de calor puede estimarla el instalador o aparece en el certificado energético; el SCOP para tu zona climática figura en la ficha de producto del equipo.",
    },
    {
      question: "¿Qué diferencia hay entre COP y SCOP?",
      answer:
        "El COP es el rendimiento en un punto concreto de funcionamiento, con una temperatura exterior y de agua determinadas. El SCOP es el rendimiento medio de toda una temporada de calefacción para una zona climática. Para estimar el consumo anual usa el SCOP; un COP de catálogo medido con 7 °C en el exterior describe un día templado, no todo el invierno.",
    },
    {
      question: "¿Cuánto ahorra la aerotermia frente a calefacción eléctrica por resistencia?",
      answer:
        "Para el mismo calor, una resistencia necesita aproximadamente un kWh eléctrico por cada kWh de calor, y una bomba de calor con SCOP 4, un cuarto. En el ejemplo de 8.000 kWh de calor, la resistencia consumiría unos 8.000 kWh al año y la aerotermia unos 2.000 kWh. El ahorro económico real hay que compararlo con la inversión, el mantenimiento y la vida útil del equipo.",
    },
    {
      question: "¿Necesito subir la potencia contratada para instalar aerotermia?",
      answer:
        "Depende de la potencia eléctrica máxima del equipo, de si incorpora resistencia de apoyo y de qué otros aparatos uses a la vez. La potencia eléctrica de entrada es mucho menor que la potencia térmica que anuncia el equipo, pero la resistencia de apoyo puede sumar varios kW en los días más fríos. Revisa la ficha técnica con el instalador antes de cambiar el contrato.",
    },
  ],
  "toallero-electrico": [
    {
      question: "¿Cuánto cuesta tener el toallero eléctrico encendido todo el día?",
      answer:
        "Si la resistencia estuviera activa las 24 horas, un toallero de 500 W consumiría 12 kWh al día, unos 3 € a 0,25 €/kWh. En la práctica, un modelo con termostato corta al alcanzar la temperatura y consume bastante menos. Programarlo solo para las horas de ducha, como en el ejemplo de dos horas diarias, deja el gasto en 1 kWh al día, unos 0,25 €.",
    },
    {
      question: "¿Gasta más un toallero eléctrico o uno conectado a la calefacción?",
      answer:
        "Un toallero de agua conectado a la calefacción central no consume electricidad propia: usa el calor de la caldera o de la bomba de calor, que tiene su propio coste. Un toallero eléctrico convierte cada kWh en un kWh de calor. Los modelos mixtos llevan una resistencia para usarlos fuera de la temporada de calefacción; en ese modo calcula su consumo como el de uno eléctrico.",
    },
    {
      question: "¿Sirve un toallero eléctrico para calentar el baño?",
      answer:
        "En un baño pequeño puede templar el ambiente, sobre todo si no se cubre con toallas. Su potencia suele ser menor que la de un calefactor, así que tarda más en calentar. Si necesitas calor rápido para la ducha, calcula también el calefactor de baño y compara las dos opciones con las horas reales de uso.",
    },
  ],
  "acumulador-de-calor": [
    {
      question: "¿Cuánto cuesta cargar un acumulador de calor por la noche?",
      answer:
        "Multiplica los kWh de la carga por el precio de tu periodo valle. En el ejemplo, 2.000 W durante seis horas son 12 kWh: a 0,10 €/kWh cuestan 1,20 € por noche y a 0,25 €/kWh, 3 €. Por eso el acumulador solo tiene sentido económico si tu contrato abarata de verdad la energía en las horas de carga.",
    },
    {
      question: "¿Un acumulador gasta menos que un radiador eléctrico?",
      answer:
        "No en energía: los dos son aparatos de resistencia y entregan un kWh de calor por cada kWh consumido. La diferencia está en el precio. Si cargas en valle a un precio más bajo que el de las horas en que usarías el radiador, el mismo calor te cuesta menos. Si tienes un precio único todo el día, el acumulador pierde esa ventaja y además libera calor aunque no estés en casa.",
    },
    {
      question: "¿Qué diferencia hay entre un acumulador estático y uno dinámico?",
      answer:
        "El estático libera el calor de forma continua a través de su carcasa, así que parte se pierde en horas en las que quizá no lo necesitas. El dinámico tiene mejor aislamiento y un ventilador que expulsa el calor cuando lo pides con el termostato. Para el mismo calor útil, el dinámico permite aprovechar mejor la carga y ajustarla al día siguiente.",
    },
  ],
  "estufa-halogena": [
    {
      question: "¿Cuánto cuesta una hora de estufa halógena?",
      answer:
        "Depende de los tubos encendidos. Con el ejemplo de 1.200 W, una hora consume 1,2 kWh y cuesta unos 0,30 € a 0,25 €/kWh. Si cada tubo fuera de 400 W y usaras solo uno, la hora costaría unos 0,10 €. Mira la potencia de cada nivel en el manual de tu estufa.",
    },
    {
      question: "¿Gasta menos una estufa halógena que un radiador de aceite?",
      answer:
        "Por cada kWh, no: los dos convierten la electricidad en calor sin multiplicarla. La estufa radiante calienta antes a la persona que tiene delante, así que puede bastar con menos minutos si solo necesitas calor puntual. El radiador calienta el aire y conserva el calor, lo que resulta más cómodo para mantener una habitación durante horas. Compara por el tiempo que necesitas cada uno para estar a gusto.",
    },
    {
      question: "¿Qué diferencia hay entre halógena, cuarzo y carbono?",
      answer:
        "Las tres calientan por radiación con resistencias dentro de tubos y su consumo depende de la potencia de cada tubo y del tiempo de uso. Cambian el material del tubo, el color de la luz y cómo se reparte el calor. A igual potencia y mismas horas, consumen los mismos kWh.",
    },
  ],
  "ordenador-portatil": [
    {
      question: "¿Cuánto cuesta tener el portátil encendido una jornada de trabajo?",
      answer:
        "Con el ejemplo de 45 W de media durante ocho horas, la jornada consume 0,36 kWh y cuesta unos 0,09 € a 0,25 €/kWh. En 22 días laborables son 7,92 kWh, unos 2 € al mes. Si añades un monitor externo, suma su potencia por las mismas horas.",
    },
    {
      question: "Mi cargador es de 65 W, ¿el portátil consume siempre eso?",
      answer:
        "No. Los 65 W son el máximo que el cargador puede entregar, por ejemplo con la batería cargándose mientras el procesador trabaja a fondo. En tareas de oficina con la batería llena, el portátil toma solo una parte de ese valor. Un medidor de enchufe te dará la cifra real de tu uso.",
    },
    {
      question: "¿Cuánto ahorro trabajando con portátil en lugar de con sobremesa?",
      answer:
        "Con los ejemplos editables de VatioClaro, un sobremesa de 250 W durante ocho horas consume 2 kWh al día y un portátil de 45 W, 0,36 kWh: unos 0,41 € menos al día a 0,25 €/kWh. El resultado depende mucho de tu equipo concreto y de si usas un monitor externo con el portátil; mide los dos con la misma tarea antes de decidir.",
    },
  ],
  "cargador-movil": [
    {
      question: "¿Cuánto cuesta cargar el móvil una vez?",
      answer:
        "Con el ejemplo de 0,02 kWh por carga completa medida en el enchufe, cada carga cuesta medio céntimo a 0,25 €/kWh. Cargándolo todos los días son unos 7,3 kWh y menos de 2 € al año.",
    },
    {
      question: "¿Gasta luz el cargador enchufado sin el móvil?",
      answer:
        "Sí, pero muy poco. Como ejemplo, un cargador que consumiera 0,1 W sin carga durante todo el año sumaría unos 0,88 kWh, alrededor de 0,22 € a 0,25 €/kWh. Si un cargador se calienta sin nada conectado, su consumo en vacío es mayor y conviene desenchufarlo o sustituirlo.",
    },
    {
      question: "¿La carga rápida gasta más electricidad?",
      answer:
        "La energía que entra en la batería es la misma, porque depende de su capacidad. La carga rápida puede tener algo más de pérdidas en forma de calor, pero la diferencia en euros es de fracciones de céntimo por carga. Elige la carga por comodidad y por el cuidado de la batería, no por el coste.",
    },
  ],
  "campana-extractora": [
    {
      question: "¿Cuánto cuesta una hora de campana extractora?",
      answer:
        "Con el ejemplo de 150 W entre motor y luz, una hora consume 0,15 kWh y cuesta unos 4 céntimos a 0,25 €/kWh. Usada una hora al día son 4,5 kWh y algo más de 1 € al mes. A velocidad máxima o intensiva el consumo de cada hora es mayor.",
    },
    {
      question: "¿Cómo leo la etiqueta energética de una campana?",
      answer:
        "La etiqueta de las campanas domésticas indica una clase de eficiencia y un consumo anual en kWh calculado con un escenario de uso normalizado. Sirve para comparar modelos entre sí. Para estimar tu gasto, mejor usa la potencia del motor en la velocidad que sueles usar y tus minutos reales de cocina.",
    },
    {
      question: "¿La campana hace perder calor de la casa en invierno?",
      answer:
        "Una campana con salida al exterior expulsa aire de la cocina, y ese aire se sustituye por aire de fuera que hay que calentar. Por eso conviene usarla mientras cocinas y apagarla después, en lugar de dejarla funcionando sin vapor. Una campana de recirculación filtra el aire y lo devuelve a la cocina, aunque no elimina la humedad.",
    },
  ],
  tostadora: [
    {
      question: "¿Cuánto cuesta hacer una tostada?",
      answer:
        "Con el ejemplo de 900 W durante seis minutos, cada uso consume 0,09 kWh y cuesta unos 2 céntimos a 0,25 €/kWh. Si la tostadora tiene dos ranuras, ese coste se reparte entre las rebanadas que tuestes a la vez.",
    },
    {
      question: "¿Gasta más tostar pan en la tostadora o en el horno?",
      answer:
        "Para pocas rebanadas, la tostadora suele gastar menos porque calienta un espacio pequeño junto al pan. El horno tiene que precalentar toda la cavidad antes de empezar a tostar. Si vas a tostar muchas rebanadas a la vez, compara los dos con sus potencias y sus minutos reales.",
    },
    {
      question: "¿Consume la tostadora si la dejo enchufada?",
      answer:
        "Una tostadora mecánica sin pantalla ni electrónica no consume nada cuando la palanca está arriba. Los modelos con pantalla digital o luces pueden tener un pequeño consumo en espera; mídelo con un medidor de enchufe si tienes dudas.",
    },
  ],
  "robot-de-cocina": [
    {
      question: "¿Cuánto cuesta cocinar una receta con robot de cocina?",
      answer:
        "Con el ejemplo de 800 W de media durante media hora, la receta consume 0,4 kWh y cuesta unos 0,10 € a 0,25 €/kWh. Cocinando así todos los días son 12 kWh y unos 3 € al mes. Una receta corta sin calor cuesta mucho menos.",
    },
    {
      question: "¿Por qué no uso la potencia máxima de la ficha?",
      answer:
        "Porque la resistencia no está encendida todo el tiempo: el robot la regula para mantener la temperatura y el motor cambia de velocidad. Multiplicar la potencia máxima por los minutos de la receta sobrestima el consumo. Mide una receta completa con un medidor de enchufe y divide los kWh entre las horas para obtener tu potencia media.",
    },
    {
      question: "¿Gasta menos el robot que la placa de inducción?",
      answer:
        "Depende de la receta. Para calentar la misma cantidad de comida a la misma temperatura, la energía necesaria es parecida y la diferencia está en las pérdidas y en el tiempo. La comparación justa es medir la misma receta en los dos aparatos; la calculadora de comparación te deja introducir los dos resultados.",
    },
  ],
  "tendedero-electrico": [
    {
      question: "¿Cuánto cuesta secar una colada en un tendedero eléctrico?",
      answer:
        "Multiplica la potencia por las horas encendido y por tu precio. En el ejemplo, 150 W durante cuatro horas son 0,6 kWh: unos 0,15 € a 0,25 €/kWh. Un modelo de 300 W encendido seis horas consume 1,8 kWh, unos 0,45 €, más que una colada en el ejemplo de secadora de VatioClaro (1,4 kWh).",
    },
    {
      question: "¿Gasta menos un tendedero eléctrico que una secadora?",
      answer:
        "Depende de las horas. Con potencias bajas y pocas horas, suele gastar menos por colada que una secadora de resistencia, pero si lo dejas encendido toda la noche puede igualar o superar a una secadora de bomba de calor eficiente. Compara los kWh de cada colada: potencia × horas en el tendedero y los kWh por 100 ciclos de la etiqueta de la secadora divididos entre 100.",
    },
    {
      question: "¿El tendedero eléctrico calienta la habitación?",
      answer:
        "Poco. Toda la electricidad que consume acaba convertida en calor, pero con 150 W apenas templa una estancia; un radiador pequeño de 1.000 a 1.500 W tiene entre siete y diez veces más. Además, el agua que se evapora de la ropa aumenta la humedad del aire, así que conviene ventilar al terminar o usar un deshumidificador.",
    },
  ],
  "patinete-electrico": [
    {
      question: "¿Cuánto cuesta cargar un patinete eléctrico?",
      answer:
        "Multiplica los kWh de una carga completa por tu precio. En el ejemplo, 0,5 kWh por carga son unos 0,13 € a 0,25 €/kWh, y doce cargas al mes suman 6 kWh, unos 1,50 €. Una batería más grande o un precio más alto suben la cifra en proporción.",
    },
    {
      question: "¿Cómo sé cuántos kWh tiene la batería de mi patinete?",
      answer:
        "Busca los Wh en la batería o el manual. Si solo aparecen voltios (V) y amperios hora (Ah), multiplícalos: 36 V × 10 Ah = 360 Wh = 0,36 kWh. Del enchufe sale algo más, porque el cargador pierde parte de la energía en calor.",
    },
    {
      question: "¿Sale más barato que ir en coche o en transporte público?",
      answer:
        "En electricidad, cada carga cuesta céntimos, muy por debajo del combustible de un coche para el mismo trayecto. Pero el coste total incluye el precio del patinete, el desgaste de la batería, las ruedas y el seguro si lo contratas; la calculadora solo mide la parte eléctrica.",
    },
  ],
  "luces-de-navidad": [
    {
      question: "¿Cuánto gastan las luces de Navidad en toda la temporada?",
      answer:
        "Suma los vatios de todo lo que enciendes, multiplícalo por las horas diarias y por los días. En el ejemplo, 30 W durante seis horas al día son 0,18 kWh diarios: unos 5,4 kWh y 1,35 € en treinta días a 0,25 €/kWh. Del 25 de noviembre al 6 de enero, unos 43 días, serían unos 7,7 kWh y menos de 2 €.",
    },
    {
      question: "¿Gastan mucho las luces de Navidad LED?",
      answer:
        "Muy poco si son guirnaldas LED normales: unos pocos vatios cada una. Lo que más eleva el consumo son las figuras grandes, los proyectores, las mangueras luminosas de muchos metros y, sobre todo, las guirnaldas antiguas de bombillas incandescentes. Comprueba los vatios en la etiqueta de cada una.",
    },
    {
      question: "¿Consumen las luces de Navidad apagadas?",
      answer:
        "Si el transformador o el controlador de efectos sigue enchufado, puede tener un pequeño consumo en espera aunque las luces estén apagadas. Un temporizador mecánico o un enchufe inteligente que corte la corriente evita ese gasto; también basta con desenchufar la regleta.",
    },
  ],
};

export function getApplianceFaqs(slug: string): ApplianceFaq[] {
  return APPLIANCE_FAQS[slug] ?? [];
}
