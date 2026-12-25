---
sidebar_position: 4
---
    
import ImagePreview from '@site/src/components/ImagePreview';

# IO Subsystem

The ScriptingIO system utilizes a subsystem to handle communication between the different SST_IO components. When an output
is triggered the subsystem is notified, and it creates the `FSST_IO_Message` struct that is sent to the receiving SST_IO component. 

## Message Waitlist

The IO Subsystem is also how the Message Waitlist is handled. If a message has a `Delay` value set, while that delay is ticking
down it will be waiting on the Subsystem `IO_MessageWaitlist`. Once the delay reaches 0, it will be sent to the target actor if it is 
loaded. 

### Waitlist Timeout
If an actor is not loaded, the message will stay on the waitlist for the duration of its `Timeout`. The default global timeout
value is set in the `SoundStriderTools` category in project settings, with a default value of 60 seconds. If the target actor 
has still not loaded by the time the timeout has hit 0, the output message is dropped. This value can be overridden on an output
in the <ImagePreview src="/img/timeout-override.png">component's details panel</ImagePreview>. 
This option is not exposed in the editor tool itself. 
:::info
- If the target is unloaded when the output fires: the message goes on the waitlist straight away. The timeout starts counting at 
once, and the delay counts down at the same time. When the target loads, the message delivers as soon as any remaining delay runs 
out.

- If the target was loaded when fired, and the delay is counting: if the target unloads/is destroyed before the delay ends, the 
message is dropped with a "target was destroyed" warning. It doesn't go back on the waitlist.

- Broadcasts never wait. Unloaded receivers miss them, and so do receivers that haven't begun play

- The timeout override only exists for Message outputs, and is hidden on broadcasts.
:::

The Subsystem also has values in the project settings for the maximum amount of messages that can exist on the waitlist at one time,
as well as the amount of messages that can be triggered in a single recursive output chain. 
- **Max Waitlist Size** *(default 1024)*: The amount of messages that can be on the waitlist at a given moment. This includes messages that are ticking down delay, as well as messages waiting for their target to load. If the waitlist is full, new messages will be discarded.
- **Max Deliveries Per Chain** *(default 1024)*: the total number of messages one trigger can deliver, counting everything it sets off without a delay. Every output fired by that trigger shares this limit, and a Broadcast counts once per actor it reaches. Deliveries past the limit are dropped with a warning. This stops runaway Broadcasts and loops between actors from hanging the game.
- **Chain Depth** is fixed at 32 messages deep. An output with a delay starts a new chain, with a fresh depth and delivery count.
