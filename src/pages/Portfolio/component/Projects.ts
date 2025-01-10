import Portfolio_img0 from "../../../../public/imgs/project_0.jpg";
import Portfolio_img1 from "../../../../public/imgs/project_1.jpg";
import Portfolio_img2 from "../../../../public/imgs/project_2.jpg";
import Portfolio_img3 from "../../../../public/imgs/project_3.jpg";
import Portfolio_img4 from "../../../../public/imgs/project_4.jpg";
import Portfolio_img5 from "../../../../public/imgs/project_5.jpg";
import Portfolio_img6 from "../../../../public/imgs/project_6.jpg";

const data = [
  {
    id: 0,
    image: Portfolio_img1,
    name: "Music Blog",
    description:
      "Single Page Application (SPA) developed to create, edit and view posts with integration to Firebase and Firestore db. It includes an authentication context that provides information about the authenticated user to the application components. It stores user data, such as images, titles and content of Blog posts.",
    technologies: [
      "React",
      "React Router Dom",
      "Context API",
      "Typescript",
      "CSS Modules",
      "Firebase",
      "Firestore",
    ],
    linkDeploy: "https://musicblog-drab.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/musicblog",
  },
  {
    id: 1,
    image: Portfolio_img3,
    name: "Food-Express",
    description:
      "Food-Express is a food delivery app that offers a complete experience for both customers and restaurants. Inspired by the functionalities of iFood, the system includes a modern and intuitive user interface, a robust shopping cart system and secure authentication.",
    technologies: [
      "Next.14",
      "NextAuth.js",
      "Server Actions",
      "Typescript",
      "React.js",
      "Contex API",
      "TailwindCSS",
      "Shadcn/ui",
      "Prisma ORM",
      "PostgresSQL",
      "Husky",
    ],
    linkDeploy: "https://food-express-isarel-kildays-projects.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/FOOD-EXPRESS",
  },
  {
    id: 2,
    image: Portfolio_img2,
    name: "BarberBlend",
    description:
      "Online scheduling platform that simplifies the process of booking appointments at various barbershops. In this project, I implemented an intuitive and synchronized scheduling and cancellation functionality, allowing users to schedule and cancel services easily and efficiently.",
    technologies: [
      "Next.14",
      "Typescript",
      "Zod",
      "React.js",
      "React Hook Form",
      "TailwindCSS",
      "Shadcn/ui",
      "Prisma ORM",
      "PostgresSQL",
      "Date-fns",
    ],
    linkDeploy: "https://barberblend.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/BARBERBLEND",
  },
  {
    id: 6,
    image: Portfolio_img6,
    name: "KIMININU'S PIZZERIA",
    description:
      "Pizza delivery project developed as a freelancer, focused on facilitating pizza orders in the community. This system allows users to access the menu, customize their orders and send the information directly to the restaurant's WhatsApp to complete the order.",
    technologies: [
      "Next.js",
      "Typescript",
      "React",
      "React-Modal",
      "React Icons",
      "React-Parallax-mouse",
      "Contex API",
      "TailwindCSS",
      "Vercel",
    ],
    linkDeploy:
      "https://kimininus-pizza-delivery-git-main-isarel-kildays-projects.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/KIMININUS_PIZZA_DELIVERY",
  },
  {
    id: 3,
    image: Portfolio_img4,
    name: "Gabrielle Medeiros",
    description:
      "This is a freelance project developed for the Gabrielle Medeiros beauty salon. The goal of the project was to create a modern and functional landing page, highlighting the services offered by the salon, with a focus on the specialty of personalized straightening.",
    technologies: [
      "Next.14",
      "React",
      "Typescript",
      "Context API",
      "React Countup",
      "React Player",
      "React Responsive",
      "React Icons",
      "Framer Motion",
      "TailwindCSS",
      "Shadcn/ui",
    ],
    linkDeploy: "https://gabrielle-medeiros.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/GABRIELLE-MEDEIROS",
  },
  {
    id: 4,
    image: Portfolio_img5,
    name: "DEVTUBE PLAYLISTS",
    description:
      "A platform for displaying curated YouTube playlists. Using React and Zustand, I implemented a dynamic and intuitive interface, providing users with a fluid browsing experience. The videos are managed by a custom API that I created and stored in the JSONPlaceholder.",
    technologies: [
      "React",
      "Typescript",
      "Zustand",
      "React Player",
      "React Icons",
      "Radix-ui",
      "Axios",
      "TailwindCSS",
      "Vitest",
      "Vercel",
      "Husky",
      "Json",
    ],
    linkDeploy: "https://devetube-playlists.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/DEVTUBE-PLAYLISTS",
  },
  {
    id: 5,
    image: Portfolio_img0,
    name: "TECHNICAL TEST - TO DO LIST",
    description:
      "Technical test completed for a junior front-end developer position, a To-Do List Application developed using Next.js App Router and SCSS for styling, with responsive and mobile-friendly layout, in addition, when returning to the application, all task data and the user's name are persisted in LocalStorage, ensuring that the information is not lost when reloading the page.",
    technologies: [
      "Next.js",
      "App Router",
      "Typescript",
      "React",
      "React-Modal",
      "Javascript",
      "SCSS",
      "JSX",
      "Vercel",
    ],
    linkDeploy: "https://test-todo-list-ashy.vercel.app/",
    linkRepository: "https://github.com/Israelkilday/TEST",
  },
];

export default data;
