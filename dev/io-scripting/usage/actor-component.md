---
sidebar_position: 1
---

# SST_IO Component

The SST_IO Actor Component is the primary facilitator of the IO System. It is where the events are added to the system, 
tooltips are written, and the target name is defined. To begin, simply add the SST_IO Actor Component to the Blueprint 
Actor you wish to use. 

// INSERT PICTURE OF SST_IO AND THE DETAILS WINDOW 

There are three parts of the Actor Component that will be the main areas you will interface with. These are the:
- `TargetName` 
- `TriggerEvent`
- `TargetEvent`


## Target Name

An Actor's `TargetName` is a GameplayTag that is created by the user to give a name to a class of Actor. The prefix `SST_IO` is 
built into the plugin, so it’s always there and can’t be renamed or deleted. Tags you create (e.g. SST_IO.Door) are saved to 
`Config/DefaultGameplayTags.ini` by default. You can save them elsewhere, but every target name must start with `SST_IO.` or 
the editor tool will be unable to find them. \
Target Names can also have overrides on a per-actor or per-class basis to allow for more granular selection. 


## Trigger Event

Trigger Events are what allows an Input to be called from wherever the function is placed in scripting. A `TriggerEvent` is created by going to the SST_IO Component in the Actor BP and going to the `TriggerEvent`
section. There you can add to the Array of `IO Trigger Events` with whatever you want them to be defined as. This array is also where you can define a tooltip for the event.
From there, wherever you want to call in your BP scripting the trigger (my suggestion is at the very front or very end of the function/event) you'll call `Trigger IO Output`
pulling off the SST_IO component. That function will provide you a drop-down list of all the defined `TriggerEvents`.


## Target Event

Target Events are defined in a very similar way to `TriggerEvents`. In the `IO Target Events` array, you'll add a new item to that 
array. The item in the array will have 2 fields to fill. The same Tooltip field as the `TriggerEvent`, but instead of a user defined
string, the IO Details panel will have a dropdown list of all Custom Events that Actor holds. You will be able to pick from them 
instead of needing a user string value. Target Events will then grab all the inputs the Custom Event uses, and allow them to be set 
as parameters in the IO Editor Tool.

:::info
Target Events that use inputs that are Pass-by-Reference will not be valid as a `TargetEvent`, or if they use inputs that the tool does not support such as delegates or interfaces.

Target Events do work with Arrays, Sets, and Maps(as of UE 5.8) as inputs.

Blueprint functions, overrides like BeginPlay, event dispatchers and timeline functions are excluded from being valid 
`TargetEvents`, but events inherited from a parent are valid `TargetEvents`

:::