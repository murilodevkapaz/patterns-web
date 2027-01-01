export const lazyInitialization = {
  "creational/lazyInitialization": {
    title: "Lazy Initialization Pattern (Non-GoF)",
    description: "Learn how to implement the Lazy Initialization Pattern in Java.",
    sections: [
      {
        heading: "Lazy Initialization Pattern Overview",
        text: `The Lazy Initialization Pattern is a creational design pattern that delays the creation of an object until it is needed, improving performance and resource utilization.`,
      },
      {
        heading: "Usage",
        text: `The Lazy Initialization Pattern is used when the initialization of an object is resource-intensive and should be deferred until it is actually needed.

Uses:
- When object creation is resource-intensive.
- When you want to delay initialization until it is actually needed.
- To improve performance and resource utilization.

Note: The Lazy Initialization Pattern should be used carefully in multi-threaded environments, as it may lead to race conditions if not properly synchronized.
Note2: this is not a GoF pattern, but rather a commonly used technique in software development.
        `,
      },
      {
        heading: "Example Implementation",
        text: `Here is an example of how to implement the Lazy Initialization Pattern in Java.`,
        code: `public class Database {


    private static Database instance;


    private Database() {
        System.out.println("Database created!");
    }


    public static Database getInstance() {
        if (instance == null) {
            instance = new Database();
        }

        return instance;
    }
}


public class Main {
    public static void main(String[] args) {

        System.out.println("Program started");

        Database db = Database.getInstance();

        System.out.println("Got database");
    }
}
`,
      },
    ],
  },
};
