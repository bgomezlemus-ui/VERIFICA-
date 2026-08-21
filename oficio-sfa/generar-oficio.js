const fs = require("fs");
const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  WidthType, BorderStyle, AlignmentType, ImageRun, Header, Footer,
  VerticalAlign, ShadingType, TabStopType, TabStopPosition, LevelFormat,
  convertInchesToTwip,
} = require("docx");

const FONT = "EB Garamond";
const GOLD = "7A611F";
const GOLD_LIGHT_BORDER = "D6C9A8";
const GOLD_DOTTED_BORDER = "B9A878";
const LABEL_GRAY = "4A4238";
const TEXT_DARK = "141414";
const FOOTER_GRAY = "5C5348";
const RULE_DARK = "2A2A2A";

const PAGE_W = 12240; // 8.5in Letter
const PAGE_H = 15840; // 11in Letter
const MARGIN = convertInchesToTwip(0.9); // 1296
const USABLE_W = PAGE_W - 2 * MARGIN; // 9648

function noBorders() {
  const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
  return { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };
}

function cell(children, { width, borders, valign = VerticalAlign.TOP, margins } = {}) {
  return new TableCell({
    width: { size: width, type: WidthType.DXA },
    borders: borders || { top: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, bottom: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, left: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" }, right: { style: BorderStyle.NONE, size: 0, color: "FFFFFF" } },
    verticalAlign: valign,
    margins: margins || { top: 0, bottom: 0, left: 0, right: 0 },
    children,
  });
}

// ---------- HEADER ----------
const escudoImg = fs.readFileSync(__dirname + "/assets/escudo.png");
const lxxviImg = fs.readFileSync(__dirname + "/assets/lxxvi.png");

const headerTable = new Table({
  width: { size: USABLE_W, type: WidthType.DXA },
  columnWidths: [1700, 6248, 1700],
  borders: noBorders(),
  rows: [
    new TableRow({
      children: [
        cell([
          new Paragraph({
            alignment: AlignmentType.LEFT,
            children: [new ImageRun({ data: escudoImg, type: "png", transformation: { width: 66, height: 66 } })],
          }),
        ], { width: 1700, valign: VerticalAlign.CENTER }),
        cell([
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 30 },
            children: [new TextRun({
              text: "H. Congreso del Estado Libre y Soberano de Michoacán de Ocampo",
              bold: true, font: FONT, size: 21, color: TEXT_DARK, characterSpacing: 28,
            })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 30 },
            children: [new TextRun({
              text: "LXXVI Legislatura Constitucional",
              bold: true, font: FONT, size: 19, color: GOLD, characterSpacing: 24,
            })],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            children: [new TextRun({
              text: "Comisión de Asuntos Electorales y Participación Ciudadana",
              bold: true, font: FONT, size: 18, color: TEXT_DARK, characterSpacing: 12,
            })],
          }),
        ], { width: 6248, valign: VerticalAlign.CENTER }),
        cell([
          new Paragraph({
            alignment: AlignmentType.RIGHT,
            children: [new ImageRun({ data: lxxviImg, type: "png", transformation: { width: 70, height: 70 } })],
          }),
        ], { width: 1700, valign: VerticalAlign.CENTER }),
      ],
    }),
  ],
});

const headerRule = new Paragraph({
  spacing: { before: 160, after: 0 },
  border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: GOLD, space: 1 } },
  children: [],
});

const documentHeader = new Header({ children: [headerTable, headerRule] });

// ---------- FOOTER ----------
const documentFooter = new Footer({
  children: [
    new Paragraph({
      border: { top: { style: BorderStyle.SINGLE, size: 6, color: GOLD_DOTTED_BORDER, space: 4 } },
      tabStops: [{ type: TabStopType.RIGHT, position: USABLE_W }],
      children: [
        new TextRun({
          text: "Comisión de Asuntos Electorales y Participación Ciudadana",
          font: FONT, size: 17, color: FOOTER_GRAY, characterSpacing: 12,
        }),
        new TextRun({ text: "\t", font: FONT }),
        new TextRun({
          text: "LXXVI LEGISLATURA",
          font: FONT, size: 17, color: GOLD, characterSpacing: 28,
        }),
      ],
    }),
  ],
});

