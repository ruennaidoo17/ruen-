# ruen-
Ruen Naidoo SovTech Assesment


## Slow and Curious

An original 3D street drag racing game in one file, `index.html`. Open it in a browser with WebGL.
It needs internet access the first time to load three.js and fonts.

Two race styles, chosen under More:

- **Drag** (default): side camera, a clean lane each. Hold Space to rev and the car launches itself on green, then tap
  Space to shift when the lights go green. N fires the nitrous. On a phone, use the two round buttons.
- **Full controls**: steering wheel, pedal and stick shift, with traffic. W throttle, Space clutch and shift up, S shift
  down, A and D change lanes, L launch control, N lifts the nitrous cover and then fires it.

C changes the view, M mutes, Esc pauses.

Seven playable cars, each with its own interior (Sit inside, in the garage) and engine sound. The Supra and
Skyline GT-R reach 2,000 hp with every part fitted. Seven levels, three of them in Tokyo and open from the start.
The characters, rivals and liveries are original.

Touch controls appear on phones. Progress is saved in the browser's local storage.

### Store edition (in progress)

`store/` builds an app version from the same `index.html`, with original cars and names and no network use.
`cd store && npm install && npm test`, then `npm run sync` to update the iOS and Android projects. The name and app ID
are placeholders, the default Capacitor icon is still in place, and neither project has been compiled yet.
