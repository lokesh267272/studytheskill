import practiceCases from './practiceCases.json';

interface Walkthrough {
    heading: string;
    body: string;
    question: string;
    answer: string;
}

const examples: Record<string, { code: string; en: Walkthrough; te: Walkthrough }> = {
    "py-m1-l1": {
        "code": "count = 3\nprice = 25\nprint(count * price)",
        "en": {
            "heading": "How much will the notebooks cost?",
            "body": "Three notebooks cost ₹25 each. Start by identifying the two inputs, the number of notebooks and the price of one. Multiplying them gives the total in rupees. The last line displays it. Changing a single input lets you reuse the calculation for a different order.",
            "question": "What happens if you double the order?",
            "answer": "The original total is 75. Six notebooks cost 150 because only the quantity doubled. Adding 3 and 25 would mix a count with a price. Check the units when choosing an operation."
        },
        "te": {
            "heading": "Notebookla kharchu enta?",
            "body": "Oka notebook dhara ₹25. Moodu notebookla kosam count ni price tho guninchandi. Chivari line mottham chupistundi. Ade program lo count marchi vere order lekkinchavachu.",
            "question": "Aaru notebooklu konte enta?",
            "answer": "Mooditiki ₹75. Count maatrame rendu retlu chesthe mottham ₹150. Count, dhara veru kabatti vatini kalapadam sari kaadu."
        }
    },
    "py-m1-l2": {
        "code": "minutes = 3\nprint(minutes * 60)",
        "en": {
            "heading": "From minutes to seconds",
            "body": "Imagine a timer that accepts seconds, but your recipe gives minutes. Python reads the first line and binds the name minutes to the integer 3. It evaluates the multiplication before passing the answer to print. In the editor below, compare the result with a three-minute clock.",
            "question": "Try 4 minutes, then try putting quotes around 4.",
            "answer": "The number 4 gives 240. The string \"4\" repeats sixty times because multiplication can repeat text. If the result looks strange, use print(type(minutes)) to check which kind of value the interpreter received."
        },
        "te": {
            "heading": "Nimishala nundi seconds ki",
            "body": "Timer ki seconds kaavali. Modati line lo minutes ane peruki 3 ane sankhya istunnam. Python mundu guninchi, tarvata print ki phalitham istundi.",
            "question": "4 petti run cheyandi. Tarvata \"4\" tho prayatninchandi.",
            "answer": "4 tho 240 vastundi. \"4\" string kabatti 60 saarlu punaraavrutam avutundi. print(type(minutes)) tho type chudandi."
        }
    },
    "py-m1-l3": {
        "code": "# Windows\npy --version\npy -c \"print(6 * 7)\"\n\n# macOS or Linux\npython3 --version\npython3 -c \"print(6 * 7)\"",
        "en": {
            "heading": "Check which Python you are running",
            "body": "The browser editor runs without a local installation. For files on your computer, get Python from the official downloads page or use your operating system’s package manager. Open a new terminal after installing. On Windows try the Python launcher. On macOS and Linux start with python3.",
            "question": "What should you see? What if the command is missing?",
            "answer": "Look for a Python 3 version followed by 42. If the command is missing, reopen the terminal and check the installation or PATH. Try python --version on Windows. If you see >>>, enter exit() before typing shell commands."
        },
        "te": {
            "heading": "Mee Python version chudandi",
            "body": "Browser editor kosam install cheyyalsina avasaram ledu. Mee computer lo files nadapadaniki adhikarika download leka system package manager vaadandi. Kotta terminal lo Windows ayithe py, macOS leda Linux ayithe python3 vaadandi.",
            "question": "Command kanipinchakapothe?",
            "answer": "Python 3 version, tarvata 42 raavali. Terminal malli terichi PATH chudandi. Windows lo python --version kuda prayatninchandi. >>> unte mundu exit() ivvandi."
        }
    },
    "py-m1-l4": {
        "code": "# At the Python prompt\n>>> 2 + 3\n5\n\n# In a script\nprint(2 + 3)\nprint(\"Welcome to Python!\")",
        "en": {
            "heading": "Why the prompt prints 5",
            "body": "At the interactive prompt, Python displays the value of a bare expression. A saved script evaluates the same expression and discards that value. The editor below runs a script, so it calls print explicitly. Try each version and compare the lines you see.",
            "question": "What if you replace the first print call with just 2 + 3?",
            "answer": "Only the welcome message appears in the editor. The calculation still happens. To reuse the result, write total = 2 + 3 and then print(total). Leave the >>> prompt out of a script."
        },
        "te": {
            "heading": "Prompt lo 5 enduku vastundi?",
            "body": "Interactive prompt lo expression viluva automatic ga kanipistundi. Script lo ade lekka jarigina, phalitham kosam print vaadali. Kinda editor script la nadustundi.",
            "question": "Modati print badulu 2 + 3 maatrame raasthe?",
            "answer": "Welcome message maatrame vastundi. Total ni daachadaniki total = 2 + 3 ani raasi print(total) vaadandi. Script lo >>> pettakandi."
        }
    },
    "py-m1-l5": {
        "code": "name = \"Learner\"\nprint(\"Hello,\", name)",
        "en": {
            "heading": "Run a saved file from its folder",
            "body": "Save the two Python lines as hello.py inside a folder called lessons. Open a terminal in the parent folder and use cd lessons. Run py hello.py on Windows or python3 hello.py on macOS or Linux. Enter these commands in the terminal, outside your Python file.",
            "question": "How can you tell which file ran?",
            "answer": "You should see Hello, Learner. Change the name, save the file and run it again. If Python cannot find hello.py, list the folder with dir or ls. Check the extension too. Some editors silently add .txt."
        },
        "te": {
            "heading": "File unna folder nundi run cheyandi",
            "body": "Ee rendu lines ni lessons folder lo hello.py ga save cheyandi. Terminal lo cd lessons ivvandi. Windows lo py hello.py, macOS leda Linux lo python3 hello.py vaadandi.",
            "question": "Sariyana file nadichindo ela telustundi?",
            "answer": "Hello, Learner vastundi. Peru marchi save chesi malli run cheyandi. File dorakakapothe dir leda ls tho folder chudandi. Peru chivara .txt undo chudandi."
        }
    },
    "py-m1-l6": {
        "code": "print(\"Hello\")\nprint(\"Seats left\", 10 - 3)",
        "en": {
            "heading": "What does print receive?",
            "body": "In print(\"Hello\"), the quotes mark the start and end of a string. The parentheses pass that string to the print function. The quotes are part of the code and disappear from the displayed greeting. A second argument gives you a simple way to combine text with a calculated value.",
            "question": "Predict both lines, then change the greeting.",
            "answer": "The first line says Hello. The second says Seats left 7, with a space between the arguments. A missing closing quote causes a SyntaxError. Pair the quotes first, then check the closing parenthesis."
        },
        "te": {
            "heading": "print ki emi istunnam?",
            "body": "Quotes madhyalo Hello oka string. Parentheses aa string ni print ki pampistayi. Output lo quotes raavu. Rendo argument lo lekka kuda ivvavachu.",
            "question": "Rendu lines phalitham oohinchandi.",
            "answer": "Munduga Hello, tarvata Seats left 7 vastundi. Mugimpu quote lekapothe SyntaxError vastundi. Quotes mariyu parentheses sarichoosukondi."
        }
    },
    "py-m1-l7": {
        "code": "ready = False\nif ready:\n    print(\"Start\")\nprint(\"Finished\")",
        "en": {
            "heading": "Which lines belong to the condition?",
            "body": "The colon opens the if block. Every statement indented at the same level belongs to it. Moving back to the left margin ends the block. Set ready to False so you can see the effect of moving a single line.",
            "question": "Indent the final line by four spaces. What changes?",
            "answer": "The first version prints Finished because the last line is outside the condition. With both lines indented, neither runs. If the line after the colon has no indentation, Python raises IndentationError. Add four spaces to the body and try again."
        },
        "te": {
            "heading": "Condition lo e lines unnayi?",
            "body": "Colon tarvata okela lopaliki raasina lines if block ki chendutayi. Malli edama anchuki vasthe block mugustundi. ready ni False ga petti parikshinchandi.",
            "question": "Chivari line ni naalugu spaces lopaliki jaripithe?",
            "answer": "Munduga Finished vastundi. Rendu lines lopala unte emi raadu. Colon tarvata body ki indentation lekapothe IndentationError vastundi. Naalugu spaces tho sari cheyandi."
        }
    },
    "py-m1-l8": {
        "code": "# Reserve one seat for the driver.\n# Only passenger seats are sold.\nseats = 8\nprint(\"Bus #3\", seats - 1)",
        "en": {
            "heading": "Write a note that explains a decision",
            "body": "A comment can explain why a rule exists. A note that says “subtract one” repeats the code. A note explaining that one seat belongs to the driver helps the next reader check the calculation. The hash inside the quoted label is ordinary text.",
            "question": "Which hash signs will appear in the output?",
            "answer": "The output is Bus #3 7. Use # on each line of a longer comment. Triple quotes create a string literal. At the start of a function, a string literal can document that function as its docstring."
        },
        "te": {
            "heading": "Nirnayam venuka kaaranam raayandi",
            "body": "Oka seat driver kosam enduku teesamo comment cheptundi. Quotes lopala unna # text lo bhaagam. Bayata unna # taruvata aa line lo raasindi comment.",
            "question": "Output lo e # kanipistundi?",
            "answer": "Bus #3 7 vastundi. Prathi comment line mundu # vaadandi. Triple quotes string ni tayaaru chestayi. Function modatlo aa string docstring kavachu."
        }
    },
    "py-m1-l9": {
        "code": "49 → Try Again\n50 → Pass\n51 → Pass",
        "en": {
            "heading": "Check a boundary before trusting a rule",
            "body": "A pass mark of 50 means that 50 itself must pass. Write down your predictions for the three scores below before opening a solution. Test one value just below the boundary, one on the boundary and one just above. This catches errors that an easy example like 80 would miss.",
            "question": "Which test distinguishes > from >=?",
            "answer": "Only 50 gives different answers for the two comparisons. If your solution passes 51 and fails 50, check the equality part of your condition. Use the same predict, run and explain routine for each exercise below."
        },
        "te": {
            "heading": "Sarihaddu daggara test cheyandi",
            "body": "Pass mark 50 ayithe 50 ki kuda Pass raavali. Mundu 49, 50, 51 ki emi vastundo raasi tarvata program nadapandi. 80 okkate test chesthe tappu teliyakapovachu.",
            "question": "> mariyu >= teda e score tho telustundi?",
            "answer": "50 daggara maatrame phalitham marutundi. 51 ki Pass vachi 50 ki raakunte = gurtu chudandi. Prathi exercise ni mundu oohinchi, tarvata run cheyandi."
        }
    }
};