// ---------- BODY HELPERS ----------
function bodyText(text, opts = {}) {
  return new TextRun({ text, font: FONT, size: 23, color: TEXT_DARK, ...opts });
}

function justifiedParagraph(runsOrText, { indent = true, spacingAfter = 220 } = {}) {
  const children = Array.isArray(runsOrText) ? runsOrText : [bodyText(runsOrText)];
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    indent: indent ? { firstLine: convertInchesToTwip(0.5) } : undefined,
    spacing: { after: spacingAfter, line: 389, lineRule: "auto" },
    children,
  });
}

function sectionHeading(text) {
  return new Paragraph({
    spacing: { before: 360, after: 160 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: GOLD_LIGHT_BORDER, space: 4 } },
    children: [new TextRun({
      text, bold: true, font: FONT, size: 22, color: GOLD, characterSpacing: 20,
    })],
  });
}

function numberedItem(number, label, text) {
  return new Paragraph({
    alignment: AlignmentType.JUSTIFIED,
    spacing: { after: 220, line: 389, lineRule: "auto" },
    indent: { left: convertInchesToTwip(0.28), hanging: convertInchesToTwip(0.28) },
    children: [
      new TextRun({ text: number + ".\t", bold: true, font: FONT, size: 23, color: GOLD }),
      new TextRun({ text: label + " ", bold: true, font: FONT, size: 23, color: TEXT_DARK }),
      bodyText(text),
    ],
    tabStops: [{ type: TabStopType.LEFT, position: convertInchesToTwip(0.28) }],
  });
}

function signatureBlock(name, role) {
  return [
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { before: 0, after: 100 },
      border: { top: { style: BorderStyle.SINGLE, size: 12, color: RULE_DARK, space: 4 } },
      children: [new TextRun({ text: " " })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      spacing: { after: 30 },
      children: [new TextRun({ text: name, bold: true, font: FONT, size: 22, characterSpacing: 12 })],
    }),
    new Paragraph({
      alignment: AlignmentType.CENTER,
      children: [new TextRun({ text: role, italics: true, font: FONT, size: 20, color: GOLD })],
    }),
  ];
}

// ---------- OFICIO NO / ASUNTO / LUGAR Y FECHA TABLE ----------
function labelCell(text) {
  return new Paragraph({
    children: [new TextRun({ text, bold: true, font: FONT, size: 21, color: LABEL_GRAY, characterSpacing: 16 })],
  });
}

const metaTable = new Table({
  width: { size: USABLE_W, type: WidthType.DXA },
  columnWidths: [2508, 7140],
  borders: noBorders(),
  rows: [
    new TableRow({
      children: [
        cell([labelCell("Oficio No.:")], { width: 2508 }),
        cell([new Paragraph({
          border: { bottom: { style: BorderStyle.DOTTED, size: 4, color: GOLD_DOTTED_BORDER, space: 1 } },
          children: [new TextRun({ text: " ", font: FONT, size: 21 })],
        })], { width: 7140 }),
      ],
    }),
    new TableRow({
      children: [
        cell([labelCell("Asunto:")], { width: 2508 }),
        cell([new Paragraph({
          alignment: AlignmentType.JUSTIFIED,
          children: [bodyText(
            "Solicitud de Intervención Técnica, Identificación de Fuente de Financiamiento y Garantía de Sostenibilidad Presupuestal para Ampliación del IEM.",
            { size: 21 }
          )],
        })], { width: 7140 }),
      ],
    }),
    new TableRow({
      children: [
        cell([labelCell("Lugar y Fecha:")], { width: 2508 }),
        cell([new Paragraph({
          children: [bodyText("Morelia, Michoacán, a 21 de agosto de 2026.", { size: 21 })],
        })], { width: 7140 }),
      ],
    }),
  ],
});

