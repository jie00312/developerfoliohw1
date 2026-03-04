/* Change this file to get your personal Portfolio */

// To change portfolio colors globally go to the  _globalColor.scss file

import emoji from "react-easy-emoji";
import splashAnimation from "./assets/lottie/splashAnimation"; // Rename to your file name for custom animation

// Splash Screen

const splashScreen = {
  enabled: true, // set false to disable splash screen
  animation: splashAnimation,
  duration: 2000 // Set animation duration as per your animation
};

// Summary And Greeting Section

const illustration = {
  animated: true // Set to false to use static SVG
};

const greeting = {
  username: "Your Name",
  title: "您好，我是YU JIE CHEN",
  subTitle: emoji(
    "一位熱情的跨領域專業開發者 🚀，擁有多項專業技能，致力於打造優質的數位體驗與創新應用。"
  ),
  resumeLink: "", // Set to empty to hide the button
  displayGreeting: true // Set false to hide this section, defaults to true
};

// Social Media Links

const socialMediaLinks = {
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/",
  gmail: "your.email@gmail.com",
  gitlab: "",
  facebook: "",
  medium: "",
  stackoverflow: "",
  display: true // Set true to display this section, defaults to false
};

// Skills Section

const skillsSection = {
  title: "專業能力",
  subTitle: "掌握多元跨領域技術，致力於探索軟體開發的無限可能",
  skills: [
    emoji("⚡ 熟悉資訊科學基礎 (CS) 與程式邏輯架構"),
    emoji("⚡ 精通 C#, HTML, JavaScript 等現代網頁與軟體開發技術"),
    emoji("⚡ 具備 Photoshop, Premiere (Pr), 網頁設計 等數位媒體設計能力"),
    emoji("⚡ 熟悉人工智慧 (AI) 應用、資料庫設計 (SQL) 以及物聯網 (IoT) 架構")
  ],

  /* Make Sure to include correct Font Awesome Classname to view your icon
https://fontawesome.com/icons?d=gallery */

  softwareSkills: [
    {
      skillName: "CS (資訊工程)",
      fontAwesomeClassname: "fas fa-laptop-code"
    },
    {
      skillName: "C#",
      fontAwesomeClassname: "fas fa-code"
    },
    {
      skillName: "HTML",
      fontAwesomeClassname: "fab fa-html5"
    },
    {
      skillName: "Photoshop",
      fontAwesomeClassname: "fas fa-image"
    },
    {
      skillName: "JavaScript",
      fontAwesomeClassname: "fab fa-js"
    },
    {
      skillName: "Premiere (Pr)",
      fontAwesomeClassname: "fas fa-video"
    },
    {
      skillName: "AI (人工智慧)",
      fontAwesomeClassname: "fas fa-robot"
    },
    {
      skillName: "SQL",
      fontAwesomeClassname: "fas fa-database"
    },
    {
      skillName: "物聯網 (IoT)",
      fontAwesomeClassname: "fas fa-network-wired"
    },
    {
      skillName: "網頁設計",
      fontAwesomeClassname: "fas fa-paint-brush"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Education Section

const educationInfo = {
  display: true, // Set false to hide this section, defaults to true
  schools: [
    {
      schoolName: "您的畢業大學名稱",
      logo: require("./assets/images/stanfordLogo.png"),
      subHeader: "您的科系/學位名稱",
      duration: "畢業年份",
      desc: "參與的研究或主修領域概述。",
      descBullets: [
        "深入探討軟體工程與資訊科學",
        "完成多項專案開發並獲取優異成績"
      ]
    }
  ]
};

// Your top 3 proficient stacks/tech experience

const techStack = {
  viewSkillBars: true, //Set it to true to show Proficiency Section
  experience: [
    {
      Stack: "前端與設計 (Frontend/Design)", //Insert stack or technology you have experience in
      progressPercentage: "90%" //Insert relative proficiency in percentage
    },
    {
      Stack: "程式開發 (Programming)",
      progressPercentage: "85%"
    },
    {
      Stack: "多媒體處理 (Multimedia)",
      progressPercentage: "80%"
    }
  ],
  displayCodersrank: false // Set true to display codersrank badges section need to changes your username in src/containers/skillProgress/skillProgress.js:17:62, defaults to false
};

// Work experience section

const workExperiences = {
  display: true, //Set it to true to show workExperiences Section
  experience: [
    {
      role: "職位名稱 (例如：軟體工程師)",
      company: "公司名稱",
      companylogo: require("./assets/images/facebookLogo.png"),
      date: "入職日期 – 離職日期",
      desc: "工作內容簡介，涵蓋主要負責的專案與貢獻。",
      descBullets: [
        "使用多種技術堆疊開發並維護系統",
        "提升使用者體驗與介面設計品質"
      ]
    }
  ]
};

/* Your Open Source Section to View Your Github Pinned Projects
To know how to get github key look at readme.md */

const openSource = {
  showGithubProfile: "false", // Set true or false to show Contact profile using Github, defaults to true
  display: false // Set false to hide this section, defaults to true
};

// Some big projects you have worked on

const bigProjects = {
  title: "重點專案",
  subtitle: "我參與開發或主導的重要專案作品集",
  projects: [
    {
      image: require("./assets/images/nextuLogo.webp"),
      projectName: "專案名稱",
      projectDesc: "簡短描述此專案解決了什麼問題，使用哪些技術。",
      footerLink: [
        {
          name: "造訪網站",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Achievement Section
// Include certificates, talks etc

const achievementSection = {
  title: emoji("獎項與成就 🏆 "),
  subtitle:
    "在這裡展示我所獲得的相關認證、獎項與競賽經歷！",

  achievementsCards: [
    {
      title: "獎項名稱",
      subtitle:
        "獲得該獎項的原因或賽事簡介。",
      image: require("./assets/images/codeInLogo.webp"),
      imageAlt: "Certificate Logo",
      footerLink: [
        {
          name: "檢視證書",
          url: "#"
        }
      ]
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Blogs Section

const blogSection = {
  title: "技術文章",
  subtitle:
    "除了軟體開發與設計，我也喜歡透過文字分享所學知識。",
  displayMediumBlogs: "false", // Set true to display fetched medium blogs instead of hardcoded ones
  blogs: [
    {
      url: "#",
      title: "文章標題一",
      description:
        "這是一篇關於最新前端技術或者設計理念的簡短介紹文章。"
    }
  ],
  display: true // Set false to hide this section, defaults to true
};

// Talks Sections

const talkSection = {
  title: "演講與分享",
  subtitle: emoji(
    "我樂於分享我的跨領域知識與經驗 😅"
  ),

  talks: [
    {
      title: "演講主題名稱",
      subtitle: "某某活動的分享會",
      slides_url: "#",
      event_url: "#"
    }
  ],
  display: false // Set false to hide this section, defaults to true
};

// Podcast Section

const podcastSection = {
  title: emoji("Podcast 🎙️"),
  subtitle: "聽聽我談論科技與生活",

  // Please Provide with Your Podcast embeded Link
  podcast: [
    ""
  ],
  display: false // Set false to hide this section, defaults to true
};

// Resume Section
const resumeSection = {
  title: "個人履歷",
  subtitle: "歡迎下載我的詳細履歷",

  // Please Provide with Your Podcast embeded Link
  display: true // Set false to hide this section, defaults to true
};

const contactInfo = {
  title: emoji("聯絡我 ☎️"),
  subtitle:
    "有任何專案需求或是想交流討論，都歡迎隨時聯絡我！",
  number: "+886-900-000-000",
  email_address: "your.email@gmail.com"
};

// Twitter Section

const twitterDetails = {
  userName: "twitter", //Replace "twitter" with your twitter username without @
  display: false // Set true to display this section, defaults to false
};

const isHireable = true; // Set false if you are not looking for a job. Also isHireable will be display as Open for opportunities: Yes/No in the GitHub footer

export {
  illustration,
  greeting,
  socialMediaLinks,
  splashScreen,
  skillsSection,
  educationInfo,
  techStack,
  workExperiences,
  openSource,
  bigProjects,
  achievementSection,
  blogSection,
  talkSection,
  podcastSection,
  contactInfo,
  twitterDetails,
  isHireable,
  resumeSection
};
