# Phone app

What holds for a phone app beyond the core rules and the view types.

## The frame

- The app draws edge to edge and takes mode, light and reduced motion from its own settings. The system's dynamic
  colour stays off. [MOB-01]
- No stock controls of the platform: sebaro's parts replace them. [MOB-02]
- An app starts with its icon in the middle of the plain ground, then fades into the first view. [STR-01]
- „Hell oder Dunkel“ is a settings group with the rows „Wie das System“, „Hell“ and „Dunkel“, never a toggle in the top
  bar. Beside it stand „Licht am Hauptknopf“, „Bewegung immer reduzieren“ and the side of the main action. [K5, K6, K10]
- The settings have a group that says what the app does with data. [K13]
- The language is chosen in the system's settings for the app; a settings row leads there. [K21]

## Touch

- Haptics only under touch and only twice: a short light pulse when the main action succeeded, a stronger double pulse
  when a deletion was confirmed in a dialog. An instant result plays none. [MOB-03]
- A shake may trigger the main action only in addition to its key: switchable off. [MOB-10]

## Outside the app

- A notification's title is the thing in the words of the app's list, without the app's name; its text one calm
  sentence or none. At most two actions, each a verb or a time, never „OK“, „Später“ or a deletion. Private content (a
  thought, a health value) shows only its title. [MOB-09]
- A home-screen widget: [home-screen-widget](../parts/home-screen-widget.md). [MOB-11]

## Camera

- Only a page camera's preview and stills and the full-screen page view are dark; bars, errors, hints and keys
  follow the mode: [camera-and-photos](../parts/camera-and-photos.md). [MOB-12]
