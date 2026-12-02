# Darta models: one haircut each, for clothes and hair products

Source: Manuel's voice note to Darta, WhatsApp, 2026-12-01 16:50 (0:39), transcribed locally with Whisper large-v3:

> Middle part, vabbè non ci metti niente sulla pettinatura perché deve ancora arrivare, poi ci metti uno con i capelli ricci effetto bagnato e ci metti il curl, un altro invece con i capelli mossi, tipo come dicevamo Mattia, quindi non proprio riccio, mosso, effetto naturale e ci metti la crema ricci, un altro invece ci metti, quando c'è un outfit un po' più aggressivo, un po' più ignorante, il side part, quello con la riga, capello corto [...] Quindi ci metti cera opaca e la lacca.

Done means: four new models, each with a clearly different haircut and face, each with a face portrait and a character sheet that shows the hair from the front and in profile, styled in Darta clothes. Must not break: the existing fade model (jacket set) stays model 0; haircuts must not look alike; one man per sheet; no product packaging invented (the products are added later from real photos).

| # | Haircut | Product it will promote | Outfit on the sheet |
|---|---|---|---|
| 0 | textured crop, mid skin fade (done, jacket set) | none named | coach jacket |
| 1 | middle part, curtains | none yet (product still to arrive) | white MÀS AMOR tee |
| 2 | curly, wet look | curl product | black VIVE FELIZ tee |
| 3 | wavy, natural, not curly ("like Mattia") | curl cream (crema ricci) | plain white heavyweight tee |
| 4 | short side part with a shaved line, aggressive outfit | matte wax + hairspray | black coach jacket |

## Price (2026-12-01, from today's transactions)
Per model: 2 face options on Soul 2 (2 x 0.12) + 1 character sheet on Nano Banana Pro 2K (2) = 2.24.
Four models: 8.96. Allowance: one sheet retake, 2. Ceiling 10.96.

## Face prompts (Soul 2, character-sheet preset template, 3:4)
F1: front-view shot, face close up of a handsome 23 years old Northern Italian, with model facial features, fair olive skin, hazel eyes, clean-shaven, natural skin texture, and medium-length straight dark brown hair parted exactly in the middle, falling in two soft curtains to the cheekbones, ears half covered, soft natural finish with no product. Calm, self-assured expression, simple crew neckline. Head-and-shoulders, whole head and hair visible, seamless bright white studio backdrop, soft even light, neutral colour, true-to-life realism, gaze locked on the lens.

F2: front-view shot, face close up of a handsome 22 years old Italian with Mediterranean features, light brown skin, dark brown eyes, light stubble, natural skin texture, and dense dark curls on top with a wet-look finish, glossy defined ringlets falling onto the forehead, short low-tapered sides. Calm, self-assured expression, simple crew neckline. Head-and-shoulders, whole head and hair visible, seamless bright white studio backdrop, soft even light, neutral colour, true-to-life realism, gaze locked on the lens.

F3: front-view shot, face close up of a handsome 25 years old Southern Italian, olive skin, green-brown eyes, short neat beard, natural skin texture, and medium-length chestnut-brown hair in loose natural waves, soft and airy with a matte touchable finish, wavy rather than curly, pushed back loosely with a few strands at the temple. Calm, self-assured expression, simple crew neckline. Head-and-shoulders, whole head and hair visible, seamless bright white studio backdrop, soft even light, neutral colour, true-to-life realism, gaze locked on the lens.

F4: front-view shot, face close up of a handsome 27 years old Italian with a strong jaw and defined cheekbones, olive skin, dark eyes, heavy stubble, natural skin texture, and short black hair with a hard side part, a thin shaved line on the left, the top combed sideways with a matte firm hold, short tight faded sides. Confident, slightly stern expression, simple crew neckline. Head-and-shoulders, whole head and hair visible, seamless bright white studio backdrop, soft even light, neutral colour, true-to-life realism, gaze locked on the lens.

## Sheet prompt (Nano Banana Pro 2K, 16:9), refs: chosen face, outfit packshot(s)
Image 1 is the single source of truth for this man's face and haircut. Image 2 (and 3) is the single source of truth for his top. Horizontal three-panel photographic character sheet on a plain light-grey studio backdrop with thin white vertical separators, soft even diffused front light, the same in all panels, natural skin texture with visible pores, subtle grain. [HAIR LINE per model, as in the face prompt]. He wears [TOP] with relaxed straight black cotton trousers and clean white leather low-top sneakers. Left panel: full length from head to sneakers, front, relaxed neutral stance, arms loose. Centre panel: head-and-shoulders in exact side profile, showing the shape, texture and finish of the haircut [and the part line]. Right panel: large head-and-shoulders portrait, front, whole head inside the frame with space above it, calm, eyes to the camera. Same man, same haircut and same outfit in all three panels. Horizontal 16:9.

Model 4's sheet adds: "standing with a harder, confident stance, chin slightly raised", and uses the coach jacket packshots front and back as images 2 and 3.

