export const composite = {
  "structural/composite": {
    title: "Composite Pattern",
    description: "Learn how to implement the Composite Pattern in Java.",
    sections: [
      {
        heading: "Composite Pattern Overview",
        text: `The Composite Pattern is a structural design pattern that allows you to compose objects into tree structures to represent part-whole hierarchies. It lets clients treat individual objects and compositions of objects uniformly.`,
      },
      {
        heading: "Usage",
        text: `The Composite Pattern is used when you want to represent part-whole hierarchies of objects. It allows clients to treat individual objects and compositions of objects uniformly.

When to use:
- When you have a tree structure of objects.
- When you want to treat individual objects and compositions uniformly.
- When you want to simplify client code that deals with complex hierarchies.
        `,
      },
      {
        heading: "Diagram",
        image: "composite.png"
      },
      {
        heading: "Example Implementation",
        text: `Here is an example of how to implement the Composite Pattern in Java.`,
        code: `
import java.util.ArrayList;
import java.util.List;

// ✅ 1️⃣ Component (Abstract Class)
abstract class FileSystemItem {


   protected String name;


   public FileSystemItem(String name) {
       this.name = name;
   }


   public abstract void showDetails();


   // Default implementations (optional)
   public void add(FileSystemItem item) {
       throw new UnsupportedOperationException();
   }


   public void remove(FileSystemItem item) {
       throw new UnsupportedOperationException();
   }


   public FileSystemItem getChild(int index) {
       throw new UnsupportedOperationException();
   }
}


// ✅ 2️⃣ Leaf (File)
class File extends FileSystemItem {


   public File(String name) {
       super(name);
   }


   @Override
   public void showDetails() {
       System.out.println("File: " + name);
   }
}

// ✅ 3️⃣ Composite (Directory)
class Directory extends FileSystemItem {


   private List<FileSystemItem> children = new ArrayList<>();


   public Directory(String name) {
       super(name);
   }


   @Override
   public void add(FileSystemItem item) {
       children.add(item);
   }


   @Override
   public void remove(FileSystemItem item) {
       children.remove(item);
   }


   @Override
   public FileSystemItem getChild(int index) {
       return children.get(index);
   }


   @Override
   public void showDetails() {
       System.out.println("Directory: " + name);
       for (FileSystemItem item : children) {
           item.showDetails(); // recursive call
       }
   }
}

// ✅ 4️⃣ Client Code
public class CompositeExample {


   public static void main(String[] args) {
       FileSystemItem file1 = new File("file1.txt");
       FileSystemItem file2 = new File("file2.txt");

       Directory folder1 = new Directory("Folder1");
       folder1.add(file1);
       folder1.add(file2);

       Directory root = new Directory("Root");
       root.add(folder1);
       root.add(new File("rootFile.txt"));

       root.showDetails();
   }
}
`,
      },
    ],
  },
};
