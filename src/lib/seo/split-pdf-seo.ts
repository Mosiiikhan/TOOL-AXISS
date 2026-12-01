import type { SeoPage } from "../tools/types";

/**
 * Split PDF SEO pages.
 *
 * Each page targets a different search intent:
 *  - Main + modes   (split-pdf, extract pages, single pages, page ranges)
 *  - Tasks          (remove pages, odd/even, extract one page, by chapter)
 *  - Problems       (large file / email size, scanned batch)
 *  - Privacy        (without uploading)
 *  - Devices        (iPhone, Android, Windows + Mac)
 *
 * Facts used match the real tool:
 *  - one PDF at a time, up to 100 MB
 *  - three modes: Extract pages, Every page, Cut into parts
 *  - click pages to select, Shift+click for a run, Select all / Clear /
 *    Odd / Even / Invert, or type pages like 1,3,5-8 and press Apply
 *  - preview button on every page
 *  - one output file downloads automatically; several files appear in a
 *    results list with Download all files and a button per file
 *  - everything is processed locally in the browser
 *
 * Deliberately NOT claimed: guaranteed acceptance by any office, rules of
 * any government body, password removal, or anything the tool cannot do.
 */

type PageInput = {
  slug: string;
  title: string;
  h1: string;
  description: string;
  intro: string;
  steps: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const page = ({
  slug,
  title,
  h1,
  description,
  intro,
  steps,
  faqs,
  related,
}: PageInput): SeoPage => ({
  slug,
  tool: "split-pdf",
  title,
  h1,
  description,
  intro,
  steps,
  faqs,
  preset: {},
  related,
  published: true,
});

export const splitPdfSeoPages: SeoPage[] = [
  /* =====================================================
   * 1. MAIN PAGE
   * =================================================== */
  page({
    slug: "split-pdf",
    title: "Split PDF Online Free - Extract or Separate Pages",
    h1: "Split PDF Files Online for Free",
    description:
      "Split a PDF by choosing pages visually. Extract pages, save every page separately or cut a PDF into parts. Free and private, works in your browser.",
    intro:
      "Tool Axiis Split PDF shows every page of your document as a thumbnail, so you choose what to keep by looking at it instead of typing page numbers from memory. Pick one of three modes: extract the pages you select into one PDF, save every page as its own file, or cut the document into parts. The work happens in your browser, so the file is not uploaded for splitting.",
    steps: [
      "Click Choose PDF file, or drag your PDF into the box. The tool prepares a thumbnail for every page.",
      "Pick a mode at the top: Extract pages, Every page, or Cut into parts.",
      "Extract pages: click the pages you want. Cut into parts: click the scissors button between two pages.",
      "Check the summary at the bottom, which tells you how many PDFs will be created.",
      "Click Split PDF. A single file downloads automatically.",
      "If several files were created, use Download all files or the Download button next to each one.",
    ],
    faqs: [
      {
        q: "How do I split a PDF into separate pages?",
        a: "Open the Every page tab and click Split PDF. Each page becomes its own PDF file. If you only want certain pages as separate files, use Extract pages, select them, and tick the option to save each selected page as a separate PDF.",
      },
      {
        q: "Do I have to type page numbers?",
        a: "No. You can click the pages you want on the thumbnail grid. If you prefer typing, enter something like 1,3,5-8 and press Apply, and the matching pages are selected for you.",
      },
      {
        q: "Is there a size limit?",
        a: "You can open one PDF of up to 100 MB. Because the work runs on your own device, very long documents also depend on your device's memory.",
      },
      {
        q: "Does splitting reduce the quality of my pages?",
        a: "No. Pages are copied from your original PDF into the new files, not turned into pictures, so text stays sharp and images keep their quality.",
      },
      {
        q: "Does the original PDF change?",
        a: "No. Your original file is never modified. The tool creates new files and leaves the original on your device as it was.",
      },
    ],
    related: [
      "extract-pages-from-pdf",
      "split-pdf-into-single-pages",
      "split-pdf-by-page-range",
      "split-pdf-without-uploading",
      "merge-pdf",
    ],
  }),

  /* =====================================================
   * 2. EXTRACT PAGES
   * =================================================== */
  page({
    slug: "extract-pages-from-pdf",
    title: "Extract Pages From PDF - Pick Pages and Save as New PDF",
    h1: "Extract Pages From a PDF Into a New File",
    description:
      "Select the pages you need from a PDF and save them as a new file. Click thumbnails, use odd or even pages, or type a list like 1,3,5-8.",
    intro:
      "Sometimes you only need part of a document: the signed page of a contract, three pages of a report, or every other page of a scan. Open your PDF, click the pages you want, and the tool saves them together as one new PDF in the original page order. You can see each page before you choose it, which avoids the guesswork of typing page numbers.",
    steps: [
      "Upload your PDF and stay on the Extract pages tab.",
      "Click each page you want. A tick appears on selected pages. Hold Shift and click to select a whole run of pages at once.",
      "Use the quick buttons if they help: Select all, Clear, Odd pages, Even pages, or Invert.",
      "Not sure which page is which? Click the small expand icon on a page to see it larger, and use the arrows to move through the pages.",
      "Check the summary at the bottom, for example 3 pages selected, 1 PDF.",
      "Click Split PDF to download the new file.",
    ],
    faqs: [
      {
        q: "Will the extracted pages keep their original order?",
        a: "Yes. The new PDF contains the selected pages in the same order they have in the original document.",
      },
      {
        q: "Can I select pages that are not next to each other?",
        a: "Yes. Click any pages you like, for example 2, 7 and 15. They are saved together in one file.",
      },
      {
        q: "Can I extract pages into separate files instead of one?",
        a: "Yes. Tick the option Save each selected page as a separate PDF before you click Split PDF.",
      },
      {
        q: "Can I type the page numbers instead of clicking?",
        a: "Yes. Type something like 1,3,5-8 into the box and press Apply. The matching pages are selected, and you can still click to add or remove pages afterwards.",
      },
      {
        q: "What is the output file called?",
        a: "The new file is named after your original PDF with selected-pages added, so it is easy to recognise in your downloads.",
      },
    ],
    related: [
      "extract-single-page-from-pdf",
      "remove-pages-from-pdf",
      "split-pdf-odd-even-pages",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 3. EVERY PAGE
   * =================================================== */
  page({
    slug: "split-pdf-into-single-pages",
    title: "Split PDF Into Single Pages - One PDF Per Page",
    h1: "Split a PDF Into Single Pages",
    description:
      "Turn a multi-page PDF into individual one-page PDF files. Choose Every page and download them all, or pick the page you need.",
    intro:
      "A PDF that holds many separate items, such as a stack of forms, certificates or single-page letters, is easier to handle when each page is its own file. With the Every page mode, the tool creates one PDF per page. You do not need to select anything. You can see in advance how many files will be made.",
    steps: [
      "Upload your PDF. Thumbnails of all pages appear.",
      "Open the Every page tab. Each page is labelled File 1, File 2 and so on.",
      "Check the summary at the bottom. It shows how many PDFs will be created.",
      "Click Split PDF and wait for the progress bar.",
      "Use Download all files to save everything, or download only the files you need one by one.",
    ],
    faqs: [
      {
        q: "How many files will I get?",
        a: "One file per page. A 12-page PDF produces 12 files. The summary at the bottom shows the exact number before you start.",
      },
      {
        q: "Why does my browser ask about multiple downloads?",
        a: "Saving many files in a row can trigger a browser permission prompt. Allow it, or use the individual Download buttons to save files one at a time.",
      },
      {
        q: "How are the files named?",
        a: "Each file uses your original name plus the page number, for example report-page-3.pdf, so they stay in order.",
      },
      {
        q: "I only need a few pages as single files. Is there a faster way?",
        a: "Yes. Use Extract pages, select only those pages, and tick the option to save each selected page as a separate PDF.",
      },
      {
        q: "Can I put the pages back together later?",
        a: "Yes. Use the Merge PDF tool to combine the single-page files again in any order.",
      },
    ],
    related: [
      "extract-single-page-from-pdf",
      "extract-pages-from-pdf",
      "split-pdf-by-page-range",
      "merge-pdf",
    ],
  }),

  /* =====================================================
   * 4. RANGES / CUT INTO PARTS
   * =================================================== */
  page({
    slug: "split-pdf-by-page-range",
    title: "Split PDF by Page Range - Cut a PDF Into Parts",
    h1: "Split a PDF by Page Range",
    description:
      "Cut one PDF into several parts, such as pages 1-3, 4-7 and 8-10. Click the scissors between pages or cut every N pages automatically.",
    intro:
      "When a PDF holds several documents back to back, you want to cut it at the right points rather than select pages one by one. In Cut into parts mode, you click the scissors button between two pages, and the document is divided there. Every part gets its own colour and a label such as File 1 or File 2, so you can see exactly what will be created before you split.",
    steps: [
      "Upload your PDF and open the Cut into parts tab.",
      "Click the scissors button between two pages to cut there. Click it again to remove the cut.",
      "Prefer something automatic? Type a number into Quick cut: every, such as 5, and press Apply to cut after every 5 pages.",
      "Check the colours and File labels on the pages. Each colour is one output PDF.",
      "Click Split PDF to create the parts.",
      "Download all files or pick the ones you need from the results list.",
    ],
    faqs: [
      {
        q: "How do I split a PDF at specific pages?",
        a: "Put a cut between the page where one part ends and the next begins. For example, a cut between pages 3 and 4 creates one file with pages 1 to 3 and another starting at page 4.",
      },
      {
        q: "Can I split a PDF into equal parts?",
        a: "Yes. Use Quick cut: every and enter the number of pages per part. The last part may be shorter if the page count does not divide evenly.",
      },
      {
        q: "Can I undo a cut?",
        a: "Yes. Click the same scissors button again, or use Remove all cuts to start over.",
      },
      {
        q: "Do I need at least one cut?",
        a: "Yes. With no cut, there is only one part, so the Split PDF button stays disabled until you add one.",
      },
      {
        q: "How are the parts named?",
        a: "Each file uses your original name plus its page range, for example contract-pages-1-3.pdf.",
      },
    ],
    related: [
      "split-pdf-by-chapter",
      "split-pdf-into-single-pages",
      "split-scanned-pdf-into-separate-documents",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 5. REMOVE PAGES
   * =================================================== */
  page({
    slug: "remove-pages-from-pdf",
    title: "Remove Pages From a PDF - Delete Unwanted Pages Free",
    h1: "Remove Pages From a PDF",
    description:
      "Delete blank, duplicate or unwanted pages from a PDF. Select the pages to remove, use Invert, and save the rest as a new file.",
    intro:
      "There is no Delete button here. Instead you keep everything except the pages you do not want, which gives the same result. Select the unwanted pages, press Invert so the selection flips to everything else, and save. Your original file stays untouched, so nothing is lost if you pick the wrong page.",
    steps: [
      "Upload your PDF and stay on the Extract pages tab.",
      "Click the pages you want to remove, such as a blank page or a duplicate.",
      "Press Invert. Now every page except those is selected.",
      "Check the summary, for example 9 pages selected, 1 PDF.",
      "Click Split PDF to download the new file without the removed pages.",
    ],
    faqs: [
      {
        q: "How do I delete one page from a PDF?",
        a: "Select that page, press Invert, and click Split PDF. The new PDF has every page except the one you selected.",
      },
      {
        q: "Is the original file changed?",
        a: "No. You get a new file and your original stays exactly as it was.",
      },
      {
        q: "Can I delete several separate pages at once?",
        a: "Yes. Select all of the unwanted pages first, then press Invert once.",
      },
      {
        q: "How can I be sure I removed the right page?",
        a: "Use the expand icon on a page to view it at a larger size before you select it. After inverting, the pages you removed are the ones without a tick.",
      },
      {
        q: "Can I delete pages from several PDFs together?",
        a: "Use Merge PDF to combine them first, and delete pages in its page editor. For a single PDF, this tool is quicker.",
      },
    ],
    related: [
      "extract-pages-from-pdf",
      "split-pdf-odd-even-pages",
      "split-scanned-pdf-into-separate-documents",
      "merge-pdf",
    ],
  }),

  /* =====================================================
   * 6. ODD / EVEN
   * =================================================== */
  page({
    slug: "split-pdf-odd-even-pages",
    title: "Extract Odd or Even Pages From a PDF - Free",
    h1: "Extract Odd or Even Pages From a PDF",
    description:
      "Select all odd pages or all even pages of a PDF with one click and save them as a new file. Useful for double-sided scans and printing.",
    intro:
      "Odd and even pages come up with double-sided scanning, where front sides and back sides end up in one file, and with manual duplex printing. Instead of clicking dozens of pages, use the Odd pages or Even pages button to select them in one go, then save them as a new PDF.",
    steps: [
      "Upload your PDF and open the Extract pages tab.",
      "Click Odd pages to select pages 1, 3, 5 and so on, or Even pages to select pages 2, 4, 6 and so on.",
      "Adjust the selection by clicking single pages if you need to.",
      "Check the summary at the bottom.",
      "Click Split PDF to download the new file.",
    ],
    faqs: [
      {
        q: "Which pages count as odd?",
        a: "Odd pages are the 1st, 3rd, 5th and so on, counting from the start of the document. Even pages are the 2nd, 4th, 6th and so on.",
      },
      {
        q: "Can I get both sets as two separate files?",
        a: "Yes. Do the split once with Odd pages and once with Even pages. Each run gives you one file.",
      },
      {
        q: "Will the pages stay in order?",
        a: "Yes. The selected pages are saved in their original order. This tool does not reverse the order of pages.",
      },
      {
        q: "Is this useful for double-sided scans?",
        a: "It can be. If front sides and backs were scanned as alternating pages, selecting odd or even pages separates them. Check the result before relying on it.",
      },
    ],
    related: [
      "extract-pages-from-pdf",
      "remove-pages-from-pdf",
      "split-scanned-pdf-into-separate-documents",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 7. SINGLE PAGE
   * =================================================== */
  page({
    slug: "extract-single-page-from-pdf",
    title: "Extract One Page From a PDF - Save a Single Page",
    h1: "Extract a Single Page From a PDF",
    description:
      "Save just one page of a PDF as its own file. Find the page in the thumbnails, select it and download. Free, no signup.",
    intro:
      "Need only the signature page, a single certificate or one table from a long report? You do not have to send the entire file. Open the PDF, find the page by looking at the thumbnails, select it, and save it as a one-page PDF. If you are unsure which page you need, the preview shows it at a larger size.",
    steps: [
      "Upload your PDF. Every page appears as a thumbnail.",
      "Click the expand icon on a page to look at it closely, and use the arrows to move through the document.",
      "Click the page itself, or press Select page in the preview window.",
      "Check the summary, which should say 1 page selected, 1 PDF.",
      "Click Split PDF to download the single page.",
    ],
    faqs: [
      {
        q: "How do I save just one page of a PDF?",
        a: "Select that single page on the Extract pages tab and click Split PDF. The download is a new PDF with one page.",
      },
      {
        q: "I know the page number. Can I type it?",
        a: "Yes. Type the number, for example 14, into the box and press Apply. Then click Split PDF.",
      },
      {
        q: "Can I save the page as an image instead?",
        a: "This tool creates PDFs. If you need an image, use a PDF to JPG tool after extracting the page.",
      },
      {
        q: "Does the page keep its original look?",
        a: "Yes. The page is copied as it is, so text, images and layout are not changed.",
      },
    ],
    related: [
      "extract-pages-from-pdf",
      "split-pdf-into-single-pages",
      "remove-pages-from-pdf",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 8. BY CHAPTER
   * =================================================== */
  page({
    slug: "split-pdf-by-chapter",
    title: "Split a PDF by Chapter or Section - Free Online",
    h1: "Split a PDF by Chapter or Section",
    description:
      "Divide a book, manual or set of lecture notes into chapters. Look through the pages, cut where each chapter starts and download the parts.",
    intro:
      "A long PDF is hard to share, study from or print when you only need one chapter. Use Cut into parts mode to put a cut where each chapter or section begins. Because you can see each page and open a larger preview, you do not have to know page numbers in advance: scroll, find the chapter start, and cut.",
    steps: [
      "Upload the PDF and open the Cut into parts tab.",
      "Look through the thumbnails or open the preview to find the first page of each chapter.",
      "Click the scissors button just before each chapter's first page. A cut after page 9 starts a new chapter on page 10.",
      "Check that each coloured part matches one chapter.",
      "Click Split PDF and download the parts you need.",
    ],
    faqs: [
      {
        q: "Does the tool detect chapters automatically?",
        a: "No. You choose where to cut. This keeps you in control and works with any document, including ones without a table of contents.",
      },
      {
        q: "How can I find the start of a chapter quickly?",
        a: "Open the preview on a page and use the arrow keys or buttons to move through the document. The page number is shown at the top of the preview.",
      },
      {
        q: "Can I split a document into equal sections?",
        a: "Yes. Use Quick cut: every N pages, then adjust individual cuts by hand if the chapters are uneven.",
      },
      {
        q: "Is it fine to split a book I own for personal study?",
        a: "Splitting a file only changes how it is divided. You are responsible for following the copyright and licence terms of the material you work with.",
      },
    ],
    related: [
      "split-pdf-by-page-range",
      "split-large-pdf-into-smaller-files",
      "extract-pages-from-pdf",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 9. LARGE FILE / EMAIL SIZE
   * =================================================== */
  page({
    slug: "split-large-pdf-into-smaller-files",
    title: "Split a Large PDF Into Smaller Files for Email or Upload",
    h1: "Split a Large PDF Into Smaller Files",
    description:
      "A PDF too big to email or upload? Divide it into smaller parts and send them separately. Cut every N pages, then check each file size.",
    intro:
      "Email services and upload forms often reject big attachments, and the exact limit differs from one service to the next. One practical fix is to divide the PDF into several smaller files and send them one by one. Cut the document into parts, then check the size shown next to each file in the results list before you send.",
    steps: [
      "Check the size limit of the email service or upload form you are using.",
      "Upload your PDF and open the Cut into parts tab.",
      "Use Quick cut: every N pages. A smaller number means smaller files. Try a value and adjust.",
      "Click Split PDF and look at the size listed next to each file in the results.",
      "If a part is still too large, split it again with a smaller number of pages per part.",
      "Send or upload the files separately, naming them clearly, for example Part 1 of 4.",
    ],
    faqs: [
      {
        q: "Does splitting make the PDF smaller?",
        a: "The total size stays about the same, because pages are copied as they are. What changes is that the file is divided into smaller parts, each of which fits within a limit.",
      },
      {
        q: "What is the largest PDF I can open?",
        a: "Up to 100 MB. Larger files, or documents with a very high number of pages, may be slow on devices with limited memory.",
      },
      {
        q: "How do I know how many pages to put in each part?",
        a: "Divide the file size by the limit you need to meet. If a 60 MB PDF has 120 pages and the limit is 20 MB, aim for 3 parts of 40 pages, and allow some margin.",
      },
      {
        q: "Does it work for scans with large images?",
        a: "Yes. Scans are often the reason a PDF is big, and cutting them into parts is a common way to get under a limit.",
      },
      {
        q: "Is there another way to share a very large PDF?",
        a: "You can upload it to a cloud drive and share the link instead of attaching it.",
      },
    ],
    related: [
      "split-pdf-by-page-range",
      "split-scanned-pdf-into-separate-documents",
      "split-pdf-by-chapter",
      "merge-pdf",
    ],
  }),

  /* =====================================================
   * 10. SCANNED BATCH
   * =================================================== */
  page({
    slug: "split-scanned-pdf-into-separate-documents",
    title: "Split a Scanned PDF Into Separate Documents",
    h1: "Split a Scanned PDF Into Separate Documents",
    description:
      "One scan, several documents? Cut the PDF where each document begins and save every document as its own file.",
    intro:
      "Scanners and phone apps often put a whole stack of papers into one PDF: an ID copy, a form, a letter and a receipt all in one file. To use them separately, cut the PDF at the point where each document starts. You see every scanned page as a thumbnail, so you recognise each document by sight.",
    steps: [
      "Upload your scanned PDF and open the Cut into parts tab.",
      "Look through the thumbnails and find the first page of each separate document.",
      "Click the scissors button between the last page of one document and the first page of the next.",
      "Make sure each coloured part is one document.",
      "Click Split PDF and download the files.",
      "Rename the downloaded files clearly, for example electricity-bill.pdf.",
    ],
    faqs: [
      {
        q: "How do I separate documents that were scanned together?",
        a: "Cut the PDF between the documents with the scissors button, and each document becomes its own file.",
      },
      {
        q: "A page is blank or upside down. Can I remove it?",
        a: "Blank pages can be left out: select the pages you want to keep, or select the blank pages and press Invert. Rotating pages is not available in this tool.",
      },
      {
        q: "Does splitting change the scan quality?",
        a: "No. Pages are copied without being compressed again, so the quality is the same as in the original.",
      },
      {
        q: "Do I need an internet connection after the page loads?",
        a: "The splitting itself runs in your browser, so your scan is not sent to a server for processing.",
      },
    ],
    related: [
      "split-pdf-by-page-range",
      "remove-pages-from-pdf",
      "split-large-pdf-into-smaller-files",
      "merge-pdf",
    ],
  }),

  /* =====================================================
   * 11. PRIVACY
   * =================================================== */
  page({
    slug: "split-pdf-without-uploading",
    title: "Split PDF Without Uploading - Private, In Your Browser",
    h1: "Split PDF Files Without Uploading Them",
    description:
      "Many online tools send your PDF to a server. This one splits it inside your browser, so your document is not uploaded for processing.",
    intro:
      "With many online PDF tools, your document is sent to a remote server, processed there, and returned. Tool Axiis splits PDFs differently: the file is read, divided and saved by your own browser. That is a sensible approach for documents you would rather keep on your device, such as contracts, statements or personal records.",
    steps: [
      "Open the Split PDF tool. No account is needed.",
      "Select your PDF. It is read by your browser.",
      "Choose pages or cuts, then click Split PDF.",
      "The new files are created on your device and offered for download.",
      "Close the tab when you are done. The files are held only in the browser's memory while the page is open.",
    ],
    faqs: [
      {
        q: "Is my PDF uploaded when I split it?",
        a: "No. Splitting is done in your browser, and the PDF is not sent to a file-processing server.",
      },
      {
        q: "How can I check this myself?",
        a: "Open your browser's developer tools, go to the Network tab, and split a file. You will not see your PDF being sent out.",
      },
      {
        q: "Is it safe for confidential documents?",
        a: "Local processing avoids leaving a copy of your file on someone else's server. You should still use a device and browser you trust, and avoid shared computers for sensitive files.",
      },
      {
        q: "Is it slower than an upload-based tool?",
        a: "Often it is faster, because there is no upload or download wait. Very large files depend on your device's memory.",
      },
    ],
    related: [
      "split-pdf",
      "split-scanned-pdf-into-separate-documents",
      "extract-pages-from-pdf",
      "merge-pdf",
    ],
  }),

  /* =====================================================
   * 12-14. DEVICES
   * =================================================== */
  page({
    slug: "split-pdf-on-iphone",
    title: "Split PDF on iPhone - Extract Pages Without an App",
    h1: "How to Split a PDF on iPhone",
    description:
      "Split or extract pages from a PDF on your iPhone using Safari. Choose the file from the Files app, tap the pages you want and save the result.",
    intro:
      "You can split a PDF on an iPhone from Safari, without installing an app. The file picker opens the Files app, so you can choose a PDF from iCloud Drive, On My iPhone or Downloads. The pages appear as thumbnails that you tap to select, and the new PDF is saved through Safari's download button.",
    steps: [
      "Open Safari and go to the Split PDF tool.",
      "Tap Choose PDF file and pick your PDF in the Files app.",
      "Wait while the pages are prepared, then stay on Extract pages and tap the pages you want. Tap the expand icon on a page to see it larger.",
      "Check the summary at the bottom of the screen.",
      "Tap Split PDF. The new file is downloaded.",
      "Open Safari's download button, tap the file, and use Share, then Save to Files if you want it in a specific folder.",
    ],
    faqs: [
      {
        q: "Can I split a PDF on iPhone without an app?",
        a: "Yes. Safari is enough. Open the tool, choose the PDF, select pages and download the result.",
      },
      {
        q: "Where is the new PDF saved?",
        a: "Safari saves downloads in the Downloads folder of the Files app by default. Tap the download arrow in Safari to open it.",
      },
      {
        q: "Does it work on iPad?",
        a: "Yes. The steps are the same in Safari on iPad, with more space for the page grid.",
      },
      {
        q: "My PDF is in WhatsApp or Mail. How do I use it?",
        a: "Save it to the Files app first with Share, then Save to Files. After that it appears in the file picker.",
      },
      {
        q: "Can I select a run of pages on a phone?",
        a: "Shift-click needs a keyboard, so on a phone tap pages one by one, or type a range such as 5-9 and press Apply.",
      },
    ],
    related: [
      "split-pdf-on-android",
      "extract-pages-from-pdf",
      "split-pdf-without-uploading",
      "split-pdf",
    ],
  }),

  page({
    slug: "split-pdf-on-android",
    title: "Split PDF on Android - Extract Pages Without an App",
    h1: "How to Split a PDF on Android",
    description:
      "Split a PDF on your Android phone using Chrome. Pick a file from Downloads or Drive, tap the pages you want and save the result.",
    intro:
      "On Android, PDFs arrive from many places: WhatsApp, Gmail, Google Drive and the Downloads folder. You do not need an extra app to divide one. Open the tool in Chrome, choose the file with Android's own picker, tap the pages you want, and the new PDF is saved to your Downloads folder.",
    steps: [
      "Open Chrome and go to the Split PDF tool.",
      "Tap Choose PDF file and select your PDF from Downloads, Documents, Drive or Recent.",
      "Wait for the pages to be prepared, then tap the pages you want to keep.",
      "To cut a document into parts, open the Cut into parts tab and use the scissors buttons.",
      "Tap Split PDF.",
      "Open the finished file from Chrome's download notification, or find it in your Files app under Downloads.",
    ],
    faqs: [
      {
        q: "How do I extract pages from a PDF on Android?",
        a: "Open the tool in Chrome, choose the PDF, tap the pages you want and tap Split PDF. The new PDF is downloaded to your phone.",
      },
      {
        q: "Can I use a PDF that I received on WhatsApp?",
        a: "Yes. WhatsApp documents are stored on your phone and usually appear under Recent or Downloads in the picker.",
      },
      {
        q: "Will a large PDF be slow on my phone?",
        a: "The work happens on your device, so very large PDFs may be slow on phones with limited memory. A computer is smoother for big files.",
      },
      {
        q: "Where do my split files go?",
        a: "To the Downloads folder by default, depending on your browser settings.",
      },
    ],
    related: [
      "split-pdf-on-iphone",
      "extract-pages-from-pdf",
      "split-pdf-by-page-range",
      "split-pdf",
    ],
  }),

  page({
    slug: "split-pdf-on-windows-and-mac",
    title: "Split PDF on Windows and Mac - No Software Needed",
    h1: "How to Split a PDF on Windows and Mac",
    description:
      "Split a PDF on Windows 10, Windows 11 or macOS in your browser. Drag the file in, select pages visually and download. No install needed.",
    intro:
      "Windows and macOS can open PDFs, but neither makes it easy to divide a big file into pieces without extra software. With a browser you can do it directly: drag the PDF into the page, look at every page as a thumbnail, select or cut, and download. It works in Chrome, Edge, Firefox and Safari, and it can be used on computers where you are not allowed to install programs.",
    steps: [
      "Open your browser and go to the Split PDF tool.",
      "Drag your PDF from File Explorer or Finder into the upload box, or click Choose PDF file.",
      "Pick a mode: Extract pages, Every page, or Cut into parts.",
      "Click pages to select them. Use Shift and click to select a run of pages.",
      "Click Split PDF and wait for the progress bar to finish.",
      "Find the file in your Downloads folder. With several files, use Download all files, and allow multiple downloads if your browser asks.",
    ],
    faqs: [
      {
        q: "Does Windows have a built-in way to split a PDF?",
        a: "Windows can open and print PDFs, but it has no simple built-in tool to divide one into several files. A browser tool fills that gap.",
      },
      {
        q: "Can I split a PDF on a Mac without extra software?",
        a: "Preview can pull out pages, but it takes several manual steps. In a browser tool you click the pages you want, or cut the document into parts, and download.",
      },
      {
        q: "Which browsers work?",
        a: "Current versions of Chrome, Edge, Firefox and Safari work.",
      },
      {
        q: "Can I use it on a work or school computer?",
        a: "Usually yes, since nothing has to be installed. Your organisation may still have its own rules about websites and file handling.",
      },
    ],
    related: [
      "split-pdf",
      "extract-pages-from-pdf",
      "split-pdf-by-page-range",
      "merge-pdf",
    ],
  }),
];