## Run log (approved "Yes, run all four", 2026-12-01: 8.96, ceiling 10.96)
Faces, Soul 2 2K, 8 x 0.12 = 0.96 (transactions 19:29 UTC). Contact sheet: faces-contact.jpg.
| File in out/ | Job | Verdict |
|---|---|---|
| m1-face-a.png | b6b5e7f1-a188-48d4-b492-6a11dac41d40 | Not used: hair falls to the jaw, stiff. |
| m1-face-b.png (chosen) | 2f28ccf0-1dc7-41d7-82f5-63ce6fd08ce8 | Face right; hair longer than the brief (jaw, not cheekbones). The sheet prompt takes only the face and describes the cut. |
| m2-face-a.png (chosen) | 89a3dc10-ceef-4ced-9020-e37fef257e3d | PASS: wet-look curls, mid fade, clean barber cut. |
| m2-face-b.png | 515f653d-8492-405e-9381-778868f571fb | Not used: mullet-like back. |
| m3-face-a.png (chosen) | 151c20da-3427-46fb-989d-5e43369d0db2 | PASS: loose natural waves, matte. |
| m3-face-b.png | 3845195a-138c-40c8-ba16-9d0d0bd1fc1c | Not used: more styled, less natural. |
| m4-face-a.png (chosen) | 8e443c9f-e365-4680-8708-0066dc18ff74 | Face and attitude right; hair is a fringe crop, not a combed side part. The sheet prompt describes the cut. |
| m4-face-b.png | 2466aa00-49c5-47fa-84c3-1b8c8937e069 | Not used: crop with fringe, no part. |

Sheets, Nano Banana Pro 2K 16:9, refs: chosen face + outfit (m1: MÀS AMOR front 71d90677; m2: VIVE FELIZ front 5d78b77a; m3: none; m4: jacket 7926a8f1 + 9f008d61). Jobs: m1 4f4d0d90-7293-4c86-a7de-691011e0ac1d, m2 34f891f5-4381-47a0-872d-ae5a6ca47245, m3 9e2bf4ff-0f3e-44d6-95dc-3ba944b3e9aa, m4 8de213cd-96e8-4b76-bbf3-7ad8e967a942.

Sheets verdicts (4 x 2 = 8, transactions 19:31 UTC). Total spent 8.96, inside the 10.96 ceiling. Contact: sheets-contact.jpg.
| File in out/ | Verdict |
|---|---|
| m1-sheet.png | PASS with a note: a clear centre part and the same face in all panels, but the hair stays jaw-length (it followed the face photo over the prompt). It reads as a long 90s middle part, not the shorter curtains I described. Retake possible at 2. |
| m2-sheet.png | PASS: defined wet-look curls on a clean mid fade, same face and moustache, black tee. |
| m3-sheet.png | PASS: loose natural waves, soft and airy, same face and beard, white tee. |
| m4-sheet.png | PASS with a note: hard side part with the shaved line, combed top, skin fade, all-black outfit, stern. The hair has a pomade shine rather than the matte finish of wax. Jacket lettering distressed as before; the drawcord ends up on the trousers again. |

## Round 2: Pinterest references (Manuel, 2026-12-01: "look up models on pinterest")
Searches in Claude in Chrome, "Less AI" on (filter_genai=true), photos only (videos, text overlays, illustrations and pins that look generated dropped). Candidates in refs/cand/, picks on pins-board.jpg. The pins set the haircut and the real-model casting look only; their faces are other people and are never copied.

| Model | Search | Pin (refs/) | URL | Higgsfield media |
|---|---|---|---|---|
| 1 middle part | middle part men haircut model | pin-m1-03 | https://i.pinimg.com/736x/96/17/89/961789395f029d11f54b90a19f4bdb05.jpg | 3428f087-7461-414b-b96d-f1726894dd28 |
| 1 | same | pin-m1-10 | https://i.pinimg.com/736x/1e/da/b7/1edab7416cd151749f2da94f814b45d3.jpg | 03e68290-417e-4e58-bb66-1eff1894c2d4 |
| 2 wet curls | wet look curly hair men fade | pin-m2-01 | https://i.pinimg.com/736x/01/cb/1d/01cb1d2dc5a1e1dcb34c4525be1509b7.jpg | 53ea962e-af45-4118-a319-904d509c678e |
| 2 | same | pin-m2-02 | https://i.pinimg.com/736x/7b/30/40/7b3040713b5196dddcc0b292614989c4.jpg | 8d7c56e8-0b26-44d2-b741-58ec50c8b446 |
| 3 natural waves | men natural wavy hair medium length | pin-m3-04 | https://i.pinimg.com/736x/c4/b1/90/c4b190d091bde9058ba54a573c5a33ef.jpg | cc59af5a-0c81-4010-8b15-4b2b866ebc04 |
| 3 | same | pin-m3-01 | https://i.pinimg.com/736x/3a/19/9e/3a199efba12d01bd6254b8ca55da97ea.jpg | 5f14fdf8-ed46-48e8-92b9-50c356dbacbc |
| 4 side part | hard side part men haircut skin fade | pin-m4-06 | https://i.pinimg.com/736x/3b/67/97/3b6797b5e56bb63553b3b8aec83bca47.jpg | ceb538fa-54f4-43a7-96d0-1eb60babc81f |
| 4 | same | pin-m4-05 | https://i.pinimg.com/736x/22/c5/a8/22c5a823058c0a08a1f9846368328292.jpg | 65e6535c-219d-4b83-be3c-1da40f7437f3 |