// ---------- DOCUMENT BODY ----------
const body = [
  new Paragraph({ spacing: { before: 260, after: 0 }, children: [] }),
  metaTable,
  new Paragraph({ spacing: { before: 340, after: 260 }, children: [] }),

  new Paragraph({
    spacing: { after: 0 },
    children: [new TextRun({ text: "LIC. LUIS NAVARRO GARCÍA", bold: true, font: FONT, size: 24, characterSpacing: 6 })],
  }),
  new Paragraph({
    spacing: { after: 0 },
    children: [new TextRun({ text: "SECRETARIO DE FINANZAS Y ADMINISTRACIÓN", bold: true, font: FONT, size: 21, characterSpacing: 16 })],
  }),
  new Paragraph({
    spacing: { after: 0 },
    children: [new TextRun({ text: "DEL ESTADO DE MICHOACÁN DE OCAMPO", bold: true, font: FONT, size: 21, characterSpacing: 16 })],
  }),
  new Paragraph({
    spacing: { before: 120, after: 320 },
    children: [new TextRun({ text: "P R E S E N T E.", bold: true, font: FONT, size: 21, characterSpacing: 60 })],
  }),

  justifiedParagraph([
    bodyText("Quienes suscribimos, integrantes en funciones de la Comisión de Asuntos Electorales y Participación Ciudadana del H. Congreso del Estado de Michoacán de Ocampo, con fundamento en los artículos 116 de la Constitución Política de los Estados Unidos Mexicanos; 98 y 129 de la Constitución Política del Estado Libre y Soberano de Michoacán de Ocampo; artículos 60 y 62, fracciones I y XXI de la Ley Orgánica y de Procedimientos del Congreso del Estado; artículos 1, 13 Bis, 13 Ter, 37, 38, 40 y 41 fracción I de la Ley de Planeación Hacendaria, Presupuesto, Gasto Público y Contabilidad Gubernamental del Estado; artículos 1, 5, 6, 8, 13, 14 y 16 de la Ley de Disciplina Financiera de las Entidades Federativas y los Municipios; y de manera específica, en cumplimiento de los artículos 143 y 146 del Manual de Normas y Lineamientos para el Ejercicio y Control del Presupuesto de Egresos del Gobierno del Estado, nos dirigimos a usted para solicitar su respetable intervención técnica y hacendaria en los términos que a continuación se detallan:"),
  ]),

  sectionHeading("I. Antecedentes y justificación de la solicitud"),

  justifiedParagraph([
    bodyText("Con fecha 18 de agosto de 2026, la Oficialía de Partes de este Poder Legislativo recibió formalmente el oficio "),
    bodyText("IEM-PP-229/2026", { bold: true }),
    bodyText(" remitido por el Instituto Electoral de Michoacán (IEM), mediante el cual se notifica a esta soberanía la solicitud de ampliación presupuestal líquida de carácter extraordinaria identificada bajo el folio "),
    bodyText("IEM-PP-211/2026", { bold: true }),
    bodyText(", presentada ante esa Secretaría de Finanzas y Administración el 7 de agosto de 2026 por un monto de "),
    bodyText("$78,731,669.28 M.N. (setenta y ocho millones setecientos treinta y un mil seiscientos sesenta y nueve pesos 28/100 M.N.)", { bold: true }),
    bodyText(", con el objeto de solventar el inicio del Proceso Electoral Ordinario Local 2026-2027."),
  ]),

  justifiedParagraph([
    bodyText("El análisis técnico de este órgano legislativo confirma que el Presupuesto de Egresos del Estado para el Ejercicio Fiscal 2026, aprobado mediante el Decreto 386 por una cantidad general de $107,884,611,261.00 M.N., asignó al IEM un techo de "),
    bodyText("$481,978,162.00 M.N.", { bold: true }),
    bodyText(", el cual corresponde exactamente al monto ordinario aprobado por el Consejo General del IEM en su acuerdo de origen "),
    bodyText("IEM-CG-157/2025", { bold: true }),
    bodyText(". Sin embargo, conforme al desglose analítico de dicho presupuesto, la cantidad total se encuentra distribuida únicamente en dos rubros: $171,561,527.91 M.N. destinados al gasto operativo ordinario y $310,416,634.09 M.N. para el financiamiento público anual de las prerrogativas de los partidos políticos. Por consecuencia, el presupuesto ordinario actual del IEM cuenta con "),
    bodyText("una asignación de $0.00 M.N. para sufragar las actividades extraordinarias e indispensables de la etapa preparatoria del proceso electoral", { bold: true }),
    bodyText(" que constitucionalmente dará inicio durante la primera semana de septiembre del presente año."),
  ]),

  justifiedParagraph([
    bodyText("No obstante, la evidente procedencia de dotar de suficiencia presupuestal al órgano electoral para garantizar los derechos políticos de la ciudadanía, esta Comisión identifica un hecho técnico superveniente de la mayor trascendencia: la entrada en vigor de la Reforma Constitucional Federal publicada en el "),
    bodyText("Diario Oficial de la Federación el 2 de junio de 2026", { bold: true }),
    bodyText(". Conforme a los Artículos Transitorios Segundo y Tercero de dicha reforma, la elección de jueces, magistrados y ministros del Poder Judicial local en el Estado de Michoacán se ha postergado para concurrir de manera obligatoria con la jornada federal electoral del "),
    bodyText("primer domingo de junio de 2028", { bold: true }),
    bodyText(". Dado que la proyección presupuestal original del IEM (aprobada en 2025) contemplaba el inicio de los preparativos para la elección concurrente del Poder Judicial local en el ciclo 2026-2027, el monto solicitado originalmente por "),
    bodyText("$78,731,669.28 M.N.", { bold: true }),
    bodyText(" debe sufrir un recálculo inmediato a la baja por parte de su Consejo General para desincorporar en su totalidad las partidas destinadas a este fin, evitando duplicidades y optimizando el gasto público conforme al principio de austeridad y estabilidad financiera estatal."),
  ]),

  sectionHeading("II. Petitorio y requerimiento de intervención de la SFA"),

  justifiedParagraph(
    "En virtud de que el artículo 40, párrafo segundo, de la Ley de Planeación Hacendaria, Presupuesto, Gasto Público y Contabilidad Gubernamental del Estado de Michoacán impone al Congreso un plazo fatal de treinta días naturales para emitir dictamen de autorización respecto a esta ampliación presupuestal —so pena de que opere el principio de la afirmativa ficta—, y con la finalidad de desahogar el procedimiento parlamentario de forma responsable y sostenible, solicitamos a usted formalmente lo siguiente:",
    { indent: false }
  ),

  numberedItem("1", "Dictamen de Identificación de Fuente de Financiamiento:",
    "De conformidad con el artículo 8 de la Ley de Disciplina Financiera de las Entidades Federativas y los Municipios y el artículo 38 de la Ley de Planeación Hacendaria, Presupuesto, Gasto Público y Contabilidad Gubernamental del Estado de Michoacán, todo aumento de gasto debe acompañarse con su respectiva fuente de ingresos o compensarse con reducciones. Solicitamos que esa Secretaría determine si existen ingresos excedentes no etiquetados de libre disposición (en los términos de los artículos 28 y 32 del Decreto 386 y el artículo 37 de la Ley de Planeación Hacendaria, Presupuesto, Gasto Público y Contabilidad Gubernamental del Estado de Michoacán) o, en su defecto, ahorros y economías presupuestarias no comprometidas que puedan ser canceladas y reasignadas (conforme al artículo 42 de dicho Decreto 386 y el artículo 29 del Manual de Normas y Lineamientos para el Ejercicio y Control del Presupuesto de Egresos del Gobierno del Estado de Michoacán de Ocampo) para fondear esta ampliación."),

  numberedItem("2", "Opinión Técnica de Viabilidad Financiera y Garantía de Sostenibilidad:",
    "De acuerdo con los artículos 6 y 13 de la Ley de Disciplina Financiera de las Entidades Federativas y los Municipios, así como el artículo 13 Bis de la Ley de Planeación Hacendaria del Estado, el Gasto Público debe contribuir a un Balance Presupuestario Sostenible. En este sentido, requerimos su dictamen técnico que garantice que la ampliación presupuestaria (en su versión recalculada por el IEM) no generará desequilibrio presupuestario ni afectará negativamente el flujo financiero del Estado, en cumplimiento de los artículos 3, 4 y 10 del Presupuesto de Egresos vigente."),

  numberedItem("3", "Mesa de Trabajo Técnica para el Análisis del Recálculo:",
    "Con base en el artículo 143 y 146 del Manual de Normas y Lineamientos para el Ejercicio y Control del Presupuesto de Egresos del Gobierno del Estado de Michoacán de Ocampo, se solicita establecer de manera inmediata una mesa de coordinación técnica conjunta entre los especialistas de esa Secretaría, los representantes administrativos del IEM y los miembros de esta Comisión Legislativa. Esto con la finalidad de validar el impacto financiero del aplazamiento de la elección judicial local y asegurar que la ampliación líquida se constriña únicamente a los conceptos indispensables para la elección ordinaria de Gubernatura, Diputaciones y Ayuntamientos."),

  justifiedParagraph(
    "Agradecemos de antemano su atención a la presente solicitud, la cual resulta indispensable para resguardar la legalidad y la disciplina hacendaria de nuestro Estado en el marco del inminente inicio del proceso electoral. Sin otro particular, le reiteramos la seguridad de nuestra consideración más distinguida.",
    { spacingAfter: 480 }
  ),

  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 20 },
    children: [new TextRun({ text: "A T E N T A M E N T E", bold: true, font: FONT, size: 23, color: GOLD, characterSpacing: 68 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 20 },
    children: [new TextRun({ text: "Cada voz importa. Cada idea cuenta.", italics: true, font: FONT, size: 21, color: GOLD, characterSpacing: 8 })],
  }),
  new Paragraph({
    alignment: AlignmentType.CENTER,
    spacing: { after: 640 },
    children: [new TextRun({ text: "Comisión de Asuntos Electorales y Participación Ciudadana", bold: true, font: FONT, size: 21, characterSpacing: 10 })],
  }),
];

