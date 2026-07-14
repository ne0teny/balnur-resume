import { Document, Packer, Paragraph, TextRun, HeadingLevel, BorderStyle } from 'docx';
import {
  personalInfo,
  profile,
  profileQuote,
  languages,
  careerFocus,
  experience,
  education,
  additionalEducation,
  competencies,
  skills,
} from '../data/resume';

const COLOR_NAVY = '132D52';
const COLOR_GOLD = 'B08D1E';
const COLOR_GRAY = '64748B';

const categoryLabels = {
  professional: 'Профессиональные',
  tools: 'Инструменты',
  soft: 'Личные качества',
};

function sectionTitle(text) {
  return new Paragraph({
    heading: HeadingLevel.HEADING_2,
    spacing: { before: 360, after: 160 },
    border: { bottom: { color: COLOR_GOLD, space: 4, style: BorderStyle.SINGLE, size: 6 } },
    children: [new TextRun({ text, bold: true, color: COLOR_NAVY, size: 26 })],
  });
}

function bodyText(text, options = {}) {
  return new Paragraph({
    spacing: { after: 120 },
    children: [new TextRun({ text, size: 22, color: COLOR_NAVY, ...options })],
  });
}

function bulletItem(text) {
  return new Paragraph({
    bullet: { level: 0 },
    spacing: { after: 60 },
    children: [new TextRun({ text, size: 21, color: COLOR_NAVY })],
  });
}

function buildHeader() {
  return [
    new Paragraph({
      spacing: { after: 40 },
      children: [new TextRun({ text: personalInfo.name, bold: true, size: 44, color: COLOR_NAVY })],
    }),
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: personalInfo.title, bold: true, size: 26, color: COLOR_GOLD })],
    }),
    new Paragraph({
      spacing: { after: 60 },
      children: [new TextRun({ text: personalInfo.tagline, italics: true, size: 20, color: COLOR_GRAY })],
    }),
    new Paragraph({
      spacing: { after: 240 },
      children: [
        new TextRun({
          text: `${personalInfo.phone}  ·  ${personalInfo.email}  ·  ${personalInfo.location}  ·  ${personalInfo.age} года`,
          size: 20,
          color: COLOR_GRAY,
        }),
      ],
    }),
  ];
}

function buildProfile() {
  return [
    sectionTitle('Профессиональный профиль'),
    bodyText(profile),
    new Paragraph({
      spacing: { before: 80, after: 200 },
      children: [new TextRun({ text: `«${profileQuote}»`, italics: true, size: 21, color: COLOR_GRAY })],
    }),
    new Paragraph({
      spacing: { after: 80 },
      children: [new TextRun({ text: 'Языки: ', bold: true, size: 21, color: COLOR_NAVY })].concat(
        languages.map(
          (lang, i) =>
            new TextRun({
              text: `${lang.name} (${lang.level})${i < languages.length - 1 ? '; ' : ''}`,
              size: 21,
              color: COLOR_NAVY,
            })
        )
      ),
    }),
    new Paragraph({
      spacing: { after: 200 },
      children: [new TextRun({ text: `Профессиональный фокус: ${careerFocus.join(', ')}`, size: 21, color: COLOR_NAVY })],
    }),
  ];
}

function buildExperience() {
  const items = [sectionTitle('Опыт работы')];

  experience.forEach((job) => {
    items.push(
      new Paragraph({
        spacing: { before: 160, after: 20 },
        children: [
          new TextRun({ text: job.company, bold: true, size: 24, color: COLOR_NAVY }),
          ...(job.role ? [new TextRun({ text: `  —  ${job.role}`, size: 22, color: COLOR_GOLD })] : []),
        ],
      })
    );

    if (job.period) {
      items.push(bodyText(job.period, { size: 19, color: COLOR_GRAY, italics: true }));
    }

    if (job.summary) {
      items.push(bodyText(job.summary, { size: 21, color: COLOR_GRAY }));
    }

    job.duties.forEach((duty) => items.push(bulletItem(duty)));

    if (job.tags?.length) {
      items.push(
        new Paragraph({
          spacing: { before: 60, after: 100 },
          children: [new TextRun({ text: job.tags.join(' · '), size: 19, color: COLOR_GOLD })],
        })
      );
    }
  });

  return items;
}

function buildEducation() {
  const items = [sectionTitle('Образование')];

  items.push(
    new Paragraph({
      spacing: { after: 20 },
      children: [new TextRun({ text: education.institution, bold: true, size: 23, color: COLOR_NAVY })],
    }),
    bodyText(`${education.degree} · Специальность: ${education.specialty}`, { size: 21, color: COLOR_GRAY })
  );

  if (education.focus) {
    items.push(bodyText(`Ключевые дисциплины: ${education.focus}`, { size: 21, color: COLOR_GRAY }));
  }

  additionalEducation.forEach((course) => {
    items.push(
      new Paragraph({
        spacing: { before: 120, after: 10 },
        children: [new TextRun({ text: course.title, bold: true, size: 21, color: COLOR_NAVY })],
      }),
      bodyText(course.desc, { size: 20, color: COLOR_GRAY })
    );
  });

  return items;
}

function buildSkills() {
  const items = [sectionTitle('Ключевые навыки')];

  items.push(
    new Paragraph({
      spacing: { after: 100 },
      children: [new TextRun({ text: 'Уровень владения', bold: true, size: 22, color: COLOR_GOLD })],
    })
  );

  competencies.forEach((item) => {
    items.push(bodyText(`${item.name} — ${item.percent}%`, { size: 20, color: COLOR_NAVY }));
  });

  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'soft';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill.level ? `${skill.name} (${skill.level})` : skill.name);
    return acc;
  }, {});

  ['professional', 'tools', 'soft'].forEach((cat) => {
    if (!grouped[cat]) return;
    items.push(
      new Paragraph({
        spacing: { before: 160, after: 60 },
        children: [new TextRun({ text: categoryLabels[cat], bold: true, size: 22, color: COLOR_GOLD })],
      }),
      bodyText(grouped[cat].join(' · '), { size: 20, color: COLOR_NAVY })
    );
  });

  return items;
}

export function buildResumeDocument() {
  return new Document({
    sections: [
      {
        properties: {
          page: { margin: { top: 720, bottom: 720, left: 850, right: 850 } },
        },
        children: [
          ...buildHeader(),
          ...buildProfile(),
          ...buildExperience(),
          ...buildEducation(),
          ...buildSkills(),
        ],
      },
    ],
    styles: {
      default: {
        document: { run: { font: 'Calibri' } },
      },
    },
  });
}

export async function downloadResumeDocx() {
  const doc = buildResumeDocument();
  const blob = await Packer.toBlob(doc);

  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `${personalInfo.name.replace(/\s+/g, '_')}_резюме.docx`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