Plan: one Nano Banana Pro 2K character sheet per model (16:9, same three panels), a new man each, refs = the two pins (haircut) + the outfit packshot as before. No Soul 2 face step: the sheet's portrait panel becomes the face reference. 4 x 2 = 8 credits, allowance one retake 2, ceiling 10. Balance 310.53.

Prompt shape: "Images 1 and 2 are real photos that set only the haircut: copy its cut, length, shape, texture and finish exactly. They show other people: do not copy their faces. [Image 3 is the top.] A horizontal three-panel photographic character sheet of one new Italian male model, cast like a real agency model rather than a flawless AI face: natural asymmetry, real skin with pores and small marks, [age and features]. [Hair line from the pins.] [Outfit.] Left: full length front. Centre: exact side profile, head and shoulders. Right: front portrait. Plain light-grey studio, soft even front light, subtle grain. Same man, haircut and outfit in all panels. 16:9."

## Round 2 run log (approved "Yes, redo all four", 8 credits; transactions 20:50 UTC, 4 x 2 = 8)
| File in out/ | Job | Verdict against the pins |
|---|---|---|
| m1-sheet-v2.png (use this) | 87cfe0d2-368b-4e83-8de9-4d88af30989f | PASS: short natural middle part with curtains at the brows, close to pin m1-03; a real-looking face with moles and uneven skin. |
| m2-sheet-v2.png (use this) | 5062180e-52c6-4fa2-b21a-2690f0208fb6 | PASS: wet-look curls on a mid fade like pin m2-01, moustache, real skin. |
| m3-sheet-v2.png (use this) | 7d883d1f-7573-4678-a850-c229b5295c27 | PASS with a note: natural matte waves, real face; the sides turn a little curly, more than "non proprio riccio". |
| m4-sheet-v2.png (use this) | 11240281-dd65-4c4a-bb5c-9ef0cfbdb234 | PASS with a note: hard part with shaved line, high fade, tougher casting; the top is still glossy instead of matte; the portrait is three-quarter, not front; drawcord on the trousers again. |

Round 1 sheets (out/m*-sheet.png) are superseded. Models total so far: 8.96 + 8 = 16.96. Contact: sheets-v2-contact.jpg.

## Round 3: good-looking casting (Manuel, 2026-12-01: "improve the models look for good looking ones")
Target: same haircuts, outfits, layout and light as the v2 sheets; the face becomes a strikingly handsome professional fashion model. Round 2's "real skin with marks" overshot into average looks.
Casting refs, Pinterest in Chrome, "Less AI" on; generated-looking headshots (h-01, h-02, h-05, h-06, h-08, h-11, h-13, h-14) and named model cards dropped. Used for the level of looks and casting type only, faces never copied. Board: casting-board.jpg.
| Model | Search | Pin | URL | Media |
|---|---|---|---|---|
| 1 | italian male model digitals polaroid | cast-c-10 | https://i.pinimg.com/736x/15/b8/59/15b859ddd780c6c744b3d76a98142419.jpg | aa1ff5f0-ee80-48b2-b55d-b6b4724d1260 |
| 2 | same | cast-c-03 | https://i.pinimg.com/736x/ed/ae/e6/edaee6d94343468024abf346f640368b.jpg | 1530caa4-1e63-472f-bc7c-09db92b3d912 |
| 3 | handsome male model headshot dark hair | cast-h-10 | https://i.pinimg.com/736x/3d/85/cd/3d85cdb297be968b384506598248acad.jpg | 1e97b350-c106-4355-acda-a46b18fc9bf2 |
| 4 | same | cast-h-04 | https://i.pinimg.com/736x/37/5b/41/375b41ea07790b46029d7baee5fb62ac.jpg | fc017e74-4ad9-435a-b02d-86aef3e17df5 |

Plan: Nano Banana Pro 2K edit of each v2 sheet (image 1 = v2 sheet job, image 2 = casting pin). Keeps hair, outfit, poses, panels; changes only the face and build, the same new face in all three panels. Model 4 also: matte hair, front portrait. 4 x 2 = 8, allowance one retake 2, ceiling 10. Balance 302.53.

## Round 3 run log (approved "Yes, upgrade all four", 8 credits; transactions 21:06 UTC, 4 x 2 = 8)
| File in out/ | Job | Verdict |
|---|---|---|
| m1-sheet-v3.png | 94cfb09c-9f5d-425c-9982-463076807a2f | FAIL: face unchanged from v2 (pixel difference near zero). The edit kept image 1 "exactly as it is" and ignored the face change. |
| m2-sheet-v3.png | ae64c23d-2764-4086-b4c8-7213f04d5aac | FAIL: same as m1, unchanged. |
| m3-sheet-v3.png | ec5a4797-a58b-4aaf-940f-4c1168be61a7 | FAIL: same as m1, unchanged. |
| m4-sheet-v3.png (use this) | f6652c5c-d930-4c21-aa0e-f23b6a43f9de | PASS: new handsome model face in all three panels, front portrait, haircut and jacket kept. Hair still has a light sheen. |
6 of 8 credits produced no change. Models total so far: 16.96 + 8 = 24.96.

