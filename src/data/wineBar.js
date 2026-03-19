const wineBar = [
  {
    section: "Vino del Mes",
    wines: [
      { name: "FELINO MALBEC", winery: "Viña Cobos", origin: "ARG", volume: "750 ml", price: 1550 },
      { name: "COTES DU RHONE", winery: "Bonpas", origin: "FRA", volume: "750 ml", price: 1240 },
    ],
  },
  {
    section: "Vinos por Copa",
    subsections: [
      {
        name: "Blancas",
        wines: [
          { name: "CHANDON BRUT 187", winery: "Bodegas Chandon", origin: "ARG", volume: "187 ml", price: 410 },
          { name: "JOSE IGNACIO ALBARIÑO", winery: "Bodega José Ignacio", origin: "UY", volume: "180 ml", price: 340 },
          { name: "CATENA APPELLATION CHARDONNAY", winery: "Catena Zapata", origin: "ARG", volume: "180 ml", price: 340 },
          { name: "DE MARTINO SAUV. BLANC", winery: "De Martino", origin: "CH", volume: "180 ml", price: 340 },
        ],
      },
      {
        name: "Tintas",
        wines: [
          { name: "FAMILIA DEICAS S.V. PROGRESO TANNAT", winery: "Familia Deicas", origin: "UY", volume: "180 ml", price: 380 },
          { name: "D.V. CATENA PINOT NOIR", winery: "Catena Zapata", origin: "ARG", volume: "180 ml", price: 430 },
          { name: "MONTEAGRELO MALBEC", winery: "Bressia", origin: "ARG", volume: "180 ml", price: 340 },
          { name: "BRESSIA SYLVESTRA MALBEC", winery: "Familia Bressia", origin: "ARG", volume: "180 ml", price: 340 },
        ],
      },
      {
        name: "Rosadas",
        wines: [
          { name: "SALENTEIN ROSÉ", winery: "Bodega Salentein", origin: "ARG", volume: "180 ml", price: 310 },
        ],
      },
    ],
  },
  {
    section: "Espumantes",
    wines: [
      { name: "CHANDON BRUT", winery: "Bodegas Chandon", origin: "ARG", volume: "750 ml", price: 1630 },
      { name: "CHANDON ROSÉ", winery: "Bodegas Chandon", origin: "ARG", volume: "750 ml", price: 1630 },
      { name: "BARÓN B BRUT", winery: "Barón B", origin: "ARG", volume: "750 ml", price: 2340 },
      { name: "VEUVE CLICQUOT", winery: "Veuve Clicquot", origin: "FRA", volume: "750 ml", price: 8560 },
    ],
  },
  {
    section: "Selección de Europeos",
    subsections: [
      {
        name: "Blancos",
        wines: [
          { name: "MARQUÉS DE RISCAL VERDEJO", winery: "Marqués de Riscal — Rioja", origin: "ESP", volume: "750 ml", price: 1130 },
          { name: "PLACIDO PINOT GRIGIO", winery: "Castello Banfi — Toscana", origin: "ITA", volume: "750 ml", price: 1280 },
          { name: "PULPO ALBARIÑO", winery: "Félix Solís — Rías Baixas", origin: "ESP", volume: "750 ml", price: 1850 },
        ],
      },
      {
        name: "Tintos",
        wines: [
          { name: "SAGA BORDEAUX", winery: "Domaines Barons de Rothschild", origin: "FRA", volume: "750 ml", price: 1680 },
          { name: "MARQUÉS DE RISCAL TEMPRANILLO", winery: "Marqués de Riscal — Rioja", origin: "ESP", volume: "750 ml", price: 1780 },
          { name: "PLACIDO SANGIOVESE", winery: "Castello Banfi — Chianti", origin: "ITA", volume: "750 ml", price: 1280 },
        ],
      },
      {
        name: "Rosado",
        wines: [
          { name: "MIRAVAL ROSÉ", winery: "Château Miraval — Côtes de Provence", origin: "FRA", volume: "750 ml", price: 1910 },
        ],
      },
    ],
  },
  {
    section: "Sauvignon Blanc",
    wines: [
      { name: "ATLÁNTICO SUR", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1100 },
      { name: "ESCORIHUELA GASCÓN", winery: "Escorihuela Gascón", origin: "ARG", volume: "750 ml", price: 1210 },
      { name: "DE MARTINO ESTATE", winery: "De Martino", origin: "CH", volume: "750 ml", price: 1250 },
      { name: "MONTES CLASSIC", winery: "Montes Wines", origin: "CH", volume: "750 ml", price: 1760 },
      { name: "RUTINI", winery: "Bodega Rutini Wines", origin: "ARG", volume: "750 ml", price: 1820 },
    ],
  },
  {
    section: "Chardonnay",
    wines: [
      { name: "JOSÉ IGNACIO", winery: "Oceánica", origin: "UY", volume: "750 ml", price: 1150 },
      { name: "FAMILIA DEICAS S.V. JOANICÓ", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1250 },
      { name: "DV CATENA CH-CH", winery: "Catena Zapata", origin: "ARG", volume: "750 ml", price: 1400 },
      { name: "CERRO DEL TORO RESERVA", winery: "Bouza", origin: "UY", volume: "750 ml", price: 1550 },
    ],
  },
  {
    section: "Albariño",
    wines: [
      { name: "ATLÁNTICO SUR", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1100 },
      { name: "JOSÉ IGNACIO", winery: "Oceánica", origin: "UY", volume: "750 ml", price: 1220 },
      { name: "GARZÓN RESERVA", winery: "Bodega Garzón", origin: "UY", volume: "750 ml", price: 1350 },
      { name: "GARZÓN SINGLE VINEYARD", winery: "Bodega Garzón", origin: "UY", volume: "750 ml", price: 1760 },
      { name: "BOUZA", winery: "Bodega Bouza", origin: "UY", volume: "750 ml", price: 1800 },
    ],
  },
  {
    section: "Selección de Blancos",
    wines: [
      { name: "ESCORIHUELA GASCÓN VIOGNIER", winery: "Escorihuela Gascón", origin: "ARG", volume: "750 ml", price: 1210 },
      { name: "COLOMÉ TORRONTÉS", winery: "Colomé", origin: "ARG", volume: "750 ml", price: 1780 },
      { name: "COCÓ (Chardonnay - Albariño)", winery: "Bouza", origin: "UY", volume: "750 ml", price: 3480 },
    ],
  },
  {
    section: "Rosados",
    wines: [
      { name: "ATLÁNTICO SUR", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1100 },
      { name: "SALENTEIN ROSÉ", winery: "Bodega Salentein", origin: "ARG", volume: "750 ml", price: 1100 },
      { name: "GARZÓN RESERVA PINOT NOIR", winery: "Bodega Garzón", origin: "UY", volume: "750 ml", price: 1350 },
      { name: "F. DEICAS OCEAN BLEND", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1730 },
    ],
  },
  {
    section: "Pinot Noir",
    wines: [
      { name: "DEICAS SINGLE VINEYARD", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1180 },
      { name: "JOSE IGNACIO", winery: "Oceánica", origin: "UY", volume: "750 ml", price: 1350 },
      { name: "BOUZA PAN DE AZÚCAR", winery: "Bodega Bouza", origin: "UY", volume: "750 ml", price: 2660 },
      { name: "BARDA", winery: "Chacra", origin: "ARG", volume: "750 ml", price: 3490 },
      { name: "CHACRA 55", winery: "Chacra", origin: "ARG", volume: "750 ml", price: 8940 },
    ],
  },
  {
    section: "Malbec",
    wines: [
      { name: "FELINO", winery: "Viña Cobos", origin: "ARG", volume: "750 ml", price: 930 },
      { name: "NICASIA", winery: "Catena Zapata", origin: "ARG", volume: "750 ml", price: 1100 },
      { name: "FABRE MONTMAYOU RESERVA", winery: "Fabre Montmayou", origin: "ARG", volume: "750 ml", price: 1150 },
      { name: "FAMILIA DEICAS S.V. CRUZ RAÍZ", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1250 },
      { name: "ZUCCARDI Q", winery: "Familia Zuccardi", origin: "ARG", volume: "750 ml", price: 1330 },
      { name: "MONTEAGRELO", winery: "Bressia", origin: "ARG", volume: "750 ml", price: 1750 },
      { name: "FABRE MONTMAYOU GRAN RESERVA", winery: "Fabre Montmayou", origin: "ARG", volume: "750 ml", price: 1830 },
      { name: "COLOMÉ ESTATE", winery: "Colomé", origin: "ARG", volume: "750 ml", price: 2090 },
      { name: "PEQUEÑAS PRODUCCIONES", winery: "Escorihuela Gascón", origin: "ARG", volume: "750 ml", price: 2500 },
      { name: "A. LISA", winery: "Noemia", origin: "ARG", volume: "750 ml", price: 3080 },
      { name: "ANGÉLICA ZAPATA", winery: "Catena Zapata", origin: "ARG", volume: "750 ml", price: 3240 },
      { name: "BRAMARE LUJÁN DEL CUYO", winery: "Viña Cobos", origin: "ARG", volume: "750 ml", price: 4960 },
      { name: "RUTINI APARTADO GRAN MALBEC", winery: "Bodega Rutini Wines", origin: "ARG", volume: "750 ml", price: 4990 },
      { name: "J. ALBERTO", winery: "Noemia", origin: "ARG", volume: "750 ml", price: 6270 },
    ],
  },
  {
    section: "Tannat",
    wines: [
      { name: "JOSÉ IGNACIO", winery: "Oceánica", origin: "UY", volume: "750 ml", price: 1190 },
      { name: "FAMILIA DEICAS S.V. PROGRESO", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1250 },
      { name: "GARZÓN RESERVA", winery: "Bodega Garzón", origin: "UY", volume: "750 ml", price: 1350 },
      { name: "GARZÓN SINGLE VINEYARD", winery: "Bodega Garzón", origin: "UY", volume: "750 ml", price: 1950 },
      { name: "BOUZA PARCELA ÚNICA", winery: "Bouza", origin: "UY", volume: "750 ml", price: 3080 },
      { name: "MASSIMO DEICAS", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 4210 },
    ],
  },
  {
    section: "Blend",
    wines: [
      { name: "COCODRILO", winery: "Viña Cobos", origin: "ARG", volume: "750 ml", price: 1020 },
      { name: "BOUZA (tempranillo - tannat)", winery: "Bouza", origin: "UY", volume: "750 ml", price: 1650 },
      { name: "RUTINI (cab. sauv - malbec)", winery: "Bodega Rutini Wines", origin: "ARG", volume: "750 ml", price: 1770 },
      { name: "ALMA NEGRA", winery: "Ernesto Catena", origin: "ARG", volume: "750 ml", price: 2280 },
      { name: "ZUCCARDI TITO (malbec - cab. franc)", winery: "Familia Zuccardi", origin: "ARG", volume: "750 ml", price: 2480 },
      { name: "PROFUNDO (malbec - merlot - cab. sauvignon - syrah)", winery: "Bressia", origin: "ARG", volume: "750 ml", price: 2620 },
      { name: "LAPOSTOLLE APALTA", winery: "Viña Lapostolle", origin: "CH", volume: "750 ml", price: 2600 },
      { name: "CLOS DE LOS 7 (malbec - merlot - cab - syrah - petit verdot)", winery: "Clos de los 7", origin: "ARG", volume: "750 ml", price: 3350 },
      { name: "MONTEVIDEU (merlot - tempranillo - tannat)", winery: "Bouza", origin: "UY", volume: "750 ml", price: 3690 },
      { name: "PRELUDIO", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 3990 },
    ],
  },
  {
    section: "Cabernet Sauvignon",
    wines: [
      { name: "ZUCCARDI SERIE A", winery: "Familia Zuccardi", origin: "ARG", volume: "750 ml", price: 1110 },
      { name: "DE MARTINO ESTATE", winery: "De Martino", origin: "CH", volume: "750 ml", price: 1250 },
      { name: "FAMILIA DEICAS S.V. EL CARMEN", winery: "Familia Deicas", origin: "UY", volume: "750 ml", price: 1250 },
      { name: "DE MARTINO LEGADO", winery: "De Martino", origin: "CH", volume: "750 ml", price: 1850 },
    ],
  },
  {
    section: "Selección de Tintos",
    wines: [
      { name: "SALENTEIN CABERNET FRANC", winery: "Bodega Salentein", origin: "ARG", volume: "750 ml", price: 1100 },
      { name: "TARAPACÁ GRAN RESERVA CARMENERE", winery: "Viña Tarapacá", origin: "CH", volume: "750 ml", price: 1100 },
      { name: "BOUZA PAN DE AZÚCAR MERLOT", winery: "Bouza", origin: "UY", volume: "750 ml", price: 2310 },
    ],
  },
];

export default wineBar;
