---
sidebar_position: 6
toc_max_heading_level: 4
---

# Debugging

The ScriptingIO system has a validation tool to assist with debugging, as well as a UE_LOG category (LOG_SST) to help filter out the
ScriptingIO system from other output logs. 

## Validator Tool
The Validation tool can be found by going to **Tools > Validate SST IO**.\
The tool will check and give back a report on issues found. A list of things the validation tool checks: 

### Per Class 
(once per Blueprint class, using the first placed instance it finds)

#### Native Target Events (IO_NativeTargetEvents):
- Error: no function by that name, which usually means it's missing `UFUNCTION()`. 
- Error: unsupported signature (an output, a Pass-by-Reference input, or a type the parameter bag can't hold).

#### IO_TargetEvents Entries:
- Error: an entry with no event selected. 
- Error: a reserved SST_IO_ name. 
- Warning: the same name as a native target event. 
- Warning: the same event listed twice. 
- Error: the event was renamed or deleted. 
- Error: unsupported signature.

#### IO_TriggerEvents Entries:
- Error: an entry with no name.
- Error: a reserved SST_IO_ name.
- Warning: the same name as a native trigger event.
- Warning: the same name listed twice.

#### Custom Events in the Blueprint:
- Error: a custom event named with the `SST_IO_` prefix.
- Info: a custom event missing from the target event dropdown because of its signature, unless it's already declared.

#### TriggerIOOutput Nodes in the Blueprint's Graphs:
- Info: the trigger pin is wired, so its value can't be checked.
- Error: it fires a reserved name.
- Error: the trigger pin is empty.
- Error: it fires a name the actor doesn't declare. This is only checked when the node fires the actor's own component.

### Per Component

- Warning: the target name override is on, but neither the instance nor the class has a tag.
- Info: no target name at all, so Broadcasts can't reach this actor (Messages still can).


### Per Output

- Error: no trigger event, or a trigger the actor doesn't declare.
- Error: no target event.

#### Target Resolution:
- Error: a Message with no target actor, or a Broadcast with no tag.
- Error: the target actor has no SST_IO component.
- Message target not found: Error (deleted) or Unverified, depending on loading (see below).

#### Broadcast Coverage:
- Broadcast tag with no matching actors: Warning or Unverified, depending on loading.
- Error: none of the matched actors declare the target event.
- Info: only some of them do (X of Y).
- Warning: Broadcast receivers declare the same event with different inputs. This is reported once per output, and parameters follow the first receiver's class.
- Warning: the parameter layout no longer matches the event's inputs, so the output needs a sync in the IO tool.

#### Target Coverage
- Error: a Message target that doesn't declare the target event.


#### Parameters 
(top level only; references inside arrays or structs aren't checked):

- Soft reference, package doesn't exist: Error.
- Soft reference, level is loaded but the actor isn't in it: Error (deleted) or Unverified, depending on loading.
- Soft reference into a level that isn't loaded: Unverified.
- Soft reference, asset package loaded but the asset isn't in it: Error.
- Hard reference that's empty: Warning.
- Hard reference to an actor: Info, suggesting a soft reference instead.

### The report

- Issues are sorted Error, then Warning, Unverified, Info.
- Each issue has a clickable actor link and the output index.
- A summary line gives counts, plus a note if the world isn't fully loaded.

:::info
Regarding Loaded components -
- It only checks actors that are loaded. It walks the actors in the editor world, so a component in an unloaded level or World Partition cell is never checked. Its outputs, class spec and Blueprint graph are all skipped, unless another loaded instance of the same class covers the class checks.
- It first decides whether the world is fully loaded. The answer is no if any streaming sublevel is unloaded, and always no for a World Partition map, because there's no cheap way to tell what's unloaded there. That one flag decides how severe each "not found" result is.
- It notes each unloaded sublevel. Every unloaded streaming level gets an Info line saying its components weren't checked. World Partition cells get no lines of their own, only the summary note.


| Case | World Fully Loaded | World Not Fully Loaded |
| -------- | -------- | -------- |
| Message target not found    | Error: "no longer exists, probably deleted"   | Unverified: in a level that isn't loaded     |
| Broadcast tag matches no one | Warning: "reaches nothing unless spawned at runtime"| Unverified: may be in a level that isn't loaded |
| Soft parameter: level loaded, actor missing| Error: deleted        | Unverified: may be in a level that isn't loaded|
|Soft parameter: level not loaded          | Cannot Occur       | Unverified |

:::

:::warning
- Unloaded Broadcast receivers don't count. A Broadcast that matches some loaded actors resolves normally, and the coverage count and differing-inputs check only include loaded receivers. Receivers in unloaded levels are skipped with no Unverified note.
- A wrong "unloaded" message: if one sublevel is unloaded and a Message target in the persistent level was deleted, it's still reported as "in a level that isn't loaded".
:::


## Console Commands
:::info
This section is still in development and is planned to be part of the ScriptingIO system before full release.
:::
These are planned debug features through console commands to assist with debugging while playing the game.

#### How to control it

- A debug interface that opens during play and holds every debug setting in one place.
- Console commands for each setting, so you can change things without opening the interface. The interface and commands always stay in sync.

#### Choosing what to debug

- An adjustable radius around the player. Only IO components inside it are shown, which keeps busy levels readable.
- Draw modes to show nothing, only incoming connections, only outgoing connections, or both.

#### What you'll see in the world

- Arrows between connected actors while the game runs, matching the editor's colors for Messages and Broadcasts.
- Disabled components shown in grey, so you can tell which actors are asleep at a glance.
- Outputs marked once they've used up their Fire Only N Times limit.
- A flash on an output's arrow at the moment it fires, so you can watch chains of events happen.
- Pending messages shown, both delayed ones and ones waiting for their target to load.
- Labels on the arrows naming each connection's trigger event and target event.

