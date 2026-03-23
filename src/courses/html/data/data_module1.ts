import { Module } from '../../../types';

export const HTML_MODULE1: Module = {
    id: 'html_mod_1',
    title: 'Module 1: Getting Started with HTML',
    priority: 1,
    topics: [
        {
            id: 'html_intro',
            title: 'Introduction to HTML',
            slug: 'introduction-to-html',
            definition: 'HTML (HyperText Markup Language) is the standard language for creating web pages and web applications.\n\n**What is HTML? – The role of Markup vs. Programming:**\nHTML is a markup language, distinct from a programming language. While programming languages contain logic (like loops and decision-making), a markup language simply annotates text to tell the browser how to structure and display it.',
            why: 'It forms the building blocks of the Web, defining the structure of web content.\n\n**Goal:** Understand how a browser "reads" a file and translates raw tags into a visual web page.',
            example: '<html>\n  <head><title>My Page</title></head>\n  <body><h1>Hello World</h1></body>\n</html>',
            story: 'Imagine building a house. HTML provides the raw structure—the foundation and walls. Later, CSS adds the paint and decorations, and JavaScript adds the electricity and plumbing.',
            revisionHook: 'HTML is the structural skeleton of every web page.',
            breakdown: [
                {
                    label: 'HyperText',
                    text: 'HyperText means "text with links" in it.',
                    icon: 'Link'
                },
                {
                    label: 'Markup Language',
                    text: 'A markup language uses tags to identify content (like headings, paragraphs, or images).',
                    icon: 'Code'
                }
            ],
            mcqs: [
                {
                    id: 1,
                    question: 'What does HTML stand for?',
                    options: [
                        'HyperText Machine Language',
                        'HyperText Markup Language',
                        'HighText Markup Language',
                        'HyperTool Markup Language'
                    ],
                    correctIndex: 1,
                    explanation: 'HTML stands for HyperText Markup Language.'
                }
            ]
        },
        {
            id: 'html_skeleton',
            title: 'The Skeleton: Mandatory Tags',
            slug: 'the-skeleton-mandatory-tags',
            definition: 'Every valid HTML document requires a specific structure—a minimal set of tags that tell the web browser how to process the file: `<!DOCTYPE html>`, `<html>`, `<head>`, and `<body>`.',
            why: 'Without this skeleton, the browser tries to "guess" how to display your content, known as Quirks Mode. Using these mandatory tags ensures your webpage behaves predictably and follows modern standards.',
            example: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>My First Webpage</title>
</head>
<body>
    <h1>Welcome to the internet!</h1>
</body>
</html>`,
            story: 'Think of this skeleton like an envelope for a letter. \n\n`<!DOCTYPE>` tells the post office what kind of letter it is. \n`<html>` is the envelope itself. \n`<head>` contains the return address and postage (metadata you don\'t strictly see inside the letter). \nAnd `<body>` is the actual letter the recipient reads.',
            revisionHook: 'DOCTYPE > html > head + body',
            breakdown: [
                {
                    label: '<!DOCTYPE html>',
                    text: 'The absolute first line. It is not an HTML tag, but a declaration. It tells the browser to use HTML5 standards, preventing it from falling back into legacy rendering modes.',
                    icon: 'FileCode'
                },
                {
                    label: '<html>',
                    text: 'The root element that wraps all content. Often includes a `lang` attribute to help screen readers and search engines know the page\'s language.',
                    icon: 'Globe'
                },
                {
                    label: '<head>',
                    text: 'The brain of the document. Contains hidden metadata like character encoding (`<meta charset="UTF-8">`), page `<title>`, CSS links, and scripts. Nothing here is visible on the main canvas.',
                    icon: 'Brain'
                },
                {
                    label: '<body>',
                    text: 'The canvas. Everything you actually look at on the webpage—paragraphs, images, links, buttons—must live inside this tag.',
                    icon: 'Monitor'
                }
            ],
            mcqs: [
                {
                    id: 1,
                    question: 'Which tag contains the visible content of a webpage?',
                    options: [
                        '<head>',
                        '<body>',
                        '<html>',
                        '<!DOCTYPE html>'
                    ],
                    correctIndex: 1,
                    explanation: 'The <body> tag contains all the text, images, and visual elements that the user interacts with on the screen.'
                },
                {
                    id: 2,
                    question: 'What is the purpose of the <!DOCTYPE html> declaration?',
                    options: [
                        'To link a CSS stylesheet',
                        'To import JavaScript',
                        'To instruct the browser to use the HTML5 standard',
                        'To create a new heading'
                    ],
                    correctIndex: 2,
                    explanation: 'The doctype declaration ensures the browser renders the page using the latest HTML5 specification, avoiding "Quirks Mode".'
                }
            ]
        },
        {
            id: 'html_tags_attributes',
            title: 'Tags & Attributes: The Building Blocks',
            slug: 'tags-and-attributes',
            definition: 'HTML **tags** act as containers that wrap text or other elements to give them meaning (like making text a heading or a paragraph). **Attributes** provide extra "settings" or instructions to those tags.',
            why: 'Tags alone are often not enough. For example, an `<img>` tag tells the browser you want an image, but it needs a `src` attribute to know *which* image to load. Attributes give HTML elements their true power and functionality.',
            example: `<a href="https://studytheskill.com" class="button" target="_blank">
    Visit StudyTheSkill
</a>`,
            story: 'Think of an HTML tag like a person, and an attribute like their instructions. The tag says "I am a link" (`<a>`), but the attribute (`href`) tells it exactly *where* to go. A tag without attributes is often like a TV that hasn\'t been told what channel to play.',
            revisionHook: '<tag attribute="value">Content</tag>',
            breakdown: [
                {
                    label: 'Opening Tag',
                    text: 'The start of the element. This is where all attributes must be placed. E.g., `<a>`.',
                    icon: 'ChevronRight'
                },
                {
                    label: 'Attribute Name & Value',
                    text: 'The specific setting you are tweaking, and its value wrapped in quotes. E.g., `href="https://..."`.',
                    icon: 'Settings'
                },
                {
                    label: 'Content',
                    text: 'The actual text or child elements that the user sees on the screen. E.g., `Visit StudyTheSkill`.',
                    icon: 'Type'
                },
                {
                    label: 'Closing Tag',
                    text: 'Marks the end of the element. It looks just like the opening tag but includes a forward slash. E.g., `</a>`.',
                    icon: 'ChevronLeft'
                }
            ],
            mcqs: [
                {
                    id: 1,
                    question: 'Where must attributes always be placed?',
                    options: [
                        'Inside the closing tag',
                        'Between the opening and closing tags',
                        'Inside the opening tag',
                        'Outside the element entirely'
                    ],
                    correctIndex: 2,
                    explanation: 'Attributes are always and only placed inside the opening tag of an element.'
                },
                {
                    id: 2,
                    question: 'What is the correct syntax for adding an attribute?',
                    options: [
                        'name: value',
                        'name="value"',
                        'name=value',
                        'name(value)'
                    ],
                    correctIndex: 1,
                    explanation: 'The standard syntax is attributeName="attributeValue", using an equals sign and wrapping the value in quotes.'
                }
            ]
        },
        {
            id: 'html_head_section',
            title: 'The Head Section: Behind the Scenes',
            slug: 'the-head-section',
            definition: 'The `<head>` section is the brain of your HTML document. It contains metadata—data about the data—that the browser and search engines need to process the page, but which is not directly displayed to the user (except for the `<title>`).',
            why: 'Without a `<head>`, the browser wouldn\'t know what the page is called on the browser tab, what character set to use to render text correctly, or how to scale the page on mobile devices (`viewport`).',
            example: `<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Learning HTML Head Content</title>
</head>`,
            story: 'Imagine writing a book. The `<body>` contains all the chapters and stories that the reader actually reads. The `<head>` is like the publisher\'s copyright page, the ISBN number, and the metadata filed in a library catalogue. Readers don\'t read it for fun, but the library (the browser/Google) absolutely needs it to categorize and display the book properly.',
            revisionHook: '<head> = Metadata + Title + Links',
            breakdown: [
                {
                    label: '<title>',
                    text: 'The only "visible" part of the head. It sets the text that appears on the browser tab and is crucial for SEO (Search Engine Optimization) and bookmarks.',
                    icon: 'Type'
                },
                {
                    label: '<meta charset="UTF-8">',
                    text: 'Ensures the browser can understand and properly display nearly all characters, symbols, and emojis from around the world.',
                    icon: 'Globe'
                },
                {
                    label: '<meta name="viewport">',
                    text: 'A critical responsive design tag. It instructs mobile browsers to render the page at the device\'s actual width, rather than zooming out a desktop view.',
                    icon: 'Monitor'
                }
            ],
            mcqs: [
                {
                    id: 1,
                    question: 'Which of the following tags belongs inside the <head> section?',
                    options: [
                        '<h1>',
                        '<p>',
                        '<meta>',
                        '<img>'
                    ],
                    correctIndex: 2,
                    explanation: 'The <meta> tag contains metadata and resides inside the <head> section. Visual tags like <h1>, <p>, and <img> belong in the <body>.'
                },
                {
                    id: 2,
                    question: 'Where is the content of the <title> tag primarily displayed?',
                    options: [
                        'As the main heading on the page itself',
                        'In the browser tab or window title bar',
                        'At the bottom of the webpage',
                        'It is never visible anywhere'
                    ],
                    correctIndex: 1,
                    explanation: 'The text inside the <title> tag appears on the browser tab, in bookmarks, and as the clickable headline in search engine results.'
                }
            ]
        }
    ]
};
