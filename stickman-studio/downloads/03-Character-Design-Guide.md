# Nib: Character Design Guide

Nib is the reusable star of Stickman Studio. This guide keeps Nib looking the same in every video. It matches `04-Character-Template.json` and `05-Character-Reference.svg` exactly.

**In a hurry?** Copy the prompt in section 9, paste the JSON from section 10 under it, and send both to Claude.

## 1. Identity

| | |
| --- | --- |
| Name | Nib |
| Looks | Early twenties |
| Personality | Curious, impulsive, kind, easily startled, never embarrassed for long |
| Role | The viewer's stand-in. Whatever happens to "you" happens to Nib |
| Head | Large, round, cream. No nose |
| Clothing | Ribbed beanie, zip jacket, slim jeans, white low sneakers |
| Accessory | Teal scarf, wrapped once, with one loose tail |
| Signature | Yellow beanie, trailing scarf, big round head. You can recognise Nib from the outline alone |

## 2. Anatomy

One unit is 1/420 of Nib's standing height, from the soles to the top of the beanie. Zero is on the ground between the feet.

| Part | Units | Share of height |
| --- | --- | --- |
| Total height | 420 | 1.000 |
| Head width | 124 | 0.295 |
| Head height | 124 | 0.295 |
| Neck length | 10 | 0.024 |
| Shoulder width | 40 | 0.095 |
| Torso length | 112 | 0.267 |
| Torso width, top / middle / hem | 42 / 54 / 46 | 0.100 / 0.129 / 0.110 |
| Arm length (upper 56, forearm 50) | 106 | 0.252 |
| Leg length (thigh 68, shin 68, ankle 14) | 150 | 0.357 |
| Hand diameter | 25 | 0.060 |
| Foot length / height | 54 / 28 | 0.129 / 0.067 |

Arms narrow from 25 to 16 units at the wrist. Legs narrow from 28 to 18 at the ankle. The taper stops limbs looking like tubes.

## 3. Face

| Feature | Size and position |
| --- | --- |
| Eyes | 26 wide, 32 tall. Centres are 42 apart, 11 below the middle of the head |
| Pupils | 16 across, with one small highlight at the upper left |
| Brows | 24 wide, thick in the middle, 6 above the eye |
| Nose | None. Never add one |
| Mouth | 24 wide at rest, 27 below the eye line |
| Cheeks | Soft oval blush, 36 from centre, 21 below the eye line |
| Face outline | 8 units, heavier at the lower right |

When the head turns, the face slides around it like stickers on a ball. The far eye gets narrower.

### Expressions

| | Eyes | Pupils | Brows | Eyelids | Mouth |
| --- | --- | --- | --- | --- | --- |
| **Neutral** | 32 tall | 16 | Level | Slightly lowered | Small closed smile |
| **Happy** | 34 tall | 17 | Up 3 | Open | Open smile, 32 wide |
| **Shocked** | 44 tall, 34 wide | 11 | Up 6 | Open | Tall oval, 26 high |
| **Angry** | 30 tall | 14 | Down 5, inner ends drop 8 | One fifth closed | Gritted teeth, 40 wide |
| **Scared** | 40 tall | 10 | Up 5, inner ends rise 8 | Open | Wavy line, plus a sweat drop |
| **Laughing** | Closed arcs | Hidden | Up 5 | Squeezed shut | 40 wide, teeth and tongue |

## 4. Colours

| Part | Main | Shade | Highlight |
| --- | --- | --- | --- |
| Beanie | `#DFFF00` | `#A3BD00` | `#F3FF8A` |
| Jacket (main clothing) | `#FF5B3A` | `#C2322D` | `#FF9B78` |
| Jeans (secondary clothing) | `#3D55E6` | `#26348F` | `#7B8DFF` |
| Scarf | `#17BFAE` | `#0D7D7B` | `#74E8DC` |
| Shoes | `#FFFFFF` | `#C3C7DE` | none |
| Skin | `#FFF5E4` | `#DCC9C4` | none |

| Detail | Colour |
| --- | --- |
| Outline and pupils | `#15121C` |
| Eye whites | `#FFFFFF` |
| Blush | `#FF8D7A` |
| Mouth / tongue | `#6D1526` / `#FF7B86` |
| Contact shadow | `#07060C` at 42% and 22% |

These stay the same in every scene. To show night or sunset, change the background, not Nib.

## 5. Visual style

- **Outlines:** one dark colour, about twice as heavy at the lower right as at the upper left.
- **Shading:** two flat tones with a hard edge. Light always comes from the upper left.
- **Highlights:** one thin strip on the lit side of clothes. None on skin.
- **Ground shadow:** a dark oval inside a softer one. It shrinks and fades when Nib jumps.

