// All game rounds and questions for THE UPTIME ULTIMATUM (SamVITya '26)
// Strictly NO answers included — designed for one-question-per-page live play.

const ROUNDS = [
  {
    id: "order-up",
    number: "Round 1",
    title: "Order Up!",
    subtitle: "Sequence Challenge",
    defaultTimerSeconds: 30,
    description:
      "Arrange the scrambled items into the correct sequence within 25 to 30 seconds.",
    questions: [
      {
        prompt: "Typing a URL",
        items: [
          "Page appears",
          "DNS finds the IP address",
          "Browser sends HTTP request",
          "You type the URL",
        ],
      },
      {
        prompt: "Stack: Items are pushed in the order A, B, C. Arrange the order they pop out:",
        items: ["B", "A", "C"],
      },
      {
        prompt: "Ethical hacking phases",
        items: [
          "Covering tracks",
          "Gaining access",
          "Reconnaissance",
          "Maintaining access",
        ],
      },
      {
        prompt: "Git workflow",
        items: ["git push", "Edit files", "git commit", "git add"],
      },
      {
        prompt: "Memory, fastest to slowest",
        items: ["RAM", "Hard disk", "Registers", "Cache"],
      },
      {
        prompt: "Binary search",
        items: [
          "Repeat",
          "Compare with target",
          "Find the middle",
          "Discard the wrong half",
        ],
      },
      {
        prompt: "Cisco certifications, entry to expert",
        items: ["CCIE", "CCNA", "CCNP"],
      },
      {
        prompt: "Resistor colour code (0, 1, 2, 3, 4)",
        items: ["Red", "Black", "Yellow", "Brown", "Orange"],
      },
      {
        prompt: "Cisco router CLI modes, from the first one you land in to the most specific",
        items: [
          "Global configuration",
          "User EXEC",
          "Interface configuration",
          "Privileged EXEC",
        ],
      },
      {
        prompt: "C program build process",
        items: ["Linking", "Compilation", "Preprocessing", "Assembly"],
      },
      {
        prompt: "Smallest to largest",
        items: ["3/4", "0.5", "7/8", "0.25"],
      },
      {
        prompt: "Movies by release year",
        items: ["Avengers: Endgame", "Jurassic Park", "Avatar", "Titanic"],
      },
      {
        prompt: "Harry Potter books",
        items: [
          "Goblet of Fire",
          "Philosopher's Stone",
          "Prisoner of Azkaban",
          "Chamber of Secrets",
        ],
      },
      {
        prompt: "Cricket formats, shortest to longest",
        items: ["Test", "T20", "T10", "ODI"],
      },
      {
        prompt: "Company founding year, oldest to newest",
        items: ["Google", "Microsoft", "Facebook", "Apple"],
      },
    ],
  },
  {
    id: "real-or-fake",
    number: "Round 2",
    title: "Real or Fake?",
    subtitle: "True / False Challenge",
    defaultTimerSeconds: 10,
    description:
      "Declare whether the statement is REAL or FAKE within 10 seconds, then justify in 15 seconds.",
    questions: [
      {
        prompt:
          "One of the first 1 GB hard drives, the IBM 3380 from 1980, weighed about 250 kg (550 pounds).",
      },
      {
        prompt:
          "Incognito or private mode stops your internet provider from seeing which sites you visit.",
      },
      {
        prompt:
          "The first computer mouse, built in 1964, had a wooden shell.",
      },
      {
        prompt: "The @ symbol was first used in email addresses in 1971.",
      },
      {
        prompt: "Apple Macs cannot get viruses or malware.",
      },
      {
        prompt:
          "A real moth was once taped into a computer logbook as the 'first actual case of a bug being found'.",
      },
      {
        prompt: "Google's search engine was originally called BackRub.",
      },
      {
        prompt: "Bluetooth is named after a Danish king.",
      },
      {
        prompt:
          "Dilwale Dulhania Le Jayenge ran in a Mumbai cinema for over 25 years.",
      },
      {
        prompt:
          "Mount Everest is the tallest mountain when measured from base to peak.",
      },
      {
        prompt: "Wi-Fi stands for 'Wireless Fidelity'.",
      },
      {
        prompt: "Vikings wore horned helmets in battle.",
      },
      {
        prompt:
          "Deleting a file and emptying the recycle bin immediately erases its data from the drive.",
      },
      {
        prompt:
          "In The Empire Strikes Back, Darth Vader says: 'Luke, I am your father.'",
      },
      {
        prompt: "Using a VPN makes you completely anonymous online.",
      },
    ],
  },
  {
    id: "beat-the-clock",
    number: "Round 3",
    title: "Beat the Clock!",
    subtitle: "Speed Quiz",
    defaultTimerSeconds: 15,
    description:
      "Rapid-fire technical trivia — deliver crisp, one-word or short-phrase answers.",
    questions: [
      {
        prompt:
          "Which CPU scheduling algorithm gives each process a fixed time slot in rotation?",
      },
      {
        prompt:
          "Which Python feature allows multiple values to be stored in an immutable ordered collection?",
      },
      {
        prompt: "Which data structure follows LIFO?",
      },
      {
        prompt: "Which data structure follows FIFO?",
      },
      {
        prompt:
          "Which sorting algorithm repeatedly compares adjacent elements?",
      },
      {
        prompt:
          "What is the technology behind self-driving cars' ability to identify objects?",
      },
      {
        prompt:
          "Which AI branch allows computers to understand human language?",
      },
      {
        prompt:
          "Which technology creates a digital version of a real-world object?",
      },
      {
        prompt:
          "Which technology powers cryptocurrency transactions without a central authority?",
      },
      {
        prompt:
          "What is the AI technique used to generate new content called?",
      },
      {
        prompt:
          "What is a fake attempt to steal personal information online called?",
      },
      {
        prompt:
          "Which security system filters incoming and outgoing network traffic?",
      },
      {
        prompt:
          "What is the process of converting readable data into coded form called?",
      },
      {
        prompt: "What is the process of verifying a user's identity called?",
      },
      {
        prompt:
          "Which component stores electrical energy in an electric field?",
      },
    ],
  },
  {
    id: "track-the-clue",
    number: "Round 4",
    title: "Track the Clue!",
    subtitle: "Visual Puzzle Challenge",
    defaultTimerSeconds: 30,
    description:
      "Decode the hidden phrase or tech term from each visual clue (8 Technical, 7 Non-Technical).",
    questions: [
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <rect x="45" y="18" width="270" height="134" rx="14" fill="#dbeafe" stroke="#2563eb" stroke-width="5"/>
          <text x="180" y="48" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" font-weight="800" fill="#1e3a8a">LOOP</text>
          <rect x="95" y="64" width="170" height="66" rx="10" fill="#ffedd5" stroke="#d97706" stroke-width="4.5"/>
          <text x="180" y="106" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" font-weight="800" fill="#92400e">LOOP</text>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 320 170" width="320" height="170" xmlns="http://www.w3.org/2000/svg">
          <text x="145" y="34" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" font-weight="800" fill="#dc2626">STACK</text>
          <path d="M192 36 V14 M192 14 L186 22 M192 14 L198 22" stroke="#dc2626" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M210 36 V14 M210 14 L204 22 M210 14 L216 22" stroke="#dc2626" stroke-width="3" fill="none" stroke-linecap="round"/>
          <rect x="108" y="48" width="104" height="22" rx="3" fill="#f59e0b"/>
          <rect x="108" y="78" width="104" height="22" rx="3" fill="#0284c7"/>
          <rect x="108" y="108" width="104" height="22" rx="3" fill="#0284c7"/>
          <path d="M98 62 V140 H222 V62" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Left padlock -->
          <path d="M72 72 V54 a18 18 0 0 1 36 0 V72" fill="none" stroke="#475569" stroke-width="6"/>
          <rect x="64" y="72" width="52" height="44" rx="8" fill="#f59e0b" stroke="#1e293b" stroke-width="4"/>
          <!-- Right padlock -->
          <path d="M252 72 V54 a18 18 0 0 1 36 0 V72" fill="none" stroke="#475569" stroke-width="6"/>
          <rect x="244" y="72" width="52" height="44" rx="8" fill="#f59e0b" stroke="#1e293b" stroke-width="4"/>
          <!-- Top curved arrow -->
          <path d="M128 60 Q180 30 230 58" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="236,62 222,63 228,50" fill="#dc2626"/>
          <!-- Bottom curved arrow -->
          <path d="M232 120 Q180 150 130 122" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linecap="round"/>
          <polygon points="124,118 138,117 132,130" fill="#dc2626"/>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <rect x="55" y="42" width="90" height="54" rx="10" fill="#e0f2fe" stroke="#0284c7" stroke-width="4"/>
          <text x="100" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" font-weight="700" fill="#0f172a">f(x)</text>
          <rect x="215" y="42" width="90" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
          <text x="260" y="76" text-anchor="middle" font-family="system-ui,sans-serif" font-size="24" font-weight="700" fill="#92400e">f(x)</text>
          <line x1="147" y1="69" x2="205" y2="69" stroke="#1e293b" stroke-width="4"/>
          <polygon points="212,69 200,62 200,76" fill="#1e293b"/>
          <path d="M260 98 V130 H100 V106" fill="none" stroke="#1e293b" stroke-width="4" stroke-linejoin="round"/>
          <polygon points="100,98 93,110 107,110" fill="#1e293b"/>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Fishhook -->
          <circle cx="105" cy="40" r="6" fill="none" stroke="#1e293b" stroke-width="4"/>
          <path d="M105 46 V105 A22 22 0 0 1 61 105 V92 L53 102" fill="none" stroke="#1e293b" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="168" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" font-weight="700" fill="#475569">+</text>
          <!-- Envelope -->
          <rect x="208" y="54" width="104" height="68" rx="6" fill="#ffffff" stroke="#1e293b" stroke-width="4.5"/>
          <path d="M208 58 L260 96 L312 58" fill="none" stroke="#dc2626" stroke-width="4.5" stroke-linejoin="round"/>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Dollar bill -->
          <rect x="46" y="54" width="110" height="62" rx="8" fill="#4ade80" stroke="#166534" stroke-width="4"/>
          <circle cx="101" cy="85" r="18" fill="#166534"/>
          <text x="101" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="22" font-weight="800" fill="#ffffff">$</text>
          <text x="184" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" font-weight="700" fill="#475569">+</text>
          <!-- Brain -->
          <path d="M242 52 c-14 0-24 10-24 22 c-8 4-10 18-2 26 c2 12 14 20 26 20 h8 V52 h-8 z" fill="#f472b6" stroke="#9d174d" stroke-width="3.5"/>
          <path d="M262 52 c14 0 24 10 24 22 c8 4 10 18 2 26 c-2 12-14 20-26 20 h-8 V52 h8 z" fill="#f472b6" stroke="#9d174d" stroke-width="3.5"/>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Monitor -->
          <rect x="96" y="24" width="168" height="106" rx="10" fill="#1e293b"/>
          <rect x="108" y="36" width="144" height="82" rx="4" fill="#f8fafc"/>
          <rect x="164" y="130" width="32" height="16" fill="#475569"/>
          <rect x="136" y="144" width="88" height="8" rx="4" fill="#334155"/>
          <!-- Horse silhouette inside screen -->
          <path d="M150 108 V80 L142 74 L148 56 L160 48 L168 56 L196 58 L208 72 L208 108 H196 V86 H166 V108 Z" fill="#9a3412"/>
        </svg>`,
      },
      {
        category: "Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Open padlock -->
          <path d="M72 72 V48 a18 18 0 0 1 36 0" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
          <rect x="64" y="72" width="52" height="48" rx="8" fill="#22c55e" stroke="#166534" stroke-width="4"/>
          <text x="155" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" font-weight="700" fill="#475569">+</text>
          <!-- Code braces -->
          <text x="195" y="102" font-family="monospace" font-size="48" font-weight="700" fill="#0284c7">{</text>
          <rect x="225" y="54" width="76" height="58" rx="10" fill="#e0f2fe" stroke="#334155" stroke-width="4"/>
          <text x="263" y="92" text-anchor="middle" font-family="monospace" font-size="26" font-weight="800" fill="#0f172a">&lt;/&gt;</text>
          <text x="306" y="102" font-family="monospace" font-size="48" font-weight="700" fill="#0284c7">}</text>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <text x="180" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="44" font-weight="800" letter-spacing="3" fill="#1e293b">
            MIL<tspan fill="#ea580c" font-size="56">1</tspan>LION
          </text>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <line x1="70" y1="48" x2="290" y2="48" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
          <text x="180" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="40" font-weight="800" letter-spacing="4" fill="#ea580c">READ</text>
          <line x1="70" y1="122" x2="290" y2="122" stroke="#1e293b" stroke-width="7" stroke-linecap="round"/>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <text x="180" y="80" text-anchor="middle" font-family="system-ui,sans-serif" font-size="42" font-weight="800" letter-spacing="4" fill="#1e293b">ECNALG</text>
          <line x1="255" y1="112" x2="115" y2="112" stroke="#f59e0b" stroke-width="7" stroke-linecap="round"/>
          <polygon points="100,112 122,99 122,125" fill="#f59e0b"/>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <text x="68" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="30" font-weight="800" fill="#1e293b">YOU</text>
          <rect x="122" y="58" width="116" height="54" rx="10" fill="#fef3c7" stroke="#d97706" stroke-width="4"/>
          <text x="180" y="95" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="800" fill="#b45309">JUST</text>
          <text x="292" y="96" text-anchor="middle" font-family="system-ui,sans-serif" font-size="30" font-weight="800" fill="#1e293b">ME</text>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Cracked ice cube -->
          <rect x="66" y="48" width="76" height="76" rx="12" fill="#bae6fd" stroke="#0284c7" stroke-width="4"/>
          <polyline points="104,48 94,76 112,92 98,124" fill="none" stroke="#0369a1" stroke-width="4" stroke-linejoin="round"/>
          <text x="180" y="98" text-anchor="middle" font-family="system-ui,sans-serif" font-size="34" font-weight="700" fill="#475569">+</text>
          <!-- Letter T -->
          <text x="255" y="122" text-anchor="middle" font-family="system-ui,sans-serif" font-size="96" font-weight="900" fill="#57534e">T</text>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue (Movie):",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Tilted bottle / brush -->
          <g transform="translate(64,45) rotate(-32)">
            <rect x="0" y="0" width="24" height="44" rx="4" fill="#ea580c"/>
            <rect x="6" y="44" width="12" height="14" fill="#7c2d12"/>
          </g>
          <circle cx="104" cy="108" r="8" fill="#dc2626"/>
          <text x="135" y="94" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#475569">+</text>
          <!-- TAX circle -->
          <circle cx="185" cy="84" r="28" fill="#facc15" stroke="#ca8a04" stroke-width="4"/>
          <text x="185" y="92" text-anchor="middle" font-family="system-ui,sans-serif" font-size="20" font-weight="800" fill="#713f12">TAX</text>
          <text x="235" y="94" text-anchor="middle" font-family="system-ui,sans-serif" font-size="28" font-weight="700" fill="#475569">+</text>
          <!-- Green equals pill -->
          <ellipse cx="290" cy="84" rx="34" ry="22" fill="#22c55e" stroke="#15803d" stroke-width="4"/>
          <rect x="278" y="75" width="24" height="18" rx="3" fill="#fef08a"/>
        </svg>`,
      },
      {
        category: "Non-Technical",
        prompt: "Decode the visual clue:",
        svg: `<svg viewBox="0 0 360 170" width="360" height="170" xmlns="http://www.w3.org/2000/svg">
          <!-- Three stars -->
          <polygon points="120,24 125,38 140,38 128,46 132,60 120,51 108,60 112,46 100,38 115,38" fill="#f59e0b"/>
          <polygon points="180,24 185,38 200,38 188,46 192,60 180,51 168,60 172,46 160,38 175,38" fill="#f59e0b"/>
          <polygon points="240,24 245,38 260,38 248,46 252,60 240,51 228,60 232,46 220,38 235,38" fill="#f59e0b"/>
          <!-- Dividing line -->
          <line x1="75" y1="74" x2="285" y2="74" stroke="#0284c7" stroke-width="5" stroke-linecap="round"/>
          <!-- Earth + PAR -->
          <circle cx="145" cy="118" r="28" fill="#0284c7"/>
          <path d="M132 104 c8-6 22-4 24 6 c2 10-8 14-14 20 c-6 6-14-4-14-12 c0-6 2-10 4-14 z" fill="#22c55e"/>
          <text x="225" y="128" text-anchor="middle" font-family="system-ui,sans-serif" font-size="32" font-weight="800" fill="#1e293b">PAR</text>
        </svg>`,
      },
    ],
  },
  {
    id: "hands-up",
    number: "Round 5",
    title: "Hands Up!",
    subtitle: "Tie-Buzzer Round",
    defaultTimerSeconds: 15,
    description:
      "High-stakes speed round. The fastest team to signal gets immediate priority to respond.",
    questions: [
      {
        prompt:
          "You type a website's name into your browser. Which system helps convert that name into an IP address?",
      },
      {
        prompt:
          "Two computers are connected to the same Wi-Fi, but one cannot access the internet. What device could still allow them to communicate locally?",
      },
      {
        prompt:
          "A website displays a padlock symbol next to its address. Which protocol is commonly used to secure its connection?",
      },
      {
        prompt:
          "A computer receives data in small pieces instead of one huge block. What are these pieces commonly called in networking?",
      },
      {
        prompt:
          "You open an application for the second time, and it loads much faster. What type of temporary storage may have helped?",
      },
      {
        prompt:
          "A person sends you an email pretending to be your bank and asks you to verify your password through a link. What is this attack called?",
      },
      {
        prompt:
          "Your laptop is connected to a wireless network. What identifies that particular Wi-Fi network by name?",
      },
      {
        prompt:
          "You want to connect wired devices within the same local network. Which networking device forwards data to the correct connected device?",
      },
      {
        prompt:
          "A malicious program looks like a genuine application but secretly performs harmful actions. What is it called?",
      },
      {
        prompt:
          "Your computer loses power, and all unsaved work in memory disappears. Which type of memory is responsible?",
      },
      {
        prompt:
          "A race has five participants. You overtake the person in second place. What position are you in now?",
      },
      {
        prompt:
          "If you have one matchstick and enter a dark room containing a candle, a lamp and a fireplace, what do you light first?",
      },
      {
        prompt:
          "You enter a room with three switches outside and one bulb inside. You can enter the room only once. How can you identify the correct switch?",
      },
      {
        prompt:
          "A clock takes 5 seconds to strike 6 times. How long will it take to strike 12 times?",
      },
      {
        prompt:
          "You have three boxes labelled Apples, Oranges and Mixed. All three labels are wrong. You can pick only one fruit from one box. Which box should you pick from to identify all three?",
      },
    ],
  },
  {
    id: "guess-it-in-3",
    number: "Round 6 (Finale)",
    title: "Guess it in 3!",
    subtitle: "Riddle Challenge",
    defaultTimerSeconds: 25,
    description:
      "Decode cryptic three-line clues pointing to everyday objects, concepts, and tech terms.",
    questions: [
      {
        lines: [
          "I can be made but not built.",
          "I can be kept but not stored.",
          "I can be broken without making a sound.",
        ],
      },
      {
        lines: [
          "I can be cracked, made, and told.",
          "I can make people laugh.",
          "I become awkward when nobody gets me.",
        ],
      },
      {
        lines: [
          "I have a bed but never sleep.",
          "I have a mouth but never eat.",
          "I have a bank with no money, yet I still run.",
        ],
      },
      {
        lines: [
          "I can be caught but never thrown.",
          "I can spread without moving.",
          "I grow bigger every time I am shared.",
        ],
      },
      {
        lines: [
          "I have a neck but no head.",
          "I wear a cap but have no hair.",
          "I can be passed around a circle without saying a word.",
        ],
      },
      {
        lines: [
          "I have an eye but cannot see.",
          "I have a point but cannot argue.",
          "I am the hardest thing to find in a haystack.",
        ],
      },
      {
        lines: [
          "I can be opened but never entered.",
          "I can be closed but never locked.",
          "I can contain a whole world without being a box.",
        ],
      },
      {
        lines: [
          "I can be taken but never returned.",
          "I can be given but never held.",
          "I am often framed even when I have done nothing wrong.",
        ],
      },
      {
        lines: [
          "I can be caught but never held.",
          "I can be passed but never touched.",
          "I can bring tears to your eyes without breaking your heart.",
        ],
      },
      {
        lines: [
          "I am always in front of you.",
          "You can never see me directly.",
          "I arrive one moment at a time.",
        ],
      },
      {
        lines: [
          "I have no legs but can climb.",
          "I have no lungs but need air.",
          "I grow bigger the more you feed me, yet die the moment I drink.",
        ],
      },
      {
        lines: [
          "I have a face but no eyes.",
          "I have hands but no fingers.",
          "I never stop running, yet I never leave the wall.",
        ],
      },
      {
        lines: [
          "I have two faces, yet I cannot see.",
          "I can change my mind in mid-air.",
          "I am often tossed aside, yet people still pick me up.",
        ],
      },
      {
        lines: [
          "I can fill a room without taking up space.",
          "I travel faster than anything else, yet I never move an inch on my own.",
          "I vanish the moment darkness arrives.",
        ],
      },
      {
        lines: [
          "I have eyes that cannot see, yet you thread them every morning.",
          "I carry you all day without having arms.",
          "I am useless without my twin.",
        ],
      },
    ],
  },
];

const MINI_GAMES = [
  {
    title: "1. Tic Tac Toe (Bottle Flip)",
    description:
      "Flip a bottle and land it upright on its base to earn your turn and place a card. First team to complete a winning line wins!",
  },
  {
    title: "2. Stack the Cups",
    description:
      "Stack the pyramid of cups while balancing a ball on top of the first cup. Complete the task within 30 seconds to win!",
  },
  {
    title: "3. Collect the Cups",
    description:
      "Blow up a balloon inside each cup to lift and stack them into a single pile without using your hands!",
  },
  {
    title: "4. Rumaal Chori / Guess the Movie",
    description:
      "Snatch the handkerchief when your number is called, or pick a genre (Bollywood, Hollywood, Marvel) and guess the movie from a timestamped scene within 15 seconds!",
  },
];
