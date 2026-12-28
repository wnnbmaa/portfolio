/* All the words about Nuhaa live here.
   A value that starts with "~" is SAMPLE content: the site draws it with a dashed underline.
   Each project has an img, and may have more images, a video, facts and a link. */
const ME = {
  name: "Nuhaa",
  role: "Computer Science (Interactive Media) student at UTeM",
  goal: "I like work where creativity and technology meet.",
  intro: "Meet a character you can animate. Drag the hands, feet or head, then press play.",
  about: [
    "I'm Wan Nadzirah Nuhaa binti Meor Azlan, and I go by Nuhaa. I'm in semester 3 of Computer Science (Interactive Media) at Universiti Teknikal Malaysia Melaka.",
    "I'm still exploring where my career will go, but I know I want to be involved in creative work and technology."
  ],
  facts: [
    ["Based in", "Melaka, Malaysia"],
    ["Studying", "BITM at FTMK, UTeM"],
    ["Graduating", "February 2029 (expected)"],
    ["Languages", "Malay and English"]
  ],
  contact: [
    { kind: "mail", label: "Email", value: "wnadzirahnuhaa@gmail.com" }
  ],
  interests: ["Drawing", "Painting", "Music", "Games", "Anime and cartoons", "Dramas and movies"],
  school: [
    { when: "September 2025 to February 2029 (expected)", place: "Universiti Teknikal Malaysia Melaka (UTeM)", what: "Bachelor of Computer Science (Interactive Media) with Honours",
      note: "Faculty of Information and Communications Technology (FTMK)\nCurrent CGPA 3.51",
      items: [] },
    { when: "2023 to 2025", place: "Kolej Matrikulasi Pahang (KMPh)", what: "Sijil Matrikulasi KPM, Science (Computer Science)", note: "Result 3.38", items: [] },
    { when: "2020 to 2023", place: "SMK Bukit Kuang", what: "Sijil Pelajaran Malaysia (SPM)", note: "Secondary education", items: [] }
  ],
  awards: [
    ["Dean's List", "Awarded once"],
    ["Treasurer 1, FICTS", "Persatuan Pelajar Fakulti Teknologi Maklumat dan Komunikasi"],
    ["Treasurer, Sri Lipis 2", "Residential college student committee, 2024/2025"],
    ["Volunteer, marching jamboree", "Jambori Matrikulasi Generasi Madani 2025"],
    ["STEM comic competition", "Entrant, KMPh, 2024"],
    ["SAF-20", "UTeM programme"]
  ],
  qualities: [
    { name: "Creative", move: "Cheer", proof: "I draw and paint in my free time, and I entered the 2024 STEM comic competition at KMPh." },
    { name: "Trustworthy", move: "Bow", proof: "I've been trusted with a committee's money twice: as treasurer at my residential college, and as Treasurer 1 of FICTS." },
    { name: "Willing to help", move: "Wave", proof: "I volunteered for the marching jamboree at Jambori Matrikulasi Generasi Madani 2025." },
    { name: "Hardworking", move: "Jump", proof: "I've made the Dean's List, and my current CGPA is 3.51." }
  ],
  tools: [
    ["Media", ["Blender", "Adobe Premiere Pro", "Audacity"]],
    ["Programming", ["C++", "Java", "Eclipse", "Visual Studio", "GitHub"]],
    ["Data", ["RStudio", "MongoDB Compass"]],
    ["Systems", ["Fedora", "Cisco Packet Tracer", "MARS"]]
  ],
  photo: "images/nuhaa.webp",
  work: [
    { title: "Anime youth, 3D character", type: "3D", page: "character-model", img: "images/front-3d.webp", text: "One front-view drawing turned into a model you can spin." },
    { title: "Reading at the desk", type: "Animation", img: "images/reading.webp", video: "images/reading.mp4", text: "A five-second character performance: a glance up from the book, a blink, a change of expression.",
      facts: [["Made in", "Blender"], ["Length", "5 seconds at 24 frames a second"]] },
    { title: "Cookie box", type: "3D", img: "images/cookie-box.webp", more: ["images/cookie-texture.webp", "images/cookie-uv.webp"], text: "A product box modelled in Blender, unwrapped flat, then wrapped in its packaging design.",
      facts: [["Made in", "Blender"], ["Shown", "Finished box, texture and UV layout"]] },
    { title: "Cube hop", type: "Animation", thumb: "images/cube-hop-card.webp", img: "images/cube-hop.webp", video: "images/cube-hop.mp4", text: "A cube with a sense of weight: it squashes, leaps, tilts in the air and settles.",
      facts: [["Made in", "Blender"], ["Practises", "Squash and stretch, anticipation, arcs"]] },
    { title: "Retail sales, cleaned and charted", type: "Data", fit: true, img: "images/sales-chart.webp", text: "A group project in R using simulated shop data. My chart compares annual sales across four regions, and East comes out highest.",
      facts: [["Made with", "R, ggplot2 and plotly"], ["Cleaning", "Duplicates removed, region names matched, missing sales recalculated"], ["My part", "Annual sales by region"]] },
    { title: "Let's Travel Together", type: "Web", img: "images/travel-1.webp", more: ["images/travel-2.webp", "images/travel-3.webp"], text: "A travel website about Japan, with pages on Tokyo, places to explore and random facts.",
      facts: [["Made with", "Google Sites"], ["Shown", "Home, Explore Japan and Random Facts pages"]], link: ["Visit the website", "https://sites.google.com/view/lets-travel-together-/home"] },
    { title: "Genetic Variation, a STEM comic", type: "Comic", img: "images/comic-1.webp", more: [2, 3, 4, 5, 6, 7, 8, 9].map(n => `images/comic-${n}.webp`), text: "A nine-page comic in which a class works out why no two people are the same. Entered in the 2024 STEM comic competition at KMPh.",
      facts: [["Team", "High Five"], ["Length", "9 pages"]] }
  ]
};
