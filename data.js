const elementData = [
  { "number": 1, "symbol": "H", "name": "Hidrógeno", "mass": "1.008", "category": "nonmetal", "x": 1, "y": 1, "desc": "El elemento más ligero y abundante del universo.", "bondingClue": "Formo enlaces covalentes sencillos y solo necesito 2 electrones para ser estable." },
  { "number": 2, "symbol": "He", "name": "Helio", "mass": "4.0026", "category": "noble-gas", "x": 18, "y": 1, "desc": "Gas inerte utilizado en globos y criogenia.", "bondingClue": "Tengo mi capa de valencia completa, por lo que casi nunca formo enlaces." },
  { "number": 3, "symbol": "Li", "name": "Litio", "mass": "6.94", "category": "alkali-metal", "x": 1, "y": 2, "desc": "Metal blando usado en baterías recargables.", "bondingClue": "Pierdo un electrón para formar un enlace iónico y alcanzar la estabilidad." },
  { "number": 4, "symbol": "Be", "name": "Berilio", "mass": "9.0122", "category": "alkaline-earth", "x": 2, "y": 2, "desc": "Metal ligero usado en aleaciones aeroespaciales.", "bondingClue": "Suelo formar enlaces covalentes a pesar de ser un metal, compartiendo mis 2 electrones." },
  { "number": 5, "symbol": "B", "name": "Boro", "mass": "10.81", "category": "metalloid", "x": 13, "y": 2, "desc": "Semiconductor usado en vidrios resistentes al calor.", "bondingClue": "A menudo formo compuestos deficientes en electrones en mis enlaces." },
  { "number": 6, "symbol": "C", "name": "Carbono", "mass": "12.011", "category": "nonmetal", "x": 14, "y": 2, "desc": "Base de la vida y componente del diamante y grafito.", "bondingClue": "Puedo formar 4 enlaces covalentes, permitiendo la creación de cadenas largas." },
  { "number": 7, "symbol": "N", "name": "Nitrógeno", "mass": "14.007", "category": "nonmetal", "x": 15, "y": 2, "desc": "Constituye el 78% de la atmósfera terrestre.", "bondingClue": "Formo enlaces triples muy fuertes en mi forma diatómica gaseosa." },
  { "number": 8, "symbol": "O", "name": "Oxígeno", "mass": "15.999", "category": "nonmetal", "x": 16, "y": 2, "desc": "Esencial para la respiración y la combustión.", "bondingClue": "Soy muy electronegativo y suelo formar enlaces dobles." },
  { "number": 9, "symbol": "F", "name": "Flúor", "mass": "18.998", "category": "halogen", "x": 17, "y": 2, "desc": "El elemento más reactivo y electronegativo.", "bondingClue": "Atraigo electrones con más fuerza que cualquier otro elemento en un enlace." },
  { "number": 10, "symbol": "Ne", "name": "Neón", "mass": "20.180", "category": "noble-gas", "x": 18, "y": 2, "desc": "Conocido por su brillo naranja-rojizo en luces.", "bondingClue": "Mi octeto está completo; soy extremadamente reacio a compartir o ceder electrones." },
  { "number": 11, "symbol": "Na", "name": "Sodio", "mass": "22.990", "category": "alkali-metal", "x": 1, "y": 3, "desc": "Metal altamente reactivo, componente de la sal.", "bondingClue": "Cedo con facilidad mi único electrón de valencia para formar enlaces iónicos." },
  { "number": 12, "symbol": "Mg", "name": "Magnesio", "mass": "24.305", "category": "alkaline-earth", "x": 2, "y": 3, "desc": "Metal esencial para la vida y aleaciones ligeras.", "bondingClue": "Formo cationes 2+ al ceder mis electrones externos en enlaces iónicos." },
  { "number": 13, "symbol": "Al", "name": "Aluminio", "mass": "26.982", "category": "post-transition", "x": 13, "y": 3, "desc": "Metal ligero, resistente a la corrosión y reciclable.", "bondingClue": "Suelo formar enlaces con un estado de oxidación +3." },
  { "number": 14, "symbol": "Si", "name": "Silicio", "mass": "28.085", "category": "metalloid", "x": 14, "y": 3, "desc": "Fundamental para la industria de los microchips.", "bondingClue": "Formo redes covalentes gigantes, similares a las del carbono." },
  { "number": 15, "symbol": "P", "name": "Fósforo", "mass": "30.974", "category": "nonmetal", "x": 15, "y": 3, "desc": "Vital para el ADN y el transporte de energía celular.", "bondingClue": "Puedo expandir mi octeto para formar hasta 5 o 6 enlaces." },
  { "number": 16, "symbol": "S", "name": "Azufre", "mass": "32.06", "category": "nonmetal", "x": 16, "y": 3, "desc": "Elemento amarillo usado en pólvora y fertilizantes.", "bondingClue": "Formo puentes de disulfuro que son cruciales para la estructura de las proteínas." },
  { "number": 17, "symbol": "Cl", "name": "Cloro", "mass": "35.45", "category": "halogen", "x": 17, "y": 3, "desc": "Gas desinfectante usado en piscinas y limpieza.", "bondingClue": "Necesito ganar solo un electrón para completar mi capa de valencia." },
  { "number": 18, "symbol": "Ar", "name": "Argón", "mass": "39.948", "category": "noble-gas", "x": 18, "y": 3, "desc": "Gas noble usado en bombillas e industria láser.", "bondingClue": "Soy inerte; mi estabilidad electrónica me impide formar enlaces comunes." },
  { "number": 19, "symbol": "K", "name": "Potasio", "mass": "39.098", "category": "alkali-metal", "x": 1, "y": 4, "desc": "Electrolito esencial para la función nerviosa.", "bondingClue": "Soy muy electropositivo y pierdo un electrón casi instantáneamente ante un no metal." },
  { "number": 20, "symbol": "Ca", "name": "Calcio", "mass": "40.078", "category": "alkaline-earth", "x": 2, "y": 4, "desc": "Fundamental para huesos, dientes y construcción.", "bondingClue": "Mis enlaces iónicos son fundamentales en la estructura de los huesos." },
  { "number": 21, "symbol": "Sc", "name": "Escandio", "mass": "44.956", "category": "transition-metal", "x": 3, "y": 4, "desc": "Metal raro usado en aleaciones de aluminio.", "bondingClue": "Formo enlaces metálicos y mis electrones d participan en la química de coordinación." },
  { "number": 22, "symbol": "Ti", "name": "Titanio", "mass": "47.867", "category": "transition-metal", "x": 4, "y": 4, "desc": "Fuerte como el acero pero mucho más ligero.", "bondingClue": "Formo enlaces muy fuertes con el oxígeno, creando una capa protectora." },
  { "number": 23, "symbol": "V", "name": "Vanadio", "mass": "50.942", "category": "transition-metal", "x": 5, "y": 4, "desc": "Metal duro usado en herramientas y acero.", "bondingClue": "Mis múltiples estados de oxidación me permiten formar diversos enlaces complejos." },
  { "number": 24, "symbol": "Cr", "name": "Cromo", "mass": "51.996", "category": "transition-metal", "x": 6, "y": 4, "desc": "Proporciona brillo y resistencia a la corrosión.", "bondingClue": "Participo en enlaces metálicos que dan dureza al acero." },
  { "number": 25, "symbol": "Mn", "name": "Manganeso", "mass": "54.938", "category": "transition-metal", "x": 7, "y": 4, "desc": "Crucial para la producción de acero inoxidable.", "bondingClue": "Tengo 5 electrones desapareados en mi orbital d para formar enlaces." },
  { "number": 26, "symbol": "Fe", "name": "Hierro", "mass": "55.845", "category": "transition-metal", "x": 8, "y": 4, "desc": "El metal más utilizado, base de la civilización.", "bondingClue": "Formo enlaces de coordinación en la hemoglobina para transportar oxígeno." },
  { "number": 27, "symbol": "Co", "name": "Cobalto", "mass": "58.933", "category": "transition-metal", "x": 9, "y": 4, "desc": "Usado en imanes potentes y pigmentos azules.", "bondingClue": "Mis enlaces en complejos de coordinación suelen tener colores intensos." },
  { "number": 28, "symbol": "Ni", "name": "Níquel", "mass": "58.693", "category": "transition-metal", "x": 10, "y": 4, "desc": "Resistente a la oxidación, usado en monedas.", "bondingClue": "Formo enlaces metálicos resistentes y participo en catálisis." },
  { "number": 29, "symbol": "Cu", "name": "Cobre", "mass": "63.546", "category": "transition-metal", "x": 11, "y": 4, "desc": "Excelente conductor de electricidad y calor.", "bondingClue": "Tengo un mar de electrones deslocalizados que permiten mi alta conductividad." },
  { "number": 30, "symbol": "Zn", "name": "Zinc", "mass": "65.38", "category": "transition-metal", "x": 12, "y": 4, "desc": "Usado para galvanizar metales contra la oxidación.", "bondingClue": "Cedo 2 electrones para formar enlaces iónicos y protegerme de la corrosión." },
  { "number": 79, "symbol": "Au", "name": "Oro", "mass": "196.97", "category": "transition-metal", "x": 11, "y": 6, "desc": "Metal precioso, incorruptible y altamente conductor.", "bondingClue": "Mis enlaces metálicos son únicos debido a efectos relativistas en mis electrones." },
  { "number": 80, "symbol": "Hg", "name": "Mercurio", "mass": "200.59", "category": "transition-metal", "x": 12, "y": 6, "desc": "Único metal líquido a temperatura ambiente.", "bondingClue": "Mis enlaces metálicos son tan débiles que no puedo mantenerme sólido a 25°C." },
  { "number": 92, "symbol": "U", "name": "Uranio", "mass": "238.03", "category": "actinide", "x": 6, "y": 9, "desc": "Combustible principal para la energía nuclear.", "bondingClue": "Mis enlaces covalentes en el ion uranilo son extremadamente fuertes." }
];

