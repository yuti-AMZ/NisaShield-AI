import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Locale = "en" | "am" | "om";
export type Theme = "light" | "dark";

const translations: Record<Exclude<Locale, "en">, Record<string, string>> = {
  am: {
    "How it works": "እንዴት እንደሚሰራ",
    "Our approach": "አቀራረባችን",
    "Open search": "ፍለጋን ክፈት",
    "Your image.": "የእርስዎ ምስል።",
    "Your decision.": "ውሳኔዎ ነው።",
    "Search Google’s indexed public images for full or partial copies of a photo. Review what turns up, then choose what happens next.": "የፎቶዎን ሙሉ ወይም ከፊል ቅጂዎች በGoogle የተዘረዘሩ ይፋዊ ምስሎች ውስጥ ይፈልጉ። ውጤቶቹን ይመልከቱና ቀጣዩን እርምጃ ይምረጡ።",
    "Start an image search": "የምስል ፍለጋ ጀምር",
    "See how it works": "እንዴት እንደሚሰራ ይመልከቱ",
    "Image search, not identity match": "የምስል ፍለጋ ነው፤ የሰው ማንነት መለየት አይደለም",
    "Only you decide": "ውሳኔውን እርስዎ ብቻ ይሰጣሉ",
    "Your image, your decision": "የእርስዎ ምስል፣ የእርስዎ ውሳኔ",
    "Nothing sent automatically": "ምንም ነገር በራስ-ሰር አይላክም",
    "Google Web Detection": "Google Web Detection",
    "Google Lens search": "Google Lens ፍለጋ",
    "Public images only": "ይፋዊ ምስሎች ብቻ",
    "Full and partial matches": "ሙሉ እና ከፊል ተዛማጆች",
    "No private chat access": "የግል ውይይቶችን ማየት አይችልም",
    "You review every result": "እያንዳንዱን ውጤት እርስዎ ይመረምራሉ",
    "A clear next step, when you need one": "ሲያስፈልግዎ ግልጽ ቀጣይ እርምጃ",
    "Three steps.": "ሶስት እርምጃዎች።",
    "You stay in control.": "ቁጥጥሩ በእርስዎ እጅ ነው።",
    "Search for full or partial copies of a photo in Google’s indexed public images—not different images of the same person.": "በGoogle የተዘረዘሩ ይፋዊ ምስሎች ውስጥ የፎቶዎን ሙሉ ወይም ከፊል ቅጂ ይፈልጉ፤ የአንድ ሰውን የተለያዩ ፎቶዎች አይለይም።",
    "Choose photos or a URL": "ፎቶዎችን ወይም URL ይምረጡ",
    "Upload two or three photos for Google Web Detection, or use an image’s existing public URL with ScrapingBee Lens.": "ለGoogle Web Detection ሁለት ወይም ሶስት ፎቶዎችን ይጫኑ፣ ወይም አስቀድሞ ይፋዊ የሆነ የምስል URL ከScrapingBee Lens ጋር ይጠቀሙ።",
    "Search Google's image index": "የGoogle ምስል መዝገብ ይፈልጉ",
    "Look for full or partial copies in Google-indexed public images—not private accounts or different images of a person.": "በGoogle የተዘረዘሩ ይፋዊ ምስሎች ውስጥ ሙሉ ወይም ከፊል ቅጂዎችን ይፈልጉ፤ የግል መለያዎችን ወይም የሰው ሌሎች ፎቶዎችን አይፈልግም።",
    "Choose what happens": "ቀጣዩን እርምጃ ይምረጡ",
    "Review a possible match, prepare a report, and decide yourself whether to send it.": "ሊሆን የሚችል ተዛማጅን ይመርምሩ፣ ሪፖርት ያዘጋጁ፣ መላክ እንዳለበትም እርስዎ ይወስኑ።",
    "Public images": "ይፋዊ ምስሎች",
    "No private chats": "የግል ውይይቶች የሉም",
    "No face identification": "የፊት ማንነት መለየት የለም",
    "You choose what happens": "ቀጣዩን እርምጃ እርስዎ ይመርጣሉ",
    "Light mode": "ብርሃን ሁነታ",
    "Dark mode": "ጨለማ ሁነታ",
    "Language": "ቋንቋ",
    "Photo Search": "የፎቶ ፍለጋ",
    "Possible matches": "ሊሆኑ የሚችሉ ተዛማጆች",
    "Search with 2–3 photos": "በ2–3 ፎቶዎች ይፈልጉ",
    "Add 2–3 photos to look for public copies of those images.": "የእነዚህን ፎቶዎች ይፋዊ ቅጂ ለመፈለግ 2–3 ፎቶዎችን ያክሉ።",
    "Add a photo": "ፎቶ ያክሉ",
    "Clear, everyday photo": "ግልጽ የዕለት ተዕለት ፎቶ",
    "Photo added": "ፎቶ ታክሏል",
    "Search with an image URL": "በምስል URL ይፈልጉ",
    "Public image URL": "ይፋዊ የምስል URL",
    "Possible matches from public image search—not face identification.": "ከይፋዊ ምስል ፍለጋ የተገኙ ሊሆኑ የሚችሉ ተዛማጆች፤ የፊት ማንነት መለየት አይደለም።",
    "Create your demo account": "የሙከራ መለያዎን ይፍጠሩ",
    "Your second photo is ready.": "ሁለተኛው ፎቶዎ ዝግጁ ነው።",
    "Try the signup step": "የመመዝገቢያ እርምጃውን ይሞክሩ",
    "Prototype demo only. No account is created, no subscription is charged, and this form does not send or save your details. Do not enter real personal information.": "የፕሮቶታይፕ ሙከራ ብቻ ነው። መለያ አይፈጠርም፣ ክፍያ አይጠየቅም፣ ዝርዝሮችዎም አይላኩም ወይም አይቀመጡም። እውነተኛ የግል መረጃ አያስገቡ።",
    "Name": "ስም",
    "Email": "ኢሜይል",
    "Continue to photo search": "ወደ ፎቶ ፍለጋ ይቀጥሉ",
    "Not now": "አሁን አይደለም",
    "YOUR SPACE": "የእርስዎ ቦታ",
    "YOUR PRIVATE SPACE": "የግል ቦታዎ",
    "YOU ARE IN CONTROL": "ቁጥጥሩ በእርስዎ እጅ ነው",
    "Sent only when you search": "በፍለጋ ጊዜ ብቻ ይላካሉ",
    "Sent to Google when you search": "ፍለጋ ሲያደርጉ ወደ Google ይላካሉ",
    "No searches yet": "ገና ፍለጋ አልተደረገም",
    "Just now": "አሁን",
    "Nothing to review yet": "ገና የሚገመገም ውጤት የለም",
    "Or search with an image URL": "ወይም በምስል URL ይፈልጉ",
    "Possible copies or visual matches from Google’s public image search—not face-identity matches.": "ከGoogle ይፋዊ ምስል ፍለጋ የተገኙ ቅጂዎች ወይም የሚመሳሰሉ ምስሎች፤ የፊት ማንነት መለየት አይደለም።",
    "Back to NisaShield AI": "ወደ NisaShield AI ተመለስ",
    "A little more visibility. A lot of say in what happens next.": "ትንሽ ተጨማሪ ግልጽነት። ቀጣዩን እርምጃ በእርስዎ የመወሰን ሙሉ መብት።",
    "SENT TO GOOGLE WHEN YOU SEARCH": "ፍለጋ ሲያደርጉ ወደ GOOGLE ይላካሉ",
    "PUBLIC IMAGE SEARCH": "ይፋዊ ምስል ፍለጋ",
    "Photos are sent to Google Cloud Vision for web matching. NisaShield AI does not save them.": "ፎቶዎች በድር ላይ ያሉ ተዛማጆችን ለመፈለግ ወደ Google Cloud Vision ይላካሉ። NisaShield AI አያስቀምጣቸውም።",
    "Selected photos stay in this browser. This demo does not connect to Google or upload them.": "የተመረጡ ፎቶዎች በዚህ አሳሽ ውስጥ ይቆያሉ። ይህ ሙከራ ከGoogle ጋር አይገናኝም ወይም ፎቶዎችን አይልክም።",
    "Local demo only": "የአካባቢ ሙከራ ብቻ",
    "LOCAL DEMO": "የአካባቢ ሙከራ",
    "Add sample photos or a URL": "የሙከራ ፎቶዎችን ወይም URL ያክሉ",
    "Choose photos or enter a URL to preview the flow. Your photos stay in this browser.": "ሂደቱን ለማየት ፎቶዎችን ይምረጡ ወይም URL ያስገቡ። ፎቶዎችዎ በዚህ አሳሽ ውስጥ ይቆያሉ።",
    "Preview fictional results": "ምናባዊ ውጤቶችን ይመልከቱ",
    "See how sample image results are presented. This demo does not search the web.": "የሙከራ ምስል ውጤቶች እንዴት እንደሚታዩ ይመልከቱ። ይህ ሙከራ ድሩን አይፈልግም።",
    "Preview a report draft": "የሪፖርት ረቂቅን ይመልከቱ",
    "Explore a fictional report example. Nothing is submitted or sent.": "ምናባዊ የሪፖርት ምሳሌን ይመልከቱ። ምንም ነገር አይላክም።",
    "Try the local demo": "የአካባቢ ሙከራውን ይሞክሩ",
    "Explore a private, local demo with fictional image results and report drafts. Your photos stay in this browser.": "ምናባዊ የምስል ውጤቶችና የሪፖርት ረቂቆች ያሉትን የአካባቢ ሙከራ ይመልከቱ። ፎቶዎችዎ በዚህ አሳሽ ውስጥ ይቆያሉ።",
    "Browser-only demo": "በአሳሽ ውስጥ ብቻ የሚሰራ ሙከራ",
    "Fictional results": "ምናባዊ ውጤቶች",
    "No web search": "ድር አይፈለግም",
    "No image upload": "ምስል አይላክም",
    "You review every sample": "እያንዳንዱን ምሳሌ እርስዎ ይመረምራሉ",
    "Try the local demo with sample photos, fictional results, and a report draft. No image or URL is sent to a search provider.": "የሙከራ ፎቶዎችን፣ ምናባዊ ውጤቶችንና የሪፖርት ረቂቅን በአካባቢ ሙከራ ይመልከቱ። ምስል ወይም URL ወደ ፍለጋ አቅራቢ አይላክም።",
    "A local image safety demo": "የአካባቢ የምስል ደህንነት ሙከራ",
    "A preview, not identity matching": "ቅድመ እይታ ነው፤ ማንነት መለየት አይደለም",
    "Photos stay local": "ፎቶዎች በአካባቢው ይቆያሉ",
    "Private image preview": "የግል ምስል ቅድመ እይታ",
    "Selected photos stay in this browser. No image is uploaded or searched.": "የተመረጡ ፎቶዎች በዚህ አሳሽ ውስጥ ይቆያሉ። ምስል አይላክም ወይም አይፈለግም።",
    "BROWSER-ONLY PREVIEW": "በአሳሽ ውስጥ ብቻ ቅድመ እይታ",
    "PHOTOS STAY IN YOUR BROWSER": "ፎቶዎችዎ በአሳሹ ውስጥ ይቆያሉ",
    "Add 2–3 photos to preview the image search flow. Photos stay in this browser.": "የምስል ፍለጋ ሂደቱን ለማየት 2–3 ፎቶዎችን ያክሉ። ፎቶዎቹ በዚህ አሳሽ ውስጥ ይቆያሉ።",
    "I understand this is a local preview. My photos stay in this browser and results are examples.": "ይህ የአካባቢ ቅድመ እይታ መሆኑን ተረድቻለሁ። ፎቶዎቼ በአሳሹ ውስጥ ይቆያሉ፣ ውጤቶቹም ምሳሌዎች ናቸው።",
    "This preview uses example results and does not search the web.": "ይህ ቅድመ እይታ ምሳሌያዊ ውጤቶችን ይጠቀማል፤ ድሩን አይፈልግም።",
    "Example results are illustrative and are not found by searching the web.": "ምሳሌያዊ ውጤቶች ናቸው፤ ድሩን በመፈለግ አልተገኙም።",
    "EXAMPLE RESULT": "ምሳሌያዊ ውጤት",
    "See example result": "ምሳሌያዊ ውጤትን ይመልከቱ",
    "No network request is made. This is an illustrative result.": "የኔትወርክ ጥያቄ አይላክም። ይህ ማብራሪያዊ ውጤት ነው።",
    "Illustrative example": "ማብራሪያዊ ምሳሌ",
    "Illustrative results only; no live search was performed.": "ማብራሪያዊ ውጤቶች ብቻ ናቸው፤ ቀጥታ ፍለጋ አልተደረገም።",
    "No example results to display": "የሚታይ ምሳሌያዊ ውጤት የለም",
    "There are no example results to display right now.": "በአሁኑ ጊዜ የሚታይ ምሳሌያዊ ውጤት የለም።",
    "Add photos or a URL to preview example results.": "ምሳሌያዊ ውጤቶችን ለማየት ፎቶዎችን ወይም URL ያክሉ።",
    "NisaShield AI · private preview": "NisaShield AI · የግል ቅድመ እይታ",
    "Illustrative results only. No image or URL is sent to a search provider.": "ማብራሪያዊ ውጤቶች ብቻ ናቸው። ምስል ወይም URL ወደ ፍለጋ አቅራቢ አይላክም።",
    "Create your account": "መለያዎን ይፍጠሩ",
    "Your free search is complete. Continue to the signup and payment steps.": "ነጻ ፍለጋዎ ተጠናቋል። ወደ ምዝገባና ክፍያ እርምጃዎች ይቀጥሉ።",
    "This signup preview does not create an account or save your details. No subscription will be charged.": "ይህ የምዝገባ ቅድመ እይታ መለያ አይፈጥርም ወይም ዝርዝሮችዎን አያስቀምጥም። ክፍያ አይጠየቅም።",
    "SUBSCRIPTION": "ምዝገባ",
    "Subscription": "ምዝገባ",
    "NisaShield access": "የNisaShield መዳረሻ",
    "No payment required": "ክፍያ አያስፈልግም",
    "Choose a payment method": "የክፍያ ዘዴ ይምረጡ",
    "Payment method": "የክፍያ ዘዴ",
    "Mobile money and cards": "የሞባይል ገንዘብ እና ካርዶች",
    "Mobile money": "የሞባይል ገንዘብ",
    "Preview": "ቅድመ እይታ",
    "Payment checkout is not connected yet. Nothing will be charged.": "የክፍያ ሂደቱ ገና አልተገናኘም። ምንም አይከፈልም።",
    "Continue with": "በዚህ ይቀጥሉ",
    "This is a payment preview. Nothing will be charged.": "ይህ የክፍያ ቅድመ እይታ ነው። ምንም አይከፈልም።",
    "Explore the preview": "ቅድመ እይታውን ይመልከቱ",
    "Browser-only preview": "በአሳሽ ውስጥ ብቻ ቅድመ እይታ",
    "Review example results": "ምሳሌያዊ ውጤቶችን ይመርምሩ",
    "See how illustrative results are presented. This page does not search the web.": "ማብራሪያዊ ውጤቶች እንዴት እንደሚቀርቡ ይመልከቱ። ይህ ገጽ ድሩን አይፈልግም።",
    "Prepare a report using an example result. Nothing is submitted or sent.": "ምሳሌያዊ ውጤትን በመጠቀም ሪፖርት ያዘጋጁ። ምንም አይላክም።",
    "Explore a private browser preview of image search and report tools. Your photos stay in this browser.": "የምስል ፍለጋና የሪፖርት መሳሪያዎችን በግል የአሳሽ ቅድመ እይታ ይመልከቱ። ፎቶዎችዎ በአሳሹ ውስጥ ይቆያሉ።",
    "Explore the image search flow with example results and a report draft. No image or URL is sent to a search provider.": "የምስል ፍለጋ ሂደቱን በምሳሌያዊ ውጤቶችና በሪፖርት ረቂቅ ይመልከቱ። ምስል ወይም URL ወደ ፍለጋ አቅራቢ አይላክም።",
    "An image safety preview": "የምስል ደህንነት ቅድመ እይታ",
    "NO IMAGE UPLOAD · SAMPLE RESULTS": "ምስል አይላክም · የሙከራ ውጤቶች",
    "Add 2–3 photos to preview the sample search. Photos stay in this browser.": "የሙከራ ፍለጋውን ለማየት 2–3 ፎቶዎችን ያክሉ። ፎቶዎቹ በዚህ አሳሽ ውስጥ ይቆያሉ።",
    "I understand this is a demo. My photos stay in this browser and sample results are fictional.": "ይህ ሙከራ መሆኑን ተረድቻለሁ። ፎቶዎቼ በዚህ አሳሽ ውስጥ ይቆያሉ፣ ውጤቶቹም የሙከራ ምሳሌዎች ናቸው።",
    "This local demo shows a fictional sample result; it does not search the web.": "ይህ የአካባቢ ሙከራ ምናባዊ ውጤት ያሳያል፤ ድሩን አይፈልግም።",
    "No sample results to display": "የሚታይ የሙከራ ውጤት የለም",
    "There are no sample results to display right now.": "በአሁኑ ጊዜ የሚታይ የሙከራ ውጤት የለም።",
    "Preparing sample search…": "የሙከራ ፍለጋን በማዘጋጀት ላይ…",
    "Run sample search again": "የሙከራ ፍለጋውን እንደገና አስኪድ",
    "Run sample search": "የሙከራ ፍለጋን አስኪድ",
    "Preview the URL search flow. The URL is not fetched and no service is contacted.": "የURL ፍለጋ ሙከራን ይመልከቱ። URL አይጫንም፣ ምንም አገልግሎት አይገናኝም።",
    "I understand this is a local demo. The URL will not be sent or fetched.": "ይህ የአካባቢ ሙከራ መሆኑን ተረድቻለሁ። URL አይላክም ወይም አይጫንም።",
    "No URL or image data leaves this browser.": "ምንም URL ወይም የምስል መረጃ ከዚህ አሳሽ አይወጣም።",
    "Preparing sample URL result…": "የURL ሙከራ ውጤትን በማዘጋጀት ላይ…",
    "Preview sample URL result": "የURL ሙከራ ውጤትን ይመልከቱ",
    "Demo results are fictional examples and are not found by searching the web.": "የሙከራ ውጤቶች ምናባዊ ምሳሌዎች ናቸው፤ ድሩን በመፈለግ አልተገኙም።",
    "Preparing sample image result…": "የምስል ሙከራ ውጤትን በማዘጋጀት ላይ…",
    "No network request is made. The result is fictional demo content.": "የኔትወርክ ጥያቄ አይላክም። ውጤቱ ምናባዊ የሙከራ ይዘት ነው።",
    "Add photos or a URL to preview fictional demo results.": "ምናባዊ የሙከራ ውጤቶችን ለማየት ፎቶዎች ወይም URL ያክሉ።",
    "NisaShield AI · local demo": "NisaShield AI · የአካባቢ ሙከራ",
    "Sample results are fictional. No image or URL is sent to any search provider.": "የሙከራ ውጤቶች ምናባዊ ናቸው። ምስል ወይም URL ወደ ማንኛውም የፍለጋ አቅራቢ አይላክም።",
    "Choose what happens next": "ቀጣዩን እርምጃ ይምረጡ",
    "Your free sample is complete. Preview the signup and payment steps to continue.": "የነጻ ሙከራዎ ተጠናቋል። ለመቀጠል የመመዝገቢያና የክፍያ እርምጃዎችን በቅድሚያ ይመልከቱ።",
    "Continue to payment preview": "ወደ የክፍያ ቅድመ እይታ ይቀጥሉ",
    "Back to signup": "ወደ መመዝገቢያው ተመለስ",
    "Subscription preview": "የምዝገባ ቅድመ እይታ",
    "Demo checkout": "የሙከራ ክፍያ",
    "A preview of the payment step. No card details are requested.": "የክፍያ እርምጃ ቅድመ እይታ ነው። የካርድ መረጃ አይጠየቅም።",
    "NisaShield demo access": "የNisaShield ሙከራ መዳረሻ",
    "Prototype access · no payment": "የፕሮቶታይፕ መዳረሻ · ክፍያ የለም",
    "This is not a real subscription or payment. Nothing will be charged. Activating demo access only unlocks this prototype in your browser.": "ይህ እውነተኛ ምዝገባ ወይም ክፍያ አይደለም። ምንም አይከፈልም። የሙከራ መዳረሻን ማንቃት በአሳሽዎ ውስጥ ፕሮቶታይፑን ብቻ ይከፍታል።",
    "Activate demo access": "የሙከራ መዳረሻን አንቃ",
    "Close demo": "ሙከራውን ዝጋ",
    "Try report demo": "የሪፖርት ሙከራን ይሞክሩ",
    "DEMO DATA · NOT A REAL RESULT": "የሙከራ መረጃ · እውነተኛ ውጤት አይደለም",
    "Created by": "በ",
    "AI-assisted public image search": "በAI የታገዘ የይፋዊ ምስል ፍለጋ",
  },
  om: {
    "How it works": "Akkaataa itti hojjetu",
    "Our approach": "Mala keenya",
    "Open search": "Barbaacha bani",
    "Your image.": "Suuraan kee.",
    "Your decision.": "Murtoo kee.",
    "Search Google’s indexed public images for full or partial copies of a photo. Review what turns up, then choose what happens next.": "Google keessatti suuraawwan uummataaf banaa taʼan keessaa waraabbii guutuu ykn gartokkee barbaadi. Buʼaa ilaaliitii tarkaanfii itti aanu murteessi.",
    "Start an image search": "Barbaacha suuraa jalqabi",
    "See how it works": "Akkaataa itti hojjetu ilaali",
    "Image search, not identity match": "Barbaacha suuraa malee eenyummaa mirkaneessuu miti",
    "Only you decide": "Ati qofti murteessita",
    "Your image, your decision": "Suuraan kee, murtoon kee",
    "Nothing sent automatically": "Wanti tokko illee ofumaan hin ergamu",
    "Google Web Detection": "Google Web Detection",
    "Google Lens search": "Barbaacha Google Lens",
    "Public images only": "Suuraawwan uummataaf banaa qofa",
    "Full and partial matches": "Walsimannaa guutuu fi gartokkee",
    "No private chat access": "Ergaa dhuunfaa hin argu",
    "You review every result": "Buʼaa hunda ati sakattaata",
    "A clear next step, when you need one": "Yeroo barbaachisutti tarkaanfii itti aanu ifa taʼe",
    "Three steps.": "Tarkaanfii sadii.",
    "You stay in control.": "Toʼannoon harka kee jira.",
    "Search for full or partial copies of a photo in Google’s indexed public images—not different images of the same person.": "Suuraawwan Google keessatti galmaaʼan keessaa waraabbii guutuu ykn gartokkee barbaadi; suuraawwan adda addaa nama tokkoo hin adda baasu.",
    "Choose photos or a URL": "Suuraa ykn URL filadhu",
    "Upload two or three photos for Google Web Detection, or use an image’s existing public URL with ScrapingBee Lens.": "Google Web Detectionʼf suuraa lama ykn sadii olkaaʼi, yookaan URL suuraa duraan uummataaf banaa taʼe ScrapingBee Lens waliin fayyadami.",
    "Search Google's image index": "Galmee suuraa Google barbaadi",
    "Look for full or partial copies in Google-indexed public images—not private accounts or different images of a person.": "Suuraawwan uummataaf banaa Google keessatti galmaaʼan keessaa waraabbii barbaadi; akkaawuntii dhuunfaa ykn suuraawwan nama sanaa adda addaa hin barbaadu.",
    "Choose what happens": "Tarkaanfii itti aanu filadhu",
    "Review a possible match, prepare a report, and decide yourself whether to send it.": "Walsimannaa taʼuu dandaʼu sakattaʼi, gabaasa qopheessi, ergamuufis ofii keetii murteessi.",
    "Public images": "Suuraawwan uummataaf banaa",
    "No private chats": "Ergaa dhuunfaa hin qabu",
    "No face identification": "Eenyummaa fuulaa hin adda baasu",
    "You choose what happens": "Tarkaanfii itti aanu ati filatta",
    "Light mode": "Haala ifaa",
    "Dark mode": "Haala dukkanaa",
    "Language": "Afaan",
    "Photo Search": "Barbaacha suuraa",
    "Possible matches": "Walsimannaa taʼuu dandaʼan",
    "Search with 2–3 photos": "Suuraa 2–3 fayyadamuun barbaadi",
    "Add 2–3 photos to look for public copies of those images.": "Waraabbii uummataaf banaa suuraawwan kanaa barbaaduuf suuraa 2–3 dabali.",
    "Add a photo": "Suuraa dabali",
    "Clear, everyday photo": "Suuraa guyyaa guyyaa ifa taʼe",
    "Photo added": "Suuraan dabalameera",
    "Search with an image URL": "URL suuraa fayyadamuun barbaadi",
    "Public image URL": "URL suuraa uummataaf banaa",
    "I understand this is a demo. My photos stay in this browser and sample results are fictional.": "Kun yaalii ta'uu isaa hubadheera. Suuraawwan koo biraawzarii kana keessa turu; bu'aan fakkeenyaa yaalii qofa.",
    "Possible matches from public image search—not face identification.": "Walsimannaa barbaacha suuraa uummataa irraa argame; eenyummaa fuulaa miti.",
    "Create your demo account": "Akkaawuntii yaalii kee uumi",
    "Your second photo is ready.": "Suuraan kee lammaffaan qophaaʼeera.",
    "Try the signup step": "Tarkaanfii galmee yaali",
    "Prototype demo only. No account is created, no subscription is charged, and this form does not send or save your details. Do not enter real personal information.": "Kun prototaayipii yaalii qofa. Akkaawuntiin hin uumamu, kaffaltiin hin jiru, odeeffannoon kee hin ergamu yookaan hin kuufamu. Odeeffannoo dhuunfaa dhugaa hin galchin.",
    "Name": "Maqaa",
    "Email": "Imeelii",
    "Continue to photo search": "Barbaacha suuraa itti fufi",
    "Not now": "Amma miti",
    "YOUR SPACE": "IDdoo kee",
    "YOUR PRIVATE SPACE": "IDdoo dhuunfaa kee",
    "YOU ARE IN CONTROL": "Toʼannoon harka kee jira",
    "Sent only when you search": "Yeroo barbaaddu qofa ergama",
    "Sent to Google when you search": "Yeroo barbaaddu Googleʼtti ergama",
    "No searches yet": "Hanga ammaatti hin barbaadamne",
    "Just now": "Amma",
    "Nothing to review yet": "Hanga ammaatti kan sakattaʼamu hin jiru",
    "Or search with an image URL": "Yookaan URL suuraa fayyadamuun barbaadi",
    "Possible copies or visual matches from Google’s public image search—not face-identity matches.": "Waraabbiiwwan yookaan walsimannaa barbaacha suuraa uummataa Google irraa argaman; eenyummaa fuulaa miti.",
    "Back to NisaShield AI": "Gara NisaShield AI deebi'i",
    "A little more visibility. A lot of say in what happens next.": "Mul'ata xiqqoo dabalataa. Tarkaanfii itti aanu irratti murtoo guddaa.",
    "SENT TO GOOGLE WHEN YOU SEARCH": "YEROO BARBAADDU GOOGLE'TTI ERGAMA",
    "PUBLIC IMAGE SEARCH": "BARBAACHA SUURAA UUMMATAA",
    "Photos are sent to Google Cloud Vision for web matching. NisaShield AI does not save them.": "Suuraawwan walsimannaa weebsaayitii barbaaduuf Google Cloud Vision'itti ergamu. NisaShield AI isaan hin kuusu.",
    "Selected photos stay in this browser. This demo does not connect to Google or upload them.": "Suuraawwan filataman biraawzarii kana keessa turu. Yaaliin kun Google waliin hin wal qunnamu, suuraawwanis hin olkaa'u.",
    "Local demo only": "Yaalii naannoo qofa",
    "LOCAL DEMO": "YAALII NAANNOO",
    "Add sample photos or a URL": "Suuraawwan yaalii yookaan URL dabali",
    "Choose photos or enter a URL to preview the flow. Your photos stay in this browser.": "Adeemsa kana ilaaluuf suuraawwan filadhu yookaan URL galchi. Suuraawwan kee biraawzarii kana keessa turu.",
    "Preview fictional results": "Bu'aawwan fakkeessaa ilaali",
    "See how sample image results are presented. This demo does not search the web.": "Bu'aawwan suuraa yaalii akkamitti akka dhiyaatan ilaali. Yaaliin kun weebsaayitii hin barbaadu.",
    "Preview a report draft": "Qabxii gabaasaa ilaali",
    "Explore a fictional report example. Nothing is submitted or sent.": "Fakkeenya gabaasaa uumamaa ilaali. Homtuu hin galmaa'u yookaan hin ergamu.",
    "Try the local demo": "Yaalii naannoo kana yaali",
    "Explore a private, local demo with fictional image results and report drafts. Your photos stay in this browser.": "Bu'aawwan suuraa fakkeessaa fi qabxii gabaasaa qabu yaalii naannoo dhuunfaa ilaali. Suuraawwan kee biraawzarii kana keessa turu.",
    "Browser-only demo": "Yaalii biraawzarii kana qofa keessatti",
    "Fictional results": "Bu'aawwan fakkeessaa",
    "No web search": "Weebsaayitiin hin barbaadamu",
    "No image upload": "Suuraan hin ergamu",
    "You review every sample": "Fakkeenya hunda ati sakatta'i",
    "Try the local demo with sample photos, fictional results, and a report draft. No image or URL is sent to a search provider.": "Suuraawwan yaalii, bu'aawwan fakkeessaa fi qabxii gabaasaa yaalii naannoo keessatti ilaali. Suuraan yookaan URL barbaachaaf hin ergamu.",
    "A local image safety demo": "Yaalii nageenya suuraa naannoo",
    "A preview, not identity matching": "Mul'isa duraa malee eenyummaa adda baasuu miti",
    "Photos stay local": "Suuraawwan naannoo keessa turu",
    "Private image preview": "Mul'isa suuraa dhuunfaa",
    "Selected photos stay in this browser. No image is uploaded or searched.": "Suuraawwan filataman biraawzarii kana keessa turu. Suuraan hin ergamu yookaan hin barbaadamu.",
    "BROWSER-ONLY PREVIEW": "MUL'ISA BIRAAWZARII QOFA",
    "PHOTOS STAY IN YOUR BROWSER": "SUURAAWWAN KEE BIRAAWZARII KEESSA TURU",
    "Add 2–3 photos to preview the image search flow. Photos stay in this browser.": "Adeemsa barbaacha suuraa ilaaluuf suuraa 2–3 dabali. Suuraawwan biraawzarii kana keessa turu.",
    "I understand this is a local preview. My photos stay in this browser and results are examples.": "Kun mul'isa naannoo ta'uu isaa hubadheera. Suuraawwan koo biraawzarii kana keessa turu; bu'aawwan fakkeenya.",
    "This preview uses example results and does not search the web.": "Mul'isni kun bu'aawwan fakkeenyaa fayyadama; weebsaayitii hin barbaadu.",
    "Example results are illustrative and are not found by searching the web.": "Bu'aawwan kun fakkeenya ibsaati; weebsaayitii barbaaduudhaan hin argamne.",
    "EXAMPLE RESULT": "BU'AA FAKKEENYAA",
    "See example result": "Bu'aa fakkeenyaa ilaali",
    "No network request is made. This is an illustrative result.": "Gaaffiin neetwoorkii hin ergamu. Kun bu'aa fakkeenyaa ibsaati.",
    "Illustrative example": "Fakkeenya ibsaaf",
    "Illustrative results only; no live search was performed.": "Bu'aawwan fakkeenyaa qofa; barbaachi kallattiin hin raawwatamne.",
    "No example results to display": "Bu'aan fakkeenyaa agarsiifamu hin jiru",
    "There are no example results to display right now.": "Ammaaf bu'aan fakkeenyaa agarsiifamu hin jiru.",
    "Add photos or a URL to preview example results.": "Bu'aawwan fakkeenyaa ilaaluuf suuraa yookaan URL dabali.",
    "NisaShield AI · private preview": "NisaShield AI · mul'isa dhuunfaa",
    "Illustrative results only. No image or URL is sent to a search provider.": "Bu'aawwan fakkeenyaa qofa. Suuraan yookaan URL barbaachaaf hin ergamu.",
    "Create your account": "Akkaawuntii kee uumi",
    "Your free search is complete. Continue to the signup and payment steps.": "Barbaachi bilisaa xumurameera. Gara galmee fi kaffaltiitti itti fufi.",
    "This signup preview does not create an account or save your details. No subscription will be charged.": "Mul'isni galmee kun akkaawuntii hin uumu, odeeffannoo kees hin kuusu. Kaffaltiin galmee hin jiru.",
    "SUBSCRIPTION": "GALMEE",
    "Subscription": "Galmee",
    "NisaShield access": "Seensa NisaShield",
    "No payment required": "Kaffaltiin hin barbaachisu",
    "Choose a payment method": "Mala kaffaltii filadhu",
    "Payment method": "Mala kaffaltii",
    "Mobile money and cards": "Maallaqa moobaayilaa fi kaardii",
    "Mobile money": "Maallaqa moobaayilaa",
    "Preview": "Mul'isa duraa",
    "Payment checkout is not connected yet. Nothing will be charged.": "Kaffaltiin ammallee hin walqabsiifamne. Homtuu hin kaffalamu.",
    "Continue with": "Kana waliin itti fufi",
    "This is a payment preview. Nothing will be charged.": "Kun mul'isa kaffaltiiti. Homtuu hin kaffalamu.",
    "Explore the preview": "Mul'isa kana ilaali",
    "Browser-only preview": "Mul'isa biraawzarii qofa",
    "Review example results": "Bu'aawwan fakkeenyaa sakatta'i",
    "See how illustrative results are presented. This page does not search the web.": "Bu'aawwan fakkeenyaa akkamitti akka dhiyaatan ilaali. Fuulli kun weebsaayitii hin barbaadu.",
    "Prepare a report using an example result. Nothing is submitted or sent.": "Bu'aa fakkeenyaa fayyadamuun gabaasa qopheessi. Homtuu hin ergamu yookaan hin galmaa'u.",
    "Explore a private browser preview of image search and report tools. Your photos stay in this browser.": "Meeshaalee barbaacha suuraa fi gabaasaa mul'isa dhuunfaa biraawzarii keessatti ilaali. Suuraawwan kee biraawzarii kana keessa turu.",
    "Explore the image search flow with example results and a report draft. No image or URL is sent to a search provider.": "Adeemsa barbaacha suuraa bu'aawwan fakkeenyaa fi qabxii gabaasaa waliin ilaali. Suuraan yookaan URL barbaachaaf hin ergamu.",
    "An image safety preview": "Mul'isa nageenya suuraa",
    "NO IMAGE UPLOAD · SAMPLE RESULTS": "SUURAAN HIN ERGAMU · BU'AA YAALII",
    "Add 2–3 photos to preview the sample search. Photos stay in this browser.": "Barbaacha fakkeenyaa ilaaluuf suuraa 2–3 dabali. Suuraawwan biraawzarii kana keessa turu.",
    "This local demo shows a fictional sample result; it does not search the web.": "Yaaliin naannoo kun bu'aa fakkeenyaa uumaa agarsiisa; weebsaayitii hin barbaadu.",
    "No sample results to display": "Bu'aan yaalii agarsiifamu hin jiru",
    "There are no sample results to display right now.": "Ammaaf bu'aan yaalii agarsiifamu hin jiru.",
    "Preparing sample search…": "Barbaacha fakkeenyaa qopheessaa jira…",
    "Run sample search again": "Barbaacha fakkeenyaa irra deebi'i",
    "Run sample search": "Barbaacha fakkeenyaa jalqabi",
    "Preview the URL search flow. The URL is not fetched and no service is contacted.": "Adeemsa barbaacha URL ilaali. URL hin buufamu, tajaajilli kamiyyuu hin qunnamamu.",
    "I understand this is a local demo. The URL will not be sent or fetched.": "Kun yaalii naannoo ta'uu isaa hubadheera. URL hin ergamu yookaan hin buufamu.",
    "No URL or image data leaves this browser.": "URL yookaan odeeffannoon suuraa biraawzarii kana keessaa hin ba'u.",
    "Preparing sample URL result…": "Bu'aa URL fakkeenyaa qopheessaa jira…",
    "Preview sample URL result": "Bu'aa URL fakkeenyaa ilaali",
    "Demo results are fictional examples and are not found by searching the web.": "Bu'aan yaalii fakkeenya uumamaati; weebsaayitii barbaaduudhaan hin argamne.",
    "Preparing sample image result…": "Bu'aa suuraa fakkeenyaa qopheessaa jira…",
    "No network request is made. The result is fictional demo content.": "Gaaffiin neetwoorkii hin ergamu. Bu'aan kun qabiyyee yaalii uumamaati.",
    "Add photos or a URL to preview fictional demo results.": "Bu'aa yaalii uumamaa ilaaluuf suuraa yookaan URL dabali.",
    "NisaShield AI · local demo": "NisaShield AI · yaalii naannoo",
    "Sample results are fictional. No image or URL is sent to any search provider.": "Bu'aan yaalii uumamaadha. Suuraa yookaan URL barbaacha kamittuu hin ergamu.",
    "Choose what happens next": "Tarkaanfii itti aanu filadhu",
    "Your free sample is complete. Preview the signup and payment steps to continue.": "Fakkeenyi bilisaa xumurameera. Itti fufuuf galmee fi kaffaltii dursee ilaali.",
    "Continue to payment preview": "Gara kaffaltii dursee ilaaluutti itti fufi",
    "Back to signup": "Gara galmeetti deebi'i",
    "Subscription preview": "Kaffaltii yeroo dheeraa dursee ilaali",
    "Demo checkout": "Kaffaltii yaalii",
    "A preview of the payment step. No card details are requested.": "Kun tarkaanfii kaffaltii dursee ilaaluudha. Odeeffannoon kaardii hin gaafamu.",
    "NisaShield demo access": "Seensa yaalii NisaShield",
    "Prototype access · no payment": "Seensa prototaayipii · kaffaltiin hin jiru",
    "This is not a real subscription or payment. Nothing will be charged. Activating demo access only unlocks this prototype in your browser.": "Kun kaffaltii yookaan galmee dhugaa miti. Homtuu hin kaffalamu. Seensa yaalii banuun prototaayipii kana qofa bira gahuu siif kenna.",
    "Activate demo access": "Seensa yaalii bani",
    "Close demo": "Yaalii cufi",
    "Try report demo": "Gabaasa yaalii ilaali",
    "DEMO DATA · NOT A REAL RESULT": "ODEEFFANNOO YAALII · BU'AA DHUGAA MITI",
    "Created by": "Kan uume",
    "AI-assisted public image search": "Barbaacha suuraa uummataa AI'n gargaarame",
  },
};

