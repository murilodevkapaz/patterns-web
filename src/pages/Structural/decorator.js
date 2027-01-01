export const decorator = {
  "structural/decorator": {
    title: "Decorator Pattern",
    description: "Learn how to implement the Decorator Pattern in Java.",
    sections: [
      {
        heading: "Decorator Pattern Overview",
        text: `The Decorator Pattern is a structural design pattern that allows you to dynamically add behavior to objects without modifying their code. It lets you wrap objects with additional functionality at runtime.`,
      },
      {
        heading: "Usage",
        text: `The Decorator Pattern is used when you want to add responsibilities to objects dynamically. It allows behavior to be added to individual objects, either statically or dynamically, without affecting the behavior of other objects from the same class.

When to use:
- When you want to add responsibilities to objects dynamically and transparently.
- When subclassing would result in an explosion of classes.
- When you want to combine behaviors in a flexible and reusable way.
        `,
      },
      {
        heading: "Diagram",
        image: "decorator.png"
      },
      {
        heading: "Example Implementation",
        text: `Here is an example of how to implement the Decorator Pattern in Java.`,
        code: `// 1. Component
public interface Coffee {
    String description();
    double price();
}


// 2. ConcreteComponent
public class CoffeeSimples implements Coffee {

    @Override
    public String description() {
        return "simple coffee";
    }

    @Override
    public double price() {
        return 5.0;
    }
}


// 3. Decorator Base
// The decorator maintains a reference to another object of the same type.
public abstract class CoffeeDecorator implements Coffee {

    protected Coffee Coffee;

    public CoffeeDecorator(Coffee Coffee) {
        this.Coffee = Coffee;
    }
}


// 4. Concrete Decorators
// milk
public class MilkDecorator extends CoffeeDecorator {

    public MilkDecorator(Coffee Coffee) {
        super(Coffee);
    }

    @Override
    public String description() {
        return Coffee.description() + " + milk";
    }

    @Override
    public double price() {
        return Coffee.price() + 2.0;
    }
}


// chocolate
public class ChocolateDecorator extends CoffeeDecorator {

    public ChocolateDecorator(Coffee Coffee) {
        super(Coffee);
    }

    @Override
    public String description() {
        return Coffee.description() + " + chocolate";
    }

    @Override
    public double price() {
        return Coffee.price() + 3.0;
    }
}


// Usage
public class Main {

    public static void main(String[] args) {

        Coffee Coffee = new CoffeeSimples();

        Coffee = new MilkDecorator(Coffee);
        Coffee = new ChocolateDecorator(Coffee);

        System.out.println(Coffee.description());
        System.out.println(Coffee.price());
    }
}

/* 
 Result
    simple coffee + milk + chocolate
    10.0

 Because:
    5 + 2 + 3 = 10
*/
`,
      },
    ],
  },
};
