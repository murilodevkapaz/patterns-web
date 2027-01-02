
// Behavioral
import { command } from "../pages/Behaviorial/command.js"
import { iterator } from "../pages/Behaviorial/iterator.js"

// Creational
import { abstractMethod } from "../pages/Creational/abstractMethod.js"
import { abstractFactory } from "../pages/Creational/abstractFactory.js"
import { lazyInitialization } from "../pages/Creational/LazyInitialization.js"

// Structural
import { composite } from "../pages/Structural/composite.js"
import { decorator } from "../pages/Structural/decorator.js"
import { dao } from "../pages/Structural/dao.js"

// Edit this file to add, remove, or reorganize menus and submenus.
// Each item with `children` becomes an expandable group in the sidebar.
export const navigation = [
  {
    title: "Behaviorial",
    children: [
      {
        title: "Command Pattern",
        path: "/behaviorial/command",
      },
      {
        title: "Iterator Pattern",
        path: "/behaviorial/iterator",
      },
    ],
  },
  {
    title: "Creational",
    children: [
      {
        title: "Abstract Method Pattern",
        path: "/creational/abstractMethod",
      },
      {
        title: "Abstract Factory Pattern",
        path: "/creational/abstractFactory",
      },
      {
        title: "Lazy Initialization Pattern (Non-GoF)",
        path: "/creational/lazyInitialization",
      },
    ],
  },
  {
    title: "Structural",
    children: [
      {
        title: "Composite Pattern",
        path: "/structural/composite",
      },
      {
        title: "Decorator Pattern",
        path: "/structural/decorator",
      },
      {
        title: "DAO Pattern (Non-GoF)",
        path: "/structural/dao",
      }
    ],
  }
];

// Example content. To create a lesson, add an entry with the same
// key used in the navigation path (without the leading slash).
const lessonContent = {};

// behavioral
Object.assign(lessonContent, command);
Object.assign(lessonContent, iterator);

// creational
Object.assign(lessonContent, abstractMethod);
Object.assign(lessonContent, abstractFactory);
Object.assign(lessonContent, lazyInitialization);

// structural
Object.assign(lessonContent, composite);
Object.assign(lessonContent, decorator);
Object.assign(lessonContent, dao);

export { lessonContent };