## Round 4: faces first (approved "Faces first (7.08)": 9 x 0.12 Soul 2 + 3 x 2 sheets)
Faces, Soul 2 2K, 9 x 0.12 = 1.08 (transactions 21:20 UTC). Contact: faces-r4-contact.jpg (rows = models 1-3, columns A-C).
| Pick | Jobs A / B / C | Note |
|---|---|---|
| 1 middle part | 3604f985-0066-4803-ba11-6cc038fc4ce7 / c70738c0-d61f-4f85-b931-2aad034cf185 / cc93c14f-9d8b-459c-960d-237d94d547be | A most natural model face and part; C hair too long. |
| 2 wet curls | 24f2d26b-d798-4a23-a2e6-ed0ec2d171d7 / b1880d6d-ab22-49f1-bc62-76d314c61205 / 08084bd9-6d8f-4619-9381-9b3b34561d90 | Handsome faces, but the curls look gel-plastered; the sheet takes the hair from pins m2-01 and m2-02. B strongest face. |
| 3 natural waves | 50da72bc-1684-40c4-b20a-278ee73adb38 / ee345043-4cf0-4fd0-aa1a-a4761d82697a / b0666819-17c9-4270-89bf-ed6cac461266 | B the most natural waves; A a shaggy fringe; C curlier. |

## Round 5: Manuel picks the faces from real photos (2026-12-02, 0 credits)
Round 4 faces rejected ("nah bro different picks"): too AI-symmetrical, row 2 curls gel-plastered, row 3 beards too old. Pinterest, Less AI on, in Claude in Chrome. Searches: "male model middle part hair editorial", "male model wet curly hair", "male model natural wavy hair". 30 pins each in refs/pick/r1-r3 (urls.txt), 12 kept per haircut. Boards: pick-1-middle-part.jpg, pick-2-wet-curls.jpg, pick-3-natural-waves.jpg. Pins are face references only, never used raw.

| Board no. | File | URL |
|---|---|---|
| 1-1 | refs/pick/r1/02.jpg | https://i.pinimg.com/736x/37/a3/9e/37a39e457390c015f18183af7bf6cc57.jpg |
| 1-2 | refs/pick/r1/03.jpg | https://i.pinimg.com/736x/6e/16/d7/6e16d71c1946c32b30a9e073218cb201.jpg |
| 1-3 | refs/pick/r1/05.jpg | https://i.pinimg.com/736x/5c/71/d9/5c71d999241fe2f5a0609f2cc4341d91.jpg |
| 1-4 | refs/pick/r1/07.jpg | https://i.pinimg.com/736x/f6/7a/cf/f67acf2174fee1a0934c61437cbaa851.jpg |
| 1-5 | refs/pick/r1/09.jpg | https://i.pinimg.com/736x/ef/69/ce/ef69ceb7980d9540a46cb37e1e484bf2.jpg |
| 1-6 | refs/pick/r1/10.jpg | https://i.pinimg.com/736x/21/e4/c4/21e4c49a994a5cec16f700e84a0350cb.jpg |
| 1-7 | refs/pick/r1/11.jpg | https://i.pinimg.com/736x/3d/06/5a/3d065a96632f2cc2164e0c15de9aca13.jpg |
| 1-8 | refs/pick/r1/12.jpg | https://i.pinimg.com/736x/91/7e/c0/917ec03d5435d07b51be8397e54e7850.jpg |
| 1-9 | refs/pick/r1/16.jpg | https://i.pinimg.com/736x/55/5b/60/555b60f36c1bd67b8e0c2d28ecf242fd.jpg |
| 1-10 | refs/pick/r1/21.jpg | https://i.pinimg.com/736x/58/4a/83/584a83557f7dec10efdef91807af69fe.jpg |
| 1-11 | refs/pick/r1/23.jpg | https://i.pinimg.com/736x/ac/30/b1/ac30b18ad527641764b4bc64f2b8ca5f.jpg |
| 1-12 | refs/pick/r1/28.jpg | https://i.pinimg.com/736x/3f/90/15/3f90153b10f5c40b80a4c094f122a2ea.jpg |
| 2-1 | refs/pick/r2/01.jpg | https://i.pinimg.com/736x/57/38/2d/57382dead5289f694710b4beb400db70.jpg |
| 2-2 | refs/pick/r2/02.jpg | https://i.pinimg.com/736x/56/23/78/562378adcc16eff29c5126938d61dc0d.jpg |
| 2-3 | refs/pick/r2/03.jpg | https://i.pinimg.com/736x/b0/c1/c6/b0c1c644d3dea132b22615088ca64214.jpg |
| 2-4 | refs/pick/r2/07.jpg | https://i.pinimg.com/736x/f6/9a/e4/f69ae4035356fd7b00152b6e43858f28.jpg |
| 2-5 | refs/pick/r2/10.jpg | https://i.pinimg.com/736x/dd/dc/7d/dddc7da211f94453ff2b1be688da51af.jpg |
| 2-6 | refs/pick/r2/11.jpg | https://i.pinimg.com/736x/66/b8/0b/66b80b49c14be0f49f27834ea90f0f94.jpg |
| 2-7 | refs/pick/r2/16.jpg | https://i.pinimg.com/736x/7a/36/ec/7a36ec4fc3e58a0614561454533a0b63.jpg |
| 2-8 | refs/pick/r2/17.jpg | https://i.pinimg.com/736x/38/09/e8/3809e803a6e677f9a97a048267b61715.jpg |
| 2-9 | refs/pick/r2/18.jpg | https://i.pinimg.com/736x/1a/d0/e4/1ad0e456c1106d8a109772d28884ab5a.jpg |
| 2-10 | refs/pick/r2/23.jpg | https://i.pinimg.com/736x/44/d7/1c/44d71c3255de1f9d3389e8ec5c3b6e64.jpg |
| 2-11 | refs/pick/r2/24.jpg | https://i.pinimg.com/736x/b7/6a/83/b76a83a2dd8ef0f68e540f49971a4a71.jpg |
| 2-12 | refs/pick/r2/30.jpg | https://i.pinimg.com/736x/49/be/6d/49be6d817eea2104caea8c6782d5a530.jpg |
| 3-1 | refs/pick/r3/01.jpg | https://i.pinimg.com/736x/a2/c5/90/a2c5901b1c85c04c3f25a81ce78875da.jpg |
| 3-2 | refs/pick/r3/03.jpg | https://i.pinimg.com/736x/87/e0/bf/87e0bf9a5749bc4e5f8ee2b52a883117.jpg |
| 3-3 | refs/pick/r3/04.jpg | https://i.pinimg.com/736x/48/bb/24/48bb240d82bdd1758f4ea7e2d159250b.jpg |
| 3-4 | refs/pick/r3/05.jpg | https://i.pinimg.com/736x/21/b7/2d/21b72d033f222b770d1aac442756e9e5.jpg |
| 3-5 | refs/pick/r3/09.jpg | https://i.pinimg.com/736x/37/bd/9f/37bd9f9d81994ae5adefbb21f430889f.jpg |
| 3-6 | refs/pick/r3/11.jpg | https://i.pinimg.com/736x/2f/73/be/2f73bef5296984ee681b23291e62c184.jpg |
| 3-7 | refs/pick/r3/12.jpg | https://i.pinimg.com/736x/cb/be/be/cbbebe4faf66c7627d7a6ccfe8b78c93.jpg |
| 3-8 | refs/pick/r3/15.jpg | https://i.pinimg.com/736x/87/1d/50/871d507f09598bd6696778d90cfb2a93.jpg |
| 3-9 | refs/pick/r3/20.jpg | https://i.pinimg.com/736x/2c/eb/de/2cebde1ebcf27b092baf78545e29a2b5.jpg |
| 3-10 | refs/pick/r3/25.jpg | https://i.pinimg.com/736x/1e/c5/a6/1ec5a63f04a74acfbfe88263f8754cf1.jpg |
| 3-11 | refs/pick/r3/29.jpg | https://i.pinimg.com/736x/7d/6e/76/7d6e76ccad06acb7037882b74186d9e8.jpg |
| 3-12 | refs/pick/r3/30.jpg | https://i.pinimg.com/736x/b9/44/fa/b944fa022767345f6c7f696e726886f6.jpg |