Avoid thin even outlines, soft airbrushed shading, extra accessories, and light that changes direction.

## 6. How Nib moves

Prepare, move, settle. A small dip the other way comes first, then the action, then a short hold.

| Action | How it works |
| --- | --- |
| Stand | Slow breathing. Weight on both feet |
| Walk | 150 units per two steps. Each foot stays planted for 60% of the cycle. Arms swing opposite to the legs. Slight forward lean |
| Run | 260 units per two steps. Strong lean, bent elbows, high heels, and a moment with both feet off the ground |
| Jump | Crouch, stretch up with arms high, then land in a crouch and recover |
| Sit | Hips on the seat, knees bent forward, feet flat |
| Turn head | Eyes first, head about 0.12 seconds later, body last |
| Look around | Look, hold for half a second, look the other way. Blink during the turn |
| Surprise | Quick dip, small hop, hands up, eyes wide |
| Point | Arm nearly straight, slight lean towards the target |
| Hold something | The object is attached to the palm and moves with it |
| Emotion | Change the eyes first, then the brows and mouth, then the pose |

The scarf trails opposite to movement and arrives a little late. Nib blinks every 2.4 to 4.6 seconds.

## 7. Consistency rules

**Never change:** head shape, face placement, body proportions, clothing, colours, outline style, light direction, beanie, scarf, or the missing nose.

**Free to change:** pose, expression, head direction, size in the frame, and what Nib is holding.

**Quick check before publishing**

- [ ] Beanie, scarf and jacket are in every shot
- [ ] The head is about 30% of standing height
- [ ] There is no nose
- [ ] The dark side is on the right
- [ ] Hands and feet are attached and the feet touch the ground
- [ ] Colours match the table

## 8. Reference sheet

Open `05-Character-Reference.svg` in any browser. It shows front, three-quarter and side views, five action poses, a wave, all six expressions, the palette and the proportions. It is drawn by the same code that animates Nib.

## 9. Reusable prompt

```
Use my saved character, Nib, in this video. The JSON below is the final design.

Keep the head shape, face placement, proportions, clothing, colours, outlines and
light direction exactly as written. Nib has no nose and always wears the yellow
beanie, teal scarf and coral jacket. Only the pose, expression, head direction,
size in frame and held objects may change.

My story: [describe your idea]
Length: [30-40 / 60 / 90-120 seconds]
Shape: [9:16 / 16:9 / 1:1]
```

## 10. Character JSON

