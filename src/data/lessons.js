
// Behavioral
import { command } from "../pages/Behaviorial/command.js"
import { iterator } from "../pages/Behaviorial/iterator.js"

// Creational
import { abstractMethod } from "../pages/Creational/abstractMethod.js"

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

export { lessonContent };
