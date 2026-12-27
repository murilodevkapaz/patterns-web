export const command = {
  "behaviorial/command": {
    title: "Command Pattern",
    description: "Learn how to implement the Command Pattern in Java.",
    sections: [
      {
        heading: "Command Pattern Overview",
        text: `The Command Pattern is a behavioral design pattern that turns a request into a stand-alone object containing all information about the request.

In simple terms, it allows you to decouple the sender of a request from its receiver, enabling flexible command execution, queuing, and logging.`,
        image: "command.png",
      },
      {
        heading: "Command Pattern Structure",
        text: `The Command Pattern typically involves the following components:

Client → Invoker → Command Interface → ConcreteCommand → Receiver`,
      },

      {
        heading: "Use Cases",
        text: `List of uses:
- Encapsulating requests as objects
- Queuing requests
- Logging requests
- Supporting undo and redo operations
- Delaying or scheduling operations
- Building extensible menu, button, and remote-control actions
- Implementing command history and transaction management
        `,
      },
      {
        heading: "Implementation Steps",
        text: `To implement the Command Pattern, follow these steps:
1. Define a command interface with execute and undo methods.
2. Create concrete command classes that implement the command interface.
3. Implement a receiver class that performs the actual operations.
4. Create an invoker class that stores and executes commands.
5. Use the invoker to execute commands and manage undo/redo operations.`,
      },
      {
        heading: "Interface Definition",
        code: `
package com.designpatterns.behavorial.command;

public interface ICommand {
    void execute();
    void undo();
}`,
      },
      {
        heading: "Concrete Command Implementation",
        code: `
package com.designpatterns.behavorial.command.concretes;

import com.designpatterns.behavorial.command.ICommand;
import com.designpatterns.behavorial.command.receivers.Fan;

public class FanStartCommand implements ICommand {
    private Fan fan;

    public FanStartCommand(Fan fan) {
        this.fan = fan;
    }

    @Override
    public void execute() {
        fan.start();
    }

    @Override
    public void undo() {
        fan.stop();
    }
}
    
package com.designpatterns.behavorial.command.concretes;

import com.designpatterns.behavorial.command.ICommand;
import com.designpatterns.behavorial.command.receivers.Fan;

public class FanStopCommand implements ICommand {
    private Fan fan;

    public FanStopCommand(Fan fan) {
        this.fan = fan;
    }

    @Override
    public void execute() {
        fan.stop();
    }

    @Override
    public void undo() {
        fan.start();
    }
}

package com.designpatterns.behavorial.command.concretes;

import com.designpatterns.behavorial.command.ICommand;
import com.designpatterns.behavorial.command.receivers.Light;

public class LightOffCommand implements ICommand {
    private Light light;

    public LightOffCommand(Light light) {
        this.light = light;
    }

    @Override
    public void execute() {
        light.turnOff();
    }

    @Override
    public void undo() {
        light.turnOn();
    }
}

package com.designpatterns.behavorial.command.concretes;

import com.designpatterns.behavorial.command.ICommand;
import com.designpatterns.behavorial.command.receivers.Light;

public class LightOnCommand implements ICommand {
    private Light light;

    public LightOnCommand(Light light) {
        this.light = light;
    }

    @Override
    public void execute() {
        light.turnOn();
    }

    @Override
    public void undo() {
        light.turnOff();
    }
}

package com.designpatterns.behavorial.command.concretes;

import com.designpatterns.behavorial.command.ICommand;

public class NoCommand implements ICommand {

    @Override
    public void execute() {
        System.out.println("No command assigned.");
    }

    @Override
    public void undo() {
        System.out.println("Nothing to undo.");
    }
}        
        `,
      },
      {
        heading: "Invoker Implementation",
        code: `
package com.designpatterns.behavorial.command.invoker;

import java.util.Stack;

import com.designpatterns.behavorial.command.ICommand;
import com.designpatterns.behavorial.command.concretes.NoCommand;

public class RemoteControl {
    private ICommand[] onButtons;
    private ICommand[] offButtons;
    private Stack<ICommand> commandHistory; // for undo support

    public RemoteControl(int slots) {
        onButtons  = new ICommand[slots];
        offButtons = new ICommand[slots];
        commandHistory = new Stack<>();

        // Initialize all slots with NoCommand
        for (int i = 0; i < slots; i++) {
            onButtons[i]  = new NoCommand();
            offButtons[i] = new NoCommand();
        }
    }

    public void setCommand(int slot, ICommand onCommand, ICommand offCommand) {
        onButtons[slot]  = onCommand;
        offButtons[slot] = offCommand;
    }

    public void pressOnButton(int slot) {
        System.out.println("[ON Button " + slot + " pressed]");
        onButtons[slot].execute();
        commandHistory.push(onButtons[slot]);
    }

    public void pressOffButton(int slot) {
        System.out.println("[OFF Button " + slot + " pressed]");
        offButtons[slot].execute();
        commandHistory.push(offButtons[slot]);
    }

    public void pressUndoButton() {
        if (!commandHistory.isEmpty()) {
            System.out.println("[UNDO Button pressed]");
            ICommand lastCommand = commandHistory.pop();
            lastCommand.undo();
        } else {
            System.out.println("Nothing to undo.");
        }
    }
}
        `,
      },
      {
        heading: "Receiver Implementation",
        code: `
package com.designpatterns.behavorial.command.receivers;

public class Fan {
    private String location;

    public Fan(String location) {
        this.location = location;
    }

    public void start() {
        System.out.println(location + " fan is STARTED");
    }

    public void stop() {
        System.out.println(location + " fan is STOPPED");
    }
}

package com.designpatterns.behavorial.command.receivers;

public class Light {
    private String location;

    public Light(String location) {
        this.location = location;
    }

    public void turnOn() {
        System.out.println(location + " light is ON");
    }

    public void turnOff() {
        System.out.println(location + " light is OFF");
    }
}
        `,
      },
      {
        heading: "Client Implementation",
        code: `
package com.designpatterns.behavorial.command;

import com.designpatterns.behavorial.command.concretes.FanStartCommand;
import com.designpatterns.behavorial.command.concretes.FanStopCommand;
import com.designpatterns.behavorial.command.concretes.LightOffCommand;
import com.designpatterns.behavorial.command.concretes.LightOnCommand;
import com.designpatterns.behavorial.command.invoker.RemoteControl;
import com.designpatterns.behavorial.command.receivers.Fan;
import com.designpatterns.behavorial.command.receivers.Light;

public class Command {
    public static void main(String[] args) {

        // Create Receivers
        Light livingRoomLight = new Light("Living Room");
        Light kitchenLight = new Light("Kitchen");
        Fan bedroomFan = new Fan("Bedroom");

        // Create Commands
        ICommand livingRoomLightOn = new LightOnCommand(livingRoomLight);
        ICommand livingRoomLightOff = new LightOffCommand(livingRoomLight);

        ICommand kitchenLightOn = new LightOnCommand(kitchenLight);
        ICommand kitchenLightOff = new LightOffCommand(kitchenLight);

        ICommand bedroomFanStart = new FanStartCommand(bedroomFan);
        ICommand bedroomFanStop = new FanStopCommand(bedroomFan);

        // Create Invoker (3 slots)
        RemoteControl remote = new RemoteControl(3);

        // Assign Commands to slots
        remote.setCommand(0, livingRoomLightOn, livingRoomLightOff);
        remote.setCommand(1, kitchenLightOn, kitchenLightOff);
        remote.setCommand(2, bedroomFanStart, bedroomFanStop);

        // Use the Remote
        remote.pressOnButton(0); // Turn on living room light
        remote.pressOnButton(1); // Turn on kitchen light
        remote.pressOnButton(2); // Start bedroom fan

        System.out.println("---");

        remote.pressOffButton(2); // Stop bedroom fan
        remote.pressUndoButton(); // Undo → Start fan again

        System.out.println("---");

        remote.pressOffButton(0); // Turn off living room light
        remote.pressUndoButton(); // Undo → Turn on living room light again
    }
}

    `,
      },
    ],
  },
};