// President signature — centered, ~66% width, via 3-col table
const presRow = new Table({
  width: { size: USABLE_W, type: WidthType.DXA },
  columnWidths: [1640, 6368, 1640],
  borders: noBorders(),
  rows: [
    new TableRow({
      children: [
        cell([new Paragraph({ children: [] })], { width: 1640 }),
        cell(signatureBlock("Dip. Diana Mariel Espinoza Mercado", "Presidenta"), { width: 6368 }),
        cell([new Paragraph({ children: [] })], { width: 1640 }),
      ],
    }),
  ],
});
body.push(presRow);
body.push(new Paragraph({ spacing: { before: 640, after: 0 }, children: [] }));

// 2x2 grid of remaining members
const members = [
  ["Dip. Julieta García Zepeda", "Integrante"],
  ["Dip. Juan Carlos Barragán Vélez", "Integrante"],
  ["Dip. Antonio Tzilacatzin Carreño Sosa", "Integrante"],
  ["Dip. Octavio Ocampo Córdova", "Integrante"],
];
const colW = USABLE_W / 2;
const gridRows = [];
for (let i = 0; i < members.length; i += 2) {
  gridRows.push(new TableRow({
    children: [
      cell(signatureBlock(members[i][0], members[i][1]), { width: colW }),
      cell(signatureBlock(members[i + 1][0], members[i + 1][1]), { width: colW }),
    ],
  }));
}
const membersGrid = new Table({
  width: { size: USABLE_W, type: WidthType.DXA },
  columnWidths: [colW, colW],
  borders: noBorders(),
  rows: gridRows,
});
body.push(membersGrid);

const doc = new Document({
  sections: [
    {
      properties: {
        page: {
          size: { width: PAGE_W, height: PAGE_H },
          margin: { top: MARGIN, bottom: MARGIN, left: MARGIN, right: MARGIN, header: 620, footer: 560 },
        },
      },
      headers: { default: documentHeader },
      footers: { default: documentFooter },
      children: body,
    },
  ],
  styles: {
    default: {
      document: { run: { font: FONT, size: 23 } },
    },
  },
});

Packer.toBuffer(doc).then((buf) => {
  fs.writeFileSync(__dirname + "/Oficio SFA.docx", buf);
  console.log("written");
});
