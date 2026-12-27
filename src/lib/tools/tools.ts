import type { Tool } from "./types";

export const tools: Tool[] = [
 
{
  slug: "image-compressor",
  title: "Image Compressor",
  seoTitle: "Image Compressor: Compress JPG, PNG & WebP Free | Tool Axiis",
  h1: "Free Image Compressor: Compress JPG, PNG and WebP Online",
  description:
    "Compress JPG, PNG, WebP and HEIC images online for free. Reduce image size in KB while keeping them clear. Private: runs in your browser, no upload.",
    category: "image",
  intro:
    "Use this free image compressor to reduce the file size of JPG, PNG, WebP and HEIC photos and pictures right in your browser. Add your images, choose how much to compress them and download smaller files that still look clean on screen. Nothing is uploaded to a server, so your photos stay on your device. There is no signup and no software to install.",
  sections: [
    {
      heading: "How does image compression work?",
      body: "Compression makes an image file smaller by storing the same picture with less data. Lossy compression, used by JPG and WebP, removes small details that are hard to notice and can shrink a photo a lot. Lossless compression, used by PNG, keeps every pixel exactly the same, so the savings are smaller. The more you compress a lossy image, the more blur or blocky patches you may see, so the goal is to find the lowest file size that still looks clean on the screen where the image will be used.",
    },
    {
      heading: "JPG, PNG or WebP: which format should you use?",
      body: "JPG is the best choice for photos and works almost everywhere, but it does not support transparency. PNG is best for logos, icons, screenshots and graphics with sharp edges or transparent areas, and its files are usually larger. WebP is often smaller than JPG at similar quality and also supports transparency, which makes it a good choice for websites. HEIC is the format many iPhones use for photos. It is small, but not every website or form accepts it, so check what the place you are uploading to allows.",
    },
    {
      heading: "How to compress a JPG without visible quality loss",
      body: "A photo can usually lose a surprising amount of data before the difference becomes visible. Start with a moderate level, compare the result with the original at the size you will actually display it, and compress more only if it still looks clean. Look at faces, sky gradients and any text in the picture, because blur and blocky edges show up there first. A screenshot or a picture with lots of text needs gentler compression than a normal photo. Saving a JPG again and again lowers quality each time, so always compress from the original file when you can.",
    },
    {
      heading: "How to compress a PNG",
      body: "PNG files are lossless, so a PNG cannot shrink as much as a JPG. They get large when they hold photos, gradients or many colors. If you do not need transparency, a photo saved as PNG will usually become much smaller as a JPG or WebP. If you do need transparency, WebP is often the lighter choice. For logos and flat graphics, reducing the number of colors is the usual way to save space without a visible change.",
    },
    {
      heading: "Resize first, then compress",
      body: "A phone photo is often 4000 pixels wide or more, far larger than most screens, emails or forms need. Reducing the dimensions usually saves more space than compressing harder, and the image stays sharp. If your picture is much bigger than it needs to be, use the image resizer first, then compress it here.",
    },
    {
      heading: "How to compress an image to a specific size in KB",
      body: "Many online forms, job portals and exam or ID uploads set a limit such as 20 KB, 50 KB, 100 KB or 200 KB. To reach a limit, reduce the dimensions first, then compress until the file is under it. Very small limits such as 20 KB are only practical for small images like passport-style photos or signatures. For the common limits, use our dedicated pages for compressing an image to 20 KB, 50 KB, 100 KB or 200 KB.",
    },
    {
      heading: "What size should you use for email, messaging apps and websites?",
      body: "For email, a width of about 1280 pixels is plenty for viewing on a screen and keeps attachments light. For a website or blog, around 1920 pixels wide works for full-width images and 1280 pixels or less for pictures inside an article, and WebP is a good format choice. Messaging apps and social networks usually compress pictures again when you upload them, so sending a lighter file saves mobile data and loads faster. For online forms, always check the stated limit in KB or MB first.",
    },
    {
      heading: "Can I compress several images at once?",
      body: "Yes. You can add several images at once, including HEIC photos from an iPhone, and compress them in one go. This saves time when you are preparing a set of pictures for a website, an email or a form that asks for more than one file.",
    },
    {
      heading: "Is it private? Are my images uploaded?",
      body: "The compression runs inside your browser, so your images are not uploaded to a server and nobody else can see them. That matters for personal photos, ID documents and anything you would rather not send to an unknown website. It also means you do not have to wait for an upload before the work starts.",
    },
    {
      heading: "Why did my image not get much smaller?",
      body: "Some files are already well compressed, for example pictures downloaded from social media or saved several times. In that case there is little left to remove. If an image is still too large, try reducing its dimensions, or switch a PNG photo to JPG or WebP.",
    },
  ],
  steps: [
    "Click Choose images, or drag your JPG, PNG, WebP or HEIC files into the upload area.",
    "Choose either a compression quality level or a target file size in KB.",
    "Check the result and compare it with the original at the size you will use it.",
    "Download the compressed images and use them on your website, in an email or on a form.",
  ],
  faqs: [
    {
      q: "How do I compress an image online for free?",
      a: "Add your image to the compressor, choose a compression level and download the smaller file. It is free, needs no signup and runs in your browser.",
    },
    {
      q: "Does compressing an image reduce its quality?",
      a: "Usually a little. JPG and WebP use lossy compression, which removes small details. At a moderate level the difference is often hard to see. PNG is lossless, so its quality stays the same but the file shrinks less.",
    },
    {
      q: "How do I compress an image to 100 KB?",
      a: "Reduce the dimensions first, then compress until the file is under 100 KB. Photos usually reach 100 KB easily, while large or detailed images may need smaller dimensions. Our compress image to 100 KB page is made for this limit.",
    },
    {
      q: "How can I compress a JPG to 50 KB?",
      a: "Resize the picture to a smaller width, then compress it. A 50 KB limit works best for small images such as photos for forms. Use our compress image to 50 KB page if you need to hit that exact limit.",
    },
    {
      q: "How big is 100 KB?",
      a: "100 KB is about one tenth of a megabyte. A photo taken on a modern phone is often several megabytes, so a 100 KB file is many times smaller.",
    },
    {
      q: "Which format is best after compressing: JPG, PNG or WebP?",
      a: "Use JPG for photos, PNG for logos and screenshots, and WebP for websites when you want small files and transparency. If you are uploading to a form, use the format it asks for.",
    },
    {
      q: "How do I reduce JPG size without losing quality?",
      a: "Resize the image to the size you actually need, then use a moderate compression level and compare the result with the original. Compress from the original file, not from a copy that was already compressed.",
    },
    {
      q: "How do I compress a PNG?",
      a: "PNG is lossless, so the savings are smaller. If the picture is a photo and does not need transparency, converting it to JPG or WebP makes it much smaller. For graphics, reducing colors or dimensions also helps.",
    },
    {
      q: "Can I compress HEIC photos from my iPhone?",
      a: "Yes. HEIC photos can be added to the compressor. Check which format the website or form you are using accepts before you upload the result.",
    },
    {
      q: "Is my image uploaded to a server?",
      a: "No. Compression happens inside your browser, so your files stay on your device.",
    },
    {
      q: "Why is my compressed image not much smaller?",
      a: "The file may already be well compressed, for example a picture saved from social media. Try reducing its dimensions, or convert a PNG photo to JPG or WebP.",
    },
    {
      q: "What is the difference between lossy and lossless compression?",
      a: "Lossy compression removes some detail to make the file much smaller, as JPG and WebP do. Lossless compression keeps every pixel the same, as PNG does, but the file stays larger.",
    },
  ],
},

    {
    slug: "image-converter",
    title: "Image Converter",
    seoTitle: "Image Converter: Convert JPG, PNG & WebP Free | Tool Axiis",
    h1: "Free Image Converter: Convert JPG, PNG and WebP Online",
    description:
      "Convert images to JPG, PNG or WebP online for free. Works with JPG, PNG, WebP, GIF, BMP, AVIF, JFIF and HEIC. Private: no upload, runs in your browser.",
    category: "image",
    intro:
      "Use this free image converter to change the format of your pictures to JPG, PNG or WebP right in your browser. Add JPG, PNG, WebP, GIF, BMP, AVIF, JFIF or HEIC files, pick the format you need and download the converted images. Nothing is uploaded to a server, so your photos stay on your device. There is no signup and no software to install.",
    sections: [
      {
        heading: "Which image format should you choose?",
        body: "JPG is the safest choice for photos because almost every app, website and form accepts it. PNG is better for logos, screenshots and graphics with sharp edges or transparent areas. WebP is a newer format that is often smaller than JPG and can also keep transparency, which makes it popular for websites. If you are not sure, check what the website or form you are uploading to accepts, and convert to that format.",
      },
      {
        heading: "JPG vs PNG: what is the difference?",
        body: "JPG uses lossy compression, so it removes small details to keep files small. That works well for photos but can leave blur around text and sharp lines. PNG is lossless, so every pixel stays exactly as it was, and it supports transparency, but the files are usually much larger. Use JPG when file size matters, and PNG when you need crisp edges or a transparent background.",
      },
      {
        heading: "When is WebP worth using?",
        body: "WebP files are usually smaller than JPG or PNG at a similar look, so pages load faster and use less data. Modern browsers support it well. Some older programs, email tools and upload forms still do not accept WebP, which is why people often convert WebP images to JPG or PNG. Convert to WebP for your own website, and to JPG or PNG when you need to share or upload a picture elsewhere.",
      },
      {
        heading: "How to convert an image to JPG",
        body: "Add your picture, choose JPG as the output format and download the result. JPG and JPEG are the same format, only the file extension is spelled differently. The same steps work for iPhone photos: add the HEIC file, convert it to JPG and upload the JPG to the website or form that did not accept HEIC. Converting from PNG removes transparency, because JPG cannot store it.",
      },
      {
        heading: "How to convert an image to PNG",
        body: "Add your picture, choose PNG as the output format and download it. PNG is a good choice when you want to keep sharp text, logos or transparent areas. Keep in mind that converting a JPG to PNG does not bring back detail that JPG already removed. The file will often get larger, but it will not get sharper.",
      },
      {
        heading: "Does converting an image reduce quality?",
        body: "It depends on the formats. Converting to JPG or WebP can lower quality a little, because both are lossy formats. Converting to PNG does not lose quality, but it cannot restore what the original file had already lost. Every time you save a lossy image again, a small amount of detail is lost, so keep your original file and convert from it instead of converting a converted copy.",
      },
      {
        heading: "What about transparency and animation?",
        body: "PNG and WebP can keep transparent areas, but JPG cannot, so transparent parts turn into a solid color when you convert to JPG. JPG and PNG also cannot hold animation, so an animated GIF will not stay animated after conversion. If you need to keep transparency, convert to PNG or WebP.",
      },
      {
        heading: "Which formats can this converter open?",
        body: "You can add JPG, PNG, WebP, GIF, BMP, AVIF, JFIF and HEIC files. HEIC is the format many iPhones use for photos, AVIF is a newer high-efficiency format, and JFIF files are a type of JPEG image that some programs save with that extension. Convert any of them to JPG, PNG or WebP so they open anywhere.",
      },
      {
        heading: "Can I convert several images at once?",
        body: "Yes. You can add several images at once and convert them in one go. This saves time when you have a whole folder of pictures to change, for example photos from a phone or images downloaded from a website.",
      },
      {
        heading: "Is it private? Are my images uploaded?",
        body: "The conversion runs inside your browser, so your images are not uploaded to a server and nobody else can see them. That is useful for personal photos and documents you would rather not send to an unknown website.",
      },
      {
        heading: "Why did my file get bigger after converting?",
        body: "Converting a JPG or WebP photo to PNG usually makes the file larger, because PNG stores every pixel without removing detail. If size matters, convert to JPG or WebP instead, or compress the image afterwards with the image compressor.",
      },
    ],
    steps: [
      "Click Choose images, or drag your JPG, PNG, WebP, GIF, BMP, AVIF, JFIF or HEIC files into the upload area.",
      "Select the format you want: JPG, PNG or WebP.",
      "Start the conversion and wait a moment while your images are converted in the browser.",
      "Download the converted images and use them on your website, in an email or on a form.",
    ],
    faqs: [
      {
        q: "How do I convert an image to JPG?",
        a: "Add your image to the converter, choose JPG as the output format and download the result. JPG and JPEG are the same format.",
      },
      {
        q: "How can I convert an image to JPG for free?",
        a: "Use this converter. It is free, needs no signup and runs in your browser, so nothing is uploaded.",
      },
      {
        q: "How do I change an iPhone photo to a JPG?",
        a: "Open this page in your browser, choose the HEIC photo from your phone or computer, select JPG and download the converted file.",
      },
      {
        q: "Which formats can I convert?",
        a: "You can add JPG, PNG, WebP, GIF, BMP, AVIF, JFIF and HEIC files and convert them to JPG, PNG or WebP.",
      },
      {
        q: "What is the difference between JPG and PNG?",
        a: "JPG is lossy and makes small files, which suits photos. PNG is lossless, supports transparency and keeps sharp edges, but the files are larger.",
      },
      {
        q: "Does converting an image reduce its quality?",
        a: "Converting to JPG or WebP can lower quality slightly because they are lossy formats. Converting to PNG does not lose quality, but it cannot bring back detail that was already removed.",
      },
      {
        q: "Is WebP better than JPG?",
        a: "WebP files are often smaller at a similar look and can keep transparency. JPG is accepted in more places, so convert to JPG when you need to upload or share the image.",
      },
      {
        q: "Can I convert PNG to JPG and keep the transparent background?",
        a: "No. JPG cannot store transparency, so transparent areas become a solid color. Use PNG or WebP if you need to keep transparency.",
      },
      {
        q: "Why is my converted PNG bigger than the original JPG?",
        a: "PNG does not remove detail, so photos saved as PNG are usually much larger than JPG. Choose JPG or WebP for photos when size matters.",
      },
      {
        q: "Can I convert many images at once?",
        a: "Yes. Add several images and convert them together.",
      },
      {
        q: "What is a JFIF file?",
        a: "JFIF is a type of JPEG image file. If a program will not open it, convert it to JPG or PNG with this tool.",
      },
      {
        q: "Are my images uploaded to a server?",
        a: "No. The conversion happens inside your browser, so your files stay on your device.",
      },
    ],
    related: [
      "image-compressor",
      "image-resizer",
      "image-to-pdf",
      "pdf-to-jpg",
      "pdf-to-png",
      "metadata-remover",
    ],
  },
    {
    slug: "image-resizer",
    title: "Image Resizer",
    seoTitle: "Image Resizer: Resize by Pixels or Percentage | Tool Axiis",
    h1: "Free Image Resizer: Resize Images by Pixels or Percentage",
    description:
      "Resize images online for free. Set exact pixels or a percentage, with aspect ratio lock. Private: runs in your browser, no upload.",
    category: "image",
    intro:
      "Use this free image resizer to change the width and height of a picture, either in exact pixels or as a percentage of its original size. Add your images, set the new size and download the resized files. You can lock the aspect ratio so your picture is not stretched. Everything runs in your browser, so your images are not uploaded to a server.",
    sections: [
      {
        heading: "Resize by pixels or by percentage",
        body: "Use pixels when a website, form or app asks for an exact size, such as 1920 x 1080 or 500 x 500. Use a percentage when you just want a smaller or larger copy of the same picture, for example 50% to make it half as wide and half as tall. Percentage is quick and always keeps the shape of the original.",
      },
      {
        heading: "Keep the aspect ratio so the image does not stretch",
        body: "The aspect ratio is the relationship between width and height. When it is locked, changing the width changes the height automatically, so people and objects keep their natural shape. Unlock it only when you really need an exact width and height that differ from the original shape, and expect the picture to look stretched or squeezed.",
      },
      {
        heading: "How to resize an image to exact pixels",
        body: "Enter the width and the height you need. If the new shape is different from the original, for example turning a square photo into a wide banner, the image will be stretched. Resizing does not crop, so crop the picture to the right shape first when the proportions are very different, then resize it. For a size like 300 x 80, which is far wider than a normal photo, cropping first gives a much better result.",
      },
      {
        heading: "Common image sizes",
        body: "Full HD is 1920 x 1080 and HD is 1280 x 720. A YouTube thumbnail is usually 1280 x 720. Instagram posts commonly use 1080 x 1080 for a square and 1080 x 1350 for a portrait picture. Small profile pictures are often around 500 x 500. Platforms change their guidelines from time to time, so check the current requirements before you upload. We also have dedicated pages for sizes such as Instagram, YouTube thumbnails, 1920 x 1080, 1280 x 720 and 500 x 500.",
      },
      {
        heading: "How to resize an image without losing quality",
        body: "Making an image smaller keeps it looking sharp when you keep the aspect ratio locked and do not shrink it more than you need. Resize once, from the original file, instead of resizing a copy that was already resized. Keep the original safe so you can make another size later.",
      },
      {
        heading: "Can you make an image bigger?",
        body: "Yes, but enlarging cannot add detail that was never in the picture. A small image made much larger will look soft or blocky, especially above about twice its original size. If you need a larger version, start from the biggest original you have. Making images smaller is the safer direction.",
      },
      {
        heading: "Resizing and file size",
        body: "Fewer pixels usually means a smaller file, so resizing is one of the easiest ways to shrink a photo for email or uploads. A phone photo that is 4000 pixels wide is much larger than a web page or a form usually needs. If the file is still too heavy after resizing, run it through the image compressor to reduce the size further.",
      },
      {
        heading: "Resizing photos for forms and documents",
        body: "Many forms and portals ask for a photo in a particular pixel size and a maximum file size in KB. Resize to the pixel size first, then check the file size and compress if needed. Read the instructions on the form carefully, because some give the size in pixels and others in centimeters or inches. Screens use pixels, so convert the measurement if you need to.",
      },
      {
        heading: "Can I resize several images at once?",
        body: "Yes. You can add several images and resize them together with the same settings. This is useful when you have a set of product photos, holiday pictures or screenshots that all need to match one size.",
      },
      {
        heading: "Is it private? Are my images uploaded?",
        body: "The resizing runs inside your browser, so your images are not uploaded to a server and nobody else can see them. That is a good fit for personal photos and identity documents. It also means there is no waiting for an upload before the work starts.",
      },
    ],
    steps: [
      "Click Choose images, or drag your JPG, PNG, WebP, GIF, BMP or AVIF files into the upload area.",
      "Choose whether to resize by pixels or by percentage.",
      "Enter the new width and height, or the percentage. Keep the aspect ratio locked to avoid stretching.",
      "Resize your images and download the results.",
    ],
    faqs: [
      {
        q: "How do I resize an image online for free?",
        a: "Add your image to the resizer, enter the new size in pixels or as a percentage, resize it and download the result. It is free, needs no signup and runs in your browser.",
      },
      {
        q: "How do I resize an image to exact pixels?",
        a: "Choose pixels, then enter the width and height you need. Unlock the aspect ratio if you need a width and height that do not match the original shape, but expect the picture to look stretched.",
      },
      {
        q: "How can I resize an image to fit 1920 x 1080?",
        a: "Enter 1920 as the width and 1080 as the height. If the original is not the same 16:9 shape, crop it to that shape first so the picture is not stretched.",
      },
      {
        q: "How can I resize a picture to 300 x 80 pixels?",
        a: "Enter the width and height, with the aspect ratio unlocked. That shape is very wide compared with a normal photo, so crop the picture to a similar shape first to avoid distortion.",
      },
      {
        q: "How do I resize an image by percentage?",
        a: "Choose the percentage option and enter a value. For example, 50% makes the image half as wide and half as tall.",
      },
      {
        q: "What does keeping the aspect ratio mean?",
        a: "It means width and height change together so the picture keeps its original shape. When it is locked, the height adjusts automatically when you change the width.",
      },
      {
        q: "How do I resize an image without losing quality?",
        a: "Keep the aspect ratio locked, resize from the original file and avoid making the image much larger than it was. Shrinking an image keeps it much sharper than enlarging it.",
      },
      {
        q: "Can I make a small image bigger?",
        a: "Yes, but it may look soft or blocky, because resizing cannot add detail. Use the largest original you have when you need a bigger version.",
      },
      {
        q: "Does resizing an image reduce its file size?",
        a: "Usually yes. Fewer pixels mean a smaller file. For an even smaller file, compress the image after resizing.",
      },
      {
        q: "Can I resize several images at once?",
        a: "Yes. Add several images and resize them together with the same settings.",
      },
      {
        q: "Which image formats can I resize?",
        a: "You can add JPG, PNG, WebP, GIF, BMP and AVIF images.",
      },
      {
        q: "Are my images uploaded to a server?",
        a: "No. Resizing happens inside your browser, so your files stay on your device.",
      },
    ],
    related: [
      "image-compressor",
      "image-converter",
      "image-to-pdf",
      "metadata-remover",
      "image-video-metadata-viewer",
      "compress-pdf",
    ],
  },
  {
    slug: "image-video-metadata-viewer",
    title: "Image & Video Metadata Viewer - View EXIF, GPS & File Details",
    description:
      "View image and video metadata online for free. Explore EXIF data, camera settings, GPS location, video codecs, resolution and more. Private, browser-based processing.",
    category: "image",
    faqs: [
      {
        q: "Are my files uploaded to a server?",
        a: "No. The file is read inside your browser, so it never leaves your device.",
      },
      {
        q: "What information can I see?",
        a: "For photos: camera and lens details, exposure settings, date and time, GPS location if it is embedded, and software information. For videos: container, duration, resolution, frame rate, codecs, bitrates and audio details. What you see depends on what the file contains.",
      },
      {
        q: "Why is some information missing?",
        a: "Many files, such as screenshots or pictures saved from social apps, have their metadata removed. A missing field does not prove that a file was edited or generated by AI.",
      },
    ],
  },
  {
    slug: "metadata-remover",
    title:
      "Metadata Remover - Remove EXIF, GPS and Hidden Data from Photos and Videos",
    description:
      "Remove location, camera details and other hidden data from JPG, PNG, WebP, MP4 and MOV files. Free, and your file never leaves your device.",
    category: "image",
    faqs: [
      {
        q: "Does it change my picture or video?",
        a: "For photos, only the hidden data blocks are removed and the picture is not compressed again. In a JPEG, a small rotation tag may be kept so the photo does not turn sideways. For videos, the metadata is blanked in place and the picture and sound are not touched.",
      },
      {
        q: "Is my file uploaded?",
        a: "No. Everything happens inside your browser and your file is never sent anywhere.",
      },
      {
        q: "What can this tool not remove?",
        a: "HEIC and AVIF photos and other video formats are not supported yet. It also cannot remove what is visible in the picture itself, like faces or number plates, or extra data tracks that some videos carry.",
      },
    ],
  },
    {
    slug: "image-to-pdf",
    title: "Image to PDF Converter - Combine JPG, PNG and WebP into One PDF",
    description:
      "Turn your images into a PDF right in your browser. Free, no signup, and your files never leave your device.",
    category: "pdf",
    faqs: [
      {
        q: "Are my images uploaded to a server?",
        a: "No. The PDF is created inside your browser, so your images stay on your device.",
      },
      {
        q: "Can I put many images in one PDF?",
        a: "Yes. Each image becomes one page, and you can set the order before you create the file.",
      },
    ],
  },
  {
    slug: "pdf-to-jpg",
        title: "PDF to JPG",
        seoTitle: "PDF to JPG Converter, Free and Online | Tool Axiis",
    description:
      "Convert PDF pages to JPG images in your browser. Free, no signup, and your PDF never leaves your device.",
    category: "pdf",
    faqs: [
      {
        q: "Is my PDF uploaded to a server?",
        a: "No. The pages are turned into images inside your browser, so your PDF stays on your device.",
      },
      {
        q: "Can I choose which pages to convert?",
        a: "Yes. You can pick the pages you need instead of converting the whole PDF.",
      },
      {
        q: "Will the text in the image be selectable?",
        a: "No. Each page becomes a picture, so the text is part of the image and cannot be selected or copied.",
      },
    ],
  },
  {
    slug: "pdf-to-png",
        title: "PDF to PNG",
    seoTitle: "PDF to PNG Converter, Free and Online | Tool Axiis",
    description:
      "Convert PDF pages to sharp PNG images in your browser. Free, no signup, and your PDF never leaves your device.",
    category: "pdf",
    faqs: [
      {
        q: "Is my PDF uploaded to a server?",
        a: "No. The pages are turned into images inside your browser, so your PDF stays on your device.",
      },
      {
        q: "When should I choose PNG instead of JPG?",
        a: "PNG keeps text and sharp lines clean without compression marks, but the files are bigger. JPG is smaller and works well for photos.",
      },
    ],
  },
    {
    slug: "merge-pdf",
        title: "Merge PDF",
    seoTitle: "Merge PDF Files Online for Free | Tool Axiis",
    description:
      "Combine multiple PDF files into one document for free. Arrange files in your preferred order and merge them privately in your browser. No signup or upload.",
    category: "pdf",
    faqs: [
      {
        q: "Are my PDF files uploaded to a server?",
        a: "No. Your PDF files are processed inside your browser and never leave your device.",
      },
      {
        q: "Can I change the order of PDF files before merging?",
        a: "Yes. Arrange your PDF files in the order you want before merging them.",
      },
      {
        q: "Can I merge more than two PDF files?",
        a: "Yes. You can select multiple PDF files and combine them into one PDF.",
      },
    ],
  },
    {
    slug: "split-pdf",
        title: "Split PDF",
    seoTitle: "Split PDF Pages Online for Free | Tool Axiis",
    description:
      "Split PDF files into separate documents, extract selected pages, or divide a PDF into page ranges. Free, private and processed in your browser.",
    category: "pdf",
    faqs: [
      {
        q: "Are my PDF files uploaded to a server?",
        a: "No. Your PDF is processed inside your browser and never leaves your device.",
      },
      {
        q: "Can I extract specific pages from a PDF?",
        a: "Yes. Enter the page numbers or ranges you want to extract, such as 1, 3, 5-8.",
      },
      {
        q: "Can I split every page into a separate PDF?",
        a: "Yes. Choose the option to split every page into its own PDF file.",
      },
    ],
  },
   {
    slug: "compress-pdf",
        title: "Compress PDF",
    seoTitle: "Compress PDF Files Free, No Signup | Tool Axiis",
    description:
      "Reduce PDF file size online for free without losing readability. Choose compression quality or target a specific KB/MB limit privately in your browser. No signup or upload.",
    category: "pdf",
    faqs: [
      {
        q: "Are my PDF files uploaded to a server?",
        a: "No. Your PDF is compressed inside your browser and never leaves your device.",
      },
      {
        q: "Can I compress a PDF to a specific KB or MB size?",
        a: "Yes. Choose a quality preset or set a target file size such as 100KB, 200KB, 500KB, or 1MB.",
      },
      {
        q: "Will compressing a PDF reduce text or image quality?",
        a: "Balanced compression keeps text and images clear while reducing file size. Stronger compression reduces image resolution further to hit smaller targets.",
      },
    ],
  },
  
];

export const getToolBySlug = (slug: string) =>
  tools.find((t) => t.slug === slug);

export const getRelatedTools = (slug: string, limit = 3) => {
  const picked = (getToolBySlug(slug)?.related ?? [])
    .map(getToolBySlug)
    .filter((t): t is Tool => Boolean(t));
  const rest = tools.filter((t) => t.slug !== slug && !picked.includes(t));
  return [...picked, ...rest].slice(0, limit);
};