export function WorkedExample({ lessonId, translated }: { lessonId: string; translated: boolean }) {
    const example = examples[lessonId];
    const practice = practiceCases[lessonId as keyof typeof practiceCases];
    if (!example && !practice) return null;
    const text = practice ?? (translated ? example.te : example.en);
    const code = practice?.code ?? example.code;

    return (
        <section className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 leading-7 text-slate-700 md:p-7">
            {practice && translated && <p className="text-sm font-bold text-blue-800">Practice in English</p>}
            <h2 className="text-xl font-bold text-slate-900">{text.heading}</h2>
            <p>{text.body}</p>
            {lessonId === 'py-m1-l3' && (
                <a href="https://www.python.org/downloads/" className="inline-block font-semibold text-blue-800 underline">
                    Download Python from python.org
                </a>
            )}
            <pre className="overflow-auto rounded-lg bg-slate-900 p-4 text-sm leading-6 text-slate-50"><code>{code}</code></pre>
            <details>
                <summary className="cursor-pointer font-semibold text-blue-800">{text.question}</summary>
                {practice && (
                    <pre className="mt-3 overflow-x-auto rounded-lg bg-emerald-50 p-4 text-sm text-emerald-950" aria-label="Expected output">{practice.output}</pre>
                )}
                <p className="mt-2">{text.answer}</p>
            </details>
        </section>
    );
}
