---
sidebar_position: 2
---

# Installation
This plugin is currently available for Unreal Engine 5.5 and up. The ScriptingIO system utilizes Property
Bags, which were a standalone plugin before UE5.5. 


## Installing From Github
This plugin is available for free, for **Non-Commercial** use projects, under the PolyForm Noncommercial License 1.0.0 .
If you're looking to use this plugin for a commercially available project, you will need a commercial license. 
:::info
The plugin will be available for sale on the FAB. Commerical license keys will be available for sale at a future date.
:::

1. ### Download the Plugin
   Go to the [GitHub Repository](https://github.com/SoundStrider/SoundStriderTools-Dev-) and download the latest version of Development Tools.

2. ### Install the Plugin
   In your project's root level folder, navigate to the `Plugins` folder (if no `Plugins` folder exists create one). Copy the extracted files into the `Plugins` folder. 

3. ### Build the Plugin
   Right-click the `.uproject` and hit **Generate Visual Studio project files** then open the generated `.sln` file and build the project from there. 
   
   If your project was created as a Blueprints only project, it will need to be converted to a C++ project and built. This can be done by creating a new C++ class
   from the **Tools** panel, and building through Visual Studios.

## Installing From FAB Marketplace
If you have purchased the plugin through the FAB, you'll be able to install SoundStriderTools Development directly through 
the Epic Games Launcher. 
:::info
This product will be available on FAB once beta tests have been completed, for a per-seat license.
:::

1. ### Find the plugin in your library
   Open the **Epic Games Launcher**, go to your **Fab Library** and search for the plugin.

2. ### Install the plugin
   Press the **Install To Engine** button, and select the engine version.