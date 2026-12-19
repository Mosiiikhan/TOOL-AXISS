
import type { SeoPage } from "../tools/types";

export const metadataSeoPages: SeoPage[] = [
  // ==================== METADATA VIEWER ====================

  {
    slug: "image-metadata-viewer",
    tool: "image-video-metadata-viewer",
    title: "Metadata Viewer & Checker: View EXIF Data Free | Tool Axiis",
    h1: "Metadata Viewer & Checker for Images, Photos & Videos",
    description:
      "Free online metadata viewer and checker. View EXIF data, camera, date taken, software and GPS location of photos, images and videos. Private, no upload.",
    intro:
      "Use this free metadata viewer and meta data checker to see the hidden information stored inside a photo, image or video. Add a file and the tool reads the metadata that is actually present, such as the camera or phone model, the date it was taken, the software used and GPS location. Your file is processed in your browser, so it is not uploaded to a server. No account or software installation is needed.",
    sections: [
      {
        heading: "What is metadata and EXIF data?",
        body: "Metadata is information saved together with a file, separate from the picture or video you see. In photos, most of it is stored in a standard called EXIF, which is why a metadata viewer is often called an EXIF data viewer. Your camera or phone writes it automatically when a photo is taken, and editing software can add or change it later.",
      },
      {
        heading: "What can this metadata checker show?",
        body: "Depending on the file, you can see the camera or phone model, lens details, exposure settings such as ISO, aperture and shutter speed, the date and time the photo was taken, image dimensions, orientation, the software that last saved the file and GPS coordinates. For videos, details such as duration, resolution, frame rate and creation date are shown when they are stored in the file. The tool reads common photo formats, including JPG, PNG and HEIC photos from an iPhone, as well as common video files.",
      },
      {
        heading: "How to check metadata on your phone or computer",
        body: "The viewer runs in your web browser, so the steps are the same on Android, iPhone, Windows and Mac. Choose the file from your device, add it to the viewer and read the results. For the fullest information, use the original file straight from your camera or phone rather than a copy that was sent through a messaging app.",
      },
      {
        heading: "Can metadata show when and where a photo was taken?",
        body: "Often, yes. If the original capture date and GPS coordinates are stored in the file, the checker displays them, and a software tag can show which application last saved the image. Keep in mind that metadata can be edited or removed, so it is a useful clue rather than proof. It cannot reliably tell you whether a photo is original or has been edited.",
      },
      {
        heading: "Why does my photo show little or no metadata?",
        body: "Screenshots usually contain very little camera information. Many messaging apps, social networks and websites also remove or change metadata when an image is uploaded, downloaded or compressed. Some cameras simply record less detail than others. A missing field is normal and does not by itself mean a photo was edited.",
      },
      {
        heading: "Is it private? Can anyone see photo metadata?",
        body: "Anyone who receives the original file can read its metadata, including GPS location if it was recorded. That is why it is worth checking a photo before you share it. This viewer processes your file inside your browser, so nothing is sent to our server, and viewing metadata never changes the original file. If you find details you would rather keep private, use the metadata remover to create a cleaned copy before sending the image to someone else.",
      },
    ],
    steps: [
      "Open the metadata viewer and select or drag your photo, image or video into the upload area.",
      "Wait a moment while the tool reads the metadata stored in the file.",
      "Review the camera, date taken, software, EXIF, GPS and file details that are available.",
      "If you find details you want to keep private, use the metadata remover before sharing.",
    ],
    faqs: [
      {
        q: "How do I view metadata?",
        a: "Select your photo, image or video, add it to the metadata viewer and read the results. The tool shows the camera, date, software, EXIF, GPS and file details that are stored in the file.",
      },
      {
        q: "How can I check metadata online for free?",
        a: "Use this online metadata checker. It is free, runs in your web browser and needs no account or software installation.",
      },
      {
        q: "What is a meta data checker?",
        a: "A meta data checker reads the hidden information saved inside a file and displays it, so you can see how, when and with what device a photo or video was created.",
      },
      {
        q: "What is EXIF data?",
        a: "EXIF is a standard used to store camera details inside a photo, such as the device model, date taken, exposure settings and sometimes GPS coordinates. This viewer shows EXIF data when it is present and readable.",
      },
      {
        q: "How do I check the metadata of an image on my phone?",
        a: "Open this page in your phone's browser, choose the image from your gallery and read the results. HEIC photos from an iPhone are supported.",
      },
      {
        q: "Can I check the date a photo was taken?",
        a: "Yes, if the original capture date is stored in the file. Files shared through apps may have a missing or changed date, so check the original file for the most reliable result.",
      },
      {
        q: "Can I see where a photo was taken?",
        a: "If the camera or phone recorded GPS coordinates and they are still in the file, the viewer can show them. Many apps remove location data, so some photos show none.",
      },
      {
        q: "Can I see which software was used on an image?",
        a: "If the file contains a software or editing tag, the viewer can display it. Some applications remove or change this information, so it is not always available.",
      },
      {
        q: "Can metadata tell me whether a photo was edited?",
        a: "Metadata may contain software or editing information, but it cannot reliably prove whether a photo has been edited. Some applications also remove or change metadata.",
      },
      {
        q: "Can anyone see photo metadata?",
        a: "Anyone who has the original file can read its metadata with a viewer like this one. Check a photo for GPS location and other details before sharing it, and remove them if you want to keep them private.",
      },
      {
        q: "How do I view video metadata?",
        a: "Add the video file to the viewer. When the information is stored in the file, you can see details such as duration, resolution, frame rate, creation date and device information.",
      },
      {
        q: "Is my file uploaded, and does viewing metadata change it?",
        a: "No to both. The viewer reads the file inside your browser, nothing is sent to our server and the original file is not modified.",
      },
    ],
    preset: {},
    related: [
      "exif-viewer",
      "heic-metadata-viewer",
      "metadata-remover",
      "remove-photo-metadata-online",
      "remove-metadata-before-sharing-photos",
    ],
    published: true,
  },
  {
    slug: "exif-viewer",
    tool: "image-video-metadata-viewer",
    title: "EXIF Viewer Free | Tool Axiis",
    h1: "Free Online EXIF Viewer",
    description:
      "Open and inspect EXIF data online for free. Check camera models, lens details, exposure settings, dates and GPS information when available.",
    intro:
      "EXIF data is information that a camera or phone may save inside a photograph. It can help you understand how and when a picture was taken. Use this free EXIF viewer to inspect the information embedded in a supported image. The results depend on which fields the original file contains.",
    steps: [
      "Choose the photo you want to inspect.",
      "Add it to the EXIF viewer.",
      "Let the browser read its available EXIF information.",
      "Review camera, lens, exposure, date and GPS fields when present.",
    ],
    faqs: [
      {
        q: "What information does EXIF contain?",
        a: "EXIF can contain camera and lens models, exposure time, aperture, ISO, focal length, capture date and GPS coordinates. Not every photo contains every field.",
      },
      {
        q: "Can I view EXIF data from an iPhone photo?",
        a: "You can inspect supported iPhone image formats, including HEIC and HEIF. The information shown depends on the metadata stored in the original photo.",
      },
      {
        q: "Why is my EXIF data missing?",
        a: "Some apps and websites remove metadata when images are shared or downloaded. Screenshots may also contain little or no camera EXIF information.",
      },
    ],
    preset: {},
    related: [
      "image-metadata-viewer",
      "view-camera-settings-in-photo",
      "remove-image-metadata",
    ],
    published: true,
  },

  {
    slug: "photo-metadata-viewer",
    tool: "image-video-metadata-viewer",
    title: "Photo Metadata Viewer Free | Tool Axiis",
    h1: "Photo Metadata Viewer",
    description:
      "Check photo metadata online for free. Inspect image details, camera information, capture dates, software tags and embedded GPS data.",
    intro:
      "A photo may contain details that are not visible when you open it normally. These details can include its dimensions, camera information, capture date and location data. Add your photo to this viewer to see which metadata fields are available. No account or software installation is needed.",
    steps: [
      "Select the photo from your device.",
      "Add it to the photo metadata viewer.",
      "Wait for the metadata inspection to finish.",
      "Read the available file, camera, date and location details.",
    ],
    faqs: [
      {
        q: "Can I check metadata on a photo from my phone?",
        a: "Yes. You can inspect supported image files from a phone or computer. The fields displayed depend on the information saved in the photo.",
      },
      {
        q: "Does every photo contain location information?",
        a: "No. GPS information is only available when location data was recorded and kept in the image file.",
      },
      {
        q: "Can I use this without installing an app?",
        a: "Yes. The viewer runs in your web browser, so you do not need to install a separate application.",
      },
    ],
    preset: {},
    related: [
      "image-metadata-viewer",
      
      "remove-photo-metadata-online",
    ],
    published: false,
  },

     {
    slug: "check-photo-metadata",
    tool: "image-video-metadata-viewer",
    title: "Meta Data Checker - Check Photo & Image Metadata | Tool Axiis",
    h1: "Check Photo Metadata - Free Metadata Checker",
    description:
      "Free meta data checker to check photo, picture and image metadata online. See EXIF data, camera, date taken and GPS location. No signup or upload.",
    intro:
      "Use this free meta data checker to check photo metadata and see what information is stored inside a picture or image. You can check picture metadata, check image metadata or check photo details online to find out which camera took a picture, when it was captured or whether it contains a location. Add your image and the tool reads the metadata fields that are actually present in the file. Your photo is processed in your browser, so it is not uploaded to a server. Metadata is information saved together with the image, separate from the picture you see. Depending on the file, it can include the camera or phone model, lens details, exposure settings such as ISO, aperture and shutter speed, the date and time the photo was taken, image dimensions, software tags and GPS coordinates. Much of this is stored in a standard called EXIF, which is why you may also see it called EXIF data. Checking metadata is useful in several situations. You may want to find out when a picture was originally taken, confirm which device captured it, or check whether a photo contains location information before you share it online. Photographers use it to review camera settings, and many people use it simply to understand what hidden details their images carry. To check the metadata of an image, choose the file, add it to the checker and read the results. The tool works with common photo formats, including HEIC and HEIF photos from an iPhone. What you see depends on the file itself. Some cameras record a lot of detail, while others record very little, and screenshots usually contain little or no camera information. It is also normal for metadata to be missing. Many messaging apps, social networks and websites remove or change metadata when an image is uploaded, downloaded or compressed. A missing field does not necessarily mean that a photo has been edited, and metadata alone cannot reliably prove whether an image is original. For the most complete results, check the original file straight from your camera or phone. Checking metadata only reads the information in your file. It does not remove or change anything in the photo. If you find GPS location or other details that you would rather not share, you can use the metadata remover to create a cleaned copy before sending the image to someone else.",
    steps: [
      "Choose the photo or image you want to check.",
      "Add it to the metadata checker.",
      "Wait a moment while the tool reads the metadata stored in the file.",
      "Review the camera, date, GPS and image details that are available.",
    ],
    faqs: [
      {
        q: "What is a meta data checker?",
        a: "A meta data checker is a tool that reads the information stored inside a photo or image, such as the camera model, date taken, GPS location and image properties, and shows it to you.",
      },
      {
        q: "How do I check the metadata of an image?",
        a: "Choose the image, add it to the metadata checker and read the results. The tool shows the camera, date, GPS and image details that are stored in the file.",
      },
      {
        q: "What is metadata in a photo?",
        a: "Photo metadata is information saved together with the image, such as the camera or phone model, capture date, exposure settings, image size, software details and sometimes GPS coordinates. Much of it is stored as EXIF data.",
      },
      {
        q: "Can metadata tell me whether a photo was edited?",
        a: "Metadata may contain software or editing information, but it cannot reliably prove whether a photo has been edited. Some applications also remove or change metadata.",
      },
      {
        q: "Can I check the original date of a photo?",
        a: "If the original capture date is stored in the file and can be read, the viewer may display it. Files shared through apps may have missing or changed dates.",
      },
      {
        q: "Can I check where a photo was taken?",
        a: "If the camera or phone recorded GPS coordinates and they are still in the file, the checker can show them. Many apps remove location data, so some photos show none.",
      },
      {
        q: "Why does my photo show little or no metadata?",
        a: "Screenshots, edited images and files shared through messaging apps or social networks often have metadata removed or changed. Check the original file from your camera or phone for fuller results.",
      },
      {
        q: "Does checking metadata change my photo?",
        a: "No. The viewer inspects the file and displays available information. It does not remove or modify the original photo.",
      },
      {
        q: "Is my photo uploaded when I check its metadata?",
        a: "No. The image is processed inside your browser and is not sent to our server.",
      },
    ],
    preset: {},
    related: [
      "image-metadata-viewer",
      "exif-viewer",
      "remove-metadata-before-sharing-photos",
    ],
    published: false,
  },
  {
    slug: "view-gps-location-in-photo",
    tool: "image-video-metadata-viewer",
    title: "View GPS Location in Photo Free | Tool Axiis",
    h1: "View GPS Location in a Photo",
    description:
      "Check whether a photo contains GPS coordinates. Inspect embedded location metadata online for free, directly in your browser.",
    intro:
      "Some phones and cameras save GPS coordinates when a picture is taken. These coordinates may reveal where the photo was captured. Use this tool to inspect the GPS metadata stored in a supported image. Location information will only appear if it was recorded and has not been removed from the file.",
    steps: [
      "Select the original photo you want to inspect.",
      "Add it to the metadata viewer.",
      "Wait for the viewer to read the image information.",
      "Look for GPS or location fields in the available metadata.",
    ],
    faqs: [
      {
        q: "Can I find where a photo was taken?",
        a: "You may be able to find its recorded GPS coordinates if the camera or phone saved location information and it is still present in the image.",
      },
      {
        q: "Why does my photo show no GPS location?",
        a: "Location services may have been disabled, the camera may not have recorded coordinates, or an app may have removed the GPS metadata.",
      },
      {
        q: "Does this tool track my current location?",
        a: "No. It reads location information embedded in the selected photo. It does not need your current GPS location.",
      },
    ],
    preset: {},
    related: [
      "image-metadata-viewer",
      "exif-viewer",
      "remove-gps-location-from-photo",
    ],
    published: true,
  },

  {
    slug: "view-camera-settings-in-photo",
    tool: "image-video-metadata-viewer",
    title: "View Camera Settings in Photo Free | Tool Axiis",
    h1: "View Camera Settings in a Photo",
    description:
      "Inspect camera settings saved in a photo, including ISO, aperture, shutter speed, focal length and camera model when available.",
    intro:
      "Photographs can store useful camera settings that help explain how an image was captured. Depending on the camera and file, these may include ISO, aperture, shutter speed, focal length, lens and camera model. Upload a supported image to inspect the camera information that remains in its metadata.",
    steps: [
      "Choose the original image from your device.",
      "Open it in the metadata viewer.",
      "Allow the tool to inspect its EXIF information.",
      "Review the camera model, lens and exposure settings that are available.",
    ],
    faqs: [
      {
        q: "Can I see the ISO of a photo?",
        a: "Yes, if the ISO value is stored in the image metadata and can be read by the viewer.",
      },
      {
        q: "Can I check aperture and shutter speed?",
        a: "The viewer can display available exposure fields such as aperture and exposure time when they are included in the photo.",
      },
      {
        q: "Why are some camera settings missing?",
        a: "Some image formats, editing applications and sharing services do not preserve every EXIF field. The viewer can only show information that is present and readable.",
      },
    ],
    preset: {},
    related: [
      "exif-viewer",
      "image-metadata-viewer",
     
    ],
    published: true,
  },

  {
    slug: "heic-metadata-viewer",
    tool: "image-video-metadata-viewer",
    title: "HEIC Metadata Viewer Free | Tool Axiis",
    h1: "HEIC Metadata Viewer",
    description:
      "View metadata inside HEIC and HEIF photos online for free. Inspect available camera details, dates, GPS information and image properties.",
    intro:
      "iPhones commonly save photos in HEIC format to reduce file size. Like other image formats, a HEIC photo may contain additional information such as camera details, capture date and GPS coordinates. Add your HEIC or HEIF image to inspect the metadata that is available. The viewer reads the file in your browser without uploading it.",
    steps: [
      "Select a HEIC or HEIF photo from your device.",
      "Add the file to the metadata viewer.",
      "Wait while the browser reads the available image information.",
      "Review the metadata fields, including camera, date and GPS details when present.",
    ],
    faqs: [
      {
        q: "Can I view EXIF data from an iPhone HEIC photo?",
        a: "Yes. The metadata viewer supports HEIC and HEIF images and can display available metadata fields stored in the photo.",
      },
      {
        q: "Does every HEIC photo contain GPS information?",
        a: "No. GPS data is only available when location information was recorded and retained in the original file.",
      },
      {
        q: "Do I need to convert HEIC to JPG first?",
        a: "No. You can add a supported HEIC or HEIF photo directly to the metadata viewer.",
      },
    ],
    preset: {
      accept: "image/heic,image/heif,.heic,.heif",
    },
    related: [
      "image-metadata-viewer",
      "exif-viewer",
      "heic-to-jpg",
    ],
    published: true,
  },

  // ==================== METADATA REMOVER ====================

  {
    slug: "remove-image-metadata",
    tool: "metadata-remover",
    title: "Remove Image Metadata Free | Tool Axiis",
    h1: "Remove Image Metadata",
    description:
      "Remove hidden metadata from JPG, PNG and WebP images for free. Clean image information in your browser without uploading your files.",
    intro:
      "Image files can contain hidden information such as camera details, capture dates, GPS coordinates and software tags. If you want to share a cleaner image file, removing this information can help reduce the metadata stored with it. Add a supported JPG, PNG or WebP image and download the cleaned result. Your file stays in your browser.",
    steps: [
      "Choose a JPG, PNG or WebP image.",
      "Add it to the metadata remover.",
      "Start the metadata removal process.",
      "Download the cleaned image and keep your original file if needed.",
    ],
    faqs: [
      {
        q: "Which image formats can I clean?",
        a: "The remover supports JPG, PNG and WebP images. HEIC, HEIF and AVIF removal are not currently supported.",
      },
      {
        q: "Will removing metadata reduce image quality?",
        a: "The tool removes supported hidden data blocks without recompressing the photo. The visible image is not intentionally compressed again.",
      },
      {
        q: "Are my images uploaded?",
        a: "No. Image processing takes place inside your browser and your file is not sent to our server.",
      },
    ],
    preset: {
      accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    },
    related: [
      "exif-remover",
      "remove-gps-location-from-photo",
      "image-metadata-viewer",
    ],
    published: true,
  },

  {
    slug: "exif-remover",
    tool: "metadata-remover",
    title: "EXIF Remover Free | Tool Axiis",
    h1: "EXIF Remover Online",
    description:
      "Remove supported EXIF and hidden metadata from JPG, PNG and WebP images online for free. Clean photos privately in your browser.",
    intro:
      "EXIF information can reveal details about a photo, including camera settings, capture dates and sometimes GPS coordinates. When you want to share a photo without its supported hidden metadata, use this EXIF remover to clean the file. It supports JPG, PNG and WebP images, with processing performed locally in your browser.",
    steps: [
      "Select the image containing metadata you want to remove.",
      "Add the JPG, PNG or WebP file to the remover.",
      "Run the metadata cleaning process.",
      "Download the cleaned image to your device.",
    ],
    faqs: [
      {
        q: "What EXIF information can be removed?",
        a: "The tool removes supported metadata categories such as GPS location, camera information, date and time, software details and other hidden data blocks.",
      },
      {
        q: "Does an EXIF remover change the visible picture?",
        a: "The remover cleans supported metadata blocks without recompressing the image. A JPEG orientation tag may be retained when needed to prevent the photo from displaying sideways.",
      },
      {
        q: "Can I remove EXIF from HEIC photos?",
        a: "No. HEIC and HEIF removal are not currently supported. Use a supported JPG, PNG or WebP image instead.",
      },
    ],
    preset: {
      accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    },
    related: [
      "remove-image-metadata",
      "remove-gps-location-from-photo",
      "image-metadata-viewer",
    ],
    published: true,
  },

  {
    slug: "remove-gps-location-from-photo",
    tool: "metadata-remover",
    title: "Remove GPS Location from Photo Free | Tool Axiis",
    h1: "Remove GPS Location from a Photo",
    description:
      "Remove supported GPS and location metadata from JPG, PNG and WebP photos before sharing. Free, private and browser-based.",
    intro:
      "Some photos contain GPS coordinates that can reveal where they were captured. If you do not want to share this embedded location information, you can clean supported image files before sending them to someone else. Add a JPG, PNG or WebP photo to remove its supported hidden metadata. The tool does not edit the visible contents of the picture.",
    steps: [
      "Choose the JPG, PNG or WebP photo you want to clean.",
      "Add it to the metadata remover.",
      "Start the cleaning process to remove supported hidden metadata.",
      "Download the cleaned image before sharing it.",
    ],
    faqs: [
      {
        q: "Will this remove GPS coordinates from my photo?",
        a: "The tool removes supported GPS metadata blocks from supported image files when those fields are present.",
      },
      {
        q: "Does it blur or hide anything visible in the photo?",
        a: "No. It removes hidden metadata, not visible objects. Faces, house numbers and location signs remain part of the image.",
      },
      {
        q: "Can I remove GPS data from a HEIC image?",
        a: "HEIC and HEIF removal are not currently supported. The remover accepts JPG, PNG and WebP images.",
      },
    ],
    preset: {
      accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    },
    related: [
      "remove-image-metadata",
      "exif-remover",
      "view-gps-location-in-photo",
    ],
    published: true,
  },

  {
    slug: "remove-photo-metadata-online",
    tool: "metadata-remover",
    title: "Remove Photo Metadata Online Free | Tool Axiis",
    h1: "Remove Photo Metadata Online",
    description:
      "Clean hidden information from JPG, PNG and WebP photos online. Remove supported metadata for free without uploading your files.",
    intro:
      "Photos may carry hidden details even when those details are not visible on screen. These can include camera information, dates, GPS tags and software details. This online photo metadata remover helps clean supported image files before you share or upload them. Everything happens locally in your browser, with no account required.",
    steps: [
      "Open the online photo metadata remover.",
      "Select a JPG, PNG or WebP photo.",
      "Run the metadata removal process.",
      "Save the cleaned photo to your device.",
    ],
    faqs: [
      {
        q: "Can I remove photo metadata online without installing software?",
        a: "Yes. The tool runs in your browser and does not require a separate application or installation.",
      },
      {
        q: "Which photo formats are supported?",
        a: "The remover supports JPG, PNG and WebP images. It does not currently remove metadata from HEIC, HEIF or AVIF files.",
      },
      {
        q: "Is the original photo overwritten?",
        a: "No. The tool creates a cleaned output for you to download. Keep your original file separately if you need it.",
      },
    ],
    preset: {
      accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    },
    related: [
      "remove-image-metadata",
      "exif-remover",
      "image-metadata-viewer",
    ],
    published: true,
  },

  {
    slug: "remove-metadata-before-sharing-photos",
    tool: "metadata-remover",
    title: "Remove Photo Metadata Before Sharing Free | Tool Axiis",
    h1: "Remove Photo Metadata Before Sharing",
    description:
      "Clean supported hidden photo metadata before sharing pictures online. Remove camera, GPS and other metadata from JPG, PNG and WebP files.",
    intro:
      "Before sharing a personal photo, you may want to check what hidden information it contains. Some image files store camera details, dates and GPS coordinates that are not visible in the picture itself. You can remove supported metadata from a JPG, PNG or WebP image here before sending it to someone or posting it online. This does not remove visible details from the picture.",
    steps: [
      "Choose the photo you plan to share.",
      "Add the supported image file to the metadata remover.",
      "Run the cleaning process.",
      "Download the cleaned copy and share that version instead of the original.",
    ],
    faqs: [
      {
        q: "Should I remove photo metadata before sharing?",
        a: "It can be useful when you do not want to share supported embedded information such as GPS coordinates, camera details or capture dates.",
      },
      {
        q: "Does removing metadata make a photo anonymous?",
        a: "No. It removes supported hidden metadata, but visible content, faces, backgrounds and other identifying details remain in the picture.",
      },
      {
        q: "Does this work with photos from social media?",
        a: "You can try supported JPG, PNG and WebP files. Some social platforms already remove or change metadata when they process an image.",
      },
    ],
    preset: {
      accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    },
    related: [
      "remove-image-metadata",
      "remove-gps-location-from-photo",
      "image-metadata-viewer",
    ],
    published: true,
  },

  {
    slug: "remove-camera-details-from-photo",
    tool: "metadata-remover",
    title: "Remove Camera Details from Photo Free | Tool Axiis",
    h1: "Remove Camera Details from a Photo",
    description:
      "Remove supported camera and lens metadata from JPG, PNG and WebP photos. Clean hidden image details online for free.",
    intro:
      "A photo may store information about the device and camera used to capture it. Depending on the file, this can include a camera model, lens details and exposure settings. If you prefer not to share this embedded information, use the remover to clean supported metadata from your image. The tool does not alter the visible scene or intentionally recompress the photo.",
    steps: [
      "Select the JPG, PNG or WebP image you want to clean.",
      "Add it to the metadata remover.",
      "Start the removal process.",
      "Download the cleaned image and use it when sharing your photo.",
    ],
    faqs: [
      {
        q: "Can camera model information be removed from a photo?",
        a: "The remover removes supported camera metadata blocks when they are present in a supported image file.",
      },
      {
        q: "Will this remove the camera watermark visible on an image?",
        a: "No. A visible watermark is part of the picture itself. This tool removes hidden metadata, not visible text or logos.",
      },
      {
        q: "Can I remove lens and exposure details too?",
        a: "Supported camera and EXIF metadata is removed as part of the cleaning process. The exact fields depend on what is stored in the original file.",
      },
    ],
    preset: {
      accept: "image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp",
    },
    related: [
      "exif-remover",
      "remove-image-metadata",
      "view-camera-settings-in-photo",
    ],
    published: true,
  },
];
