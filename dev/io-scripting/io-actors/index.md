

# IO Actors

IO Actors are C++ created actors for handling specific types of actions. They are lightweight actors that are just a shell
to hold the SST_IO component, and are created to facilitate specific kinds of actions. \
Development Tools currently comes with a Transmitter IO Actor, but more are on the roadmap in the future

## Custom Logic Actors

Development Tools ships with a base class to derive from to create your own custom IO Actors. You can create your own either 
as a Blueprint actor, or as a C++ actor from `SST_IOActorBase`. This will allow users to create their own custom interaction logic
that can be sent through the ScriptingIO system. 

![io-actor-bp.png](../../../static/img/io-actor-bp.png)

:::info
`SST_IOActorBase` is an abstract class and cannot be placed itself. Use it to create your own scripting IO Actors
:::