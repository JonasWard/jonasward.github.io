// prints one cv page to an a4 pdf: shared by the pdfs of the site (buildPdfs.mjs) and the private ones (privatePdfs.mjs)

// number of pages in a pdf buffer
const pageCount = (pdf) => pdf.toString('latin1').match(/\/Type\s*\/Page(?!s)/g).length;

export const printCv = async (page, url, path) => {
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // first print to count the pages, then fill them so the footer lands at the bottom of the last one
  const pages = pageCount(await page.pdf({ format: 'A4', printBackground: true }));
  await page.evaluate((n) => document.querySelector('.cv-content').style.setProperty('--cv-pages', n), pages);
  const pdf = await page.pdf({ path, format: 'A4', printBackground: true });
  if (pageCount(pdf) !== pages) throw new Error(`${path}: ${pages} pages became ${pageCount(pdf)}`);
};