type PreferencesContextValue = {
  locale: Locale;
  theme: Theme;
  setLocale: (locale: Locale) => void;
  setTheme: (theme: Theme) => void;
  t: (key: string) => string;
};

const PreferencesContext = createContext<PreferencesContextValue | null>(null);

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [locale, setLocale] = useState<Locale>("en");
  const [theme, setTheme] = useState<Theme>("light");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const savedLocale = window.localStorage.getItem("nisa-locale");
      const savedTheme = window.localStorage.getItem("nisa-theme");
      if (savedLocale === "am" || savedLocale === "om" || savedLocale === "en") {
        setLocale(savedLocale);
      }
      if (savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
      setReady(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!ready) return;
    window.localStorage.setItem("nisa-locale", locale);
    window.localStorage.setItem("nisa-theme", theme);
    document.documentElement.dataset.theme = theme;
    document.documentElement.lang = locale === "am" ? "am" : locale === "om" ? "om" : "en";
  }, [locale, theme, ready]);

  const value = useMemo<PreferencesContextValue>(
    () => ({
      locale,
      theme,
      setLocale,
      setTheme,
      t: (key) => (locale === "en" ? key : translations[locale][key] ?? key),
    }),
    [locale, theme],
  );

  return (
    <PreferencesContext.Provider value={value}>
      <div className="theme-root" data-theme={theme} lang={locale}>
        {children}
      </div>
    </PreferencesContext.Provider>
  );
}

export function usePreferences() {
  const context = useContext(PreferencesContext);
  if (!context) {
    throw new Error("usePreferences must be used inside PreferencesProvider.");
  }
  return context;
}

export function PreferenceControls() {
  const { locale, theme, setLocale, setTheme, t } = usePreferences();
  return (
    <div className="preference-controls">
      <label className="visually-hidden" htmlFor="site-language">{t("Language")}</label>
      <select
        id="site-language"
        className="preference-select"
        value={locale}
        onChange={(event) => {
          const value = event.target.value;
          if (value === "en" || value === "am" || value === "om") {
            setLocale(value);
          }
        }}
      >
        <option value="en">English</option>
        <option value="am">አማርኛ</option>
        <option value="om">Afaan Oromoo</option>
      </select>
      <button
        className="theme-toggle"
        type="button"
        aria-label={theme === "light" ? t("Dark mode") : t("Light mode")}
        title={theme === "light" ? t("Dark mode") : t("Light mode")}
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
      >
        {theme === "light" ? "☾" : "☀"}
      </button>
    </div>
  );
}
