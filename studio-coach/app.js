(()=>{
'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];

/* ---------- age tiers & stage progressions ---------- */
const AGES={
 luke:{name:'Luke',steps:[
  {k:'look',t:'Look'},
  {k:'shapes',t:'Big Shapes'},
  {k:'contour',t:'Outline & Face'},
  {k:'finish',t:'Color & Finish'}
 ]},
 ian:{name:'Ian',steps:[
  {k:'look',t:'Look'},
  {k:'shapes',t:'Basic Shapes'},
  {k:'construction',t:'Connect Shapes'},
  {k:'contour',t:'Details & Texture'},
  {k:'finish',t:'Shade & Finish'}
 ]},
 eliza:{name:'Eliza',steps:[
  {k:'look',t:'Look & Plan'},
  {k:'shapes',t:'Basic Shapes'},
  {k:'construction',t:'Construction'},
  {k:'contour',t:'Clean Contours'},
  {k:'midtones',t:'Midtones & Texture'},
  {k:'finish',t:'Darks, Lights & Finish'}
 ]}
};

const SUBJ_ORDER=['owl','fox','acorn','turtle','monarch','horse','aqueduct','hare'];

/* ---------- 8 subjects across 5-stage skill path ---------- */
const SUBJ={
 owl:{
  name:'Barn Owl',stage:'Stage 1 · Basic Shapes',skill:'Basic Shapes & Soft Feathers',monthTag:'',
  img:'assets/owl.jpg',ar:'865 / 1300',ar2:'0.6654',
  credit:{title:'Barn Owl Perched',author:'Eric Kilby',lic:'CC BY-SA 2.0',url:'https://commons.wikimedia.org/wiki/File:Barn_Owl_Perched.jpg'},
  warm:[
   'Trace the edge of her heart-shaped face with your eyes only—no pencil yet.',
   'Notice which way her whole body leans from shoulder down to tail tip.',
   'Squint gently: find the brightest white on her breast and the darkest brown on her wing.'
  ],
  tech:{
   look:{luke:'Eyes first · Find the lean',ian:'Eyes first · Check the lean & light',eliza:'Sighting · Silhouette, tilt & light source'},
   shapes:{luke:'Hold pencil light · Whisper-light ovals',ian:'Back-of-pencil hold · Whisper-light ghost lines',eliza:'Overhand hold · Ghost lines & true tilt angle (62°)'},
   construction:{ian:'Light guide lines · Measure head-to-body',eliza:'Center axis, eye line & plumb line sighting'},
   contour:{luke:'Slow snail line · One smooth edge',ian:'Slow continuous contour · No hairy chicken-scratch',eliza:'Confident overlapping contour · Gently lift stray ghost lines'},
   midtones:{eliza:'Directional feathering & angled hatching (Value 2→3)'},
   finish:{luke:'Soft coloring · Dark eyes & branch',ian:'Dark accents, feather flicks & branch shadow',eliza:'Cross-hatch core shadow (Value 4→5) · Protect bright breast & eye catchlights'}
  },
  cues:{
   look:{
    luke:'Look at the owl first! Trace her round face with your finger in the air, then see how her long tummy leans down to the right.',
    ian:'Look before you touch the paper. Notice her heart-shaped face, how her body tilts down to the right, and where the sunlight hits her pale chest.',
    eliza:'Observe and plan before drawing: check the strong diagonal lean from shoulder to tail tip, measure how big her head is compared to her body, and spot the upper-left light source keeping her breast bright and her right wing in shadow.'
   },
   shapes:{
    luke:'Hold your pencil loosely so your marks stay whisper-light. Draw a big circle for her face, then one long egg leaning down to the right for her body.',
    ian:'Hold your pencil farther back from the tip for whisper-light ghost lines. Draw a circle for her head, then tilt a long oval down to the right to match her lean.',
    eliza:'Hold your pencil farther back and sketch whisper-light ghost lines—no pressing hard yet. Block in the head circle, then match the exact 62° lean of the body oval. Sight with your pencil: the head is about half as tall as the body.'
   },
   construction:{
    ian:'Add light guide lines: draw the center line down her face through her beak, and a gentle line across both eyes. Check that her body from chin to feet is about two heads tall.',
    eliza:'Add your face center line (tilted slightly with her head) and a level eye line. Drop a vertical plumb line straight down from her left eye—notice it lands right near her toes on the branch. Connect head to body with smooth neck curves.'
   },
   contour:{
    luke:'Now go slowly like a snail around the outside of your shapes—over her round head, down her fluffy tummy, and around her tail. Add two dark eyes and a tiny beak!',
    ian:'Press a little firmer and pull one slow, smooth line around her head, pale chest, and sloped wing—avoid short hairy scratches. Draw her heart-shaped face rim, two round eyes, and little pointed beak.',
    eliza:'Switch to a firmer, confident grip and draw clean overlapping contours—one steady stroke instead of hairy chicken-scratch. Carve the heart-shaped facial disc down to the beak, place both eyes on your eye line, and gently erase stray ghost lines.'
   },
   midtones:{
    eliza:'Build midtones (Value 2–3) on her shaded right wing using directional feathering: short, layered pencil strokes that slant down-right in the exact direction the feathers grow. Keep the bright left breast clean white paper.'
   },
   finish:{
    luke:'Give her a cozy branch to stand on! Make her two eyes nice and dark, then softly color her golden-brown wing while leaving her chest bright white.',
    ian:'Bring your owl to life! Press firmly for her dark eyes (leave a tiny white sparkle dot!), add short feather flicks along her wing, darken the shadow under her chin, and add a dark shadow under her feet on the branch.',
    eliza:'Push your drawing to a polished finish: cross-hatch the deepest darks (Value 4–5) under her chin, along the lower wing edge, and under her talons on the branch. Darken her eyes leaving a tiny crisp white catchlight, lift any smudges on her bright breast with an eraser corner, and crisp up your cleanest outer edges.'
   }
  }
 },

 fox:{
  name:'Red Fox',stage:'Stage 2 · Contours & Texture',skill:'Proportions & Fur Texture',monthTag:'',
  img:'assets/fox.jpg',ar:'1330 / 998',ar2:'1.3327',
  credit:{title:'Portrait of a red fox in Rautas fjällurskog',author:'ClaudiaTen',lic:'CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Portrait_of_a_red_fox_in_Rautas_fj%C3%A4llurskog.jpg'},
  warm:[
   'Trace the big sweeping curve from the tip of his bushy tail up over his back to his ears.',
   'Compare the length of his tail to the length of his body—they are almost the same!',
   'Notice where his fur is darkest (his black socks and ear tips) and brightest (his white tail tip and chest).'
  ],
  tech:{
   look:{luke:'Eyes first · Big tail & pointy ears',ian:'Eyes first · Compare tail & body',eliza:'Sighting · Tail-to-body ratio & snow light'},
   shapes:{luke:'Whisper-light · Bean body & slanted tail',ian:'Ghost lines · Match the / slant of the tail',eliza:'Ghost ovals · True tail slant (/) & tucked leg angles'},
   construction:{ian:'Connect shapes · Face cross & paw ground line',eliza:'Spine line of action, face cross & proportion sighting'},
   contour:{luke:'Slow snail line · Fluffy tail & triangles',ian:'Smooth outer edge · Short fur flicks on cheeks',eliza:'Clean contours · Overlap legs & erase extra ghost lines'},
   midtones:{eliza:'Directional fur feathering · Belly & tail midtones (Value 2→3)'},
   finish:{luke:'Color orange fur · Black socks & white tip',ian:'Black stockings, ear tips, dark nose & snow shadow',eliza:'Cross-hatch black legs (Value 5) · Protect white tail tip & soft snow shadow'}
  },
  cues:{
   look:{
    luke:'Look at the fox in the snow! Spot his two pointy ears, his long fluffy tail slanting down to the left, and his dark little boots.',
    ian:'Look closely before drawing. Notice how his bushy tail slants down to the left (/) and is almost as long as his whole body!',
    eliza:'Study the silhouette and light: the light comes from upper-left, brightening his red back and white chest while casting shadow under his belly and tail. Sight the proportion—his tail is nearly equal in length to his torso.'
   },
   shapes:{
    luke:'Draw whisper-light! Make a big jellybean for his body, a circle for his head, and a long fluffy oval slanting down to the left for his tail.',
    ian:'Use whisper-light ghost lines: draw a tilted oval for his body, a circle for his head, two triangles for ears, and a long tail oval slanting down-left (/). Add thin ovals for his legs.',
    eliza:'Block in whisper-light ghost shapes: the arched torso oval, head circle, triangular ears, and the long tail oval slanting cleanly down-left (/). Tuck the hind leg oval tightly under his hip and align both front leg ovals down to the snow.'
   },
   construction:{
    ian:'Connect his back and tail with one smooth line, draw a gentle cross on his face to place his eyes and nose, and draw a flat ground line so his paws sit in the snow.',
    eliza:'Sweep a continuous line of action from tail tip up his spine to his ears. Add the face center line and eye line, connect chest to belly cleanly, and verify with your pencil that the tail span matches the body span.'
   },
   contour:{
    luke:'Trace slowly around his ears, fluffy cheeks, back, and big tail. Add two dark eyes, a little black nose, and his dark paws!',
    ian:'Draw a smooth, confident outline around his back, ears, and tail—use tiny quick flicks where the fur is fluffiest on his cheeks and tail. Add his sharp eyes and pointed nose.',
    eliza:'Refine into clean contours with smooth overlapping edges—notice how the front chest overlaps the far leg. Keep the ears crisp, add subtle fur-edge breaks along his cheeks and bushy tail, and gently erase stray construction lines.'
   },
   midtones:{
    eliza:'Layer Value 2–3 midtones using directional feathering: flick short, tapered strokes backward along his spine and down-left along his tail so the pencil marks follow real fur growth. Shade the rounded underside of his belly and tail.'
   },
   finish:{
    luke:'Color his cozy red-orange coat, make his four little socks and ear tips dark, and leave the very tip of his tail bright snow-white!',
    ian:'Finish strong! Press dark for his black stockings, ear tips, eyes, and nose. Add quick fur flicks on his tail, leave his chest and tail tip bright white, and add a soft shadow under his paws on the snow.',
    eliza:'Complete the drawing with full value range: cross-hatch his black lower legs, ear tips, and nose to a rich Value 5. Protect the bright white tail tip and chest (lift any stray graphite with an eraser corner), add a soft hatched cast shadow in the snow, and check your crispest edges.'
   }
  }
 },

 acorn:{
  name:'Acorn & Oak Leaf',stage:'Stage 2 · Contours & Texture',skill:'Slow Contours & Nature Texture',monthTag:'Month 4 · Plants & Trees',
  img:'assets/acorn.jpg',ar:'1280 / 850',ar2:'1.5059',
  credit:{title:'Acorns of Quercus robur (06)',author:'Friedrich Böhringer',lic:'CC BY-SA 3.0 AT',url:'https://commons.wikimedia.org/wiki/File:Acorns_of_Quercus_robur,_Eichel_der_Stieleiche_06.JPG'},
  warm:[
   'Follow the smooth curved side of the acorn nut down to its tiny pointed tip.',
   'Compare the smooth, shiny nut to the rough, bumpy scales on its cap.',
   'Spot the bright strip of sunlight gleaming along the upper-left curve of the nut.'
  ],
  tech:{
   look:{luke:'Eyes first · Smooth nut & bumpy hat',ian:'Eyes first · Compare smooth vs bumpy',eliza:'Sighting · Diagonal axis, cap wrap & specular shine'},
   shapes:{luke:'Whisper-light · Tilted egg & cozy hat',ian:'Ghost lines · Match the tilted egg & cap dome',eliza:'Ghost ellipses · Perpendicular nut (/) & cap (\) axes'},
   construction:{ian:'Curved cap rim · Show the roundness',eliza:'Center tilt axis, curved 3D cap rim & cross-contour'},
   contour:{luke:'Slow snail line · Pointed tip & twig',ian:'Smooth nut edge · Bumpy cap rim & oak leaf',eliza:'Crisp smooth nut contour vs organic bumpy cap & stem'},
   midtones:{eliza:'Curved lengthwise hatching on nut · Stippling/scumbling on scaly cap'},
   finish:{luke:'Color brown nut · Bumpy dots on hat',ian:'Dark shadow under cap & nut · Keep shiny strip bright',eliza:'Deep cast shadows (Value 5) · Lift crisp specular shine with eraser corner'}
  },
  cues:{
   look:{
    luke:'Look at the big acorn! It has a smooth shiny tummy and a bumpy little hat on top, resting on a crinkly oak leaf.',
    ian:'Look before you draw. Notice how the acorn leans down to the left, how the bumpy cap hugs the top, and where the bright white shine sits on the smooth nut.',
    eliza:'Study this nature still-life carefully: the foreground acorn leans on a 43° diagonal, with bright upper-left light creating a crisp specular highlight on the smooth nut and rich texture across the scaly cupule.'
   },
   shapes:{
    luke:'Draw whisper-light! Make a big egg leaning down to the left for the acorn, then put a round dome hat right on its top-right corner.',
    ian:'With whisper-light ghost lines, draw a tilted egg leaning down-left (/) for the nut and a rounded dome across the top-right (\) for the cap. Lightly add the second round cap on the right if you want!',
    eliza:'Sketch whisper-light ghost ellipses: the main nut oval tilted at -43° (/), the cap dome perpendicular at +47° (\), and optional background circles for the second cupule and small bud to anchor the composition.'
   },
   construction:{
    ian:'Draw a center line from the twig straight down to the acorn’s little point. Curve the rim of the cap like a smile so it wraps around the round nut instead of looking flat!',
    eliza:'Run a straight axis from the stem through the cap center to the nut tip. Draw the cap rim as a curved ellipse wrapping around a cylinder, plus a light cross-contour curve across the nut to feel its 3D volume.'
   },
   contour:{
    luke:'Trace slowly around the smooth acorn and give it its tiny pointed nose! Draw the bumpy edge of its hat and the curvy twig going up.',
    ian:'Use one smooth, steady stroke for the sleek acorn nut and its tiny tip. Switch to a gently bumpy line for the scaly cap edge, add the woody twig, and trace the oak leaf resting underneath.',
    eliza:'Contrast your line quality: pull a razor-smooth, continuous contour around the polished nut and pointed tip, then use deliberate small organic bumps along the cupule rim, twig bark, and underlying oak leaf. Lift stray ghost lines.'
   },
   midtones:{
    eliza:'Contrast two textures in Value 2–3: on the smooth nut, use long curved hatching strokes that follow the lengthwise wood grain from cap to tip; on the rough cap, use tight stippling and tiny scumbled circles to build bumpy scales.'
   },
   finish:{
    luke:'Color the nut warm brown, tap little dots and bumps all over the cap, and leave a bright white shiny stripe on the nut!',
    ian:'Make it pop off the page! Darken the shadow tucked right under the cap rim and underneath the acorn on the leaf, add scaly dots on the cap, and keep that bright shiny streak clean white.',
    eliza:'Finish with dramatic contrast: cross-hatch Value 5 cast shadows under the nut, right beneath the overlapping cap rim, and under the small bud. Take a clean eraser corner and lift the crisp specular highlight band along the upper-left curve of the nut so it truly gleams.'
   }
  }
 },

 turtle:{
  name:'Sea Turtle',stage:'Stage 3 · Overlap & Pattern',skill:'Overlap & Space',monthTag:'',
  img:'assets/turtle.jpg',ar:'1280 / 853',ar2:'1.5006',
  credit:{title:'Green sea turtle (Chelonia mydas) Moorea',author:'Charles J. Sharp',lic:'CC BY-SA 4.0',url:'https://commons.wikimedia.org/wiki/File:Green_sea_turtle_(Chelonia_mydas)_Moorea.jpg'},
  warm:[
   'Trace the big oval shell first, then see how the head and flippers tuck underneath its edge.',
   'Compare the long front flippers to the shorter back flippers.',
   'Notice the puzzle-piece plates on the shell and the pebble-like scales on the flippers.'
  ],
  tech:{
   look:{luke:'Eyes first · Big shell & swimming arms',ian:'Eyes first · See how the shell overlaps',eliza:'Sighting · Shell-to-head ratio & overlap T-junctions'},
   shapes:{luke:'Whisper-light · Big oval & 4 flippers',ian:'Ghost ovals · Shell first, then angled flippers',eliza:'Ghost shapes · Exact flipper angles & proportions'},
   construction:{ian:'Center spine line · T-junctions where shell overlaps',eliza:'Centerline, flipper gesture arcs & domed scute bands'},
   contour:{luke:'Slow snail line · Shell, head & eye',ian:'Clean overlap edges · Puzzle plates on shell',eliza:'Crisp overlapping contours · Carapace scutes & eye detail'},
   midtones:{eliza:'Radiating shell strokes & curved dome shading (Value 2→3)'},
   finish:{luke:'Color golden-brown shell · Spotted flippers',ian:'Dark shell stripes, flipper spots & water shadow',eliza:'Deep radiating scute darks (Value 4→5) · Sunlit shell ridge highlight'}
  },
  cues:{
   look:{
    luke:'Look at the sea turtle swimming! Find his big round shell, his little head peeking out on the left, and his two long front swimming flippers.',
    ian:'Look for overlap before you draw: the big shell sits ON TOP of the neck and flippers, so they tuck cleanly underneath the shell rim.',
    eliza:'Observe the spatial overlap and proportions: the carapace is about four heads long, the upper front flipper reaches high like a wing, and overhead sunlight brightens the top curve of the dome.'
   },
   shapes:{
    luke:'Draw whisper-light! Start with a big oval in the middle for his shell, a small oval on the left for his head, and two long paddle ovals for his front flippers.',
    ian:'Sketch whisper-light ghost ovals: start with the big shell oval, add the smaller head oval on the left, then angle the long front flippers (one reaching up, one curving down-left) and two shorter back flippers.',
    eliza:'Block in whisper-light ghost shapes: the slightly tilted carapace oval, head oval, sweeping upper front flipper (-74°), curved lower flipper (-35°), and two hind flippers. Check negative space between head and flippers.'
   },
   construction:{
    ian:'Draw a light spine line from his nose straight through the middle of his shell. Notice where the shell edge overlaps the neck and flippers—draw that shell rim right over them!',
    eliza:'Run a smooth center axis from snout to tail and gesture arcs through each flipper. Mark the overlap T-junctions where the carapace overlaps the neck and shoulders, and curve three light dome bands across the shell.'
   },
   contour:{
    luke:'Slowly draw around his shell, neck, head, and all four flippers. Give him a bright round eye and a few big puzzle shapes on his back!',
    ian:'Pull smooth, clean outlines around the shell first so it clearly overlaps the limbs, then draw the flippers and head. Map out the big geometric scute plates down the center and sides of the shell.',
    eliza:'Draw confident, continuous contours—keep the carapace rim crisp where it overlaps the neck and flippers. Map the central and lateral scute polygons carefully, place the eye cleanly, and erase stray ghost lines.'
   },
   midtones:{
    eliza:'Build form with Value 2–3 shading: curve gentle hatching along the lower rim of the shell to show its dome, and flick radiating strokes outward from the center of each scute plate. Sketch the pebble-scale pattern along the flippers.'
   },
   finish:{
    luke:'Color his shell warm brown and gold, add little dark spots on his flippers, and swirl soft blue ocean water around him!',
    ian:'Finish with bold contrast! Darken the radiating dark streaks on each shell plate, fill in the dark pebble spots on the flippers (leaving light lines between them), and add a soft shadow under the lower shell edge.',
    eliza:'Polish to a finished study: layer Value 4–5 cross-hatching into the dark radiating starbursts on each scute and the dark flipper scales (keeping crisp pale seams between scales). Protect the bright sunlit top ridge of the shell and add a subtle shadow underneath to float him in the water.'
   }
  }
 },

 monarch:{
  name:'Monarch Butterfly',stage:'Stage 3 · Overlap & Pattern',skill:'Clean Edges & Wing Pattern',monthTag:'',
  img:'assets/monarch.jpg',ar:'1280 / 1109',ar2:'1.1542',
  credit:{title:'2012-07-20 15-16-40 Danaus plexippus',author:'Thomas Bresson',lic:'CC BY 3.0',url:'https://commons.wikimedia.org/wiki/File:2012-07-20_15-16-40-Danaus_plexippus.jpg'},
  warm:[
   'Follow the tall sweeping diagonal edge of the front wing up to its rounded tip.',
   'Notice how the lower hindwing overlaps right in front of the taller forewing.',
   'Count the tiny white dots stitched along the black border like pearls.'
  ],
  tech:{
   look:{luke:'Eyes first · Tall wing & round wing',ian:'Eyes first · See the two overlapping wings',eliza:'Sighting · Leading-edge angle & wing overlap'},
   shapes:{luke:'Whisper-light · Two wings & little body',ian:'Ghost lines · Sweeping forewing & fan hindwing',eliza:'Ghost shapes · Forewing (-52°) + overlapping hindwing fan'},
   construction:{ian:'Radiating veins · Fan out from one hinge',eliza:'Leading-edge angle, radiating vein fan & antennae sweep'},
   contour:{luke:'Slow snail line · Wings, body & antennae',ian:'Crisp wing edges · Bold stained-glass veins',eliza:'Clean ink-like contours · Stained-glass vein map'},
   midtones:{eliza:'Value contrast · Deeper forewing orange vs pale golden hindwing'},
   finish:{luke:'Bright orange wings · Black edges & dots',ian:'Velvety black borders · Keep white pearl dots bright',eliza:'Rich Value 5 black borders & veins · Protect crisp white marginal dots'}
  },
  cues:{
   look:{
    luke:'Look at the monarch butterfly sipping from the yellow flower! Find his tall pointed top wing, his round bottom wing, and his two curly antennae.',
    ian:'Look closely at how the wings stack: the rounder bottom wing sits right in front of the tall top wing, and all the black veins fan out like spokes from one spot.',
    eliza:'Study the geometry before drawing: the leading edge of the forewing climbs steeply at 52°, the rounded hindwing overlaps it cleanly in front, and the bright orange forewing is a deeper value than the pale golden underside of the hindwing.'
   },
   shapes:{
    luke:'Draw whisper-light! Make a tall slanted teardrop for the top wing, a big round fan for the bottom wing, and a small bean for his body.',
    ian:'Hold your pencil back for whisper-light ghost shapes: draw a long slanted oval for the tall forewing, a rounder oval overlapping it for the hindwing, and small ovals for the head and thorax.',
    eliza:'Block in whisper-light ghost forms: the sweeping forewing oval at -52°, the overlapping hindwing fan, small head circle, thorax oval, and a loose oval underneath for the flower perch.'
   },
   construction:{
    ian:'Draw a straight light guide along the tall front edge of the top wing, then fan light vein lines outward from the wing hinge by his body. Sweep two thin curved lines out for his antennae.',
    eliza:'Lock in the steep leading-edge line from thorax to apex, then radiate construction lines from the wing hinge out to the outer scalloped edge to space your veins evenly. Sight the total wing height against the flower width.'
   },
   contour:{
    luke:'Slowly trace the smooth outside edges of both wings, his dark body, his two long legs on the flower, and his two curly antennae!',
    ian:'Draw crisp, smooth outer edges around both wings—no scratchy lines—then trace the bold stained-glass veins branching across the hindwing and forewing.',
    eliza:'Pull clean, confident contours around the scalloped wing margins, keeping the hindwing cleanly overlapping the forewing. Map the stained-glass vein cells cleanly, draw the delicate curved antennae in one smooth flick each, and erase stray ghost lines.'
   },
   midtones:{
    eliza:'Shade the wing panels in Value 2–3 using smooth, even strokes that follow the vein direction: notice the forewing panel is a richer, slightly darker midtone than the paler golden hindwing. Leave the white border spots completely untouched.'
   },
   finish:{
    luke:'Color his wings bright orange and gold, trace the black borders thick and dark, and leave tiny white polka dots along the edge!',
    ian:'Make it look like stained glass! Press firmly for the velvety black wing borders, veins, and spotted body, carefully leaving the tiny white pearl dots clean white paper.',
    eliza:'Bring it to a museum-clean finish: deepen the black wing margins, veins, and body to a solid velvety Value 5, carefully preserving the crisp white marginal dots (dab with a pointed eraser tip if any gray crept in), and softly suggest the flower beneath.'
   }
  }
 },

 horse:{
  name:'Draft Horse',stage:'Stage 4 · Sighting & 3D Light',skill:'Sighting & Proportions',monthTag:'',
  img:'assets/horse.jpg',ar:'1104 / 710',ar2:'1.5549',
  credit:{title:'Ardennerpäerd',author:'Wikimedia Commons contributor',lic:'CC BY 2.0',url:'https://commons.wikimedia.org/wiki/File:Ardennerp%C3%A4erd.jpg'},
  warm:[
   'Follow the gentle hill from his strong round rump down his back, then down his neck to the grass.',
   'Compare how tall his body is to how tall his legs are—they are almost equal!',
   'Notice which legs stand straight up and which front leg steps back at an angle.'
  ],
  tech:{
   look:{luke:'Eyes first · Strong back & grazing nose',ian:'Eyes first · Compare body & leg height',eliza:'Sighting · Body-to-leg ratio & hoof baseline'},
   shapes:{luke:'Whisper-light · Big barrel, neck & head',ian:'Ghost ovals · Match each leg’s true slant',eliza:'Ghost forms · Barrel, rump, sloping neck & 4 exact leg angles'},
   construction:{ian:'Ground line · Line up all four hooves & nose',eliza:'Spine line of action, plumb lines & body/leg proportion sighting'},
   contour:{luke:'Slow snail line · Fluffy hooves & mane',ian:'Smooth back & neck · Flowing mane & white nose',eliza:'Clean anatomical contours · Overlap far legs & crisp ear/muzzle'},
   midtones:{eliza:'Rounded belly shading & directional coat/mane strokes (Value 2→3)'},
   finish:{luke:'Color brown coat · Black mane & boots',ian:'Dark feathered legs, black mane & bright white nose',eliza:'Cross-hatch dark legs & mane (Value 5) · Protect sunlit rump & white muzzle'}
  },
  cues:{
   look:{
    luke:'Look at the big gentle horse eating grass! See his big round tummy, his long dark mane, and his fluffy black boots.',
    ian:'Look and measure before drawing: his body is about as tall as his legs, and notice how his far front leg angles backward (\) while his near front leg stands straight.',
    eliza:'Observe the proportions and stance: the body depth roughly equals the leg length, all four hooves and the grazing muzzle touch one level baseline, and overhead sunlight brightens his rump and shoulder while darkening his belly and feathered lower legs.'
   },
   shapes:{
    luke:'Draw whisper-light! Make one huge oval for his body, a thick slanted oval going down for his neck, and a smaller oval reaching the grass for his head.',
    ian:'Sketch whisper-light ghost ovals: a big barrel oval, a round rump circle, a thick neck sloping down-left (/), a tapered head oval, and four leg ovals—watch that the far front leg tilts back (\)!',
    eliza:'Block in whisper-light ghost forms: the barrel oval (-8°), strong hindquarters circle, sloping neck (-52°), tapered head wedge (+11°), and all four leg ovals—double-check the backward slant (-27°) of the far front leg.'
   },
   construction:{
    ian:'Draw one flat ground line across the bottom so all four hooves and his grazing nose rest on the same grass! Connect his rump, back, and neck with one sweeping curve.',
    eliza:'Sweep the line of action from rump over the withers down the neck to the muzzle. Draw the level ground baseline, drop vertical plumb lines from withers to front hoof and rump to hind hoof, and verify body height ≈ leg height.'
   },
   contour:{
    luke:'Trace slowly around his ear, head, fluffy mane, big back, and four sturdy legs. Give him a gentle eye and a bright white patch on his nose!',
    ian:'Draw one smooth outline along his back, rump, and sturdy feathered legs—avoid scratchy lines. Add his pointed ear, gentle eye, flowing mane, short tail, and the curved line of his white muzzle.',
    eliza:'Refine into clean anatomical contours with clear overlap where the near legs pass in front of the far legs. Carve the muscular shoulder, cheek jaw, ear, and flared feathery hooves, then gently erase stray construction lines.'
   },
   midtones:{
    eliza:'Build 3D volume in Value 2–3: curve soft hatching along the underside of his barrel and under his neck to turn the cylinder of his body. Add directional pencil strokes sweeping down his neck and hindquarters to suggest his glossy chestnut coat.'
   },
   finish:{
    luke:'Color his warm brown coat, make his mane, tail, and fluffy boots dark black, and leave his nose bright white!',
    ian:'Bring out the rich contrast! Shade his dark feathered lower legs, black mane, and tail nice and dark, add grass tufts around his hooves, and keep his white muzzle and sunny rump bright.',
    eliza:'Finish with strong value separation: cross-hatch his black feathered lower legs, mane, and tail to a rich Value 4–5 with feathered hair flicks at the edges. Protect the bright white muzzle and sunlit curve of his rump (lift softly with an eraser corner), and ground his hooves with subtle grass shadow.'
   }
  }
 },

 aqueduct:{
  name:'Roman Aqueduct',stage:'Stage 4 · Sighting & 3D Light',skill:'Light, Shadow & 3D Depth',monthTag:'Month 4 · Rome',
  img:'assets/aqueduct.jpg',ar:'1280 / 853',ar2:'1.5006',
  credit:{title:'Pont du Gard SE Provence',author:'Wolfgang Moroder',lic:'CC BY-SA 3.0',url:'https://commons.wikimedia.org/wiki/File:Pont_du_Gard_SE_Provence.jpg'},
  warm:[
   'Notice how the bridge looks tall on the right and squeezes shorter as it travels away to the left.',
   'Count the three stacked levels of Roman arches—giant at the bottom, medium in the middle, tiny on top.',
   'Find the sunlight hitting the left sides of the stone pillars and the dark shadow tucked inside every arch.'
  ],
  tech:{
   look:{luke:'Eyes first · 3 stacked arch bridges',ian:'Eyes first · Big on right, smaller on left',eliza:'Sighting · 1-point perspective & sunlit vs shaded stone'},
   shapes:{luke:'Whisper-light · 3 stacked strips & doors',ian:'Ghost boxes · 3 tapering tiers + semicircular arches',eliza:'Perspective envelopes · 3 stacked tiers & graduated arches'},
   construction:{ian:'Squeezing lines · Stack pillars straight above each other',eliza:'Converging vanishing lines & vertical pier plumb lines'},
   contour:{luke:'Slow snail line · Neat curved arches',ian:'Crisp stone ledges · Careful round arch tops',eliza:'Architectural contours · 3D pier thickness & cornice moldings'},
   midtones:{eliza:'Vertical hatching on shaded pier sides · Horizontal stone courses'},
   finish:{luke:'Color warm golden stone · Dark shadows inside arches',ian:'Darkest shadow inside every arch · Bright sunny stone',eliza:'Value 5 cross-hatch inside arch vaults · Protect sunlit left edges & walkway'}
  },
  cues:{
   look:{
    luke:'Look at this giant Roman bridge called the Pont du Gard! It has three rows of round arches stacked right on top of each other to carry water across the river.',
    ian:'Look at how it shrinks into the distance: the arches on the right are big and wide, and they get smaller and closer together as they march to the left!',
    eliza:'Study the perspective and dramatic light: all horizontal stone ledges converge gently toward a vanishing point off to the left, while warm left-side sunlight illuminates the left pier faces and plunges every arch underside into deep shadow.'
   },
   shapes:{
    luke:'Draw whisper-light! Sketch three long strips stacked like a layer cake—slightly wider on the right—then tuck round rainbow arches inside them.',
    ian:'With whisper-light ghost lines, draw the three tapering bridge strips from right to left. Inside the middle strip, lightly place five round-topped arches that get slightly smaller as they go left.',
    eliza:'Block in the three tapering tier envelopes first using whisper-light straight lines (keep your wrist steady and pull from the elbow). Place the graduated semicircular arches along Tier 2, narrowing both width and height toward the left.'
   },
   construction:{
    ian:'Check that your bridge lines squeeze gently closer together on the left, and drop straight vertical lines so each middle pillar stands right on top of a bottom pillar!',
    eliza:'Verify your converging perspective lines across all three cornices, then drop crisp vertical plumb lines down each pier—Roman engineers stacked Tier 2 piers directly over Tier 1 piers to carry the stone weight.'
   },
   contour:{
    luke:'Trace slowly along the straight ledges and curve carefully over each rainbow arch! Add the river peeking underneath.',
    ian:'Firm up the straight stone ledges and smooth semicircular arches—take your time so each arch top is a clean curve. Add the little row of tiny arches along the very top tier!',
    eliza:'Draw crisp architectural contours: refine the three cornice ledges, the rhythmic row of small Tier 3 arches, the 3D inner thickness of the Tier 2 and Tier 1 arches, and the subtle horizontal pier cap moldings. Lift stray ghost lines.'
   },
   midtones:{
    eliza:'Build 3D masonry depth in Value 2–3: shade the right-facing stone sides of each pier with neat vertical hatching, and add a few light horizontal stone-block lines on the nearest piers so the stone feels massive without overdrawing every brick.'
   },
   finish:{
    luke:'Color the ancient stones warm sandy yellow, shade dark cozy shadows inside each arch, and add green trees along the hills!',
    ian:'Make the arches look truly 3D! Press firmly to fill the shadowed underside of every arch nice and dark, while leaving the sunny left edges and walkway bright golden-white.',
    eliza:'Push the architectural drama to a finished piece: cross-hatch the deepest Value 5 shadow inside every arch vault (intrados) so the bridge pops in 3D. Keep the sunlit left pier edges and walkway bright (lift with an eraser edge if needed), and frame the base with loose scumbled foliage.'
   }
  }
 },

 hare:{
  name:'Dürer’s Young Hare',stage:'Stage 5 · Master Copy',skill:'Master Copy & Finishing Polish',monthTag:'',
  img:'assets/hare.jpg',ar:'1280 / 1414',ar2:'0.9052',
  credit:{title:'Young Hare (Feldhase), 1502',author:'Albrecht Dürer',lic:'Public domain',url:'https://commons.wikimedia.org/wiki/File:Albrecht_D%C3%BCrer_-_Hare,_1502_-_Google_Art_Project.jpg'},
  warm:[
   'Look at this 500-year-old painting by Albrecht Dürer! Notice the V-shape his two tall ears make.',
   'Follow the soft diagonal shadow falling to the right from the bright window light on the left.',
   'Look closely at his dark eye—Dürer even painted the tiny white reflection of his studio window!'
  ],
  tech:{
   look:{luke:'Eyes first · Big cozy body & tall V-ears',ian:'Eyes first · Compare ear height to head',eliza:'Master study · Ear V-angle, fur flow & window light'},
   shapes:{luke:'Whisper-light · Big egg, head & two ears',ian:'Ghost ovals · Tilted left ear & straight right ear',eliza:'Ghost forms · Body egg, haunch, head, V-ears & paws'},
   construction:{ian:'Ear V-angle · Face lines & sloping paw line',eliza:'Ear axes, face cross, paw baseline & ear-to-head sighting'},
   contour:{luke:'Slow snail line · Ears, paws & whiskers',ian:'Soft furry edge · Dark eye & long whiskers',eliza:'Varied fur-edge contour · Inner ear fold, toes & delicate whiskers'},
   midtones:{eliza:'Dürer’s layered fur feathering · Cool grey haunch & warm back (Value 2→3)'},
   finish:{luke:'Soft fur strokes · Cozy shadow on the right',ian:'Dark eye with tiny white window dot · Soft cast shadow',eliza:'Deep ear/eye darks (Value 5) · Crisp eye catchlight, lifted ear rim & soft cast shadow'}
  },
  cues:{
   look:{
    luke:'Look at this famous little bunny painted over 500 years ago! Spot his big cozy round body, his two super-tall ears making a V, and his two front paws reaching forward.',
    ian:'Look like a master artist before drawing: notice how his left ear tilts out to the left while his right ear stands straight up, and his ears are even taller than his head!',
    eliza:'Study Albrecht Dürer’s 1502 masterpiece: notice the compact egg silhouette, the crisp V-angle of the ears (left ear tilted -36°, right ear nearly vertical), the upper-left window light, and the soft diagonal cast shadow grounding him to the right.'
   },
   shapes:{
    luke:'Draw whisper-light! Start with one big cozy egg for his body, a circle on the right for his head, and two long skinny ovals for his tall V-shaped ears.',
    ian:'Use whisper-light ghost lines: draw a big tilted egg for his body, a tucked oval on the left for his haunch, a round head, two tall ear ovals (one tilted left, one straight up), and an oval for his outstretched paws.',
    eliza:'Block in whisper-light ghost shapes: the tilted body egg (+14°), tucked hind haunch oval on the left, round head circle, left ear (-36°), right ear (-3°), and outstretched paw oval (+24°). Sight the ear height—it is taller than the head.'
   },
   construction:{
    ian:'Draw light center lines up both ears to lock in their V-shape, add a gentle eye line across his face, and draw a slanting baseline from his back foot to his front paws.',
    eliza:'Establish the ear V-axes, wrap the curved face centerline and angled eye line around his 3/4 head, and draw the diagonal ground baseline from haunch to claws. Sight ear height against head height with your pencil.'
   },
   contour:{
    luke:'Trace slowly around his tall ears, round fluffy back, and front paws! Add his dark shiny eye, tiny nose, and long swooping whiskers.',
    ian:'Instead of one hard wire line, use gentle short fur-edge strokes around his back and cheeks. Draw his inner ear fold, toes, dark eye, little Y-shaped nose, and quick light flicks for his long whiskers!',
    eliza:'Follow Dürer’s master contour: use soft, broken directional strokes along the furry silhouette rather than a stiff wire outline. Define the hollow inside the left ear, the haunch fold, paw toes, eye, nose, and fast tapered flicks for the whiskers. Lift stray ghost lines.'
   },
   midtones:{
    eliza:'Layer Value 2–3 midtones using Dürer’s signature feathering: build hundreds of short, overlapping pencil strokes that follow the exact fur flow—curving down his haunch, sweeping back along his spine, and radiating along his ears. Shade the cooler grey lower haunch slightly deeper.'
   },
   finish:{
    luke:'Brush soft furry pencil strokes over his coat, add a gentle grey shadow on the floor to his right, and leave a tiny white sparkle in his dark eye!',
    ian:'Give it the master finish! Make his eye and inner ear shadow nice and dark, leave a tiny bright white sparkle in his eye, brush a soft grey shadow stretching to the right, and sign the year at the bottom just like Dürer!',
    eliza:'Bring your master study to full polish: deepen his eye, inner ear hollow, and claw tips to Value 5 while protecting the iconic tiny white window catchlight in his eye. Lift the bright pale fur rim along the left ear and fluffy white flank with an eraser corner, blend a soft diagonal cast shadow to the right, and add your own little artist monogram underneath!'
   }
  }
 }
};

/* ---------- 8 core drawing techniques for the Technique Guide modal ---------- */
const TECHNIQUES=[
 {
  name:'Contour & Ghost Lines',
  what:'Whisper-light planning lines (ghost lines) followed by one slow, steady outline (contour).',
  how:'Hold the pencil farther back for ghost lines; move closer and pull one smooth snail-slow line—no hairy chicken-scratch.',
  best:'Blocking in shapes & clean outer edges',
  svg:'<svg viewBox="0 0 80 80"><ellipse cx="40" cy="40" rx="26" ry="18" fill="none" stroke="#9ab4cc" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M14 42 C 18 22, 62 20, 66 40 C 64 58, 22 60, 14 42 Z" fill="none" stroke="#221f1c" stroke-width="2.6" stroke-linecap="round"/></svg>'
 },
 {
  name:'Hatching',
  what:'Neat parallel lines placed side by side to create smooth tone and shadow.',
  how:'Pull evenly spaced strokes in one direction. Closer lines = darker value; wider spacing = lighter value.',
  best:'Shading flat or gently curved surfaces',
  svg:'<svg viewBox="0 0 80 80"><g stroke="#221f1c" stroke-width="1.8" stroke-linecap="round"><path d="M12 24 L32 10 M12 34 L44 10 M12 44 L56 10 M12 54 L68 12 M16 64 L68 24 M26 70 L68 38 M38 70 L68 48 M50 70 L68 58"/></g></svg>'
 },
 {
  name:'Cross-Hatching',
  what:'A second (or third) layer of angled hatching lines drawn across the first layer.',
  how:'Lay down clean hatching first, then cross it at a gentle angle (not a stiff checkerboard) to deepen the shadow.',
  best:'Deepest core shadows, dark wings & stone vaults',
  svg:'<svg viewBox="0 0 80 80"><g stroke="#221f1c" stroke-width="1.6" stroke-linecap="round"><path d="M12 28 L38 10 M12 40 L52 10 M12 52 L66 12 M16 64 L68 26 M28 70 L68 40 M42 70 L68 52"/><path d="M12 52 L38 70 M12 40 L52 70 M12 28 L66 68 M18 16 L68 54 M32 10 L68 38" opacity=".8"/></g></svg>'
 },
 {
  name:'Feathering',
  what:'Short, quick, tapered strokes that start firmer and lift off the paper to a soft point.',
  how:'Flick your wrist lightly in the exact direction hair, fur, or feathers grow, overlapping rows like shingles.',
  best:'Fur (fox, hare, horse) & owl feathers',
  svg:'<svg viewBox="0 0 80 80"><g stroke="#221f1c" stroke-linecap="round"><path d="M16 26 L30 16 M24 30 L40 18 M34 32 L52 18 M46 32 L64 18" stroke-width="2"/><path d="M14 46 L30 34 M24 50 L42 36 M36 52 L54 38 M48 52 L66 38" stroke-width="1.8"/><path d="M18 66 L34 54 M30 68 L48 56 M44 68 L62 56" stroke-width="1.5"/></g></svg>'
 },
 {
  name:'Stippling',
  what:'Hundreds of tiny dots clustered close together for dark areas and spread out for light areas.',
  how:'Tap the pencil tip straight down gently—never jab—to build rich bumpy texture without any lines.',
  best:'Acorn caps, tree bark, pebbles & noses',
  svg:'<svg viewBox="0 0 80 80"><g fill="#221f1c"><circle cx="18" cy="22" r="2"/><circle cx="24" cy="18" r="2"/><circle cx="22" cy="28" r="2.2"/><circle cx="30" cy="24" r="2"/><circle cx="16" cy="34" r="2.2"/><circle cx="26" cy="36" r="2"/><circle cx="34" cy="32" r="1.8"/><circle cx="18" cy="46" r="2.2"/><circle cx="28" cy="48" r="2"/><circle cx="38" cy="42" r="1.6"/><circle cx="46" cy="30" r="1.5"/><circle cx="52" cy="38" r="1.4"/><circle cx="44" cy="52" r="1.5"/><circle cx="58" cy="48" r="1.2"/><circle cx="64" cy="58" r="1.1"/><circle cx="24" cy="58" r="2"/><circle cx="34" cy="60" r="1.8"/><circle cx="16" cy="60" r="2.2"/></g></svg>'
 },
 {
  name:'Scumbling',
  what:'Tiny overlapping circular scribbles that build soft, cloudy, organic texture.',
  how:'Keep your pencil tip on the paper and make tiny loose loops with light pressure, overlapping to darken.',
  best:'Foliage, bushes, wool & bumpy acorn scales',
  svg:'<svg viewBox="0 0 80 80"><path d="M18 30 C14 22,26 18,28 28 C30 38,16 42,22 32 C28 22,42 20,44 30 C46 40,32 46,38 34 C44 22,58 24,58 34 C58 44,44 50,50 40 C56 30,68 38,62 50 C56 62,40 60,44 50 C48 40,30 46,28 56 C26 66,14 60,20 48" fill="none" stroke="#221f1c" stroke-width="1.6" stroke-linecap="round"/></svg>'
 },
 {
  name:'Blending',
  what:'Softening pencil strokes into a smooth, velvety gradient from dark to light.',
  how:'Layer light hatching first, then gently rub with a tissue, cotton swab, or clean fingertip from dark toward light.',
  best:'Smooth acorn shells, cast shadows & soft skies',
  svg:'<svg viewBox="0 0 80 80"><defs><linearGradient id="tg-bl" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#221f1c" stop-opacity=".85"/><stop offset="55%" stop-color="#221f1c" stop-opacity=".35"/><stop offset="100%" stop-color="#221f1c" stop-opacity=".03"/></linearGradient></defs><rect x="10" y="14" width="60" height="52" rx="8" fill="url(#tg-bl)"/></svg>'
 },
 {
  name:'Lifting Highlights',
  what:'Using a clean eraser edge or corner like a white pencil to pull bright shines back out of shading.',
  how:'Pinch or tilt a clean eraser to a sharp edge and dab or sweep once where sunlight gleams brightest.',
  best:'Eye sparkles, shiny acorns, sunlit ridges & white fur',
  svg:'<svg viewBox="0 0 80 80"><rect x="10" y="14" width="60" height="52" rx="8" fill="#443f3a" opacity=".78"/><ellipse cx="38" cy="38" rx="18" ry="8" transform="rotate(-24 38 38)" fill="#fffdf8"/><circle cx="54" cy="28" r="3.5" fill="#fffdf8"/></svg>'
 }
];

/* ---------- state & persistence ---------- */
const LS_KEY='studio-coach-v1';
let saved={};
try{saved=JSON.parse(localStorage.getItem(LS_KEY)||localStorage.getItem('studio-coach-poc-v1')||'{}')}catch(e){}
let subj=SUBJ[saved.subj]?saved.subj:'owl';
let age=AGES[saved.age]?saved.age:'eliza';
let step=0;
let opacity=1;
let stamps=saved.stamps||{};
let warmTimer=null, warmSec=60;

function persist(){
 try{localStorage.setItem(LS_KEY,JSON.stringify({subj,age,stamps}))}catch(e){}
}

/* ---------- tiny sound chime ---------- */
let ctx=null;
function ac(){if(!ctx) try{ctx=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}
function chime(freq=520,dur=.09){
 if(!ctx) return;
 try{
  const o=ctx.createOscillator(), g=ctx.createGain();
  o.type='sine'; o.frequency.value=freq;
  g.gain.setValueAtTime(.045,ctx.currentTime);
  g.gain.exponentialRampToValueAtTime(.0001,ctx.currentTime+dur);
  o.connect(g); g.connect(ctx.destination); o.start(); o.stop(ctx.currentTime+dur);
 }catch(e){}
}

/* ---------- speech ---------- */
function stopSpeak(){
 try{speechSynthesis.cancel()}catch(e){}
 $('#speakBtn').classList.remove('speaking');
 $('#speakBtn span').textContent='Read aloud';
}
function speak(text){
 stopSpeak();
 if(!('speechSynthesis' in window)) return;
 const u=new SpeechSynthesisUtterance(text);
 u.rate=.94; u.pitch=1.02;
 u.onend=u.onerror=()=>stopSpeak();
 $('#speakBtn').classList.add('speaking');
 $('#speakBtn span').textContent='Stop';
 speechSynthesis.speak(u);
}

/* ---------- layer lookup ---------- */
function layerKeyFor(s,a,k){
 if(k==='look') return null;
 if(a==='luke'){
  if(k==='shapes') return s+'-shapes-luke';
  if(k==='contour' || k==='finish') return s+'-outline-luke';
 }
 return s+'-'+k;
}

/* ---------- rendering ---------- */
function fitPaper(){
 const st=$('#stage'), pp=$('#paper');
 const S=SUBJ[subj];
 const sw=st.clientWidth-24, sh=st.clientHeight-24;
 if(sw<=0||sh<=0) return;
 const ar=+S.ar2;
 pp.classList.toggle('wide', (sw/sh) < ar);
}

function renderSubject(){
 const S=SUBJ[subj];
 const idx=SUBJ_ORDER.indexOf(subj)+1;
 $('#subjPickImg').src=S.img;
 $('#subjPickName').textContent=S.name;
 $('#subjPickSkill').textContent=S.stage+' ('+idx+'/'+SUBJ_ORDER.length+')';
 $('#photo').src=S.img;
 $('#photo').alt=S.name;
 $('#paper').style.setProperty('--ar', S.ar);
 document.documentElement.style.setProperty('--sar', S.ar2);
 fitPaper();
}

function renderSteps(){
 const stList=AGES[age].steps;
 const box=$('#steps');
 box.dataset.n=String(stList.length);
 box.innerHTML=stList.map((s,i)=>'<button class="step" data-i="'+i+'" role="tab" aria-selected="'+(i===step)+'"><i>'+(i+1)+'</i><span>'+s.t+'</span></button>').join('');
 $('#scrub').max=stList.length-1;
 $('#scrub').value=step;
 $('#prev').disabled=(step===0);
 $('#next').disabled=(step===stList.length-1);
}

function renderLayer(){
 const stObj=AGES[age].steps[step];
 const lk=layerKeyFor(subj,age,stObj.k);
 const ov=$('#ov');
 if(!lk || !window.LAYERS || !window.LAYERS[lk]){
  ov.classList.add('fade');
  ov.innerHTML='';
 }else{
  const L=window.LAYERS[lk];
  ov.setAttribute('viewBox', L.vb);
  ov.innerHTML=L.svg;
  ov.classList.remove('fade');
 }
 $('#stagelabel').textContent=SUBJ[subj].name+' · Step '+(step+1)+' of '+AGES[age].steps.length+': '+stObj.t;
}

function renderCue(){
 const S=SUBJ[subj];
 const stObj=AGES[age].steps[step];
 const k=stObj.k;
 $('#cueStep').textContent='Step '+(step+1)+' of '+AGES[age].steps.length;
 $('#cueTitle').textContent=stObj.t;
 const techTxt=(S.tech[k] && S.tech[k][age]) || '';
 $('#cueTech').textContent=techTxt;
 $('#cueTech').hidden=!techTxt;
 $('#cueText').textContent=(S.cues[k] && S.cues[k][age]) || '';
}

function renderOpacity(){
 $('#photo').style.opacity=opacity;
 $('#opSlider').value=Math.round(opacity*100);
 $$('#photoSeg button').forEach(b=>{
  const v=+b.dataset.op;
  b.classList.toggle('on', Math.abs(v-opacity)<0.06);
 });
}

function renderStamps(){
 const key=subj+'-'+age;
 const has=!!stamps[key];
 $('#stampmark span').textContent=AGES[age].name+' drew this!';
 $('#stampmark').classList.toggle('show', has);
 $('#stampBtn span').textContent=has ? 'Stamped in sketchbook!' : 'I drew this in my sketchbook!';

 const chips=[];
 for(const a of ['luke','ian','eliza']){
  const n=SUBJ_ORDER.filter(s=>stamps[s+'-'+a]).length;
  if(n>0) chips.push('<span class="st-chip">✓ '+AGES[a].name+': '+n+'/'+SUBJ_ORDER.length+' drawn</span>');
 }
 $('#stamps').innerHTML=chips.join('');
}

function renderAges(){
 $$('.age').forEach(b=>b.setAttribute('aria-checked', String(b.dataset.age===age)));
}

function renderAll(){
 renderAges();
 renderSteps();
 renderLayer();
 renderCue();
 renderOpacity();
 renderStamps();
}

/* ---------- actions ---------- */
function setSubject(s){
 if(!SUBJ[s]) return;
 subj=s; step=0; opacity=1;
 stopSpeak(); stopWarm();
 persist();
 renderSubject();
 renderAll();
 chime(480,.07);
}
function setAge(a){
 if(!AGES[a]) return;
 age=a;
 step=Math.min(step, AGES[age].steps.length-1);
 stopSpeak();
 persist();
 renderAll();
 chime(560,.07);
}
function setStep(i,withSound=true){
 const max=AGES[age].steps.length-1;
 const n=Math.max(0,Math.min(max,i));
 if(n===step && withSound) return;
 step=n;
 stopSpeak();
 renderSteps();
 renderLayer();
 renderCue();
 if(withSound) chime(440 + step*45, .07);
}

function stamp(){
 const key=subj+'-'+age;
 stamps[key]=stamps[key]?0:1;
 persist();
 renderStamps();
 chime(stamps[key]?680:360, .12);
}

/* ---------- 1-minute eye warm-up ---------- */
function stopWarm(){
 if(warmTimer){clearInterval(warmTimer); warmTimer=null;}
 $('#warmup').hidden=true;
 $('#warmBtn span').textContent='1-Min Eye Warm-Up';
}
function startWarm(){
 stopSpeak();
 warmSec=60;
 const prompts=SUBJ[subj].warm;
 const ring=$('#wuFg');
 const C=276.46;
 const upd=()=>{
  $('#wuNum').textContent=warmSec;
  ring.style.strokeDashoffset=String(C*(1-warmSec/60));
  const pi=warmSec>40?0:(warmSec>20?1:2);
  $('#wuText').textContent=prompts[pi];
 };
 upd();
 $('#warmup').hidden=false;
 $('#warmBtn span').textContent='Stop Warm-Up';
 warmTimer=setInterval(()=>{
  warmSec--;
  if(warmSec<=0){stopWarm(); chime(720,.18); return;}
  upd();
 },1000);
}

/* ---------- modals ---------- */
function openModal(html){
 $('#sheet').innerHTML=html;
 $('#modal').hidden=false;
}
function closeModal(){ $('#modal').hidden=true; }

function openLibrary(){
 const cards=SUBJ_ORDER.map((id,idx)=>{
  const S=SUBJ[id];
  const doneKids=['luke','ian','eliza'].filter(a=>stamps[id+'-'+a]).map(a=>'<span class="lc-done">✓ '+AGES[a].name+'</span>').join('');
  const monthTag=S.monthTag?'<span class="lc-month">'+S.monthTag+'</span>':'';
  return '<button class="lib-card'+(id===subj?' active':'')+'" data-pick="'+id+'">'+
   '<img src="'+S.img+'" alt="">'+
   '<div class="lc-body">'+
    '<span class="lc-stage">'+(idx+1)+'. '+S.stage+'</span>'+
    '<span class="lc-title">'+S.name+'</span>'+
    '<span class="lc-skill">'+S.skill+'</span>'+
    ((monthTag||doneKids)?'<div class="lc-badges">'+monthTag+doneKids+'</div>':'')+
   '</div></button>';
 }).join('');
 openModal(
  '<div class="sh-head"><h2>Choose a Drawing Subject</h2><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button></div>'+
  '<p class="sh-sub">8 subjects across a 5-stage skill path—from basic shapes to a master copy.</p>'+
  '<div class="lib-grid">'+cards+'</div>'
 );
 $$('#sheet .lib-card').forEach(b=>b.addEventListener('click',()=>{
  ac(); setSubject(b.dataset.pick); closeModal();
 }));
}

function openTechGuide(){
 const cards=TECHNIQUES.map(t=>
  '<div class="tech-card"><div class="tech-swatch">'+t.svg+'</div><div class="tech-body"><h3>'+t.name+'</h3><p>'+t.what+' '+t.how+'</p><small>Best for: '+t.best+'</small></div></div>'
 ).join('');
 openModal(
  '<div class="sh-head"><h2>Pencil Technique Guide</h2><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button></div>'+
  '<p class="sh-sub">8 studio techniques to build real form, texture, and polish on paper.</p>'+
  '<div class="tech-grid">'+cards+'</div>'+
  '<div class="val-bar"><b>5-Step Value Scale (Light → Deepest Dark)</b><div class="val-steps">'+
   '<div class="val-box"><i style="background:#fffdf8"></i><span>1 · Highlight</span></div>'+
   '<div class="val-box"><i style="background:#dcd6cb"></i><span>2 · Light</span></div>'+
   '<div class="val-box"><i style="background:#a79e92"></i><span>3 · Midtone</span></div>'+
   '<div class="val-box"><i style="background:#5d564e"></i><span>4 · Shadow</span></div>'+
   '<div class="val-box"><i style="background:#221f1c"></i><span>5 · Deep Dark</span></div>'+
  '</div></div>'
 );
}

function openCredits(){
 const rows=SUBJ_ORDER.map(id=>{
  const S=SUBJ[id], c=S.credit;
  return '<div class="cred-item"><b>'+S.name+':</b> '+c.title+' by '+c.author+' ('+c.lic+'), Wikimedia Commons.</div>';
 }).join('');
 openModal(
  '<div class="sh-head"><h2>Photo & Art Credits</h2><button class="mx" aria-label="Close"><svg><use href="#i-close"/></svg></button></div>'+
  '<p class="sh-sub">All reference photographs and master artworks are public domain or Creative Commons from Wikimedia Commons.</p>'+
  '<div class="cred-list">'+rows+'</div>'
 );
}

/* ---------- events ---------- */
$('#subjPickBtn').addEventListener('click',()=>{ac(); openLibrary()});
$('#techBtn').addEventListener('click',()=>{ac(); openTechGuide()});
$('#creditsBtn').addEventListener('click',()=>{ac(); openCredits()});
$$('.age').forEach(b=>b.addEventListener('click',()=>{ac(); setAge(b.dataset.age)}));
$('#steps').addEventListener('click',e=>{const b=e.target.closest('.step'); if(b){ac(); setStep(+b.dataset.i)}});
$('#scrub').addEventListener('input',e=>setStep(+e.target.value));
$('#prev').addEventListener('click',()=>{ac(); setStep(step-1)});
$('#next').addEventListener('click',()=>{ac(); setStep(step+1)});
$$('#photoSeg button').forEach(b=>b.addEventListener('click',()=>{opacity=+b.dataset.op; renderOpacity()}));
$('#opSlider').addEventListener('input',e=>{opacity=+e.target.value/100; renderOpacity()});
$('#speakBtn').addEventListener('click',()=>{ac(); if($('#speakBtn').classList.contains('speaking')) stopSpeak(); else speak($('#cueText').textContent)});
$('#warmBtn').addEventListener('click',()=>{ if($('#warmup').hidden) startWarm(); else stopWarm(); });
$('#wuSkip').addEventListener('click',()=>{stopWarm(); stopSpeak();});
$('#stampBtn').addEventListener('click',()=>{ac(); stamp()});
$('#modal').addEventListener('click',e=>{ if(e.target===$('#modal')||e.target.closest('.mx')) closeModal(); });
document.addEventListener('keydown',e=>{
 if(!$('#modal').hidden){ if(e.key==='Escape') closeModal(); return; }
 if(e.key==='ArrowRight') setStep(step+1);
 if(e.key==='ArrowLeft') setStep(step-1);
});
window.addEventListener('resize',fitPaper);

renderSubject();
renderAll();

window.SC={
 setStep, setSubject, setAge,
 setOpacity(o){opacity=o; renderOpacity();},
 openLibrary, openTechGuide, openCredits, closeModal,
 get state(){return {subj,age,step,opacity};}
};
})();