const scientistData = [
  {
    "name": "Dmitri Mendeléyev",
    "years": "1834 - 1907",
    "contribution": "Publicó la primera tabla periódica reconocible en 1869, prediciendo elementos aún no descubiertos.",
    "image": "mendeleev.jpg"
  },
  {
    "name": "Henry Moseley",
    "years": "1887 - 1915",
    "contribution": "Estableció que el número atómico, y no la masa, es la propiedad fundamental de los elementos.",
    "image": "moseley.jpg"
  },
  {
    "name": "Marie Curie",
    "years": "1867 - 1934",
    "contribution": "Pionera en radiactividad, descubrió el Polonio y el Radio. Primera mujer en ganar dos Premios Nobel.",
    "image": "curie.jpg"
  },
  {
    "name": "Antoine Lavoisier",
    "years": "1743 - 1794",
    "contribution": "Escribió la primera lista moderna de elementos y clasificó sustancias en metales y no metales.",
    "image": "lavoisier.jpg"
  },
  {
    "name": "Glenn Seaborg",
    "years": "1912 - 1999",
    "contribution": "Descubrió 10 elementos transuránicos y reorganizó la tabla añadiendo la serie de los actínidos.",
    "image": "seaborg.jpg"
  }
];

export { elementData, scientistData };
