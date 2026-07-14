import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { personalInfo } from '../data/resume';

const AVOID_BREAK_SELECTOR = [
  '.metrics__card',
  '.profile__card',
  '.profile__panel',
  '.profile__strength',
  '.experience__item',
  '.experience__card',
  '.education__card',
  '.contact__card',
  '.contact__wrapper',
].join(', ');

function waitForNextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

// Границы карточек в системе координат канваса — чтобы разбивка на страницы
// PDF не разрезала карточку опыта/образования/навыков пополам.
function getAvoidBreakRanges(target, scale) {
  const containerRect = target.getBoundingClientRect();
  const elements = target.querySelectorAll(AVOID_BREAK_SELECTOR);

  return Array.from(elements).map((el) => {
    const rect = el.getBoundingClientRect();
    return {
      top: (rect.top - containerRect.top) * scale,
      bottom: (rect.bottom - containerRect.top) * scale,
    };
  });
}

function adjustSliceEnd(desiredEnd, ranges, sliceStart) {
  let end = desiredEnd;
  ranges.forEach((range) => {
    if (range.top > sliceStart && range.top < end && range.bottom > end) {
      end = range.top;
    }
  });
  return end > sliceStart ? end : desiredEnd;
}

// Рендерит текущую (уже переключённую в экспортный вид) страницу в canvas
// и нарезает её на страницы A4, стараясь не разрывать карточки.
export async function downloadResumePdf() {
  const root = document.documentElement;

  // Те же слушатели 'beforeprint', что используются для печати —
  // мгновенно доводят счётчики/scroll-анимации до финального состояния.
  window.dispatchEvent(new Event('beforeprint'));
  root.classList.add('pdf-exporting');

  await waitForNextFrame();

  const target = document.querySelector('.app__main');

  try {
    const scale = Math.min(2, window.devicePixelRatio || 1.5);
    const canvas = await html2canvas(target, {
      scale,
      useCORS: true,
      backgroundColor: '#ffffff',
      windowWidth: target.scrollWidth,
    });

    const avoidRanges = getAvoidBreakRanges(target, scale);

    const pdf = new jsPDF({ unit: 'mm', format: 'a4', orientation: 'portrait' });
    const pageWidthMm = pdf.internal.pageSize.getWidth();
    const pageHeightMm = pdf.internal.pageSize.getHeight();
    const pxPerMm = canvas.width / pageWidthMm;
    const maxSliceHeightPx = pageHeightMm * pxPerMm;

    let renderedHeight = 0;
    let pageIndex = 0;

    while (renderedHeight < canvas.height - 1) {
      const desiredEnd = Math.min(renderedHeight + maxSliceHeightPx, canvas.height);
      const sliceEnd = adjustSliceEnd(desiredEnd, avoidRanges, renderedHeight);
      const sliceHeightPx = Math.max(1, Math.round(sliceEnd - renderedHeight));

      const pageCanvas = document.createElement('canvas');
      pageCanvas.width = canvas.width;
      pageCanvas.height = sliceHeightPx;

      const ctx = pageCanvas.getContext('2d');
      ctx.drawImage(canvas, 0, renderedHeight, canvas.width, sliceHeightPx, 0, 0, canvas.width, sliceHeightPx);

      const imgData = pageCanvas.toDataURL('image/jpeg', 0.95);
      const sliceHeightMm = sliceHeightPx / pxPerMm;

      if (pageIndex > 0) pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, 0, pageWidthMm, sliceHeightMm);

      renderedHeight += sliceHeightPx;
      pageIndex += 1;
    }

    pdf.save(`${personalInfo.name.replace(/\s+/g, '_')}_резюме.pdf`);
  } finally {
    root.classList.remove('pdf-exporting');
    window.dispatchEvent(new Event('afterprint'));
  }
}
