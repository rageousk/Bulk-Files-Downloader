/**
 * Universal Bulk Downloader for LMS (Canvas, Blackboard, Moodle, etc.)
 * * INSTRUCTIONS:
 * 1. Open the course "Files" or "Modules" page.
 * 2. Open Developer Tools (F12) -> Console.
 * 3. Paste this script and hit Enter.
 * * NOTE: Ensure your browser settings allow automatic downloads!
 * (Chrome/Edge: Settings -> Downloads -> Turn OFF "Ask where to save each file")
 */

// 1. Grab all links on the page
const allLinks = Array.from(document.querySelectorAll('a'));

// 2. Filter logic: Keep link if Text OR URL indicates a file (PDF, DOC, DOCX, PPT, PPTX)
const targetedLinks = allLinks.filter(link => {
    const text = link.innerText.trim();
    const href = link.href;
    
    // Regex matches extensions like .pdf, .docx, .ppt, etc. inside text or url
    // The 'i' flag makes it case-insensitive (matches .PDF and .pdf)
    const isFile = /\.(pdf|docx?|pptx?|xlsx?|zip)$/i;
    
    return isFile.test(text) || isFile.test(href);
});

// 3. Deduplicate: Remove duplicate URLs to prevent downloading the same file twice
// (LMS systems often have a "Download" icon next to the file name, creating two links)
const uniqueLinks = [];
const seenUrls = new Set();

targetedLinks.forEach(link => {
    // We clean the URL to avoid query params messing up unique checks if possible,
    // but usually, the full href is best for LMS systems.
    if (!seenUrls.has(link.href)) {
        seenUrls.add(link.href);
        uniqueLinks.push(link);
    }
});

if (uniqueLinks.length === 0) {
    console.log("No files found. \nTry: Changing the 'context' dropdown in the Console from 'top' to the iframe (e.g., 'tool_content').");
} else {
    console.log(`Found ${uniqueLinks.length} unique files. Starting batch download...`);
    console.log("If downloads stall, check your browser 'Ask where to save' settings!");

    // 4. Download loop with "Safety Delay"
    uniqueLinks.forEach((link, index) => {
        setTimeout(() => {
            console.log(`[${index + 1}/${uniqueLinks.length}] Downloading: ${link.innerText.trim() || 'File'}`);
            
            link.setAttribute('download', '');
            
            // MouseEvent is sometimes more reliable than .click() on complex LMS frameworks
            const event = new MouseEvent('click', {
                view: window,
                bubbles: true,
                cancelable: true
            });
            link.dispatchEvent(event);
            
        }, index * 2000); // 2000ms (2 seconds) delay to prevent browser crash
    });
}
