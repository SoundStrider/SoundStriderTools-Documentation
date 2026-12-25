

# Transmitter

The transmitter is an actor designed to forward outputs between different actors. You can use it to have a singular output
trigger multiple different outputs being sent to lots of different actors. 
:::tip
Say you have a boss that when it dies, it will trigger a bunch of logic to fire. Instead of scripting all of that off of the boss
while it's still in development, you can have an output from the boss that fires on death and action a *Boss Death Transmitter*. 
That Transmitter then has all the boss death flow logic scripted off of the transmitter. 
:::