import * as THREE from 'three';

// ============================================================
// ELEMENT DATA – 118 elements
// ============================================================
const elementData = [
    [1, "H", "Hydrogen", "1.008", "nonmetal", "1s¹", "Henry Cavendish (1766)", 1, 1, 1],
    [2, "He", "Helium", "4.0026", "noble", "1s²", "Pierre Janssen / Norman Lockyer (1868)", 18, 1, 1],
    [3, "Li", "Lithium", "6.94", "alkali", "1s² 2s¹", "Johan August Arfwedson (1817)", 1, 2, 2],
    [4, "Be", "Beryllium", "9.0122", "alkaline", "1s² 2s²", "Louis-Nicolas Vauquelin (1798)", 2, 2, 2],
    [5, "B", "Boron", "10.81", "metalloid", "1s² 2s² 2p¹", "Joseph Louis Gay-Lussac / Louis Jacques Thénard (1808)", 13, 2, 2],
    [6, "C", "Carbon", "12.011", "nonmetal", "1s² 2s² 2p²", "Ancient (known since antiquity)", 14, 2, 2],
    [7, "N", "Nitrogen", "14.007", "nonmetal", "1s² 2s² 2p³", "Daniel Rutherford (1772)", 15, 2, 2],
    [8, "O", "Oxygen", "15.999", "nonmetal", "1s² 2s² 2p⁴", "Carl Wilhelm Scheele / Joseph Priestley (1774)", 16, 2, 2],
    [9, "F", "Fluorine", "18.998", "halogen", "1s² 2s² 2p⁵", "Henri Moissan (1886)", 17, 2, 2],
    [10, "Ne", "Neon", "20.180", "noble", "1s² 2s² 2p⁶", "William Ramsay / Morris Travers (1898)", 18, 2, 2],
    [11, "Na", "Sodium", "22.990", "alkali", "[Ne] 3s¹", "Humphry Davy (1807)", 1, 3, 3],
    [12, "Mg", "Magnesium", "24.305", "alkaline", "[Ne] 3s²", "Humphry Davy (1808)", 2, 3, 3],
    [13, "Al", "Aluminum", "26.982", "post-transition", "[Ne] 3s² 3p¹", "Hans Christian Ørsted (1825)", 13, 3, 3],
    [14, "Si", "Silicon", "28.085", "metalloid", "[Ne] 3s² 3p²", "Jöns Jacob Berzelius (1824)", 14, 3, 3],
    [15, "P", "Phosphorus", "30.974", "nonmetal", "[Ne] 3s² 3p³", "Hennig Brand (1669)", 15, 3, 3],
    [16, "S", "Sulfur", "32.06", "nonmetal", "[Ne] 3s² 3p⁴", "Ancient (known since antiquity)", 16, 3, 3],
    [17, "Cl", "Chlorine", "35.45", "halogen", "[Ne] 3s² 3p⁵", "Carl Wilhelm Scheele (1774)", 17, 3, 3],
    [18, "Ar", "Argon", "39.948", "noble", "[Ne] 3s² 3p⁶", "Lord Rayleigh / William Ramsay (1894)", 18, 3, 3],
    [19, "K", "Potassium", "39.098", "alkali", "[Ar] 4s¹", "Humphry Davy (1807)", 1, 4, 4],
    [20, "Ca", "Calcium", "40.078", "alkaline", "[Ar] 4s²", "Humphry Davy (1808)", 2, 4, 4],
    [21, "Sc", "Scandium", "44.956", "transition", "[Ar] 3d¹ 4s²", "Lars Fredrik Nilson (1879)", 3, 4, 4],
    [22, "Ti", "Titanium", "47.867", "transition", "[Ar] 3d² 4s²", "William Gregor (1791)", 4, 4, 4],
    [23, "V", "Vanadium", "50.942", "transition", "[Ar] 3d³ 4s²", "Andrés Manuel del Río (1801)", 5, 4, 4],
    [24, "Cr", "Chromium", "51.996", "transition", "[Ar] 3d⁵ 4s¹", "Louis-Nicolas Vauquelin (1797)", 6, 4, 4],
    [25, "Mn", "Manganese", "54.938", "transition", "[Ar] 3d⁵ 4s²", "Johan Gottlieb Gahn (1774)", 7, 4, 4],
    [26, "Fe", "Iron", "55.845", "transition", "[Ar] 3d⁶ 4s²", "Ancient (known since antiquity)", 8, 4, 4],
    [27, "Co", "Cobalt", "58.933", "transition", "[Ar] 3d⁷ 4s²", "Georg Brandt (1735)", 9, 4, 4],
    [28, "Ni", "Nickel", "58.693", "transition", "[Ar] 3d⁸ 4s²", "Axel Fredrik Cronstedt (1751)", 10, 4, 4],
    [29, "Cu", "Copper", "63.546", "transition", "[Ar] 3d¹⁰ 4s¹", "Ancient (known since antiquity)", 11, 4, 4],
    [30, "Zn", "Zinc", "65.38", "transition", "[Ar] 3d¹⁰ 4s²", "Ancient (known since antiquity)", 12, 4, 4],
    [31, "Ga", "Gallium", "69.723", "post-transition", "[Ar] 3d¹⁰ 4s² 4p¹", "Paul-Émile Lecoq de Boisbaudran (1875)", 13, 4, 4],
    [32, "Ge", "Germanium", "72.630", "metalloid", "[Ar] 3d¹⁰ 4s² 4p²", "Clemens Winkler (1886)", 14, 4, 4],
    [33, "As", "Arsenic", "74.922", "metalloid", "[Ar] 3d¹⁰ 4s² 4p³", "Ancient (known since antiquity)", 15, 4, 4],
    [34, "Se", "Selenium", "78.971", "nonmetal", "[Ar] 3d¹⁰ 4s² 4p⁴", "Jöns Jacob Berzelius (1817)", 16, 4, 4],
    [35, "Br", "Bromine", "79.904", "halogen", "[Ar] 3d¹⁰ 4s² 4p⁵", "Antoine Jérôme Balard (1826)", 17, 4, 4],
    [36, "Kr", "Krypton", "83.798", "noble", "[Ar] 3d¹⁰ 4s² 4p⁶", "William Ramsay / Morris Travers (1898)", 18, 4, 4],
    [37, "Rb", "Rubidium", "85.468", "alkali", "[Kr] 5s¹", "Robert Bunsen / Gustav Kirchhoff (1861)", 1, 5, 5],
    [38, "Sr", "Strontium", "87.62", "alkaline", "[Kr] 5s²", "William Cruickshank (1787)", 2, 5, 5],
    [39, "Y", "Yttrium", "88.906", "transition", "[Kr] 4d¹ 5s²", "Johan Gadolin (1794)", 3, 5, 5],
    [40, "Zr", "Zirconium", "91.224", "transition", "[Kr] 4d² 5s²", "Martin Heinrich Klaproth (1789)", 4, 5, 5],
    [41, "Nb", "Niobium", "92.906", "transition", "[Kr] 4d⁴ 5s¹", "Charles Hatchett (1801)", 5, 5, 5],
    [42, "Mo", "Molybdenum", "95.95", "transition", "[Kr] 4d⁵ 5s¹", "Carl Wilhelm Scheele (1778)", 6, 5, 5],
    [43, "Tc", "Technetium", "[98]", "transition", "[Kr] 4d⁵ 5s²", "Emilio Segrè / Carlo Perrier (1937)", 7, 5, 5],
    [44, "Ru", "Ruthenium", "101.07", "transition", "[Kr] 4d⁷ 5s¹", "Karl Ernst Claus (1844)", 8, 5, 5],
    [45, "Rh", "Rhodium", "102.91", "transition", "[Kr] 4d⁸ 5s¹", "William Hyde Wollaston (1803)", 9, 5, 5],
    [46, "Pd", "Palladium", "106.42", "transition", "[Kr] 4d¹⁰", "William Hyde Wollaston (1803)", 10, 5, 5],
    [47, "Ag", "Silver", "107.87", "transition", "[Kr] 4d¹⁰ 5s¹", "Ancient (known since antiquity)", 11, 5, 5],
    [48, "Cd", "Cadmium", "112.41", "transition", "[Kr] 4d¹⁰ 5s²", "Karl Samuel Leberecht Hermann / Friedrich Stromeyer (1817)", 12, 5, 5],
    [49, "In", "Indium", "114.82", "post-transition", "[Kr] 4d¹⁰ 5s² 5p¹", "Ferdinand Reich / Hieronymous Theodor Richter (1863)", 13, 5, 5],
    [50, "Sn", "Tin", "118.71", "post-transition", "[Kr] 4d¹⁰ 5s² 5p²", "Ancient (known since antiquity)", 14, 5, 5],
    [51, "Sb", "Antimony", "121.76", "metalloid", "[Kr] 4d¹⁰ 5s² 5p³", "Ancient (known since antiquity)", 15, 5, 5],
    [52, "Te", "Tellurium", "127.60", "metalloid", "[Kr] 4d¹⁰ 5s² 5p⁴", "Franz-Joseph Müller von Reichenstein (1782)", 16, 5, 5],
    [53, "I", "Iodine", "126.90", "halogen", "[Kr] 4d¹⁰ 5s² 5p⁵", "Bernard Courtois (1811)", 17, 5, 5],
    [54, "Xe", "Xenon", "131.29", "noble", "[Kr] 4d¹⁰ 5s² 5p⁶", "William Ramsay / Morris Travers (1898)", 18, 5, 5],
    [55, "Cs", "Cesium", "132.91", "alkali", "[Xe] 6s¹", "Robert Bunsen / Gustav Kirchhoff (1860)", 1, 6, 6],
    [56, "Ba", "Barium", "137.33", "alkaline", "[Xe] 6s²", "Humphry Davy (1808)", 2, 6, 6],
    [57, "La", "Lanthanum", "138.91", "lanthanide", "[Xe] 5d¹ 6s²", "Carl Gustaf Mosander (1839)", 3, 9, 6],
    [58, "Ce", "Cerium", "140.12", "lanthanide", "[Xe] 4f¹ 5d¹ 6s²", "Jöns Jacob Berzelius / Wilhelm Hisinger (1803)", 4, 9, 6],
    [59, "Pr", "Praseodymium", "140.91", "lanthanide", "[Xe] 4f³ 6s²", "Carl Auer von Welsbach (1885)", 5, 9, 6],
    [60, "Nd", "Neodymium", "144.24", "lanthanide", "[Xe] 4f⁴ 6s²", "Carl Auer von Welsbach (1885)", 6, 9, 6],
    [61, "Pm", "Promethium", "[145]", "lanthanide", "[Xe] 4f⁵ 6s²", "Jacob A. Marinsky / Lawrence E. Glendenin / Charles D. Coryell (1945)", 7, 9, 6],
    [62, "Sm", "Samarium", "150.36", "lanthanide", "[Xe] 4f⁶ 6s²", "Paul-Émile Lecoq de Boisbaudran (1879)", 8, 9, 6],
    [63, "Eu", "Europium", "151.96", "lanthanide", "[Xe] 4f⁷ 6s²", "Eugène-Anatole Demarçay (1901)", 9, 9, 6],
    [64, "Gd", "Gadolinium", "157.25", "lanthanide", "[Xe] 4f⁷ 5d¹ 6s²", "Jean Charles Galissard de Marignac (1880)", 10, 9, 6],
    [65, "Tb", "Terbium", "158.93", "lanthanide", "[Xe] 4f⁹ 6s²", "Carl Gustaf Mosander (1843)", 11, 9, 6],
    [66, "Dy", "Dysprosium", "162.50", "lanthanide", "[Xe] 4f¹⁰ 6s²", "Paul-Émile Lecoq de Boisbaudran (1886)", 12, 9, 6],
    [67, "Ho", "Holmium", "164.93", "lanthanide", "[Xe] 4f¹¹ 6s²", "Per Teodor Cleve (1878)", 13, 9, 6],
    [68, "Er", "Erbium", "167.26", "lanthanide", "[Xe] 4f¹² 6s²", "Carl Gustaf Mosander (1843)", 14, 9, 6],
    [69, "Tm", "Thulium", "168.93", "lanthanide", "[Xe] 4f¹³ 6s²", "Per Teodor Cleve (1879)", 15, 9, 6],
    [70, "Yb", "Ytterbium", "173.05", "lanthanide", "[Xe] 4f¹⁴ 6s²", "Jean Charles Galissard de Marignac (1878)", 16, 9, 6],
    [71, "Lu", "Lutetium", "174.97", "lanthanide", "[Xe] 4f¹⁴ 5d¹ 6s²", "Georges Urbain (1907)", 17, 9, 6],
    [72, "Hf", "Hafnium", "178.49", "transition", "[Xe] 4f¹⁴ 5d² 6s²", "Dirk Coster / George de Hevesy (1923)", 4, 6, 6],
    [73, "Ta", "Tantalum", "180.95", "transition", "[Xe] 4f¹⁴ 5d³ 6s²", "Anders Gustaf Ekeberg (1802)", 5, 6, 6],
    [74, "W", "Tungsten", "183.84", "transition", "[Xe] 4f¹⁴ 5d⁴ 6s²", "Fausto / Juan José Elhuyar (1783)", 6, 6, 6],
    [75, "Re", "Rhenium", "186.21", "transition", "[Xe] 4f¹⁴ 5d⁵ 6s²", "Walter Noddack / Ida Tacke / Otto Berg (1925)", 7, 6, 6],
    [76, "Os", "Osmium", "190.23", "transition", "[Xe] 4f¹⁴ 5d⁶ 6s²", "Smithson Tennant (1803)", 8, 6, 6],
    [77, "Ir", "Iridium", "192.22", "transition", "[Xe] 4f¹⁴ 5d⁷ 6s²", "Smithson Tennant (1803)", 9, 6, 6],
    [78, "Pt", "Platinum", "195.08", "transition", "[Xe] 4f¹⁴ 5d⁹ 6s¹", "Antonio de Ulloa (1735)", 10, 6, 6],
    [79, "Au", "Gold", "196.97", "transition", "[Xe] 4f¹⁴ 5d¹⁰ 6s¹", "Ancient (known since antiquity)", 11, 6, 6],
    [80, "Hg", "Mercury", "200.59", "transition", "[Xe] 4f¹⁴ 5d¹⁰ 6s²", "Ancient (known since antiquity)", 12, 6, 6],
    [81, "Tl", "Thallium", "204.38", "post-transition", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p¹", "William Crookes (1861)", 13, 6, 6],
    [82, "Pb", "Lead", "207.2", "post-transition", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p²", "Ancient (known since antiquity)", 14, 6, 6],
    [83, "Bi", "Bismuth", "208.98", "post-transition", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p³", "Ancient (known since antiquity)", 15, 6, 6],
    [84, "Po", "Polonium", "[209]", "post-transition", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁴", "Marie Curie / Pierre Curie (1898)", 16, 6, 6],
    [85, "At", "Astatine", "[210]", "halogen", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁵", "Dale R. Corson / Kenneth Ross MacKenzie / Emilio Segrè (1940)", 17, 6, 6],
    [86, "Rn", "Radon", "[222]", "noble", "[Xe] 4f¹⁴ 5d¹⁰ 6s² 6p⁶", "Friedrich Ernst Dorn (1900)", 18, 6, 6],
    [87, "Fr", "Francium", "[223]", "alkali", "[Rn] 7s¹", "Marguerite Perey (1939)", 1, 7, 7],
    [88, "Ra", "Radium", "[226]", "alkaline", "[Rn] 7s²", "Marie Curie / Pierre Curie (1898)", 2, 7, 7],
    [89, "Ac", "Actinium", "[227]", "actinide", "[Rn] 6d¹ 7s²", "André-Louis Debierne (1899)", 3, 10, 7],
    [90, "Th", "Thorium", "232.04", "actinide", "[Rn] 6d² 7s²", "Jöns Jacob Berzelius (1829)", 4, 10, 7],
    [91, "Pa", "Protactinium", "231.04", "actinide", "[Rn] 5f² 6d¹ 7s²", "Kasimir Fajans / Oswald Helmuth Göhring (1913)", 5, 10, 7],
    [92, "U", "Uranium", "238.03", "actinide", "[Rn] 5f³ 6d¹ 7s²", "Martin Heinrich Klaproth (1789)", 6, 10, 7],
    [93, "Np", "Neptunium", "[237]", "actinide", "[Rn] 5f⁴ 6d¹ 7s²", "Edwin McMillan / Philip Abelson (1940)", 7, 10, 7],
    [94, "Pu", "Plutonium", "[244]", "actinide", "[Rn] 5f⁶ 7s²", "Glenn T. Seaborg / Arthur Wahl / Joseph W. Kennedy (1940)", 8, 10, 7],
    [95, "Am", "Americium", "[243]", "actinide", "[Rn] 5f⁷ 7s²", "Glenn T. Seaborg / Ralph A. James / Leon O. Morgan / Albert Ghiorso (1944)", 9, 10, 7],
    [96, "Cm", "Curium", "[247]", "actinide", "[Rn] 5f⁷ 6d¹ 7s²", "Glenn T. Seaborg / Ralph A. James / Albert Ghiorso (1944)", 10, 10, 7],
    [97, "Bk", "Berkelium", "[247]", "actinide", "[Rn] 5f⁹ 7s²", "Glenn T. Seaborg / Albert Ghiorso / Stanley G. Thompson (1949)", 11, 10, 7],
    [98, "Cf", "Californium", "[251]", "actinide", "[Rn] 5f¹⁰ 7s²", "Glenn T. Seaborg / Albert Ghiorso / Stanley G. Thompson (1950)", 12, 10, 7],
    [99, "Es", "Einsteinium", "[252]", "actinide", "[Rn] 5f¹¹ 7s²", "Albert Ghiorso / Glenn T. Seaborg (1952)", 13, 10, 7],
    [100, "Fm", "Fermium", "[257]", "actinide", "[Rn] 5f¹² 7s²", "Albert Ghiorso / Glenn T. Seaborg (1953)", 14, 10, 7],
    [101, "Md", "Mendelevium", "[258]", "actinide", "[Rn] 5f¹³ 7s²", "Albert Ghiorso / Glenn T. Seaborg / Bernard Harvey / Greg Choppin / Stanley G. Thompson (1955)", 15, 10, 7],
    [102, "No", "Nobelium", "[259]", "actinide", "[Rn] 5f¹⁴ 7s²", "Joint Institute for Nuclear Research (1966)", 16, 10, 7],
    [103, "Lr", "Lawrencium", "[266]", "actinide", "[Rn] 5f¹⁴ 7s² 7p¹", "Albert Ghiorso / Torbjørn Sikkeland / Almon Larsh / Robert M. Latimer (1961)", 17, 10, 7],
    [104, "Rf", "Rutherfordium", "[267]", "transition", "[Rn] 5f¹⁴ 6d² 7s²", "Joint Institute for Nuclear Research (1969)", 4, 7, 7],
    [105, "Db", "Dubnium", "[268]", "transition", "[Rn] 5f¹⁴ 6d³ 7s²", "Joint Institute for Nuclear Research (1970)", 5, 7, 7],
    [106, "Sg", "Seaborgium", "[269]", "transition", "[Rn] 5f¹⁴ 6d⁴ 7s²", "Lawrence Berkeley National Laboratory (1974)", 6, 7, 7],
    [107, "Bh", "Bohrium", "[270]", "transition", "[Rn] 5f¹⁴ 6d⁵ 7s²", "GSI Helmholtz Centre (1981)", 7, 7, 7],
    [108, "Hs", "Hassium", "[269]", "transition", "[Rn] 5f¹⁴ 6d⁶ 7s²", "GSI Helmholtz Centre (1984)", 8, 7, 7],
    [109, "Mt", "Meitnerium", "[278]", "transition", "[Rn] 5f¹⁴ 6d⁷ 7s²", "GSI Helmholtz Centre (1982)", 9, 7, 7],
    [110, "Ds", "Darmstadtium", "[281]", "transition", "[Rn] 5f¹⁴ 6d⁸ 7s²", "GSI Helmholtz Centre (1994)", 10, 7, 7],
    [111, "Rg", "Roentgenium", "[282]", "transition", "[Rn] 5f¹⁴ 6d⁹ 7s²", "GSI Helmholtz Centre (1994)", 11, 7, 7],
    [112, "Cn", "Copernicium", "[285]", "transition", "[Rn] 5f¹⁴ 6d¹⁰ 7s²", "GSI Helmholtz Centre (1996)", 12, 7, 7],
    [113, "Nh", "Nihonium", "[286]", "post-transition", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p¹", "RIKEN (2004)", 13, 7, 7],
    [114, "Fl", "Flerovium", "[289]", "post-transition", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p²", "Joint Institute for Nuclear Research (1999)", 14, 7, 7],
    [115, "Mc", "Moscovium", "[290]", "post-transition", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p³", "Joint Institute for Nuclear Research (2004)", 15, 7, 7],
    [116, "Lv", "Livermorium", "[293]", "post-transition", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁴", "Joint Institute for Nuclear Research / Lawrence Livermore (2000)", 16, 7, 7],
    [117, "Ts", "Tennessine", "[294]", "halogen", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁵", "Joint Institute for Nuclear Research (2010)", 17, 7, 7],
    [118, "Og", "Oganesson", "[294]", "noble", "[Rn] 5f¹⁴ 6d¹⁰ 7s² 7p⁶", "Joint Institute for Nuclear Research / Lawrence Livermore (2002)", 18, 7, 7],
];

const elementMap = {};
elementData.forEach(el => {
    elementMap[el[0]] = {
        number: el[0], symbol: el[1], name: el[2], weight: el[3],
        category: el[4], electronConfig: el[5], discoverer: el[6],
        gridCol: el[7], gridRow: el[8], period: el[9],
    };
});

const categoryColors = {
    alkali: '#ff6b6b', alkaline: '#ffa94d', transition: '#ffd43b',
    'post-transition': '#69db7c', metalloid: '#4dabf7', nonmetal: '#748ffc',
    halogen: '#9775fa', noble: '#da77f2', lanthanide: '#63e6be',
    actinide: '#f06595', unknown: '#868e96',
};

const categoryNames = {
    alkali: 'Alkali Metal', alkaline: 'Alkaline Earth Metal', transition: 'Transition Metal',
    'post-transition': 'Post-Transition Metal', metalloid: 'Metalloid', nonmetal: 'Nonmetal',
    halogen: 'Halogen', noble: 'Noble Gas', lanthanide: 'Lanthanide', actinide: 'Actinide',
    unknown: 'Unknown',
};

// ============================================================
// NORMAL MODE (2D) – COMPLETELY FIXED
// ============================================================
function buildNormalMode() {
    const normalView = document.getElementById('normal-view');
    normalView.innerHTML = '';

    // Legend
    const legendRow = document.createElement('div');
    legendRow.className = 'legend-row';
    const usedCategories = new Set(elementData.map(el => el[4]));
    usedCategories.forEach(cat => {
        const item = document.createElement('span');
        item.className = 'legend-item';
        const dot = document.createElement('span');
        dot.className = 'legend-dot';
        dot.style.backgroundColor = categoryColors[cat] || categoryColors['unknown'];
        item.appendChild(dot);
        item.appendChild(document.createTextNode(categoryNames[cat] || cat));
        legendRow.appendChild(item);
    });
    normalView.appendChild(legendRow);

    // Main 18x7 grid
    const grid = document.createElement('div');
    grid.style.display = 'grid';
    grid.style.gridTemplateColumns = 'repeat(18, 52px)';
    grid.style.gridTemplateRows = 'repeat(7, 52px)';
    grid.style.gap = '3px';
    grid.style.justifyContent = 'center';
    grid.style.marginBottom = '8px';

    const mainElements = elementData.filter(el => el[9] <= 7 && el[8] <= 7);
    mainElements.forEach(el => {
        const tile = createElementTile(el);
        tile.style.gridColumn = el[7];
        tile.style.gridRow = el[8];
        grid.appendChild(tile);
    });
    normalView.appendChild(grid);

    // Lanthanide row
    const lanthanides = elementData.filter(el => el[9] === 6 && el[8] === 9)
        .sort((a, b) => a[0] - b[0]);
    if (lanthanides.length) {
        const rowWrap = document.createElement('div');
        rowWrap.className = 'lanthanide-row';
        const label = document.createElement('span');
        label.className = 'lanthanide-label';
        label.textContent = 'La-Lu';
        rowWrap.appendChild(label);
        lanthanides.forEach(el => rowWrap.appendChild(createElementTile(el)));
        normalView.appendChild(rowWrap);
    }

    // Actinide row
    const actinides = elementData.filter(el => el[9] === 7 && el[8] === 10)
        .sort((a, b) => a[0] - b[0]);
    if (actinides.length) {
        const rowWrap = document.createElement('div');
        rowWrap.className = 'actinide-row';
        const label = document.createElement('span');
        label.className = 'actinide-label';
        label.textContent = 'Ac-Lr';
        rowWrap.appendChild(label);
        actinides.forEach(el => rowWrap.appendChild(createElementTile(el)));
        normalView.appendChild(rowWrap);
    }
}

function createElementTile(el) {
    const tile = document.createElement('div');
    tile.className = `element-tile cat-${el[4]}`;
    tile.dataset.atomicNumber = el[0];
    tile.innerHTML = `<span class="tile-number">${el[0]}</span><span class="tile-symbol">${el[1]}</span>`;
    tile.title = `${el[2]} (${el[1]}) - Atomic #${el[0]}`;
    tile.addEventListener('click', () => {
        document.querySelectorAll('.element-tile.selected').forEach(t => t.classList.remove('selected'));
        tile.classList.add('selected');
        showElementInfo(el[0]);
    });
    tile.addEventListener('mouseenter', () => showElementInfo(el[0]));
    return tile;
}

function showElementInfo(atomicNumber) {
    const el = elementMap[atomicNumber];
    if (!el) return;
    const placeholder = document.querySelector('#info-panel .info-placeholder');
    const content = document.getElementById('info-content');
    if (placeholder) placeholder.style.display = 'none';
    content.style.display = 'flex';
    document.getElementById('info-symbol').textContent = el.symbol;
    document.getElementById('info-symbol').style.backgroundColor = categoryColors[el.category] || '#868e96';
    document.getElementById('info-name').textContent = el.name;
    document.getElementById('info-number').textContent = el.number;
    document.getElementById('info-weight').textContent = el.weight;
    document.getElementById('info-category').textContent = categoryNames[el.category] || el.category;
    document.getElementById('info-electron').textContent = el.electronConfig;
    document.getElementById('info-discoverer').textContent = el.discoverer;
}

// ============================================================
// THREE.JS 3D SETUP
// ============================================================
let scene, camera, renderer, elementMeshes = [], labelSprites = [];
let raycaster, mouse, hoveredMesh = null;
let cameraTarget = new THREE.Vector3(0, 0, 0);
let cameraDistance = 25;
let cameraTheta = Math.PI / 4, cameraPhi = Math.PI / 3;
let autoRotate = true;
let isDragging = false;
let prevMouse = { x: 0, y: 0 };
let keysPressed = {};
let currentMode = 'normal';

function resizeRenderer() {
    const container = document.getElementById('three-view');
    if (!container) return;
    const w = container.clientWidth || 800;
    const h = container.clientHeight || 500;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
}

function initThreeJS() {
    const container = document.getElementById('three-view');
    const canvas = document.getElementById('three-canvas');

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a18);
    scene.fog = new THREE.Fog(0x0a0a18, 30, 80);

    camera = new THREE.PerspectiveCamera(55, 800 / 500, 0.5, 120);
    camera.position.set(15, 12, 20);
    camera.lookAt(0, 0, 0);

    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;

    // Lighting
    scene.add(new THREE.AmbientLight(0x334466, 2.5));
    const sun = new THREE.DirectionalLight(0xffffff, 4);
    sun.position.set(20, 25, 15);
    sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024);
    sun.shadow.camera.near = 0.5; sun.shadow.camera.far = 100;
    sun.shadow.camera.left = -30; sun.shadow.camera.right = 30;
    sun.shadow.camera.top = 30; sun.shadow.camera.bottom = -30;
    scene.add(sun);
    scene.add(new THREE.DirectionalLight(0x8899cc, 1.5).position.set(-10, 5, -10));
    scene.add(new THREE.DirectionalLight(0xffccaa, 2).position.set(0, -2, 20));

    // Ground grid
    const gridHelper = new THREE.PolarGridHelper(20, 32, 24, 128, 0x444466, 0x333355);
    gridHelper.position.y = -15;
    scene.add(gridHelper);

    // Stars
    const starsGeo = new THREE.BufferGeometry();
    const pos = [];
    for (let i = 0; i < 600; i++) pos.push((Math.random()-0.5)*60, (Math.random()-0.5)*40, (Math.random()-0.5)*50);
    starsGeo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    scene.add(new THREE.Points(starsGeo, new THREE.PointsMaterial({ color: 0x8899cc, size: 0.06 }))).name = 'stars';

    raycaster = new THREE.Raycaster();
    mouse = new THREE.Vector2();

    canvas.addEventListener('mousemove', onMouseMove);
    canvas.addEventListener('click', onMouseClick);
    canvas.addEventListener('mousedown', onMouseDown);
    canvas.addEventListener('mouseup', onMouseUp);
    canvas.addEventListener('wheel', onMouseWheel);
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    window.addEventListener('resize', () => { resizeRenderer(); });

    resizeRenderer();
    animate();
}

function clear3DElements() {
    elementMeshes.forEach(m => { scene.remove(m); m.material?.dispose?.(); m.geometry?.dispose?.(); });
    elementMeshes = [];
    labelSprites.forEach(s => { scene.remove(s); s.material?.dispose?.(); });
    labelSprites = [];
}

function createElement3D(el, position, scale = 0.55) {
    const color = new THREE.Color(categoryColors[el.category] || '#868e96');
    const geo = new THREE.BoxGeometry(scale, scale, scale);
    const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.35, metalness: 0.2 });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.copy(position);
    mesh.castShadow = mesh.receiveShadow = true;
    mesh.userData = { atomicNumber: el.number, symbol: el.symbol, name: el.name, category: el.category };
    scene.add(mesh);
    elementMeshes.push(mesh);

    // Label sprite
    const canvas = document.createElement('canvas');
    canvas.width = 128; canvas.height = 64;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = 'rgba(10,10,20,0.85)';
    ctx.beginPath(); ctx.roundRect(8,2,112,60,10); ctx.fill();
    ctx.strokeStyle = '#' + color.getHexString(); ctx.lineWidth = 2;
    ctx.beginPath(); ctx.roundRect(8,2,112,60,10); ctx.stroke();
    ctx.fillStyle = '#fff'; ctx.font = 'bold 28px "Segoe UI"'; ctx.textAlign = 'center';
    ctx.fillText(el.symbol, 64, 34);
    ctx.fillStyle = '#ccc'; ctx.font = '14px "Segoe UI"';
    ctx.fillText('#' + el.number, 64, 54);
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMat = new THREE.SpriteMaterial({ map: texture, transparent: true, depthTest: false });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(scale*2.5, scale*1.25, 1);
    sprite.position.copy(position).y += scale * 1.1;
    scene.add(sprite);
    labelSprites.push(sprite);
    mesh.userData.labelSprite = sprite;
    return mesh;
}

function buildSpiralMode() {
    clear3DElements();
    const total = elementData.length;
    const turns = 5, maxRadius = 10, height = 22;
    elementData.forEach((el, i) => {
        const t = i / (total-1);
        const angle = t * turns * Math.PI * 2;
        const r = 1.5 + t * maxRadius;
        const x = Math.cos(angle) * r, z = Math.sin(angle) * r;
        const y = -height/2 + t * height;
        createElement3D(elementMap[el[0]], new THREE.Vector3(x, y, z), 0.5);
    });
    cameraDistance = 28; cameraPhi = Math.PI/3; cameraTheta = 0;
}

function buildCubeMode() {
    clear3DElements();
    const gridSize = 5, spacing = 2.2, offset = (gridSize-1)*spacing/2;
    const sorted = [...elementData].sort((a,b) => a[0]-b[0]);
    sorted.forEach((el, i) => {
        const x = (i % gridSize)*spacing - offset;
        const y = (Math.floor(i/(gridSize*gridSize)) % gridSize)*spacing - offset;
        const z = (Math.floor(i/gridSize) % gridSize)*spacing - offset;
        createElement3D(elementMap[el[0]], new THREE.Vector3(x, y, z), 0.6);
    });
    cameraDistance = 22; cameraPhi = Math.PI/4; cameraTheta = Math.PI/4;
}

function buildRadixMode() {
    clear3DElements();
    const arms = 12, perArm = Math.ceil(elementData.length/arms);
    elementData.forEach((el, i) => {
        const arm = i % arms, posInArm = Math.floor(i/arms);
        const angle = (arm/arms)*Math.PI*2;
        const dist = 1.2 + (posInArm/perArm)*14;
        const y = (posInArm - perArm/2) * 0.8;
        createElement3D(elementMap[el[0]], new THREE.Vector3(Math.cos(angle)*dist, y, Math.sin(angle)*dist), 0.5);
    });
    cameraDistance = 26; cameraPhi = Math.PI/2.5; cameraTheta = 0;
}

function buildCategoryMode() {
    clear3DElements();

    // Group elements by category
    const groups = {};
    elementData.forEach(el => {
        if (!groups[el[4]]) groups[el[4]] = [];
        groups[el[4]].push(el);
    });

    const catKeys = Object.keys(groups);
    const numGroups = catKeys.length;

    // Place group hearts on a large circle so they don’t overlap
    const clusterRadius = 16;           // distance from world center to heart center
    const heartBaseScale = 3.5;         // base size of a heart
    const elementScale = 0.45;          // element cube size

    catKeys.forEach((cat, ci) => {
        const elements = groups[cat];
        const n = elements.length;

        // Heart center position (on a circle, with slight vertical spread)
        const angle = (ci / numGroups) * Math.PI * 2;
        const cx = Math.cos(angle) * clusterRadius;
        const cz = Math.sin(angle) * clusterRadius;
        const cy = (ci - numGroups / 2) * 1.5;   // stagger heights

        // Scale the heart to fit the number of elements
        const scale = heartBaseScale + n * 0.12;

        // Generate heart points (parametric equation + interior fill)
        const points = [];
        const steps = Math.max(n * 3, 40);   // enough points for smoothing
        for (let i = 0; i < steps; i++) {
            const t = (i / steps) * Math.PI * 2;
            // Parametric heart: x = 16 sin³ t, y = 13cos t - 5cos 2t - 2cos 3t - cos 4t
            const hx = 16 * Math.pow(Math.sin(t), 3);
            const hy = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
            // Scale and center
            points.push(new THREE.Vector2(hx * scale * 0.06, hy * scale * 0.06));
        }

        // Also add interior points by sampling random positions inside the heart
        // We'll use a rough rejection method: check if point is inside the heart polygon
        for (let i = 0; i < n * 2; i++) {
            const r = Math.random() * 0.85;   // shrink to stay inside
            const t = Math.random() * Math.PI * 2;
            const hx = 16 * Math.pow(Math.sin(t), 3) * r;
            const hy = (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * r;
            points.push(new THREE.Vector2(hx * scale * 0.06, hy * scale * 0.06));
        }

        // Assign points to elements (shuffle to avoid order patterns)
        const shuffled = [...points].sort(() => Math.random() - 0.5);
        elements.forEach((el, i) => {
            const pt = shuffled[i % shuffled.length];
            // Slight random offset for natural look
            const jitterX = (Math.random() - 0.5) * 0.3;
            const jitterY = (Math.random() - 0.5) * 0.3;
            const pos = new THREE.Vector3(
                cx + pt.x + jitterX,
                cy + pt.y + jitterY,
                cz + (Math.random() - 0.5) * 0.5   // tiny depth variation
            );
            createElement3D(elementMap[el[0]], pos, elementScale);
        });
    });

    // Adjust camera to see the whole scene
    cameraDistance = 34;
    cameraPhi = Math.PI / 3;
    cameraTheta = 0;
}

// ============================================================
// EVENT HANDLERS
// ============================================================
function onMouseMove(e) {
    const rect = document.getElementById('three-canvas').getBoundingClientRect();
    mouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    mouse.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    if (isDragging) {
        cameraTheta -= (e.clientX - prevMouse.x)*0.005;
        cameraPhi -= (e.clientY - prevMouse.y)*0.005;
        cameraPhi = Math.max(0.1, Math.min(Math.PI-0.1, cameraPhi));
        prevMouse.x = e.clientX; prevMouse.y = e.clientY;
        autoRotate = false;
        setTimeout(() => { autoRotate = true; }, 3000);
    }
}
function onMouseClick(e) {
    if (isDragging) return;
    updateRaycaster();
    if (hoveredMesh?.userData.isElement) showElementInfo(hoveredMesh.userData.atomicNumber);
}
function onMouseDown(e) { isDragging = true; prevMouse.x = e.clientX; prevMouse.y = e.clientY; }
function onMouseUp() { isDragging = false; }
function onMouseWheel(e) { e.preventDefault(); cameraDistance += e.deltaY*0.03; cameraDistance = Math.max(6,Math.min(50,cameraDistance)); }
function onKeyDown(e) { keysPressed[e.key] = true; if(e.key==='+'||e.key==='=') cameraDistance=Math.max(6,cameraDistance-0.8); if(e.key==='-') cameraDistance=Math.min(50,cameraDistance+0.8); }
function onKeyUp(e) { keysPressed[e.key] = false; }

function updateRaycaster() {
    raycaster.setFromCamera(mouse, camera);
    if (hoveredMesh?.userData.isElement) { hoveredMesh.material.emissive?.set(0x000000); }
    const hits = raycaster.intersectObjects(elementMeshes);
    if (hits.length && hits[0].object.userData.isElement) {
        hoveredMesh = hits[0].object;
        hoveredMesh.material.emissive?.set(0xffffff);
        document.getElementById('three-canvas').style.cursor = 'pointer';
    } else {
        hoveredMesh = null;
        document.getElementById('three-canvas').style.cursor = 'grab';
    }
}

function animate() {
    requestAnimationFrame(animate);
    if (keysPressed['ArrowLeft']) { cameraTheta -= 0.025; autoRotate = false; }
    if (keysPressed['ArrowRight']) { cameraTheta += 0.025; autoRotate = false; }
    if (keysPressed['ArrowUp']) { cameraPhi = Math.max(0.1, cameraPhi-0.025); autoRotate = false; }
    if (keysPressed['ArrowDown']) { cameraPhi = Math.min(Math.PI-0.1, cameraPhi+0.025); autoRotate = false; }
    if (autoRotate && currentMode !== 'normal') cameraTheta += 0.0012;

    camera.position.lerp(
        new THREE.Vector3(
            cameraTarget.x + cameraDistance * Math.sin(cameraPhi) * Math.cos(cameraTheta),
            cameraTarget.y + cameraDistance * Math.cos(cameraPhi),
            cameraTarget.z + cameraDistance * Math.sin(cameraPhi) * Math.sin(cameraTheta)
        ), 0.08
    );
    camera.lookAt(cameraTarget);

    if (currentMode !== 'normal' && !isDragging) updateRaycaster();
    const stars = scene.getObjectByName('stars');
    if (stars) stars.rotation.y += 0.0003;
    renderer.render(scene, camera);
}

function switchMode(mode) {
    currentMode = mode;
    document.querySelectorAll('.mode-btn').forEach(b => b.classList.toggle('active', b.dataset.mode === mode));
    const normalView = document.getElementById('normal-view');
    const threeView = document.getElementById('three-view');

    if (mode === 'normal') {
        normalView.classList.add('active');
        threeView.classList.remove('active');
    } else {
        normalView.classList.remove('active');
        threeView.classList.add('active');
        resizeRenderer();
        switch (mode) {
            case 'spiral': buildSpiralMode(); break;
            case 'cube': buildCubeMode(); break;
            case 'radix': buildRadixMode(); break;
            case 'category': buildCategoryMode(); break;
            default: buildSpiralMode();
        }
        cameraTheta = Math.PI/4; cameraPhi = Math.PI/3; autoRotate = true;
    }
}

function init() {
    buildNormalMode();
    initThreeJS();
    document.querySelectorAll('.mode-btn').forEach(b => b.addEventListener('click', () => switchMode(b.dataset.mode)));
    switchMode('normal');
    showElementInfo(1);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();