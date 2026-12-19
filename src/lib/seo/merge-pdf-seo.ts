import type { SeoPage } from "../tools/types";

/**
 * Merge PDF SEO pages.
 *
 * Every page targets a different search intent:
 *  - Main + core variations  (merge-pdf, without-uploading, and-edit, no-watermark, large files)
 *  - How-to guide
 *  - Devices                 (iPhone, Android, Windows, Mac)
 *  - Use cases               (job, bank, visa, university, scans, invoices)
 *  - Pakistan specific       (CNIC, degree + transcript, Roman Urdu)
 *  - Trust                   (is it safe)
 *
 * Facts used in the content match the real tool:
 *  - select 2+ PDFs (max 50 files, 200 MB combined)
 *  - "Merge Files" opens an editor (text, sign, draw, highlight, shapes, notes, images)
 *  - undo/redo, page reorder, page delete, add more PDFs inside the editor
 *  - everything is processed locally in the browser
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
  tool: "merge-pdf",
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

export const mergePdfSeoPages: SeoPage[] = [
  /* =====================================================
   * 1. MAIN PAGE
   * =================================================== */
  page({
    slug: "merge-pdf",
    title: "Merge PDF Online Free - Combine PDF Files in Seconds",
    h1: "Merge PDF Files Online for Free",
    description:
      "Combine up to 50 PDF files into one document. Reorder pages, delete pages, add text or a signature, then download. Free, no signup, no upload.",
    intro:
      "Tool Axiis Merge PDF joins several PDF files into a single document right in your browser. Add your files, drag them into the order you want, and click Merge Files. Before you download, you can open the built-in editor to reorder or delete individual pages, type text, add a signature, highlight, draw, or insert an image. It is free, needs no account, and your files never leave your device.",
    steps: [
      "Click Choose PDF files, or drag and drop your PDFs into the box. You can add up to 50 files (200 MB combined).",
      "Check the file cards. Drag a card, or use the up and down arrows, to set the order.",
      "Remove any file you added by mistake with the x button.",
      "Click Merge Files. The tool prepares every page and opens the editor.",
      "Optional: reorder or delete pages, or add text, a signature, highlights, drawings and images.",
      "Click Download PDF. Your merged document is saved to your device.",
    ],
    faqs: [
      {
        q: "How many PDF files can I merge at once?",
        a: "You can add up to 50 PDF files, with a combined size of up to 200 MB. You need at least two files to start a merge. If you have more, merge them in two rounds and then combine the results.",
      },
      {
        q: "Can I change the order of the pages after merging?",
        a: "Yes. After you click Merge Files, the editor shows every page as a thumbnail. Drag a thumbnail to move that page, or use the x button to delete it. You can fix the order without starting again.",
      },
      {
        q: "Can I add text or a signature to the merged PDF?",
        a: "Yes. The editor has Text, Sign, Draw, Highlight, Rectangle, Line, Note and Image tools. Click on a page to place an item, then drag it, resize it or double-click it to edit. Undo and redo are available at the top.",
      },
      {
        q: "Does the merged PDF lose quality?",
        a: "No. Pages are copied from your original PDFs into the new file, not turned into pictures. Text stays sharp and searchable, and images keep their original quality.",
      },
      {
        q: "Do I need to create an account?",
        a: "No. There is no signup, no email and no watermark. Open the page, add your files and download the result.",
      },
    ],
    related: [
      "merge-pdf-and-edit",
      "merge-pdf-without-uploading",
      "how-to-merge-pdf-files",
      "merge-large-pdf-files",
      "split-pdf",
      "image-to-pdf",
    ],
  }),

  /* =====================================================
   * 2. WITHOUT UPLOADING (privacy)
   * =================================================== */
  page({
    slug: "merge-pdf-without-uploading",
    title: "Merge PDF Without Uploading - Private, In Your Browser",
    h1: "Merge PDF Files Without Uploading Them",
    description:
      "Most PDF mergers upload your files to a server. This one works inside your browser, so contracts, IDs and statements stay on your device.",
    intro:
      "Many online PDF tools send your documents to a remote server, and you have to trust them to delete the files. Tool Axiis works differently: the merge runs inside your browser using your own device's memory and processor. Your PDFs are read locally, combined locally and downloaded locally. That makes it a sensible choice for documents you would rather not hand to anyone, such as ID copies, bank statements, contracts and medical papers.",
    steps: [
      "Open the Merge PDF tool. No account is needed.",
      "Select your PDF files from your device.",
      "Arrange the order and remove anything you do not need.",
      "Click Merge Files. The pages are prepared on your device.",
      "Click Download PDF to save the merged file.",
      "Optional check: switch off your internet after the page has loaded and merge again. It still works, because nothing is being sent anywhere.",
    ],
    faqs: [
      {
        q: "Are my PDF files uploaded to your server?",
        a: "No. Reading, merging, editing and exporting all happen in your browser. The files are not sent to a file-processing server, so there is no upload queue and nothing stored on our side.",
      },
      {
        q: "How can I verify that nothing is uploaded?",
        a: "Open your browser's developer tools, go to the Network tab, and merge a file. You will not see your PDF being sent anywhere. You can also disconnect from the internet once the page has loaded and the tool still works.",
      },
      {
        q: "Is this safe for confidential documents?",
        a: "Local processing removes the biggest risk of online tools, which is a copy of your file sitting on someone else's server. You should still use a device and browser you trust, and avoid shared computers for sensitive files.",
      },
      {
        q: "Is it slower than an upload-based merger?",
        a: "Usually it is faster, because you skip the upload and download wait. Very large files depend on your device's memory, so a phone may be slower than a laptop.",
      },
      {
        q: "What happens to my files when I close the tab?",
        a: "They disappear. The files exist only in your browser's memory while the page is open, and nothing is saved afterwards.",
      },
    ],
    related: [
      "is-online-pdf-merger-safe",
      "merge-pdf",
      "merge-bank-statements-into-one-pdf",
      "merge-pdf-without-watermark",
    ],
  }),

  /* =====================================================
   * 3. HOW-TO GUIDE
   * =================================================== */
  page({
    slug: "how-to-merge-pdf-files",
    title: "How to Merge PDF Files Into One: Step-by-Step Guide",
    h1: "How to Merge PDF Files Into One Document",
    description:
      "A simple guide to combining PDFs: what to check first, how to order files, how to fix mistakes and how to keep the final file small enough to send.",
    intro:
      "Merging PDFs takes under a minute, but a few small checks save you from re-doing the work. This guide walks through the whole process: preparing your files, putting them in the right order, checking the result and sending it. It uses the free Tool Axiis Merge PDF tool, which works in any modern browser without installing anything.",
    steps: [
      "Prepare: give your files clear names (for example 01-cover-letter.pdf, 02-cv.pdf) so the order is obvious when you add them.",
      "Open the Merge PDF tool and add all the files at once, or add them in batches with + Add more.",
      "Set the order. Drag the file cards, or use the arrows, until the list matches how the final document should read.",
      "Click Merge Files and wait for the pages to load into the editor.",
      "Scroll through the pages. Delete a page you do not need, or drag a page to a new position.",
      "Click Download PDF, then open the saved file and check the first and last page before you send it.",
    ],
    faqs: [
      {
        q: "What is the easiest way to combine PDF files?",
        a: "Use a browser-based merger. Add the files, put them in order, click Merge Files and download. There is nothing to install and no account to create.",
      },
      {
        q: "How do I merge PDFs in a specific order?",
        a: "Set the order on the file cards before merging by dragging them or using the arrows. After merging, you can still move single pages in the editor, so mixed ordering is possible too.",
      },
      {
        q: "Can I merge only some pages of a PDF?",
        a: "Yes, there are two ways. Merge everything and delete the pages you do not want in the editor, or use the Split PDF tool first to extract just the pages you need.",
      },
      {
        q: "Why is my merged PDF so large?",
        a: "The merged file is roughly the sum of its parts. If your sources are scans or contain large images, the result will be big. Check the size before emailing, since many mail services limit attachments to around 20 to 25 MB.",
      },
      {
        q: "What if my files are images, not PDFs?",
        a: "Convert them to PDF first with the Image to PDF tool, then merge the resulting PDFs together.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-and-edit",
      "image-to-pdf",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 4. MERGE AND EDIT
   * =================================================== */
  page({
    slug: "merge-pdf-and-edit",
    title: "Merge and Edit PDF Online - Add Text, Sign, Reorder Pages",
    h1: "Merge PDF Files and Edit Them in One Place",
    description:
      "Combine PDFs, then add text, a signature, highlights, shapes or images in the same editor. Reorder and delete pages, undo mistakes, and download once.",
    intro:
      "Most mergers only glue files together, and you then need a second tool to fill in or sign the result. Here the merge and the editing happen in one workspace. After you merge, you see every page in a Word-style editor with a page strip on the side. You can type text, add a signature, draw, highlight, place shapes and notes, and insert images, then download a single finished PDF.",
    steps: [
      "Add at least two PDFs and set their order.",
      "Click Merge Files to open the editor.",
      "Pick a tool from the toolbar: Text, Sign, Draw, Highlight, Rectangle, Line, Note or Image.",
      "Click on the page where the item should go. Text, signature and notes can be typed straight away.",
      "Drag an item to move it, use the corner handle to resize it, and double-click text to edit it. Press Delete or the x button to remove it.",
      "Use Undo or Redo if you change your mind, then click Download PDF.",
    ],
    faqs: [
      {
        q: "What can I add to a PDF in the editor?",
        a: "You can add text, a typed signature, freehand drawings, highlights, rectangles, lines, sticky-style notes and images (JPG or PNG). Everything can be moved, resized and removed.",
      },
      {
        q: "Can I reorder and delete pages as well?",
        a: "Yes. The page strip at the side lets you drag pages into a new order and delete pages you do not want. You can also add more PDFs from inside the editor.",
      },
      {
        q: "Is there an undo button?",
        a: "Yes. Undo and Redo sit at the top of the editor, and Ctrl+Z and Ctrl+Y work on a keyboard. Page deletions and reordering can be undone too.",
      },
      {
        q: "Can I use my own handwritten signature?",
        a: "You can insert a signature as an image. Take a photo of your signature on white paper, save it as JPG or PNG, and add it with the Image tool. The Sign tool adds a typed signature in a script style.",
      },
      {
        q: "Does the text I add support every language?",
        a: "Text currently supports English and other Latin letters. For other scripts, add the text as an image.",
      },
    ],
    related: [
      "merge-pdf",
      "how-to-merge-pdf-files",
      "merge-pdf-for-job-application",
      "merge-pdf-on-iphone",
    ],
  }),

  /* =====================================================
   * 5. NO WATERMARK / NO SIGNUP
   * =================================================== */
  page({
    slug: "merge-pdf-without-watermark",
    title: "Merge PDF Without Watermark - Free, No Signup",
    h1: "Merge PDF Files Without a Watermark",
    description:
      "Combine PDFs with no watermark, no page limit tricks and no account. Your merged file is clean and ready to send.",
    intro:
      "Plenty of free PDF tools let you merge a file and then stamp their logo on every page, or ask you to pay or sign up to remove it. Tool Axiis does neither. The merged document contains exactly the pages you added, plus anything you chose to add yourself in the editor. This matters when the file is going to an employer, a university, an embassy or a client.",
    steps: [
      "Open the Merge PDF tool. There is nothing to log in to.",
      "Add your PDF files and arrange them.",
      "Click Merge Files and review the pages.",
      "Click Download PDF.",
      "Open the downloaded file. You will find your pages only, with no logo, banner or footer added.",
    ],
    faqs: [
      {
        q: "Will the merged PDF have a watermark?",
        a: "No. We do not add watermarks, headers, footers or advertising pages to your document.",
      },
      {
        q: "Do I have to sign up or give my email?",
        a: "No. The tool opens straight away and does not ask for an account, an email address or a payment.",
      },
      {
        q: "Is there a limit that forces me to upgrade?",
        a: "There are practical limits for browser stability: up to 50 files and 200 MB combined per merge. There is no paywall and no daily task counter.",
      },
      {
        q: "Does the tool add its own branding to my pages?",
        a: "No. The only things on the pages are your original content and anything you added with the editor.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-without-uploading",
      "merge-pdf-and-edit",
      "merge-large-pdf-files",
    ],
  }),

  /* =====================================================
   * 6. LARGE FILES
   * =================================================== */
  page({
    slug: "merge-large-pdf-files",
    title: "Merge Large PDF Files - Up to 200 MB, No Upload Wait",
    h1: "Merge Large PDF Files Without an Upload Limit",
    description:
      "Combine big PDFs, up to 50 files and 200 MB together. Because nothing is uploaded, there is no slow upload and no server size cap.",
    intro:
      "Large PDFs, especially scans and image-heavy reports, are where online tools usually fail: the upload stalls, a size limit blocks you, or the page times out. Because Tool Axiis processes files in your browser, you skip the upload entirely. You can combine up to 50 PDFs with a total size of 200 MB. The main limit is your device's memory, so here are the practical tips for large jobs.",
    steps: [
      "Close heavy tabs and apps first. Merging uses your device's memory.",
      "Add your large PDFs. The file cards show the size of each, with the combined total above them.",
      "If the total is close to 200 MB, merge in two groups and combine the two results at the end.",
      "Click Merge Files and keep the tab open until the progress bar finishes.",
      "Download the PDF. If the output is still too large for email, share it through a cloud link instead.",
    ],
    faqs: [
      {
        q: "What is the maximum size I can merge?",
        a: "Up to 200 MB in total across all the files, with a maximum of 50 files in one merge.",
      },
      {
        q: "Why does merging take longer on my phone?",
        a: "The work happens on your own device. Phones have less memory than laptops, so large merges are slower. Using a computer for big jobs is smoother.",
      },
      {
        q: "The page froze while merging. What should I do?",
        a: "Reload the page, close other tabs, and merge fewer files at a time. Splitting the job into two smaller merges almost always works.",
      },
      {
        q: "Will the merged PDF be smaller than the originals?",
        a: "No. The result is about the same size as the originals added together. Merging joins files, it does not compress them.",
      },
      {
        q: "Can I email a very large merged PDF?",
        a: "Most email providers limit attachments to around 20 to 25 MB. For bigger files, upload to a cloud drive and send the link.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-without-uploading",
      "merge-scanned-documents-into-one-pdf",
      "split-pdf",
    ],
  }),

  /* =====================================================
   * 7-10. DEVICES (each with device-specific content)
   * =================================================== */
  page({
    slug: "merge-pdf-on-iphone",
    title: "Merge PDF on iPhone Free - No App Needed",
    h1: "How to Merge PDF Files on iPhone",
    description:
      "Combine PDFs on your iPhone in Safari using the Files app. No app install, no account. Reorder, sign and save the merged PDF back to Files.",
    intro:
      "iPhone has no built-in way to merge PDFs, and App Store apps often push subscriptions. You can do it free in Safari instead. Tool Axiis opens the Files app as its picker, so you can choose PDFs from iCloud Drive, On My iPhone or Downloads. After merging you can reorder pages, add a signature with your finger, and save the result back to Files.",
    steps: [
      "Open Safari and go to the Merge PDF tool.",
      "Tap Choose PDF files. In the picker, browse to iCloud Drive, On My iPhone or Downloads and select two or more PDFs.",
      "Arrange the cards with the up and down arrows (drag-and-drop is easier on a computer).",
      "Tap Merge Files and wait for the page preparation to finish.",
      "Optional: choose the Draw tool and sign with your finger, or add text. Pinch the toolbar row sideways to see all tools.",
      "Tap Download PDF. In Safari, open the Downloads button, tap the file and use Share, then Save to Files.",
    ],
    faqs: [
      {
        q: "Can I merge PDFs on iPhone without an app?",
        a: "Yes. Safari is enough. Open the tool, pick your files from the Files picker and download the merged PDF. Nothing is installed.",
      },
      {
        q: "Where does the merged PDF go on my iPhone?",
        a: "Safari saves it to your Downloads folder in the Files app, in iCloud Drive or On My iPhone depending on your settings. Tap the download arrow in Safari to open it.",
      },
      {
        q: "Can I sign a PDF with my finger?",
        a: "Yes. Use the Draw tool and sign directly on the page. You can drag and resize the drawing, and undo if it looks wrong.",
      },
      {
        q: "My PDFs are in WhatsApp or Mail. How do I merge them?",
        a: "First save each file to Files. In WhatsApp or Mail, use Share, then Save to Files. After that they appear in the picker.",
      },
      {
        q: "Does it also work on iPad?",
        a: "Yes. The steps are the same in Safari on iPad, with more screen space for the editor.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-on-android",
      "merge-pdf-and-edit",
      "merge-pdf-without-uploading",
    ],
  }),

  page({
    slug: "merge-pdf-on-android",
    title: "Merge PDF on Android Free - No App, No Signup",
    h1: "How to Merge PDF Files on Android",
    description:
      "Merge PDFs on any Android phone using Chrome. Pick files from Downloads, Drive or WhatsApp, combine them and save the result. No app needed.",
    intro:
      "Android phones collect PDFs from everywhere: WhatsApp, Gmail, Google Drive, and the Downloads folder. Instead of installing a merger app full of ads, open Chrome and use Tool Axiis. Android's file picker can reach all of those locations, the merge runs on your phone, and the finished PDF lands in your Downloads folder.",
    steps: [
      "Open Chrome and go to the Merge PDF tool.",
      "Tap Choose PDF files. In the Android picker, open Downloads, Documents, Drive or Recent and select two or more PDFs.",
      "Set the order with the arrows on each file card.",
      "Tap Merge Files and wait for the progress bar.",
      "Optional: add text, a signature or a highlight. The toolbar scrolls sideways, so swipe to reach every tool.",
      "Tap Download PDF. The file is saved to Downloads, and Chrome shows an Open button when it finishes.",
    ],
    faqs: [
      {
        q: "How do I merge PDF files on Android without an app?",
        a: "Use Chrome. Open the Merge PDF tool, select your PDFs from the file picker, tap Merge Files, then download. There is no install and no account.",
      },
      {
        q: "Can I merge PDFs that I received on WhatsApp?",
        a: "Yes. WhatsApp documents are stored on your phone, and they show up in the picker under Recent or Downloads. If you cannot find one, open it in WhatsApp and save it first.",
      },
      {
        q: "Where is my merged PDF saved?",
        a: "In your Downloads folder by default. Open the Files app, or tap the download notification, to find it.",
      },
      {
        q: "Will my phone handle large PDFs?",
        a: "Most phones merge small and medium files without trouble. Very large scans may be slow on phones with limited memory, so merge in smaller groups.",
      },
      {
        q: "Does it work in Samsung Internet or Firefox?",
        a: "Chrome gives the most reliable experience. Other modern browsers usually work as well.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-on-iphone",
      "merge-pdf-and-edit",
      "merge-large-pdf-files",
    ],
  }),

  page({
    slug: "merge-pdf-on-windows",
    title: "Merge PDF on Windows 10 & 11 Free - No Software",
    h1: "How to Merge PDF Files on Windows",
    description:
      "Windows has no built-in PDF merge. Combine PDFs on Windows 10 or 11 in Chrome or Edge, with drag and drop, page editing and no install.",
    intro:
      "Windows can print and preview PDFs, but it cannot join them, and Adobe Acrobat's merge feature is paid. On a Windows PC you can skip the software and use Chrome or Edge. Select the files in File Explorer, drag them into the page, order them, and merge. Everything runs in the browser, so it works on a locked-down work computer where you cannot install programs.",
    steps: [
      "Open Chrome, Edge or Firefox and go to the Merge PDF tool.",
      "Open File Explorer, select several PDFs (hold Ctrl to pick them one by one, or Shift for a range) and drag them onto the upload box.",
      "Drag the file cards to put them in order.",
      "Click Merge Files to open the editor. Check each page in the scrolling view.",
      "Use the page strip on the left to move or delete pages if needed.",
      "Click Download PDF. Edge and Chrome save it to your Downloads folder.",
    ],
    faqs: [
      {
        q: "Does Windows 11 have a built-in PDF merger?",
        a: "No. Windows can print to PDF and open PDFs in Edge, but it cannot combine several PDFs into one. You need a tool such as this browser-based merger.",
      },
      {
        q: "Do I need Adobe Acrobat to merge PDFs?",
        a: "No. Acrobat's merge feature requires a paid plan. A browser tool can do the same job for free.",
      },
      {
        q: "Can I use it on a work or school computer?",
        a: "Usually yes, since nothing has to be installed. The merge runs in your browser, so it is not blocked by software-install restrictions.",
      },
      {
        q: "Can I select many files at once?",
        a: "Yes. In File Explorer select them all, drag them onto the tool, and they are added together. You can add up to 50 files.",
      },
      {
        q: "Does it work on Windows 10?",
        a: "Yes. Any current version of Chrome, Edge or Firefox on Windows 10 or 11 works.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-on-mac",
      "how-to-merge-pdf-files",
      "merge-pdf-and-edit",
    ],
  }),

  page({
    slug: "merge-pdf-on-mac",
    title: "Merge PDF on Mac Free - Alternative to Preview",
    h1: "How to Merge PDF Files on Mac",
    description:
      "Merge PDFs on Mac in Safari or Chrome. A simple alternative to Preview's thumbnail dragging, with file ordering, page editing and no install.",
    intro:
      "Preview on a Mac can merge PDFs, but you have to drag thumbnails between windows, and it is easy to drop pages in the wrong place or merge only part of a file. A browser tool is simpler: add all your PDFs, see them as cards, set the order, and merge. You also get a full editor afterwards for deleting pages or adding a signature, and it works the same in Safari and Chrome.",
    steps: [
      "Open Safari or Chrome and go to the Merge PDF tool.",
      "In Finder, select your PDFs (Command-click to pick several) and drag them onto the upload box.",
      "Reorder the file cards by dragging them.",
      "Click Merge Files. The editor opens with all the pages.",
      "Optional: delete pages, reorder pages, add text or a signature.",
      "Click Download PDF. Safari saves it to Downloads, so check there if it does not open automatically.",
    ],
    faqs: [
      {
        q: "How do I combine PDFs on Mac without Preview?",
        a: "Open the Merge PDF tool in your browser, drag your files in from Finder, order them and click Merge Files. The result downloads as one PDF.",
      },
      {
        q: "Is this easier than merging in Preview?",
        a: "For many files it is. Preview needs you to drag page thumbnails between documents one by one, while here you add all files at once and reorder them as cards.",
      },
      {
        q: "Does it work in Safari?",
        a: "Yes. Safari, Chrome, Edge and Firefox on macOS all work.",
      },
      {
        q: "Can I sign the merged PDF?",
        a: "Yes. Use the Sign tool for a typed signature, or the Image tool to add a photo of your handwritten signature.",
      },
      {
        q: "Where do downloads go on Mac?",
        a: "To your Downloads folder by default. Safari's download arrow in the toolbar lets you open or reveal the file.",
      },
    ],
    related: [
      "merge-pdf",
      "merge-pdf-on-windows",
      "merge-pdf-on-iphone",
      "merge-pdf-and-edit",
    ],
  }),

  /* =====================================================
   * 11-16. USE-CASE PAGES
   * =================================================== */
  page({
    slug: "merge-pdf-for-job-application",
    title: "Merge CV and Cover Letter Into One PDF - Free",
    h1: "Merge Your CV, Cover Letter and Certificates Into One PDF",
    description:
      "Combine your CV, cover letter, certificates and references into a single PDF for job applications. Order the pages, sign, and download free.",
    intro:
      "Many job portals and HR emails ask for a single PDF, and sending five separate attachments looks messy and sometimes gets blocked. Put your cover letter first, your CV second, then certificates and references, and merge them into one clean file. Recruiters scroll through it in order, and you control exactly what they see first.",
    steps: [
      "Name your files with numbers (01-cover-letter, 02-cv, 03-certificates) so they line up in the right order.",
      "Add them to the Merge PDF tool and check the order on the cards.",
      "Click Merge Files and scroll through the pages to check for blank or duplicate pages.",
      "Optional: add today's date or a short line in the cover letter with the Text tool, or sign it with the Sign tool.",
      "Download the PDF and rename it professionally, for example Firstname-Lastname-Application.pdf.",
    ],
    faqs: [
      {
        q: "In what order should I arrange a job application PDF?",
        a: "A common order is cover letter, CV, then supporting documents such as certificates or references. Always follow the order the job advert asks for if it states one.",
      },
      {
        q: "Should I send one PDF or several?",
        a: "Follow the instructions in the job post. When they do not specify, one combined PDF is easier for recruiters to open and store, and it keeps your documents in the order you intended.",
      },
      {
        q: "How large should my application PDF be?",
        a: "Many portals and email systems cap attachments at around 5 to 25 MB. Check the limit in the posting before you submit.",
      },
      {
        q: "Can I merge a CV made in Word?",
        a: "Yes, after you save or export it as PDF first. Then add it to the merger with your other PDFs.",
      },
      {
        q: "Is it safe to merge my CV and ID documents here?",
        a: "The merge happens in your browser, and your files are not uploaded to a server.",
      },
    ],
    related: [
      "merge-scanned-documents-into-one-pdf",
      "merge-degree-and-transcript-pdf",
      "merge-pdf-and-edit",
      "merge-pdf",
      "merge-pdf-for-university-admission",
    ],
  }),

  page({
    slug: "merge-bank-statements-into-one-pdf",
    title: "Merge Bank Statements Into One PDF - Private & Free",
    h1: "Merge Bank Statements Into One PDF",
    description:
      "Combine monthly bank statements into one PDF for a loan, visa or tax filing. Files stay on your device and are never uploaded.",
    intro:
      "Banks usually give you one PDF per month, but a loan officer, an embassy or an accountant often wants six or twelve months in a single document. Bank statements are among the most private files you own, so where they are processed matters. With Tool Axiis the merge runs in your browser and the statements are never uploaded.",
    steps: [
      "Download each monthly statement from your bank and save them in one folder.",
      "Name them in order (2026-01, 2026-02, and so on) so they appear in time order.",
      "Add all the statements to the Merge PDF tool.",
      "Click Merge Files and check that every month is present and in the right order.",
      "Delete any blank or cover pages in the editor if you do not need them.",
      "Download the PDF and check the total size against the receiving party's limit.",
    ],
    faqs: [
      {
        q: "Is it safe to merge bank statements online?",
        a: "It is safer when the tool works locally. This merger processes the files in your browser instead of sending them to a server. Use your own trusted device, not a shared computer.",
      },
      {
        q: "Can I merge password-protected statements?",
        a: "Many banks lock statements with a password, and protected PDFs generally cannot be combined. Open each one, remove the password through your PDF viewer's save or print to PDF option, and then merge.",
      },
      {
        q: "How many months should I include?",
        a: "Follow the requirement of whoever asked, as it varies by lender, embassy and tax authority. Many ask for between three and twelve months.",
      },
      {
        q: "Will the merged statements stay readable?",
        a: "Yes. Pages are copied into the new file as they are, so text stays sharp and searchable.",
      },
      {
        q: "Can I highlight a transaction before sending?",
        a: "Yes. Use the Highlight tool in the editor to mark lines, then download.",
      },
    ],
    related: [
      "merge-pdf-for-visa-application",
      "merge-pdf-without-uploading",
      "merge-pdf",
      "merge-pdf-and-edit",
       "merge-invoices-and-receipts-into-one-pdf",
    ],
  }),

  page({
    slug: "merge-pdf-for-visa-application",
    title: "Merge Documents Into One PDF for a Visa Application",
    h1: "Merge Your Visa Application Documents Into One PDF",
    description:
      "Combine your passport copy, bank statements, invitation and travel documents into one PDF for a visa application. Free and private.",
    intro:
      "Visa portals and consulates often ask you to upload a single PDF, or limit the number of files you can attach. Putting your passport page, photo, financial documents, invitation letter and itinerary in one correct order helps the officer find everything quickly. Because these are some of your most sensitive papers, this tool never uploads them anywhere.",
    steps: [
      "Check the official checklist of your embassy or visa portal, including file size and order requirements.",
      "Collect your documents as PDFs (use the Image to PDF tool for photos of papers).",
      "Add them to the Merge PDF tool and arrange them in the order the checklist gives.",
      "Click Merge Files and scroll through each page to check that it is legible.",
      "Download the PDF and compare its size with the portal's upload limit.",
    ],
    faqs: [
      {
        q: "In what order should visa documents be merged?",
        a: "Follow your embassy's checklist, since requirements differ by country and visa type. If none is given, put the passport first, then the application form, financial documents, and supporting letters.",
      },
      {
        q: "My visa portal has a small file size limit. What can I do?",
        a: "Check the limit first. If your merged PDF is too large, merge fewer scans at a time or rescan at a lower resolution, then merge again.",
      },
      {
        q: "Can I merge photos of my documents?",
        a: "Convert them into PDFs with the Image to PDF tool first, then merge the PDFs.",
      },
      {
        q: "Are my passport and bank files uploaded?",
        a: "No. Merging happens in your browser and the files are not sent to a server.",
      },
      {
        q: "Will this tool guarantee my visa documents are accepted?",
        a: "No tool can. It only combines your files. Always confirm the exact format and content rules with the embassy or visa centre.",
      },
    ],
    related: [
      "merge-bank-statements-into-one-pdf",
      "merge-cnic-front-back-pdf",
      "merge-pdf-without-uploading",
      "merge-scanned-documents-into-one-pdf",
    ],
  }),

  page({
    slug: "merge-pdf-for-university-admission",
    title: "Merge Documents Into One PDF for University Admission",
    h1: "Merge Your University Admission Documents Into One PDF",
    description:
  "Combine transcripts, degree certificates, CV, motivation letter and ID into one admission PDF. Reorder pages and download free. Files stay in your browser.",
intro:
  "Many universities ask you to upload your application documents as a single PDF, or give you just one upload slot for academic records. Merge your transcripts, degree certificate, CV, motivation letter, language test result and ID into one clear, ordered file. If a university asks for a certificate together with its legalisation or sworn translation, place those pages right after the original so reviewers see them as one document. Admissions staff review many applications, and a tidy, well-labelled PDF makes yours easier to read.",
    steps: [
      "Read the portal's instructions on file format, size and number of uploads.",
      "Gather your documents: transcripts, certificates, CV, motivation letter and test reports.",
      "Add them to the Merge PDF tool and order them as the portal requests.",
      "Click Merge Files and check that every page is upright and readable.",
      "Delete any duplicate or blank pages, then download.",
      "Name the file clearly, for example Lastname-Firstname-Admission-Documents.pdf.",
    ],
    faqs: [
  {
    q: "Should I merge everything into one admission PDF?",
    a: "Only if the portal allows it or has a single upload slot. If it has separate fields for each document, upload them separately as asked.",
  },
  {
    q: "What order do admissions offices like?",
    a: "Usually the order the application guide lists. If none is given, a sensible order is the application form, transcripts, certificates, CV, motivation letter, then test results.",
  },
  {
    q: "Can I add a title page?",
    a: "Yes. Create a one-page PDF with your name and a contents list, and put it first in the merge. You can also type the text on the first page with the Text tool.",
  },
  {
    q: "My documents are scans. Will they stay readable?",
    a: "Yes. The merger copies pages without lowering their quality. If a scan is blurry to start with, rescan it before merging.",
  },
  {
    q: "Can I merge a certificate with its legalisation or translation?",
    a: "Yes. If a university asks for a certificate together with its legalisation or sworn translation, add the original first and the legalisation and translation pages right after it, then merge them into one PDF. Check the application guide, because some universities want them as one file and some want them separate.",
  },
  {
    q: "What if my merged PDF is too large for the portal?",
    a: "Check the portal's file size limit first. If the file is too big, rescan your pages at a lower resolution or compress the scanned images before merging, then merge again. Keep the text readable, because a clear PDF matters more than a small one.",
  },
  {
    q: "How should I name my admission PDF?",
    a: "Follow the university's instructions if it gives a file name format. If it does not, use something clear such as Lastname-Firstname-Admission-Documents.pdf, without spaces or special characters.",
  },
  {
    q: "Will the university know that I used a merging tool?",
    a: "The merged file is an ordinary PDF that contains only your pages. Universities only need the documents to be complete, in the right order and easy to read.",
  },
],
    related: [
  "merge-scanned-documents-into-one-pdf",
  "merge-degree-and-transcript-pdf",
  "merge-scanned-documents-into-one-pdf",
  "merge-pdf-for-visa-application",
  "merge-pdf",
],
  }),

  page({
    slug: "merge-scanned-documents-into-one-pdf",
    title: "Merge Scanned Documents Into One PDF - Free Online",
    h1: "Merge Scanned Documents Into One PDF",
    description:
      "Combine separate scans from your phone or scanner into one tidy PDF. Fix page order, delete blank pages, and download. Private, in your browser.",
    intro:
      "Scanner apps and office scanners usually create one PDF per scan, so a 12-page contract can end up as twelve files. Combine them into a single document in the right order. Because scans are large, a browser-based merger that skips the upload step is also faster than uploading each one to a server.",
    steps: [
      "Scan each document and save the PDFs with numbered names (scan-01, scan-02...).",
      "Add all of them to the Merge PDF tool at once.",
      "Check the order on the cards, since scan-10 can land before scan-2 in some file lists.",
      "Click Merge Files and scroll through the pages to find upside-down, blurry or blank ones.",
      "Delete pages you do not need, or drag pages into the correct position.",
      "Download the merged PDF.",
    ],
    faqs: [
      {
        q: "How do I combine several scanned pages into one PDF?",
        a: "Save each scan as a PDF, add them all to the merger, set the order and click Merge Files. If you only have photos, convert them with Image to PDF first.",
      },
      {
        q: "A page is in the wrong order after merging. Can I fix it?",
        a: "Yes. In the editor, drag that page's thumbnail to the right place in the page strip. You do not need to start again.",
      },
      {
        q: "Can I remove blank pages from scans?",
        a: "Yes. Click the x on the page thumbnail to delete it. Undo brings it back if you delete the wrong one.",
      },
      {
        q: "Are scanned PDFs searchable after merging?",
        a: "Merging does not add or remove text recognition. If your scans had OCR text before, it stays. If they were plain images, they remain images.",
      },
      {
        q: "My merged scan is very big. What can I do?",
        a: "Scan at a lower resolution, such as 150 to 200 dpi in black and white for text documents, and merge again.",
      },
    ],
    related: [
      "merge-large-pdf-files",
      "merge-degree-and-transcript-pdf",
      "merge-pdf",
      "merge-pdf-for-visa-application",
      "merge-invoices-and-receipts-into-one-pdf",
    ],
  }),

  page({
    slug: "merge-invoices-and-receipts-into-one-pdf",
    title: "Merge Invoices and Receipts Into One PDF - Free Tool",
    h1: "Merge Invoices and Receipts Into One PDF",
    description:
      "Combine invoices, receipts and expense documents into one PDF for your accountant, tax return or reimbursement claim.",
    intro:
      "Expense claims, tax returns and bookkeeping often need all invoices and receipts for a period in one file. Instead of attaching thirty separate PDFs, merge them in date order and send a single document. You can also highlight a total, or add a note on a page to explain an expense, before you download.",
    steps: [
      "Save all invoices and receipts as PDFs in a single folder, named by date.",
      "Add them to the Merge PDF tool and check the date order on the cards.",
      "Click Merge Files and scroll through the pages to confirm each invoice is there.",
      "Use Highlight to mark totals, or the Note tool to add a short explanation on a page.",
      "Download the PDF and send it with your claim or to your accountant.",
    ],
    faqs: [
      {
        q: "Can I combine invoices from different suppliers?",
        a: "Yes. The files can come from anywhere. They are simply joined in the order you set.",
      },
      {
        q: "How can I mark which receipt is for which expense?",
        a: "Use the Note tool to place a short label on a page, or the Text tool to type a reference number. Both are saved into the final PDF.",
      },
      {
        q: "Will my accountant accept a combined PDF?",
        a: "Usually yes, but ask first. Some accountants prefer separate files for each month or supplier.",
      },
      {
        q: "Can I delete a duplicate receipt after merging?",
        a: "Yes. Delete its page in the editor with the x button on the page thumbnail.",
      },
      {
        q: "Are my financial records kept private?",
        a: "Yes. The files are processed in your browser and are not uploaded to a server.",
      },
      {
        q: "My receipts are phone photos. Can I add them?",
        a: "Merge PDF accepts PDF files, so first turn your receipt photos into a PDF with the Image to PDF tool. Then add that PDF here along with your invoices.",
      },
    ],
        related: [
      "merge-bank-statements-into-one-pdf",
      "merge-pdf-and-edit",
      "merge-pdf",
      "merge-pdf-without-uploading",
      "image-to-pdf",
    ],
  }),

  /* =====================================================
   * 17-19. PAKISTAN-SPECIFIC
   * =================================================== */
  page({
    slug: "merge-cnic-front-back-pdf",
    title: "CNIC Front and Back in One PDF - Free Merge Tool",
    h1: "How to Put CNIC Front and Back in One PDF",
    description:
      "Combine CNIC front and back into a single PDF for forms, banks and online applications in Pakistan. Free, private, no upload.",
    intro:
      "Banks, universities, job portals and government websites in Pakistan commonly ask for the CNIC front and back as one PDF. If your front and back are two separate PDF files, you can merge them here in seconds. Because a CNIC is sensitive, nothing is uploaded and the work happens only in your browser.",
    steps: [
      "Make sure you have two PDF files, one for the CNIC front and one for the back. If they are photos (JPG or PNG), convert them first with the Image to PDF tool.",
      "Open the Merge PDF tool and add both PDF files.",
      "Put the front first and the back second, using the arrows on the cards.",
      "Click Merge Files and check that both sides are upright and readable.",
      "Click Download PDF and use the file where the CNIC is requested.",
    ],
    faqs: [
      {
        q: "Can I put CNIC front and back on one page?",
        a: "This tool places each side on its own page in one PDF. Most forms accept a two-page PDF with the front on page 1 and the back on page 2.",
      },
      {
        q: "My CNIC front and back are photos. What should I do?",
        a: "First convert each photo to a PDF with the Image to PDF tool, or create one PDF from both images, then use the merger if you still have separate files.",
      },
      {
        q: "Is it safe to process my CNIC here?",
        a: "The files are processed locally in your browser and are not uploaded to a server. Still, avoid shared computers and delete downloaded copies you no longer need.",
      },
      {
        q: "What size should the CNIC PDF be?",
        a: "It depends on the portal. Many have limits of 1 to 5 MB, so check before you upload. Use clear but moderate-resolution scans to keep the file small.",
      },
      {
        q: "Can I add a note like 'for bank use only' on the copy?",
        a: "Yes. Use the Text tool in the editor to add a short line on the page. It is a common way to reduce misuse of ID copies.",
      },
    ],
    related: [
      "image-to-pdf",
      "merge-degree-and-transcript-pdf",
      "merge-pdf-for-visa-application",
      "merge-pdf-without-uploading",
    ],
  }),

  page({
    slug: "merge-degree-and-transcript-pdf",
    title: "Merge Degree, Transcripts & Mark Sheets Into One PDF - Free",
    h1: "Merge Your Degree, Transcripts and Mark Sheets Into One PDF",
   description:
  "Combine degree certificate, transcripts and mark sheets into one PDF for admissions, jobs or attestation in Pakistan. Free and private in your browser.",
    intro:
  "Whether you are applying abroad, for a job, or preparing papers for attestation, you often need the degree, the transcripts and the semester mark sheets in one document. Here you can join them in the right order, remove blank pages and keep everything private on your device. If your documents are still photos or scans, turn them into PDFs first with Image to PDF, then merge them here. Always check the exact requirements of the office or university that will receive the file.",
    steps: [
      "Gather the PDFs of your degree, transcript and mark sheets (convert photos with Image to PDF first).",
      "Add them to the Merge PDF tool.",
      "Order them as requested, commonly degree first, then transcript, then mark sheets in semester order.",
      "Click Merge Files and check that every page is complete and readable.",
      "Delete duplicates or blank pages in the editor, then click Download PDF.",
    ],
    faqs: [
  {
    q: "Is a merged degree and transcript PDF accepted for admissions?",
    a: "Often yes for online applications, but each university decides. Read its guidelines on file format, naming and the number of documents.",
  },
  {
    q: "Can I use a merged PDF for attestation?",
    a: "Attestation offices have their own procedures, and they usually work with the original or attested documents. Use the merged PDF only for what they ask you to submit digitally.",
  },
  {
    q: "How do I keep semester mark sheets in order?",
    a: "Name the files 01, 02, 03 and so on before adding them, then confirm the order on the file cards. You can also drag pages in the editor afterwards.",
  },
  {
    q: "Can I keep the quality of my scanned certificate?",
    a: "Yes. The pages are copied as they are, without recompression. If the scan is poor, rescan before merging.",
  },
  {
    q: "Are my academic documents uploaded anywhere?",
    a: "No. Everything is processed in your browser, and nothing is sent to a server.",
  },
  {
    q: "Can I merge more than one transcript into the same PDF?",
    a: "Yes. Add all your transcripts and mark sheets, then arrange them in the order the office asks for. If you studied at more than one institution, keep the documents of each institution together.",
  },
  {
    q: "My degree and mark sheets are photos from my phone. What should I do?",
    a: "Convert each photo to a PDF first with the Image to PDF tool, then add those PDFs here to merge them. Take the photos in good light with the whole page visible so every line is readable.",
  },
  {
    q: "Why is my merged PDF so large?",
    a: "Scanned and photographed pages can be large files, and merging keeps the pages as they are, so the total size adds up. If a portal has a size limit, rescan the pages at a lower resolution before merging.",
  },
],
    related: [
      "merge-pdf-for-university-admission",
      "merge-pdf-for-job-application",
      "merge-cnic-front-back-pdf",
      "image-to-pdf",
      "merge-scanned-documents-into-one-pdf",

    ],
  }),

  

  /* =====================================================
   * 20. TRUST
   * =================================================== */
  page({
    slug: "is-online-pdf-merger-safe",
    title: "Is an Online PDF Merger Safe? What to Check Before Using One",
    h1: "Is It Safe to Merge PDF Files Online?",
    description:
      "Learn the real privacy risks of online PDF tools, how to tell if a merger uploads your files, and what to check before merging private documents.",
    intro:
      "Merging a PDF online can be safe or risky, depending on how the tool works. Upload-based mergers copy your document to someone else's server, where it may be stored for hours or longer. Browser-based mergers keep the file on your device. This page explains how to tell the difference and what to check, using Tool Axiis as a worked example.",
    steps: [
      "Look for a clear statement of where files are processed, such as 'in your browser' or 'uploaded to our servers'.",
      "Check the file retention policy. If files are uploaded, find out how long they are kept and whether they are deleted.",
      "Test it: open the browser's Network tab, merge a file and see whether your PDF is sent anywhere.",
      "Avoid tools that require an email or an account for a one-off merge, as that is extra data you give away.",
      "For very sensitive files, work on your own device on a private network, and delete the downloaded copies when you are finished.",
    ],
    faqs: [
      {
        q: "What is the main risk of online PDF tools?",
        a: "Uploading. When a file is sent to a server, you lose control over how long it is kept and who can access it. Local, in-browser tools avoid this by keeping the file on your device.",
      },
      {
        q: "How does Tool Axiis handle my files?",
        a: "Files are read and merged in your browser. They are not uploaded to a file-processing server, and they exist only in browser memory until you close the tab.",
      },
      {
        q: "Can a browser-based tool still be unsafe?",
        a: "It depends on the website you trust. Use a reputable site over HTTPS, keep your browser updated, and avoid shared computers for confidential documents.",
      },
      {
        q: "Is it safe to merge ID cards and bank statements?",
        a: "It is safer with a tool that processes locally. Even so, share merged files only with the people who need them, and add a purpose note such as 'for bank use only' to ID copies.",
      },
      {
        q: "Does using a merger remove the metadata of my files?",
        a: "Merging is not a privacy-cleaning tool. Information inside the pages stays, so check the final document before you send it.",
      },
    ],
    related: [
      "merge-pdf-without-uploading",
      "merge-bank-statements-into-one-pdf",
      "merge-cnic-front-back-pdf",
      "merge-pdf",
    ],
  }),
];