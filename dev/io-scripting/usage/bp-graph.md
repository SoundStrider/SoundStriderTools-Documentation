---
sidebar_position: 2
---

# Blueprint Graph

Utilizing SST_IO requires almost no extra effort from your Blueprint designs, it was created to be as smooth and seamless
as possible to incorporate into your workflow. 

As stated on the previous page, the main concept that SST_IO utilizes is `Trigger Events` that will cause the Output Messages
to fire, and the `Target Event` that is being triggered. `Target Events` are set from an array of compatible Custom Events for 
that Blueprint. The `Trigger Events` are user defined strings that are set to describe the action that the actor is executing. 
:::tip
Some examples of this for a Door actor could be: \
Trigger Events: `OnOpen`, `OnClose` \
Target Events: `OpenDoor`, `CloseDoor` 
:::

## Setting a Trigger Event

Once a `Trigger Event` has been created in the component's details panel, the next step is to hook it up to your Blueprint
logic using the function `TriggerIOOutput`. Wherever you want the Trigger to fire an output message in your BP logic is where 
you'll place the function. Have it pull off a reference to the actor component, and you'll be able to select any of your defined
trigger events from the drop-down list. 

:::info
If you're using a reference from an SST_IO component that is NOT owned by the graph you're setting the trigger on, the 
drop-down menu will not work. You'll need to type the exact string name of the Trigger Event on the connected IO component
:::

![door_blueprint_graph.png](../../../static/img/door-blueprint-graph.png)

![door-blueprint-graph-cropped.png](../../../static/img/door-blueprint-graph-cropped.png)

## Creating Your Target Events

Target Events are created in the Details window by creating one in the array and selecting the BP Custom Event that you
want to be available in the Editor Tool. The dropdown lists the Blueprint's custom events that IO can call: see the rules on the SST_IO Component page. \
Target Events can also be created in C++ by using the `RegisterTargetEvent(GET_FUNCTION_NAME_CHECKED(...), Description)` in
the class' constructor. 

:::info
The function must be registered as a `UFUNCTION` to be able to be seen through the reflection system. These functions won't
be listed in the Details array drop down, but they will appear as an option in the Editor Tool's Target Event field.

SST_IO Components also have built in events (`Enable` / `Disable`), which will be shown in the IO Editor. These built in events
mean that `SST_IO_` is a reserved prefix. The Validator Tool will inform you if it spots any uses of it that are not built-in 
IO Events. 
:::