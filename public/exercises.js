/* EM-Move — home-only movement library. All movements use only bodyweight, a mat, 5–20 lb dumbbells, or unanchored resistance bands. */
const EXERCISES = [
  // Lower body / squat pattern
  {id:'body-squat',name:'Slow bodyweight squats',type:'squat',gear:'none',level:'all',dose:'10–12 reps',cue:'Use a comfortable depth and a slow 3-second lowering phase.'},
  {id:'squat-pulse',name:'Squat + pause',type:'squat',gear:'none',level:'all',dose:'8–10 reps',cue:'Pause briefly at the bottom without collapsing your chest.'},
  {id:'goblet-squat',name:'Goblet squats',type:'squat',gear:'dumbbells',level:'all',dose:'8–12 reps',cue:'Hold one 5–20 lb dumbbell near your chest. Keep your weight balanced through your feet.'},
  {id:'db-squat',name:'Dumbbell squats',type:'squat',gear:'dumbbells',level:'all',dose:'8–12 reps',cue:'Let dumbbells hang at your sides and push evenly through your whole foot.'},
  {id:'band-squat',name:'Resistance band squats',type:'squat',gear:'bands',level:'all',dose:'10–15 reps',cue:'For a long band, stand on it and hold the ends at shoulder height. Keep tension controlled.'},
  // Hip hinge / glutes
  {id:'glute-bridge',name:'Mat glute bridges',type:'hinge',gear:'none',level:'all',dose:'12–15 reps',cue:'Press through your heels and squeeze glutes at the top without over-arching.'},
  {id:'hip-hinge',name:'Bodyweight hip hinges',type:'hinge',gear:'none',level:'all',dose:'10–12 reps',cue:'Push your hips back, keep a neutral back, then stand tall.'},
  {id:'bridge-march',name:'Glute bridge marches',type:'hinge',gear:'none',level:'all',dose:'8 / side',cue:'Keep hips level as you slowly lift one foot at a time.'},
  {id:'db-rdl',name:'Dumbbell Romanian deadlifts',type:'hinge',gear:'dumbbells',level:'all',dose:'8–12 reps',cue:'Hold 5–20 lb dumbbells close to your legs, soften knees, and hinge through hips.'},
  {id:'db-bridge',name:'Weighted glute bridges',type:'hinge',gear:'dumbbells',level:'all',dose:'10–15 reps',cue:'Secure one dumbbell across your hips with both hands, using the mat for cushioning.'},
  {id:'band-goodmorning',name:'Resistance band good mornings',type:'hinge',gear:'bands',level:'all',dose:'10–12 reps',cue:'For a long band, stand on it and place the other side across your shoulders, then hinge gently.'},
  // Upper push
  {id:'knee-pushup',name:'Knee push-ups on the mat',type:'push',gear:'none',level:'all',dose:'6–10 reps',cue:'Keep a straight line from knees to shoulders; shorten range if needed.'},
  {id:'mat-pushup',name:'Mat push-ups',type:'push',gear:'none',level:'regular',dose:'6–12 reps',cue:'Lower your chest with control, keeping core braced.'},
  {id:'wall-pushup',name:'Wall push-ups',type:'push',gear:'none',level:'all',dose:'8–12 reps',cue:'Maintain a straight body line and gently bend elbows.'},
  {id:'floor-press',name:'Dumbbell floor press',type:'push',gear:'dumbbells',level:'all',dose:'8–12 reps',cue:'On your mat, bend knees and press 5–20 lb dumbbells upward with wrists stacked.'},
  {id:'db-shoulder',name:'Dumbbell shoulder press',type:'push',gear:'dumbbells',level:'all',dose:'8–10 reps',cue:'Start with lighter 5 lb dumbbells. Exhale as you press without arching your back.'},
  {id:'db-lateral',name:'Dumbbell lateral raises',type:'push',gear:'dumbbells',level:'all',dose:'10–12 reps',cue:'Use light dumbbells, often 5 lb; lift only to shoulder height without shrugging.'},
  // Upper pull (no door anchors needed)
  {id:'reverse-snow',name:'Prone reverse snow angels',type:'pull',gear:'none',level:'all',dose:'8–12 reps',cue:'Lie face down on your mat, lifting arms gently and sweeping them slowly.'},
  {id:'prone-w',name:'Prone W raises',type:'pull',gear:'none',level:'all',dose:'10–12 reps',cue:'Lie face down on your mat and draw elbows into a W. Lift a few inches without shrugging or straining your neck.'},
  {id:'floor-swimmer',name:'Prone swimmer lifts',type:'pull',gear:'none',level:'regular',dose:'8 reps',cue:'Keep the movement small and controlled; avoid pulling through your neck.'},
  {id:'db-row',name:'Controlled dumbbell rows',type:'pull',gear:'dumbbells',level:'all',dose:'8–12 reps',cue:'Hinge at the hips, keep your back neutral, and row with a manageable dumbbell. Lower slowly; stop before shoulders shrug.'},
  {id:'db-reverse-fly',name:'Light reverse fly',type:'pull',gear:'dumbbells',level:'all',dose:'10–12 reps',cue:'Start with no weight or your lightest dumbbells. Keep a soft elbow bend and focus on smooth control, not heavy loads.'},
  {id:'band-pullapart',name:'Resistance band pull-aparts',type:'pull',gear:'bands',level:'all',dose:'12–15 reps',cue:'Use light tension with a long band. Keep ribs down and pull slowly with shoulders relaxed; no anchor needed.'},
  {id:'band-row',name:'Seated resistance band rows',type:'pull',gear:'bands',level:'all',dose:'10–12 reps',cue:'Loop a long band under both feet while seated on your mat. Draw elbows back gently, pause, and release slowly.'},
  // Back & posture: shoulder-blade control, mid-back and rear-shoulder endurance
  {id:'prone-t',name:'Prone T raises',type:'pull',gear:'none',level:'all',dose:'10–12 reps',cue:'Lie on your mat with arms out in a T. Lift gently, keeping shoulders away from ears and forehead close to the mat.'},
  {id:'prone-y',name:'Prone Y lifts',type:'pull',gear:'none',level:'all',dose:'8–10 reps',cue:'Reach arms into a Y and lift only as far as you can without arching your lower back or shrugging.'},
  {id:'wall-slide',name:'Wall slides',type:'pull',gear:'none',level:'all',dose:'10 controlled reps',cue:'Stand with your back near a wall and slowly slide arms upward, keeping ribs relaxed. Use a pain-free range.'},
  {id:'band-external',name:'Band external rotations',type:'pull',gear:'bands',level:'all',dose:'10–12 reps',cue:'With a light long band held between hands, keep elbows near your ribs and gently rotate forearms outward. No anchor required.'},
  // Unilateral / glute emphasis
  {id:'step-back',name:'Reverse lunges',type:'unilateral',gear:'none',level:'all',dose:'8 / side',cue:'Step back slowly and use a wall for balance if needed.'},
  {id:'side-lunge',name:'Side lunges',type:'unilateral',gear:'none',level:'all',dose:'8 / side',cue:'Keep one leg straighter while sitting back into the stepping hip.'},
  {id:'split-squat',name:'Bodyweight split squats',type:'unilateral',gear:'none',level:'all',dose:'8 / side',cue:'Take a comfortable split stance and lower vertically without rushing.'},
  {id:'db-lunge',name:'Dumbbell reverse lunges',type:'unilateral',gear:'dumbbells',level:'regular',dose:'8 / side',cue:'Hold light dumbbells at sides, step backward, and control the return.'},
  {id:'single-rdl',name:'Single-leg dumbbell hinge',type:'unilateral',gear:'dumbbells',level:'regular',dose:'8 / side',cue:'Lightly touch a wall with one hand for balance and use one 5–10 lb dumbbell.'},
  {id:'band-side-step',name:'Resistance band lateral steps',type:'unilateral',gear:'bands',level:'all',dose:'10 / side',cue:'If you have a loop band, place it above knees. Otherwise do unbanded side steps.'},
  // Core / posture
  {id:'deadbug',name:'Dead bugs on the mat',type:'core',gear:'none',level:'all',dose:'8 / side',cue:'Keep lower back gently pressed toward the mat and move slowly.'},
  {id:'side-plank',name:'Side plank on knees',type:'core',gear:'none',level:'all',dose:'20–30 sec / side',cue:'Align shoulder over forearm and keep hips lifted.'},
  {id:'plank',name:'Forearm plank',type:'core',gear:'none',level:'all',dose:'20–40 sec',cue:'Brace your stomach and glutes while breathing normally.'},
  {id:'bird-dog',name:'Bird dogs',type:'core',gear:'none',level:'all',dose:'8 / side',cue:'On hands and knees, reach opposite arm and leg without twisting your hips.'},
  {id:'heel-tap-core',name:'Supine alternating heel taps',type:'core',gear:'none',level:'all',dose:'12 / side',cue:'Lie on your back with knees bent, reach side to side without straining your neck.'},
  {id:'suitcase',name:'Dumbbell suitcase hold',type:'core',gear:'dumbbells',level:'all',dose:'30 sec / side',cue:'Hold one 5–20 lb dumbbell at your side and stand tall without leaning.'},
  {id:'band-deadbug',name:'Band-resisted dead bugs',type:'core',gear:'bands',level:'regular',dose:'8 / side',cue:'Hold the band taut between hands above chest while alternating leg extensions.'},
  // Apartment-friendly conditioning
  {id:'march',name:'March in place',type:'cardio',gear:'none',level:'all',dose:'60 sec',cue:'March briskly in a small space; no jumping.'},
  {id:'step-touch',name:'Side-to-side step touches',type:'cardio',gear:'none',level:'all',dose:'60 sec',cue:'Add arm swings and keep the movement comfortable.'},
  {id:'shadow-box',name:'Low-impact shadow boxing',type:'cardio',gear:'none',level:'all',dose:'60 sec',cue:'Alternate gentle punches and small steps; keep wrists straight.'},
  {id:'skater-step',name:'Low-impact skater steps',type:'cardio',gear:'none',level:'all',dose:'60 sec',cue:'Shift weight from side to side with no hopping.'},
  // Mat mobility
  {id:'catcow',name:'Cat-cow',type:'mobility',gear:'none',level:'all',dose:'45 sec',cue:'On your mat, round and lengthen your back with each breath.'},
  {id:'thread',name:'Thread-the-needle',type:'mobility',gear:'none',level:'all',dose:'30 sec / side',cue:'Rotate gently through your upper back, moving slowly.'},
  {id:'child-pose',name:'Child’s pose',type:'mobility',gear:'none',level:'all',dose:'45 sec',cue:'Let your hips rest toward heels, with arms extended as comfortable.'},
  {id:'figure-four',name:'Supine figure-four stretch',type:'mobility',gear:'none',level:'all',dose:'30 sec / side',cue:'Lie on your mat and gently draw the bent leg toward you.'},
  {id:'hip-flexor',name:'Kneeling hip-flexor stretch',type:'mobility',gear:'none',level:'all',dose:'30 sec / side',cue:'Place the back knee on your mat and slightly tuck your pelvis.'},
  {id:'shoulder-circle',name:'Shoulder rolls and circles',type:'mobility',gear:'none',level:'all',dose:'45 sec',cue:'Move your shoulders slowly in both directions.'}
];