```json
{
  "specVersion": "1.0",
  "identity": {
    "name": "Nib",
    "ageAppearance": "early twenties",
    "personality": ["curious", "impulsive", "kind", "easily startled", "never stays embarrassed for long"],
    "role": "The viewer's stand-in. Whatever happens to 'you' in the story happens to Nib.",
    "signatureFeatures": ["electric yellow ribbed beanie", "teal scarf with one loose tail", "coral zip jacket", "large round cream head with no nose"]
  },
  "units": {
    "note": "1 unit = 1/420 of standing height, measured from the soles to the top of the beanie. The normalized value is units / 420.",
    "standingHeight": 420,
    "origin": "Ground level, centred between the feet. x grows right, y grows down, so the head has a negative y."
  },
  "proportions": {
    "headRadius": 62,
    "headCentreAboveHip": 184,
    "hipHeight": 150,
    "neckLength": 10,
    "torsoLength": 112,
    "torsoWidthTop": 42,
    "torsoWidthMiddle": 54,
    "torsoWidthHem": 46,
    "shoulderHalfWidth": 20,
    "shoulderAboveHip": 98,
    "upperArm": 56,
    "forearm": 50,
    "armWidth": [25, 20, 16],
    "hipHalfWidth": 12,
    "thigh": 68,
    "shin": 68,
    "legWidth": [28, 21, 18],
    "handRadius": 12.5,
    "footLength": 54,
    "footHeight": 28,
    "ankleHeight": 14
  },
  "face": {
    "eyeOffsetX": 21,
    "eyeLineBelowCentre": 11,
    "browAboveEye": 6,
    "mouthBelowEye": 27,
    "cheekOffsetX": 36,
    "cheekBelowEye": 21,
    "maxHeadYawDegrees": 44,
    "nose": "none"
  },
  "expressions": {
    "neutral":  { "eyeHeight": 16, "eyeWidth": 13, "pupil": 8,   "browLift": 0,  "browTilt": -1, "upperLid": 0.08, "squint": 0, "sweat": 0, "mouth": { "width": 12, "open": 0,  "curve": 3,  "round": 0, "teeth": 0,   "wave": 0 } },
    "happy":    { "eyeHeight": 17, "eyeWidth": 13, "pupil": 8.5, "browLift": 3,  "browTilt": -2, "upperLid": 0,    "squint": 0, "sweat": 0, "mouth": { "width": 16, "open": 13, "curve": 6,  "round": 0, "teeth": 0,   "wave": 0 } },
    "shocked":  { "eyeHeight": 22, "eyeWidth": 17, "pupil": 5.5, "browLift": 6,  "browTilt": -3, "upperLid": 0,    "squint": 0, "sweat": 0, "mouth": { "width": 10, "open": 26, "curve": 0,  "round": 1, "teeth": 0,   "wave": 0 } },
    "angry":    { "eyeHeight": 15, "eyeWidth": 13, "pupil": 7,   "browLift": -5, "browTilt": 8,  "upperLid": 0.2,  "squint": 0, "sweat": 0, "mouth": { "width": 20, "open": 14, "curve": -4, "round": 0, "teeth": 1,   "wave": 0 } },
    "scared":   { "eyeHeight": 20, "eyeWidth": 15, "pupil": 5,   "browLift": 5,  "browTilt": -8, "upperLid": 0,    "squint": 0, "sweat": 1, "mouth": { "width": 16, "open": 0,  "curve": -2, "round": 0, "teeth": 0,   "wave": 1 } },
    "laughing": { "eyeHeight": 16, "eyeWidth": 13, "pupil": 8,   "browLift": 5,  "browTilt": -3, "upperLid": 0,    "squint": 1, "sweat": 0, "mouth": { "width": 20, "open": 21, "curve": 7,  "round": 0, "teeth": 0.6, "wave": 0 } }
  },
  "clothing": {
    "hat": "Ribbed beanie, folded cuff, five visible ribs",
    "scarf": "Wrapped once, single tail that trails opposite to movement",
    "top": "Zip jacket with two pocket creases and a darker hem band",
    "legs": "Slim jeans, no details",
    "shoes": "Low white sneakers, two lace marks"
  },
  "colors": {
    "beanie": "#DFFF00", "beanieShade": "#A3BD00", "beanieLight": "#F3FF8A",
    "jacket": "#FF5B3A", "jacketShade": "#C2322D", "jacketLight": "#FF9B78",
    "scarf": "#17BFAE", "scarfShade": "#0D7D7B", "scarfLight": "#74E8DC",
    "jeans": "#3D55E6", "jeansShade": "#26348F", "jeansLight": "#7B8DFF",
    "shoe": "#FFFFFF", "shoeShade": "#C3C7DE",
    "skin": "#FFF5E4", "skinShade": "#DCC9C4", "blush": "#FF8D7A",
    "outline": "#15121C",
    "eyeWhite": "#FFFFFF", "pupil": "#15121C", "eyeHighlight": "#FFFFFF",
    "mouth": "#6D1526", "tongue": "#FF7B86", "teeth": "#FFFFFF",
    "sweat": "#7FE3FF"
  },
  "outline": {
    "headWeight": 8,
    "clothingWeight": 7,
    "limbWeight": 4.8,
    "faceWeight": 4,
    "rule": "The line is about twice as heavy on the shadow side (lower right) as on the lit side."
  },
  "lighting": {
    "keyLight": "upper left",
    "shading": "Two tones with a hard edge. The shade tone covers the lower-right side of each form.",
    "highlight": "One narrow strip on the lit side of clothing. None on skin.",
    "contactShadow": { "color": "#07060C", "innerOpacity": 0.42, "outerOpacity": 0.22, "rule": "Always on the ground under the feet. It shrinks and fades as the character leaves the ground." }
  },
  "animation": {
    "walkStride": 150,
    "runStride": 260,
    "blinkEverySeconds": [2.4, 4.6],
    "blinkSeconds": 0.16,
    "eyeLeadSeconds": 0.12,
    "anticipationSeconds": 0.15,
    "settleSeconds": 0.25,
    "easing": "Ease in and out by default. Overshoot slightly on reactions. Linear only for a steady walk or run."
  },
  "consistency": {
    "locked": ["proportions", "face", "clothing", "colors", "outline", "lighting"],
    "mayChange": ["pose", "expression", "head direction", "size in frame", "props held"]
  }
}
```

---

Stickman Studio by [Nishtek](https://nishtek.in). Vibecoded by [@nishkambhatia](https://www.instagram.com/nishkambhatia/).
