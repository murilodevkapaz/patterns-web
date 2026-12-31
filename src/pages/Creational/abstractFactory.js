export const abstractFactory = {
  "creational/abstractFactory": {
    title: "Abstract Factory Pattern",
    description: "Learn how to implement the Abstract Factory Pattern in Java.",
    sections: [
      {
        heading: "Abstract Factory Pattern Overview",
        text: `The Abstract Factory Pattern is a creational design pattern that provides an interface for creating families of related or dependent objects without specifying their concrete classes.`,
      },
      {
        heading: "Usage",
        text: `The Abstract Factory Pattern is used when a system should be independent of how its products are created, composed, and represented. It is also useful when a system needs to be configured with one of multiple families of products.

When to use:
- When you need to create families of related objects without specifying their concrete classes.
- When you want to enforce consistency among products of the same family.
- When the system should be independent of how its products are created.
- When you want to provide a library of products and reveal only their interfaces.

        `,
      },
      {
        heading: "UML",
        image: "abstractFactory.png"
      },
      {
        heading: "Example Implementation",
        text: `Here is an example of how to implement the Abstract Factory Pattern in Java.`,
        code: `package com.designpatterns.creational.abstractfactory;

public class AbstractFactory {
    public static void main(String[] args) {
        Application app = new Application(new WindowsGUIFActory());
        app.getText().render();
        app.getButton().render();

        app = new Application(new LinuxGUIFActory());
        app.getText().render();
        app.getButton().render();
    }
}

// ---------------------------------------------
// Factory Methods
// ---------------------------------------------
interface Button {
    public void render();
}

interface Text {
    public void render();
}

class ButtonWindows implements Button {
    @Override
    public void render() {
        System.out.println("render windows button");
    }
}

class TextWindows implements Text {
    @Override
    public void render() {
        System.out.println("render windows text");
    }
}

class ButtonLinux implements Button {
    @Override
    public void render() {
        System.out.println("render linux button");
    }
}

class TextLinux implements Text {
    @Override
    public void render() {
        System.out.println("render linux text");
    }
}

interface GUIFactory {
    public Button renderButton();

    public Text renderText();
}

class WindowsGUIFActory implements GUIFactory {

    @Override
    public Button renderButton() {
        return new ButtonWindows();
    }

    @Override
    public Text renderText() {
        return new TextWindows();
    }

}

class LinuxGUIFActory implements GUIFactory {

    @Override
    public Button renderButton() {
        return new ButtonLinux();
    }

    @Override
    public Text renderText() {
        return new TextLinux();
    }

}

// ---------------------------------------------
// Abstract Factory
// ---------------------------------------------

class Application {
    private Button button;
    private Text text;

    public Application(GUIFactory factory) {
        this.button = factory.renderButton();
        this.text = factory.renderText();
    }

    public Button getButton() {
        return button;
    }

    public Text getText() {
        return text;
    }
}`,
      },
    ],
  },
};
