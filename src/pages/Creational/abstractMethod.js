export const abstractMethod = {
  "creational/abstractMethod": {
    title: "Abstract Method Pattern",
    description: "Learn how to implement the Abstract Method Pattern in Java.",
    sections: [
      {
        heading: "Abstract Method Pattern Overview",
        text: `The Abstract Method Pattern is a creational design pattern that provides an interface for creating families of related or dependent objects without specifying their concrete classes.`,
      },
      {
        heading: "Usage",
        text: `The Abstract Method Pattern is used when a system should be independent of how its products are created, composed, and represented. It is also useful when a system needs to be configured with one of multiple families of products.

Uses:
- Decouple code that creates objects from their concrete classes.
- Support multiple families or variants of related objects.
- Centralize object creation and provide consistent behavior.
- Add new product types without changing existing client code.
        `,
      },
      {
        heading: "UML",
        image: "abstractMethod.png"
      },
      {
        heading: "Example Implementation",
        text: `Here is an example of how to implement the Abstract Method Pattern in Java.`,
        code: `package com.designpatterns.creational.factorymethod;

public class AbstractMethod {
    public static void main(String[] args) {
        NotificationFactory notificationFactory;

        notificationFactory = new SmsFactory();
        notificationFactory.notifyUser();

        notificationFactory = new EmailFactory();
        notificationFactory.notifyUser();

    }

}

interface Notification {
    public void send();
}

class SmsNotification implements Notification {
    @Override
    public void send() {
        System.out.println("send SMS");
    }
}

class EmailNotification implements Notification {
    @Override
    public void send() {
        System.out.println("send email");
    }
}

abstract class NotificationFactory {
    public abstract Notification createNotification();

    public void notifyUser() {
        createNotification().send();
    }
}

class SmsFactory extends NotificationFactory {
    @Override
    public Notification createNotification() {
        return new SmsNotification();
    }
}

class EmailFactory extends NotificationFactory {

    @Override
    public Notification createNotification() {
        return new EmailNotification();
    }
}

                `,
      },
    ],
  },
};
