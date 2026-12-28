export const iterator = {
  "behaviorial/iterator": {
    title: "Iterator Pattern",
    description: "Learn how to implement the Iterator Pattern in Java.",
    sections: [
      {
        heading: "Iterator Pattern Overview",
        text: `The Iterator Pattern is a behavioral design pattern that provides a way to access the elements of a collection sequentially without exposing its underlying representation. In simple terms, an iterator lets client code traverse a collection without needing to know whether the data is stored in an array, a list, or another structure.`,
      },
      {
        heading: "Iterator Pattern Structure",
        text: `The pattern typically involves these components: Client → Iterator → ConcreteIterator → Aggregate → ConcreteAggregate The aggregate creates an iterator. The client uses the iterator to visit elements one at a time.`,
      },
      {
        heading: "UML",
        image: "iterator.png",
      },
      {
        heading: "Use Cases",
        text: `Common uses include: 
        - Traversing a collection without exposing its internal structure 
        - Providing multiple ways to traverse the same collection 
        - Separating traversal logic from collection logic 
        - Supporting a consistent way to visit elements in different collections`,
      },
      {
        heading: "Implementation Steps",
        text: `To implement the Iterator Pattern: 1. Define an iterator interface with methods such as hasNext and next. 2. Define an aggregate interface that creates an iterator. 3. Implement the collection that stores the elements. 4. Implement a concrete iterator that tracks the current position. 5. Let the client traverse the collection through the iterator.`,
      },
      {
        heading: "Iterator Interface",
        code: `package com.designpatterns.behavioral.iterator;

public interface Iterator<T> {
  boolean hasNext();
  T next();
}`,
      },
      {
        heading: "Aggregate Interface",
        code: `package com.designpatterns.behavioral.iterator;

public interface Aggregate<T> {
  Iterator<T> createIterator();
}`,
      },
      {
        heading: "Concrete Iterator",
        code: `package com.designpatterns.behavioral.iterator;

import java.util.NoSuchElementException;

public class BookIterator implements Iterator<String> {
  private final String[] books;
  private int position = 0;

  public BookIterator(String[] books) {
    this.books = books;
  }

  @Override
  public boolean hasNext() {
    return position < books.length;
  }

  @Override
  public String next() {
    if (!hasNext()) {
      throw new NoSuchElementException("No more books.");
    }

    return books[position++];
  }
}`,
      },
      {
        heading: "Concrete Aggregate",
        code: `package com.designpatterns.behavioral.iterator;

public class BookCollection implements Aggregate<String> {
  private final String[] books;

  public BookCollection(String[] books) {
    this.books = books;
  }

  @Override
  public Iterator<String> createIterator() {
    return new BookIterator(books);
  }
}`,
      },
      {
        heading: "Client Implementation",
        code: `package com.designpatterns.behavioral.iterator;

public class IteratorPatternDemo {
  public static void main(String[] args) {
    String[] books = { "Clean Code", "Effective Java", "Design Patterns" };

    Aggregate<String> collection = new BookCollection(books);
    Iterator<String> iterator = collection.createIterator();

    while (iterator.hasNext()) {
      System.out.println(iterator.next());
    }
  }
}`,
      },
    ],
  },
};