### Picks (Manuel, 2026-12-02): 1-3, 2-7, 3-5
| Model | Board pick | File | Higgsfield media |
|---|---|---|---|
| 1 middle part | 1-3 | refs/pick/r1/05.jpg | 555047b6-285c-45af-827b-283a1697eb3b |
| 2 wet curls | 2-7 | refs/pick/r2/16.jpg | 0758dca6-a040-4439-b7af-e45856215270 |
| 3 natural waves | 3-5 | refs/pick/r3/09.jpg | e4c3ddba-1cf0-4bfa-9cf4-ce27e7c48215 |

Round 5 faces, Soul 2 2K, 3 per model, image 1 = the pick as face type only (a new man, not the person in the photo). Haircut written in the prompt, so the face already carries the target cut. Price 9 x 0.12 = 1.08 (Soul 2 rate in today's transactions). Waiting for Manuel's yes.

Shared ending (E): Clean-shaven, natural skin with visible pores, simple crew neckline. Head-and-shoulders, front view, whole head and hair visible, seamless light-grey studio backdrop, soft even light, neutral colour, true-to-life photographic realism, gaze on the lens, calm self-assured expression.

R5-1: Image 1 sets only the face type: bone structure, colouring and mood. Create a new, different man of the same type, not the man in image 1. A handsome 21-year-old high-fashion male model: fair skin, blue-grey eyes, strong straight dark brows, high cheekbones, a sharp angular jaw, full lips. Dark brown hair, medium length, parted exactly in the middle and falling in two soft curtains to the cheekbones, ears half covered, soft natural finish. + E

R5-2: Image 1 sets only the face type: bone structure, colouring and mood. Create a new, different man of the same type, not the man in image 1. A handsome 22-year-old fashion model: fair olive skin, dark brown eyes, thick straight dark brows, a strong straight nose, full lips, a chiselled jaw. Dense dark curls on top with a fresh wet look, soft defined ringlets falling onto the forehead, separate and natural like hair just out of the shower, short tapered sides. + E

R5-3: Image 1 sets only the face type: bone structure, colouring and mood. Create a new, different man of the same type, not the man in image 1. A handsome 20-year-old fashion model: warm light-brown skin, dark brown eyes, thick dark brows, full lips, a strong square jaw. Medium-length dark brown hair in loose natural waves, soft and airy with a matte touchable finish, wavy rather than curly, a few strands falling over the brows, ears half covered. + E

Approved "Yes, run it (1.08)" on 2026-12-02. First submit refused before any charge (Soul 2's media role is "image", not "image_references"); resubmitted the same 9 at the same price.
Jobs: 1A c388217f-3752-4269-a55b-423be3030208, 1B 98ae7ae0-28bc-425c-81d7-6f4434421652, 1C 0ee0aa9b-f139-453e-8fa6-7d8273ed233d, 2A a899580b-5193-4c99-b686-1e8d4e417c04, 2B 4b252ebc-088d-4228-a931-596d3ae3e743, 2C 23fdaaf2-2dce-49e6-9373-b6cd20f11dd6, 3A 4e12914c-d133-46fb-8cd5-3016bfdb3ad6, 3B b5f3b1e6-0d58-47c9-9ba8-47329ed824df, 3C 2ec91622-6623-4d84-bbc9-3936979621ab.
Spent 1.08 (9 x 0.12 Soul V2, transactions 12:50 UTC). Contact: faces-r5-contact.jpg (each row starts with the real pick).
Verdict: faces PASS on looks (editorial, handsome, each a new man; 2C sits closest to its real pick). Hair FAIL against the prompt: Soul 2's "image" reference acts like image-to-image and copies the photo's hair, clothes, light and framing. Row 1 has a messy fringe instead of the middle part, row 2 is black and white and shirtless, row 3 is curly instead of wavy. The sheets take the haircut from the hair pins (as in round 2, where the cuts came out right) and set colour and outfit in the prompt.

## Round 6: browsing Pinterest in Chrome (2026-12-02, 0 credits)

Asked: "interact with pinterest on chrome to look for models". Each search had Less AI on (`&filter_genai=true`, chip ticked). I opened one strong pin per haircut and followed its related pins ("More like this"), then dropped AI-looking pins (the two "/prompt" pins, very smooth faces), women, braids and repeats.

| Model | Search | Pin opened | Related pins read |
|---|---|---|---|
| 1 middle part | male model middle part hair editorial | pinterest.com/pin/374854368986014050 | 58 |
| 2 wet curls | male model wet curly hair editorial | pinterest.com/pin/633037291386058249 | 49 |
| 3 natural waves | male model natural wavy hair editorial | pinterest.com/pin/916834436632627041 | 56 |

Boards: browse-1-middle-part.jpg, browse-2-wet-curls.jpg, browse-3-natural-waves.jpg (all three stacked in browse-all.jpg). Every file is in refs/browse/mN/ with its URL in refs/browse/mN/urls.txt.

| Board no. | File | URL |
|---|---|---|
| 1-1 | refs/browse/m1/01.jpg | https://i.pinimg.com/736x/6e/16/d7/6e16d71c1946c32b30a9e073218cb201.jpg |
| 1-2 | refs/browse/m1/04.jpg | https://i.pinimg.com/736x/b1/dd/27/b1dd2766a1dde4cf93ae487fd30acaad.jpg |
| 1-3 | refs/browse/m1/05.jpg | https://i.pinimg.com/736x/b8/f0/d5/b8f0d5f926bda222cdcb5f667ee83638.jpg |
| 1-4 | refs/browse/m1/07.jpg | https://i.pinimg.com/736x/37/a3/9e/37a39e457390c015f18183af7bf6cc57.jpg |
| 1-5 | refs/browse/m1/11.jpg | https://i.pinimg.com/736x/d3/33/ff/d333ff6fe85ec6a6723b8be3e8e37316.jpg |
| 1-6 | refs/browse/m1/13.jpg | https://i.pinimg.com/736x/78/a9/b5/78a9b58e3c003112048c18fbaa89d45d.jpg |
| 1-7 | refs/browse/m1/15.jpg | https://i.pinimg.com/736x/1b/3c/a0/1b3ca0707843bdd2366136f0a7e6c1bc.jpg |
| 1-8 | refs/browse/m1/16.jpg | https://i.pinimg.com/736x/cc/05/a6/cc05a62825fbc7724eb77b662612922f.jpg |
| 1-9 | refs/browse/m1/23.jpg | https://i.pinimg.com/736x/aa/93/b0/aa93b0ebc1d8ebe435292130de8505d5.jpg |
| 1-10 | refs/browse/m1/25.jpg | https://i.pinimg.com/736x/a2/81/4e/a2814e25b7d036708b3aab22ea07ef09.jpg |
| 1-11 | refs/browse/m1/44.jpg | https://i.pinimg.com/736x/0b/28/cf/0b28cf29d3deaa7624dd22d971d7390d.jpg |
| 1-12 | refs/browse/m1/53.jpg | https://i.pinimg.com/736x/70/77/ab/7077ab868f89cef2d29c384137a9c312.jpg |
| 2-1 | refs/browse/m2/01.jpg | https://i.pinimg.com/736x/b0/c1/c6/b0c1c644d3dea132b22615088ca64214.jpg |
| 2-2 | refs/browse/m2/02.jpg | https://i.pinimg.com/736x/a9/1a/a5/a91aa5fb3a0dfd1a35ffc3478fdc4d1f.jpg |
| 2-3 | refs/browse/m2/03.jpg | https://i.pinimg.com/736x/fc/3d/a5/fc3da5b1317a8429e2d54ae9a9b728b1.jpg |
| 2-4 | refs/browse/m2/07.jpg | https://i.pinimg.com/736x/da/db/c8/dadbc8e943cad45c384d7750b02d3986.jpg |
| 2-5 | refs/browse/m2/49.jpg | https://i.pinimg.com/736x/7c/fa/2b/7cfa2b6faf4fb91ece360e98ad46f1ba.jpg |
| 2-6 | refs/browse/m2/14.jpg | https://i.pinimg.com/736x/62/be/34/62be345f635e21f0957e4e5d5d286d39.jpg |
| 2-7 | refs/browse/m2/18.jpg | https://i.pinimg.com/736x/94/9a/84/949a84b842c00c7abf24a3abdefec9dc.jpg |
| 2-8 | refs/browse/m2/22.jpg | https://i.pinimg.com/736x/6c/1a/5d/6c1a5d3e47b7f5db537095b6b62d4d23.jpg |
| 2-9 | refs/browse/m2/24.jpg | https://i.pinimg.com/736x/0c/7f/a5/0c7fa5302168e5b30d0e9712837cf2f7.jpg |
| 2-10 | refs/browse/m2/29.jpg | https://i.pinimg.com/736x/59/59/1c/59591cf5b9b9b4a39f76796b16e0b2aa.jpg |
| 2-11 | refs/browse/m2/38.jpg | https://i.pinimg.com/736x/24/94/d1/2494d1420dcab4474e3f7984576d4e78.jpg |
| 2-12 | refs/browse/m2/42.jpg | https://i.pinimg.com/736x/24/6c/3c/246c3c8dfb7cba7909dfa50322b28e71.jpg |
| 3-1 | refs/browse/m3/01.jpg | https://i.pinimg.com/736x/b7/6a/83/b76a83a2dd8ef0f68e540f49971a4a71.jpg |
| 3-2 | refs/browse/m3/04.jpg | https://i.pinimg.com/736x/3c/20/ce/3c20ceb241e4bca78aa87a9de874fdbd.jpg |
| 3-3 | refs/browse/m3/08.jpg | https://i.pinimg.com/736x/85/73/a1/8573a15a50c0b6f7ea04066742fb1163.jpg |
| 3-4 | refs/browse/m3/21.jpg | https://i.pinimg.com/736x/af/9b/4b/af9b4b39959a706821a04f8bfe2d84f9.jpg |
| 3-5 | refs/browse/m3/17.jpg | https://i.pinimg.com/736x/80/e6/ad/80e6adbafb8358972b4e63758dfe5679.jpg |
| 3-6 | refs/browse/m3/19.jpg | https://i.pinimg.com/736x/71/c5/6f/71c56ff2ad4b2bcbd0e154671a11afd2.jpg |
| 3-7 | refs/browse/m3/31.jpg | https://i.pinimg.com/736x/b1/55/ac/b155ac36da17567884fdb4af7454797e.jpg |
| 3-8 | refs/browse/m3/32.jpg | https://i.pinimg.com/736x/a7/5c/c8/a75cc8a6a5d4855f1b8408f51c693581.jpg |
| 3-9 | refs/browse/m3/02.jpg | https://i.pinimg.com/736x/12/1b/eb/121bebd87f953dbe6c908802fbac96f3.jpg |
| 3-10 | refs/browse/m3/41.jpg | https://i.pinimg.com/736x/49/e7/a9/49e7a9f19eacaf2872da713f87ca2f6e.jpg |
| 3-11 | refs/browse/m3/42.jpg | https://i.pinimg.com/736x/f4/4d/0e/f44d0eedff79d6cff987bf4d1cd117b4.jpg |
| 3-12 | refs/browse/m3/44.jpg | https://i.pinimg.com/736x/5e/93/3a/5e933ab70a574449f892e48fcdea269d.jpg |

### Round 6 picks (Manuel: "1-10,2-4,3-2")

| Model | Pick | File | Media ID |
|---|---|---|---|
| 1 | 1-10 | refs/browse/chosen/1.jpg (m1/25) | 54b4ee32-6c39-43b1-a527-ca754643a6e4 |
| 2 | 2-4 | refs/browse/chosen/2.jpg (m2/07) | de315884-7c7f-489c-8b8e-f5d987728014 |
| 3 | 3-2 | refs/browse/chosen/3.jpg (m3/04) | 18b23a9e-259d-436a-a699-63051250875f |

Plan: Soul 2 makes one new face per pick (0.36, waiting for his yes), then three NBP sheets (6, approved under "Faces first (7.08)"). The pick is never used directly as the face in the sheet, so no real model's face ends up on Darta.
Balance 253.37 at this point: 25 credits (10 GPT Image 2.6, 10 Nano Banana 2.1) spent at 14:31 UTC on 2 Dec outside this session, flagged.

## Lookbook on the site (2026-12-02)

Asked: "let some models wear some clothes while another model wears other clothes etc make them all appear on the website".
The clothes are not for sale yet: checkout prices live in supabase/functions/darta-checkout/pricing.ts and Darta has given no prices or sizes. So the home page gets a "Collezione" section (index.html, id="collezione", styles at the end of css/styles.css, English via data/en.json + tools/build-pages.py). Each card = one model, one piece, and the Darta product that holds his cut (from the voice note).

| Card | Model | Piece | Hair product link | Photo |
|---|---|---|---|---|
| Skin fade | 0 | black VIVE FELIZ tee (back) | Pomata per capelli | img/look/fade.webp, from products/01 c2 (done) |
| Side part | 4 | coach jacket | Polvere volumizzante + Spray ecologico | img/look/side-part.webp, from m4-sheet-v3 (done) |
| Riga in mezzo | 1 | white MÀS AMOR tee | Spray ecologico | from his sheet, pending |
| Ricci bagnati | 2 | coach jacket | Fluido ricci | from his sheet, pending |
| Onde naturali | 3 | black VIVE FELIZ tee | Controllo ricci | from his sheet, pending |

Sheets for 1-3 change from the earlier plan: four panels (full-length front, full-length back so the print shows, side profile, portrait) and each in the piece above. Same model, count and price (3 x 2 = 6, approved). The full-length front or back panel becomes the card photo, so no extra on-model shots.

## Round 6 run log (approved "Yes, run it (0.36)" + sheets under "Faces first (7.08)")

| File in out/ | Job | Verdict |
|---|---|---|
| r6-1.png | 663bcb5a-5da6-40ef-a593-c8f9ee3ba3df | PASS as face: a new man of pick 1-10's type. Hair and clothes copied from the photo (expected). |
| r6-2.png | 6fd51b4e-e2fe-473b-ac50-e5a416b9a98b | PASS as face, less model-like than the pick; copied the cafe background. |
| r6-3.png | 4a314f33-f6d9-4b4c-88fa-ab7226f5234f | PASS as face; three-quarter view, tank top and the source watermark copied (not carried into the sheet). |
| m1-sheet-r6.png | afdb5947-6f91-438e-af06-685c1a3a687b | PASS: middle part with curtains, MÀS AMOR / POR FAVOR with the grave accent, same face in four panels. |
| m2-sheet-r6.png | 00f361ba-5a29-49c9-bdee-657429043f31 | PASS: wet curls on a fade, coach jacket with the sleeve lettering (worn open over a white tee). |
| m3-sheet-r6.png | 4bf8990b-390a-490a-a0b4-1f73c2d24165 | PASS: dry loose waves, VIVE FELIZ / QUE TODO PASA (E touches the T as on the real tee). |

Contact sheets: faces-r6-contact.jpg (pick then face), sheets-r6-contact.jpg.
Site: img/look/{middle-part,wet-curls,waves}{,-back}{,-m}.webp cut from panels 1 and 2 (688 x 860 from y=40); the back shows on hover.

Spend (transactions): Soul V2 3 x 0.12 = 0.36 (15:29 UTC); Nano Banana Pro 3 x 4.75 = 14.25 (15:31 UTC). Approved 6 for the sheets, so 8.25 over: the price was quoted from yesterday's 2 per image without a fresh quote. Logged in the aigen-shot lessons and prices.
Also outside this session: MAGI-2 75 credits at 14:50 UTC. Balance after: 163.76.

## Outfit cover: group photo (2026-12-02)

Take 1 (approved "Yes, run it (4)"): 2 x Nano Banana 2.1 2K 4:3, refs = sheets m1/m2/m3 r6 + m4 v3, overshirt packshot, wide trousers. Jobs: A 3006a85a-4af5-49de-8947-1f319b19d43f, B 2521d924-ad88-40c9-a42d-3b2a4309eaeb (out/group-a.png, out/group-b.png, sheet group-takes.jpg). Faces and outfits right in both; both stiff line-ups. Manuel: "re make them", campaign style.
Campaign refs, Pinterest "menswear campaign group shot models", Less AI on, 40 pins in refs/group/ (urls.txt). Used as layout refs only: 12 (seated and standing group, close) acd246f2-6911-436c-84fc-03da4be43649, 31 (tight cropped cluster, depth) 4d9da81e-f2f0-422f-b814-e73175f0a9e3, 03 (tiered heights on steps) b6675c1e-0267-4efb-a32d-fdca3c62951e.
Quote for the remake: 2 per take (estimate_image_cost, 9 refs, 2K), 2 takes = 4.
Manuel picked pin 29 (low-angle group on an outdoor court, crouching front row, standing back row): d3f19aa1-a1c3-4055-82f5-6aba62beabe4, the only layout ref for the remake.
Remake (approved "Yes, run it (4)"), pin 29 as layout: C 70f09ae0-81fb-4080-90f5-9cdde3f79ed6 (out/group-c.png, tight cluster, two crouching) and D cfc90cc8-74d8-417f-82b5-57499a809cc6 (out/group-d.png, trousers in full). Both PASS: four faces match the sheets, clothes right. C is on the Outfit tile (img/shop/outfit.webp, dark fade at the bottom for the text). Sheet: group-remake.jpg.
Overhead (Manuel: 'generate one from above', 'use Nano Banana Pro ... just do it'): 1 x NBP 2K 4:3, job b13cd29f-2ede-44ef-8639-2f2a93e451eb, out/group-above.png. PASS: four faces match, clothes right. Now on the Outfit tile. Sent to Darta on WhatsApp with group C, D and the three model sheets (front and back) at 18:38.
White version (Darta: 'Questa mi piace per il sito', 'Mi la puoi fare anche con lo sfondo bianco'): 1 x NBP 2K edit of the overhead shot, job e4c99f9a-4992-45c3-bc81-5cacdf0f0f4f, out/group-above-white.png. PASS: same men, poses and clothes on seamless white. Sent to Darta on WhatsApp as a photo at 18:49. On the site at the top of the shop's Outfit section (img/capi/gruppo.webp); the home tile keeps the dark version for its white text.
