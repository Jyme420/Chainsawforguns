-- Trees Into Cashflow course material. Paste all of this into Supabase > SQL Editor and click Run.
-- Safe to run again: it updates lessons with the same title and keeps any videos you uploaded.
alter table public.lessons add column if not exists body text;

-- Remove the old placeholder lessons that never got a video.
delete from public.lessons where video_path is null and title in (
  'Your starter gear list','Blake''s hitch and figure eight','Throwline and your first ascent','Limb walking and redirects',
  'Clean pruning cuts','Lowering limbs safely','Finding and pricing jobs','Start here');

update public.lessons set module=$tic$Welcome: two paths into tree work$tic$, position=101, description=$tic$What you'll learn, how to use the lessons, and the one rule that keeps you alive.$tic$, body=$tic$Welcome to Trees Into Cashflow. You probably found this course through the video: a guy in a cowboy hat, up a pine tree, working the rope. This course takes you from that video to your first paid day in a tree. You can run a chainsaw aloft, or build your income without one. Both paths are in here.

!video[The climb from the video. By the end of this course you'll know every part of what you see here.](/lessons/clip-ascent.mp4)

### What you'll be able to do by the end


- Pick, inspect and wear the right climbing gear
- Tie the knots every climber uses, without looking
- Set a line, get up a tree and move around it while staying tied in
- Run a top-handle chainsaw aloft safely, if you choose that path
- Help with rigging and groundwork the way a real crew does it
- Know the jobs that pay climbers and groundies, and how to get hired or quote your own work

### How to use the lessons
1. **Go in order.** Every module builds on the one before it. Don't skip Safety.
2. **Read, then watch, then practice on the ground.** Each lesson has written notes. Videos are added as they're filmed.
3. **Use the checklist at the end of each module.** If you can't do every item without help, repeat the module.

### The one rule
> **Online lessons teach the knowledge. They don't replace hands-on training.** Practice every knot, every system and every rescue step on the ground, low and slow, with an experienced climber watching, before you ever work at height. Tree work is one of the most dangerous jobs in the country. Respect it.

### What this course does not teach
Work near power lines (that needs special line-clearance certification), crane removals, and felling big trees from the ground. Saw work of any kind also needs hands-on practice with an experienced trainer. We'll tell you where to get that training in the last module.$tic$ where product_id='course' and title=$tic$How this course works$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Welcome: two paths into tree work$tic$, 101, $tic$How this course works$tic$, $tic$What you'll learn, how to use the lessons, and the one rule that keeps you alive.$tic$, $tic$Welcome to Trees Into Cashflow. You probably found this course through the video: a guy in a cowboy hat, up a pine tree, working the rope. This course takes you from that video to your first paid day in a tree. You can run a chainsaw aloft, or build your income without one. Both paths are in here.

!video[The climb from the video. By the end of this course you'll know every part of what you see here.](/lessons/clip-ascent.mp4)

### What you'll be able to do by the end


- Pick, inspect and wear the right climbing gear
- Tie the knots every climber uses, without looking
- Set a line, get up a tree and move around it while staying tied in
- Run a top-handle chainsaw aloft safely, if you choose that path
- Help with rigging and groundwork the way a real crew does it
- Know the jobs that pay climbers and groundies, and how to get hired or quote your own work

### How to use the lessons
1. **Go in order.** Every module builds on the one before it. Don't skip Safety.
2. **Read, then watch, then practice on the ground.** Each lesson has written notes. Videos are added as they're filmed.
3. **Use the checklist at the end of each module.** If you can't do every item without help, repeat the module.

### The one rule
> **Online lessons teach the knowledge. They don't replace hands-on training.** Practice every knot, every system and every rescue step on the ground, low and slow, with an experienced climber watching, before you ever work at height. Tree work is one of the most dangerous jobs in the country. Respect it.

### What this course does not teach
Work near power lines (that needs special line-clearance certification), crane removals, and felling big trees from the ground. Saw work of any kind also needs hands-on practice with an experienced trainer. We'll tell you where to get that training in the last module.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$How this course works$tic$);

update public.lessons set module=$tic$Welcome: two paths into tree work$tic$, position=102, description=$tic$Saw work aloft, climbing, groundwork, rigging, sales and more. Where the money is.$tic$, body=$tic$Most people think tree work means running a chainsaw. On a real crew, the saw is one tool. The money goes to the people who can **climb, cut safely aloft, rig, move wood and sell the job.** Some roles need a saw and some don't. You pick your path.

![Two paths into tree work. Both start with learning to climb safely, and both can lead to your own business.](/lessons/two-paths.svg)

### Roles on a tree crew
| Role | What you do | Why it pays |
|---|---|---|
| **Climber (saw work)** | Prune and take down trees aloft with a top-handle chainsaw | The most in-demand skill on most crews |
| **Climber (no-saw tasks)** | Set lines, install rigging, prune with a handsaw and pole saw, remove deadwood | Crews always need people who are comfortable aloft |
| **Groundie** | Run the lowering line, drag brush, feed the chipper, keep the drop zone clear | Every crew needs them, and good ones get promoted |
| **Rigger** | Set blocks and lowering devices, manage friction, plan how wood comes down | Rigging skill is what separates pros from hacks |
| **Storm crew** | Help clear and secure trees after storms | Busy, urgent work |
| **Estimator / sales** | Walk properties, spot problems, write and sell the quote | Many companies pay commission. Good sellers earn the most |
| **Specialty installs** | Holiday lights, swings, cameras, cabling and bracing | Small jobs with strong pay per hour |

### How the pay works
Pay depends a lot on your area, your skills and who you work for. Groundies usually start at the bottom of the scale, and climbers and riggers earn more as they prove themselves. Sales roles often pay a base plus commission. In Module 8 you'll learn how to find out what crews pay where you live, and how to price your own jobs.

### Your action step
Write down which two roles sound most like you. Keep them in mind as you go through the course.$tic$ where product_id='course' and title=$tic$The jobs in tree work, with and without a saw$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Welcome: two paths into tree work$tic$, 102, $tic$The jobs in tree work, with and without a saw$tic$, $tic$Saw work aloft, climbing, groundwork, rigging, sales and more. Where the money is.$tic$, $tic$Most people think tree work means running a chainsaw. On a real crew, the saw is one tool. The money goes to the people who can **climb, cut safely aloft, rig, move wood and sell the job.** Some roles need a saw and some don't. You pick your path.

![Two paths into tree work. Both start with learning to climb safely, and both can lead to your own business.](/lessons/two-paths.svg)

### Roles on a tree crew
| Role | What you do | Why it pays |
|---|---|---|
| **Climber (saw work)** | Prune and take down trees aloft with a top-handle chainsaw | The most in-demand skill on most crews |
| **Climber (no-saw tasks)** | Set lines, install rigging, prune with a handsaw and pole saw, remove deadwood | Crews always need people who are comfortable aloft |
| **Groundie** | Run the lowering line, drag brush, feed the chipper, keep the drop zone clear | Every crew needs them, and good ones get promoted |
| **Rigger** | Set blocks and lowering devices, manage friction, plan how wood comes down | Rigging skill is what separates pros from hacks |
| **Storm crew** | Help clear and secure trees after storms | Busy, urgent work |
| **Estimator / sales** | Walk properties, spot problems, write and sell the quote | Many companies pay commission. Good sellers earn the most |
| **Specialty installs** | Holiday lights, swings, cameras, cabling and bracing | Small jobs with strong pay per hour |

### How the pay works
Pay depends a lot on your area, your skills and who you work for. Groundies usually start at the bottom of the scale, and climbers and riggers earn more as they prove themselves. Sales roles often pay a base plus commission. In Module 8 you'll learn how to find out what crews pay where you live, and how to price your own jobs.

### Your action step
Write down which two roles sound most like you. Keep them in mind as you go through the course.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$The jobs in tree work, with and without a saw$tic$);

update public.lessons set module=$tic$Welcome: two paths into tree work$tic$, position=103, description=$tic$Your starter budget, what to buy new, and what can wait.$tic$, body=$tic$Climbing gear isn't cheap, but you don't need everything on day one. Here's how to spend smart.

### Always buy new, and from a real arborist supplier
Anything that holds your life: **saddle (harness), climbing rope, carabiners, lanyard, friction cord and helmet.** Never buy these used. You can't know how they were stored, loaded or dropped.

### A starter kit
- **Arborist saddle** made for tree work (not a rock-climbing harness)
- **Climbing line**, 11 to 13 mm arborist rope, at least 150 ft
- **Friction hitch cord** (or a mechanical device later) and a **micro pulley**
- **Locking carabiners**: auto-locking, double or triple action, rated for life support
- **Adjustable flip line / lanyard** for your second point of attachment
- **Climbing helmet** with chin strap, plus **eye and ear protection**
- **Throw line and throw weights** with a storage cube
- **Handsaw** and a **pole saw** for pruning
- **When you're ready for saw work:** a top-handle chainsaw, a saw lanyard, and cut-resistant chaps or chainsaw pants
- **Boots** with good ankle support, and **gloves**

### What can wait
Mechanical rope wrenches, ascenders, SRS systems, climbing spikes (only for removals, never for pruning) and fancy bags. Learn the basics first.

### Budget tips
- Prices change, so compare two or three arborist suppliers before you buy.
- Buy a kit from one supplier to make sure everything works together.
- Keep receipts and the paperwork that comes with each item. You'll use it to track the age of your gear.

> **Safety:** Every life-support item has a strength rating and a retirement rule from its maker. Read the paperwork. If anything has been shock-loaded, cut, burned by chemicals or has unknown history, retire it.$tic$ where product_id='course' and title=$tic$What gear costs and what to buy first$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Welcome: two paths into tree work$tic$, 103, $tic$What gear costs and what to buy first$tic$, $tic$Your starter budget, what to buy new, and what can wait.$tic$, $tic$Climbing gear isn't cheap, but you don't need everything on day one. Here's how to spend smart.

### Always buy new, and from a real arborist supplier
Anything that holds your life: **saddle (harness), climbing rope, carabiners, lanyard, friction cord and helmet.** Never buy these used. You can't know how they were stored, loaded or dropped.

### A starter kit
- **Arborist saddle** made for tree work (not a rock-climbing harness)
- **Climbing line**, 11 to 13 mm arborist rope, at least 150 ft
- **Friction hitch cord** (or a mechanical device later) and a **micro pulley**
- **Locking carabiners**: auto-locking, double or triple action, rated for life support
- **Adjustable flip line / lanyard** for your second point of attachment
- **Climbing helmet** with chin strap, plus **eye and ear protection**
- **Throw line and throw weights** with a storage cube
- **Handsaw** and a **pole saw** for pruning
- **When you're ready for saw work:** a top-handle chainsaw, a saw lanyard, and cut-resistant chaps or chainsaw pants
- **Boots** with good ankle support, and **gloves**

### What can wait
Mechanical rope wrenches, ascenders, SRS systems, climbing spikes (only for removals, never for pruning) and fancy bags. Learn the basics first.

### Budget tips
- Prices change, so compare two or three arborist suppliers before you buy.
- Buy a kit from one supplier to make sure everything works together.
- Keep receipts and the paperwork that comes with each item. You'll use it to track the age of your gear.

> **Safety:** Every life-support item has a strength rating and a retirement rule from its maker. Read the paperwork. If anything has been shock-loaded, cut, burned by chemicals or has unknown history, retire it.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$What gear costs and what to buy first$tic$);

update public.lessons set module=$tic$Safety first$tic$, position=201, description=$tic$The real risks, and the habits that keep professional climbers working for decades.$tic$, body=$tic$Tree work is consistently ranked among the most dangerous jobs in the United States. The big killers are **falls, being struck by falling wood, and electrocution.** Almost every accident comes down to a skipped step, a rushed decision or someone working outside their training.

### Habits that keep pros alive
- **Plan every climb before leaving the ground.** Where's the tie-in point? Where does wood land? How would someone get you down?
- **Stay tied in, every moment, from the ground up.** And use two points of attachment whenever you're using a cutting tool or repositioning.
- **Inspect your gear every single day,** before the first climb.
- **Never work alone.** A trained person on the ground has to be able to reach you.
- **Know when to say no.** Dead trees, storm damage, power lines and bad weather call for experts and special equipment.

### The industry standard
In the U.S., tree care safety is set by the **ANSI Z133 Safety Requirements for Arboricultural Operations.** Employers and insurers use it. Get a copy and read the climbing section once you finish this course.

> **Safety:** If any lesson in this course conflicts with the gear maker's instructions or the Z133 standard, follow the maker and the standard.$tic$ where product_id='course' and title=$tic$Why tree work is dangerous, and how pros stay safe$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Safety first$tic$, 201, $tic$Why tree work is dangerous, and how pros stay safe$tic$, $tic$The real risks, and the habits that keep professional climbers working for decades.$tic$, $tic$Tree work is consistently ranked among the most dangerous jobs in the United States. The big killers are **falls, being struck by falling wood, and electrocution.** Almost every accident comes down to a skipped step, a rushed decision or someone working outside their training.

### Habits that keep pros alive
- **Plan every climb before leaving the ground.** Where's the tie-in point? Where does wood land? How would someone get you down?
- **Stay tied in, every moment, from the ground up.** And use two points of attachment whenever you're using a cutting tool or repositioning.
- **Inspect your gear every single day,** before the first climb.
- **Never work alone.** A trained person on the ground has to be able to reach you.
- **Know when to say no.** Dead trees, storm damage, power lines and bad weather call for experts and special equipment.

### The industry standard
In the U.S., tree care safety is set by the **ANSI Z133 Safety Requirements for Arboricultural Operations.** Employers and insurers use it. Get a copy and read the climbing section once you finish this course.

> **Safety:** If any lesson in this course conflicts with the gear maker's instructions or the Z133 standard, follow the maker and the standard.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Why tree work is dangerous, and how pros stay safe$tic$);

update public.lessons set module=$tic$Safety first$tic$, position=202, description=$tic$What to wear on every job and why each piece matters.$tic$, body=$tic$Personal protective equipment (PPE) is the last thing between you and an injury. Wear it every time, even for a "quick" job.

- **Helmet:** a climbing-style helmet rated for tree work, with the chin strap fastened. Falling branches and bumping into limbs are everyday hazards.
- **Eye protection:** safety glasses or a mesh or clear visor. Sawdust, bark and twigs find your eyes fast.
- **Hearing protection:** needed around chippers, stump grinders and saws, even if you're not the one running them.
- **Gloves:** protect your hands from rope burn and bark. Take them off for fine knot work if you need to, then put them back on.
- **Boots:** sturdy, with ankle support and good grip.
- **Clothing:** fitted, nothing loose that can catch in rope or equipment. High-visibility vests are a must near roads.

### Check yourself before every climb
Helmet strapped, glasses on, gloves handy, nothing loose, phone secured.$tic$ where product_id='course' and title=$tic$PPE: helmet, eye and ear protection, gloves, boots$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Safety first$tic$, 202, $tic$PPE: helmet, eye and ear protection, gloves, boots$tic$, $tic$What to wear on every job and why each piece matters.$tic$, $tic$Personal protective equipment (PPE) is the last thing between you and an injury. Wear it every time, even for a "quick" job.

- **Helmet:** a climbing-style helmet rated for tree work, with the chin strap fastened. Falling branches and bumping into limbs are everyday hazards.
- **Eye protection:** safety glasses or a mesh or clear visor. Sawdust, bark and twigs find your eyes fast.
- **Hearing protection:** needed around chippers, stump grinders and saws, even if you're not the one running them.
- **Gloves:** protect your hands from rope burn and bark. Take them off for fine knot work if you need to, then put them back on.
- **Boots:** sturdy, with ankle support and good grip.
- **Clothing:** fitted, nothing loose that can catch in rope or equipment. High-visibility vests are a must near roads.

### Check yourself before every climb
Helmet strapped, glasses on, gloves handy, nothing loose, phone secured.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$PPE: helmet, eye and ear protection, gloves, boots$tic$);

update public.lessons set module=$tic$Safety first$tic$, position=203, description=$tic$Before anyone climbs: the meeting and the marked-off area that prevent most accidents.$tic$, body=$tic$Every pro crew starts with a **job briefing**, a short talk where everyone learns the plan.



### What a job briefing covers
1. What work is being done, and in what order
2. Hazards: power lines, dead wood, roads, structures, weather, insects
3. Who climbs, who runs the ropes, who watches the drop zone
4. Communication: the calls and signals the crew will use
5. **Emergency plan:** who is the rescuer, where's the first-aid kit, what's the address for 911

### The drop zone
The drop zone is the area where wood or tools could fall. Mark it with cones or tape.

![Top view of a drop zone. The groundie waits outside the cones until the climber answers "Come in."](/lessons/drop-zone.svg)

- Nobody enters without the climber's OK. Use the call **"Coming in?"** and wait for **"Come in."**
- The climber calls **"Headache!"** or **"Stand clear!"** before anything drops.
- Keep customers, pets and kids far outside it.$tic$ where product_id='course' and title=$tic$The job briefing and drop zone$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Safety first$tic$, 203, $tic$The job briefing and drop zone$tic$, $tic$Before anyone climbs: the meeting and the marked-off area that prevent most accidents.$tic$, $tic$Every pro crew starts with a **job briefing**, a short talk where everyone learns the plan.



### What a job briefing covers
1. What work is being done, and in what order
2. Hazards: power lines, dead wood, roads, structures, weather, insects
3. Who climbs, who runs the ropes, who watches the drop zone
4. Communication: the calls and signals the crew will use
5. **Emergency plan:** who is the rescuer, where's the first-aid kit, what's the address for 911

### The drop zone
The drop zone is the area where wood or tools could fall. Mark it with cones or tape.

![Top view of a drop zone. The groundie waits outside the cones until the climber answers "Come in."](/lessons/drop-zone.svg)

- Nobody enters without the climber's OK. Use the call **"Coming in?"** and wait for **"Come in."**
- The climber calls **"Headache!"** or **"Stand clear!"** before anything drops.
- Keep customers, pets and kids far outside it.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$The job briefing and drop zone$tic$);

update public.lessons set module=$tic$Safety first$tic$, position=204, description=$tic$How to look at a tree from the ground and decide whether it's safe to climb.$tic$, body=$tic$Before you climb, walk all the way around the tree and look up. You're inspecting your workplace.

![Warning signs to look for from the ground before any climb.](/lessons/hazard-tree.svg)

### Warning signs
- **Dead wood:** dead limbs (no leaves, flaking bark) can break off when touched
- **Hangers:** broken limbs stuck in the canopy, ready to fall
- **Cracks and splits** in the trunk or big unions
- **Rot and cavities:** mushrooms, soft wood, hollow sounds, oozing
- **Root problems:** lifted soil, cut roots, leaning that's new
- **Weak unions:** tight V-shaped forks with bark trapped inside
- **Insects and animals:** bees, wasps, snakes, nests

### When not to climb
If the tie-in point is questionable, or the tree is dead, cracked or badly decayed, **don't climb it.** Those trees need a bucket truck, crane or a crew with removal experience. Walking away is a pro move.

> **Safety:** Your tie-in point must be strong and healthy enough to hold you in a fall. Pick a live, solid limb or the trunk, and test the system from the ground before you leave it.$tic$ where product_id='course' and title=$tic$Hazard trees: dead wood, cracks, rot and hangers$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Safety first$tic$, 204, $tic$Hazard trees: dead wood, cracks, rot and hangers$tic$, $tic$How to look at a tree from the ground and decide whether it's safe to climb.$tic$, $tic$Before you climb, walk all the way around the tree and look up. You're inspecting your workplace.

![Warning signs to look for from the ground before any climb.](/lessons/hazard-tree.svg)

### Warning signs
- **Dead wood:** dead limbs (no leaves, flaking bark) can break off when touched
- **Hangers:** broken limbs stuck in the canopy, ready to fall
- **Cracks and splits** in the trunk or big unions
- **Rot and cavities:** mushrooms, soft wood, hollow sounds, oozing
- **Root problems:** lifted soil, cut roots, leaning that's new
- **Weak unions:** tight V-shaped forks with bark trapped inside
- **Insects and animals:** bees, wasps, snakes, nests

### When not to climb
If the tie-in point is questionable, or the tree is dead, cracked or badly decayed, **don't climb it.** Those trees need a bucket truck, crane or a crew with removal experience. Walking away is a pro move.

> **Safety:** Your tie-in point must be strong and healthy enough to hold you in a fall. Pick a live, solid limb or the trunk, and test the system from the ground before you leave it.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Hazard trees: dead wood, cracks, rot and hangers$tic$);

update public.lessons set module=$tic$Safety first$tic$, position=205, description=$tic$The rule that never bends.$tic$, body=$tic$Electrocution is one of the top causes of death in tree work. Electricity can jump to you through branches, tools and wet rope, and you don't have to touch the line itself to be killed.

![Keep at least 10 feet between you, your tools and any overhead line.](/lessons/power-line.svg)

### The rules
- **Assume every line is live,** including service drops to houses.
- **Stay at least 10 feet away** from any overhead line unless you're a qualified line-clearance arborist. Higher voltages need more distance.
- If a tree or branch is touching or near a line, **don't touch it. Call the utility company.**
- Keep ropes, pole saws and tools away from lines too.

This course doesn't teach line-clearance work. It needs special training and certification. If you want that career later, the utility line-clearance industry trains its own people.$tic$ where product_id='course' and title=$tic$Power lines: stay away and call the experts$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Safety first$tic$, 205, $tic$Power lines: stay away and call the experts$tic$, $tic$The rule that never bends.$tic$, $tic$Electrocution is one of the top causes of death in tree work. Electricity can jump to you through branches, tools and wet rope, and you don't have to touch the line itself to be killed.

![Keep at least 10 feet between you, your tools and any overhead line.](/lessons/power-line.svg)

### The rules
- **Assume every line is live,** including service drops to houses.
- **Stay at least 10 feet away** from any overhead line unless you're a qualified line-clearance arborist. Higher voltages need more distance.
- If a tree or branch is touching or near a line, **don't touch it. Call the utility company.**
- Keep ropes, pole saws and tools away from lines too.

This course doesn't teach line-clearance work. It needs special training and certification. If you want that career later, the utility line-clearance industry trains its own people.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Power lines: stay away and call the experts$tic$);

update public.lessons set module=$tic$Climbing gear and knots$tic$, position=301, description=$tic$What each piece does and how the system fits together.$tic$, body=$tic$Your climbing system is a chain. Every link has to be strong, compatible and used the right way.

![The main parts of a doubled-rope climbing system.](/lessons/climbing-system.svg)

![A working climber's saddle, bridge and gear. Notice how the rope runs from the saddle up to the tie-in.](/lessons/photo-gear.jpg)

### The main parts
- **Saddle:** an arborist harness with a bridge (a short rope or strap across the front) where you connect your climbing system. It's built for hanging comfortably for hours.
- **Climbing line:** arborist rope, usually 11 to 13 mm. Static or low-stretch, made for friction hitches and tree work.
- **Friction hitch or device:** grabs the rope to hold you, and slides when you move it, so you can go up and down.
- **Micro pulley:** sits under the hitch and "tends" it, so you can take up slack with one hand.
- **Carabiners:** connect parts of the system. For life support, use **auto-locking** carabiners (double or triple action) rated for climbing.
- **Lanyard (flip line):** an adjustable second rope you wrap around the trunk or a limb. It's your second point of attachment.

### Compatibility matters
Carabiners must sit in their connection points without being cross-loaded or levered over edges. Ropes and hitch cords must be sized to work together. When in doubt, buy a matched system from an arborist supplier and follow the instructions.$tic$ where product_id='course' and title=$tic$Saddle, ropes, carabiners and lanyards explained$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing gear and knots$tic$, 301, $tic$Saddle, ropes, carabiners and lanyards explained$tic$, $tic$What each piece does and how the system fits together.$tic$, $tic$Your climbing system is a chain. Every link has to be strong, compatible and used the right way.

![The main parts of a doubled-rope climbing system.](/lessons/climbing-system.svg)

![A working climber's saddle, bridge and gear. Notice how the rope runs from the saddle up to the tie-in.](/lessons/photo-gear.jpg)

### The main parts
- **Saddle:** an arborist harness with a bridge (a short rope or strap across the front) where you connect your climbing system. It's built for hanging comfortably for hours.
- **Climbing line:** arborist rope, usually 11 to 13 mm. Static or low-stretch, made for friction hitches and tree work.
- **Friction hitch or device:** grabs the rope to hold you, and slides when you move it, so you can go up and down.
- **Micro pulley:** sits under the hitch and "tends" it, so you can take up slack with one hand.
- **Carabiners:** connect parts of the system. For life support, use **auto-locking** carabiners (double or triple action) rated for climbing.
- **Lanyard (flip line):** an adjustable second rope you wrap around the trunk or a limb. It's your second point of attachment.

### Compatibility matters
Carabiners must sit in their connection points without being cross-loaded or levered over edges. Ropes and hitch cords must be sized to work together. When in doubt, buy a matched system from an arborist supplier and follow the instructions.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Saddle, ropes, carabiners and lanyards explained$tic$);

update public.lessons set module=$tic$Climbing gear and knots$tic$, position=302, description=$tic$A daily check that takes three minutes and could save your life.$tic$, body=$tic$Inspect every life-support item **before every work day,** and log it.

### Rope
Run the whole length through your hands. Look and feel for **cuts, glazing (shiny, melted spots), flat or stiff sections, core showing through the cover, chemical stains or fuzzy, worn areas.**

### Saddle and lanyard
Check stitching, webbing, buckles and the bridge. Look for **cuts, fraying, burns and worn bridge rope.**

### Carabiners and hardware
Gates must close and lock on their own every time. Look for **cracks, sharp edges, grooves worn by rope, and corrosion.**

### Retire it if
- It's been in a big fall or shock-loaded
- It's past the maker's lifespan
- It shows any damage above, or you're not sure
- It came in contact with chemicals like gas, oil or battery acid

> **Safety:** "When in doubt, throw it out." Cut retired rope into short pieces so nobody climbs on it by mistake.$tic$ where product_id='course' and title=$tic$Inspecting and retiring gear$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing gear and knots$tic$, 302, $tic$Inspecting and retiring gear$tic$, $tic$A daily check that takes three minutes and could save your life.$tic$, $tic$Inspect every life-support item **before every work day,** and log it.

### Rope
Run the whole length through your hands. Look and feel for **cuts, glazing (shiny, melted spots), flat or stiff sections, core showing through the cover, chemical stains or fuzzy, worn areas.**

### Saddle and lanyard
Check stitching, webbing, buckles and the bridge. Look for **cuts, fraying, burns and worn bridge rope.**

### Carabiners and hardware
Gates must close and lock on their own every time. Look for **cracks, sharp edges, grooves worn by rope, and corrosion.**

### Retire it if
- It's been in a big fall or shock-loaded
- It's past the maker's lifespan
- It shows any damage above, or you're not sure
- It came in contact with chemicals like gas, oil or battery acid

> **Safety:** "When in doubt, throw it out." Cut retired rope into short pieces so nobody climbs on it by mistake.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Inspecting and retiring gear$tic$);

update public.lessons set module=$tic$Climbing gear and knots$tic$, position=303, description=$tic$Blake's hitch, figure eight, bowline, running bowline and clove hitch: what each is for.$tic$, body=$tic$You need a short list of knots that you can tie with your eyes closed. Practice each one 50 times on the ground.

> **Watch it tied:** step-by-step animations of every knot in this lesson are at [Animated Knots: arborist knots](https://www.animatedknots.com/arborist-knots), including the [Blake's hitch](https://www.animatedknots.com/blakes-hitch-knot). Watch one, then tie it 50 times.

### Figure eight stopper
Tied at the end of your climbing line so the rope can't slip through your system. **Every climbing line gets a stopper knot.**

### Blake's hitch
A friction hitch tied with the tail of your climbing line. It holds you when weighted and slides when you push it. Classic for doubled-rope climbing. Dress it neatly with all wraps snug and the tail secured with a stopper knot.

### Distel or VT hitch
Friction hitches tied with a separate hitch cord between two carabiners. Common on modern systems with a micro pulley.

### Bowline and running bowline
The bowline makes a fixed loop that's easy to untie. A running bowline makes a loop that tightens around a limb, which is handy for sending gear up and for some rigging.

### Clove hitch
Fast, adjustable hitch for securing rope to a carabiner or tool.

### How to check a knot
**Tie it, dress it, set it, check it.** Dress means every strand lies neatly without crossing. Set means pull it tight. Check means a second look, ideally by your partner, every time.

> **Safety:** A friction hitch that's tied wrong may hold on the ground and slip at height. Always test your system low, with your feet just off the ground, before climbing higher.$tic$ where product_id='course' and title=$tic$The core knots$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing gear and knots$tic$, 303, $tic$The core knots$tic$, $tic$Blake's hitch, figure eight, bowline, running bowline and clove hitch: what each is for.$tic$, $tic$You need a short list of knots that you can tie with your eyes closed. Practice each one 50 times on the ground.

> **Watch it tied:** step-by-step animations of every knot in this lesson are at [Animated Knots: arborist knots](https://www.animatedknots.com/arborist-knots), including the [Blake's hitch](https://www.animatedknots.com/blakes-hitch-knot). Watch one, then tie it 50 times.

### Figure eight stopper
Tied at the end of your climbing line so the rope can't slip through your system. **Every climbing line gets a stopper knot.**

### Blake's hitch
A friction hitch tied with the tail of your climbing line. It holds you when weighted and slides when you push it. Classic for doubled-rope climbing. Dress it neatly with all wraps snug and the tail secured with a stopper knot.

### Distel or VT hitch
Friction hitches tied with a separate hitch cord between two carabiners. Common on modern systems with a micro pulley.

### Bowline and running bowline
The bowline makes a fixed loop that's easy to untie. A running bowline makes a loop that tightens around a limb, which is handy for sending gear up and for some rigging.

### Clove hitch
Fast, adjustable hitch for securing rope to a carabiner or tool.

### How to check a knot
**Tie it, dress it, set it, check it.** Dress means every strand lies neatly without crossing. Set means pull it tight. Check means a second look, ideally by your partner, every time.

> **Safety:** A friction hitch that's tied wrong may hold on the ground and slip at height. Always test your system low, with your feet just off the ground, before climbing higher.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$The core knots$tic$);

update public.lessons set module=$tic$Climbing gear and knots$tic$, position=304, description=$tic$How to get your rope into the tree from the ground.$tic$, body=$tic$You don't climb to get your rope up. You **throw** it.

!video[Working the climbing system at the base of the tree before heading up.](/lessons/clip-system.mp4)

### Steps
1. **Pick your tie-in point (TIP):** a strong, live union high in the tree, centered over your work area.
2. **Throw the weight** with an underhand swing, or use a big-shot slingshot. Aim just over the union you want.
3. **Isolate the line:** make sure it goes over only one limb, cleanly. Pull the weight down and remove extra wraps or twigs.
4. **Pull your climbing line up** by tying it to the throw line and pulling it over.
5. **Set your anchor:** for doubled rope, tie your hitch. For single rope, install a base anchor or canopy anchor by the maker's method.
6. **Test it:** bounce test with your full weight just off the ground, with a partner watching.

### Common mistakes
- Line over two limbs (friction and pinching)
- A tie-in that's too small or dead
- Rope rubbing on bark, which damages the tree and the rope. Use a friction saver or cambium saver.

### Module checklist
- [ ] I can name every part of my climbing system and what it does
- [ ] I can inspect my rope, saddle and hardware and know when to retire them
- [ ] I can tie a figure eight, Blake's hitch, bowline and clove hitch without looking
- [ ] I've set a throw line over a single clean union$tic$ where product_id='course' and title=$tic$Setting a throw line and installing your climbing line$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing gear and knots$tic$, 304, $tic$Setting a throw line and installing your climbing line$tic$, $tic$How to get your rope into the tree from the ground.$tic$, $tic$You don't climb to get your rope up. You **throw** it.

!video[Working the climbing system at the base of the tree before heading up.](/lessons/clip-system.mp4)

### Steps
1. **Pick your tie-in point (TIP):** a strong, live union high in the tree, centered over your work area.
2. **Throw the weight** with an underhand swing, or use a big-shot slingshot. Aim just over the union you want.
3. **Isolate the line:** make sure it goes over only one limb, cleanly. Pull the weight down and remove extra wraps or twigs.
4. **Pull your climbing line up** by tying it to the throw line and pulling it over.
5. **Set your anchor:** for doubled rope, tie your hitch. For single rope, install a base anchor or canopy anchor by the maker's method.
6. **Test it:** bounce test with your full weight just off the ground, with a partner watching.

### Common mistakes
- Line over two limbs (friction and pinching)
- A tie-in that's too small or dead
- Rope rubbing on bark, which damages the tree and the rope. Use a friction saver or cambium saver.

### Module checklist
- [ ] I can name every part of my climbing system and what it does
- [ ] I can inspect my rope, saddle and hardware and know when to retire them
- [ ] I can tie a figure eight, Blake's hitch, bowline and clove hitch without looking
- [ ] I've set a throw line over a single clean union$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Setting a throw line and installing your climbing line$tic$);

update public.lessons set module=$tic$Climbing the tree$tic$, position=401, description=$tic$Build skill and muscle memory where a mistake doesn't hurt.$tic$, body=$tic$Every pro climber spent hours practicing on the ground first. You should too.

### Practice drills
- Hang in your saddle **one foot off the ground** and adjust it until it's comfortable.
- Tie and untie your friction hitch 20 times. Then do it with gloves on.
- Practice ascending **two feet** and descending back down, over and over.
- Set and adjust your lanyard around the trunk at chest height.
- Practice **changing over** from ascending to descending without unclipping anything.

Have an experienced climber watch and correct you. Bad habits learned low become dangerous habits up high.$tic$ where product_id='course' and title=$tic$Ground practice before height$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing the tree$tic$, 401, $tic$Ground practice before height$tic$, $tic$Build skill and muscle memory where a mistake doesn't hurt.$tic$, $tic$Every pro climber spent hours practicing on the ground first. You should too.

### Practice drills
- Hang in your saddle **one foot off the ground** and adjust it until it's comfortable.
- Tie and untie your friction hitch 20 times. Then do it with gloves on.
- Practice ascending **two feet** and descending back down, over and over.
- Set and adjust your lanyard around the trunk at chest height.
- Practice **changing over** from ascending to descending without unclipping anything.

Have an experienced climber watch and correct you. Bad habits learned low become dangerous habits up high.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Ground practice before height$tic$);

update public.lessons set module=$tic$Climbing the tree$tic$, position=402, description=$tic$The two main climbing systems, and which to start with.$tic$, body=$tic$### Doubled rope technique (MRS / DdRT)
The rope goes over the tie-in point and both ends come back to you. You pull on one side to climb, and your hitch holds you on the other. It gives you a **2:1 mechanical advantage,** so it feels easier, and it's simple to learn. Many climbers start here.

### Single rope technique (SRS / SRT)
The rope is anchored, and you climb up one fixed line with mechanical devices. It's **faster and more efficient** on tall trees, but needs more gear and more training.

### Which to learn first

![Doubled rope compared with single rope. Start with doubled rope.](/lessons/mrs-vs-srs.svg)
Start with **doubled rope.** Learn friction hitches, tending slack and descending with control. Move to single rope later with hands-on instruction, using the gear maker's setup exactly.$tic$ where product_id='course' and title=$tic$Doubled rope (MRS) vs. single rope (SRS)$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing the tree$tic$, 402, $tic$Doubled rope (MRS) vs. single rope (SRS)$tic$, $tic$The two main climbing systems, and which to start with.$tic$, $tic$### Doubled rope technique (MRS / DdRT)
The rope goes over the tie-in point and both ends come back to you. You pull on one side to climb, and your hitch holds you on the other. It gives you a **2:1 mechanical advantage,** so it feels easier, and it's simple to learn. Many climbers start here.

### Single rope technique (SRS / SRT)
The rope is anchored, and you climb up one fixed line with mechanical devices. It's **faster and more efficient** on tall trees, but needs more gear and more training.

### Which to learn first

![Doubled rope compared with single rope. Start with doubled rope.](/lessons/mrs-vs-srs.svg)
Start with **doubled rope.** Learn friction hitches, tending slack and descending with control. Move to single rope later with hands-on instruction, using the gear maker's setup exactly.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Doubled rope (MRS) vs. single rope (SRS)$tic$);

update public.lessons set module=$tic$Climbing the tree$tic$, position=403, description=$tic$Getting up, getting where the work is, and staying balanced.$tic$, body=$tic$### Ascending

!video[Ascending the trunk. Watch the steady rhythm: move, tend the system, move again.](/lessons/clip-ascent.mp4)
On doubled rope, use body thrust (pull down on the rope while lifting your legs) or a foot-lock or footloop. Tend your hitch as you go so there's no slack. Rest whenever you need to: hang in your saddle and breathe.

### Moving in the canopy

!video[High in the tree, staying tied in while moving around the stem.](/lessons/clip-canopy.mp4)
- Keep your rope **above you** as much as you can. The higher your tie-in, the less you'll swing.
- Use **redirects** to change the angle of your rope and reduce swing.
- Think about where you'd swing if your feet slipped. Avoid swinging into the trunk or limbs.

### Limb walking
Face the tie-in point and walk backward out along a limb, with your rope tight. Your rope holds you and the limb is just footing. Never trust a limb you haven't checked.$tic$ where product_id='course' and title=$tic$Ascending, moving around the canopy and limb walking$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing the tree$tic$, 403, $tic$Ascending, moving around the canopy and limb walking$tic$, $tic$Getting up, getting where the work is, and staying balanced.$tic$, $tic$### Ascending

!video[Ascending the trunk. Watch the steady rhythm: move, tend the system, move again.](/lessons/clip-ascent.mp4)
On doubled rope, use body thrust (pull down on the rope while lifting your legs) or a foot-lock or footloop. Tend your hitch as you go so there's no slack. Rest whenever you need to: hang in your saddle and breathe.

### Moving in the canopy

!video[High in the tree, staying tied in while moving around the stem.](/lessons/clip-canopy.mp4)
- Keep your rope **above you** as much as you can. The higher your tie-in, the less you'll swing.
- Use **redirects** to change the angle of your rope and reduce swing.
- Think about where you'd swing if your feet slipped. Avoid swinging into the trunk or limbs.

### Limb walking
Face the tie-in point and walk backward out along a limb, with your rope tight. Your rope holds you and the limb is just footing. Never trust a limb you haven't checked.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Ascending, moving around the canopy and limb walking$tic$);

update public.lessons set module=$tic$Climbing the tree$tic$, position=404, description=$tic$Two points of attachment: when you need them and how to use them.$tic$, body=$tic$The rule: **you are always attached to the tree.** From the moment your feet leave the ground until they're back on it.

![Two points of attachment: the climbing line above and a lanyard around the trunk.](/lessons/two-points.svg)

![Tied in at the trunk with a lanyard while working the rope.](/lessons/photo-tiedin.jpg)

### When to use two points of attachment
- Whenever you're using a **cutting tool,** including a handsaw or pole saw
- When you're moving your main tie-in or changing over systems
- On any spar or awkward spot where a slip would mean a long fall

Your lanyard is usually the second point. Wrap it around the trunk or a strong limb and adjust it snug.

> **Safety:** Never cut with your rope or lanyard near the blade. Know where your lines are before every cut. That's true for a handsaw too.$tic$ where product_id='course' and title=$tic$Tying in twice and staying tied in$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing the tree$tic$, 404, $tic$Tying in twice and staying tied in$tic$, $tic$Two points of attachment: when you need them and how to use them.$tic$, $tic$The rule: **you are always attached to the tree.** From the moment your feet leave the ground until they're back on it.

![Two points of attachment: the climbing line above and a lanyard around the trunk.](/lessons/two-points.svg)

![Tied in at the trunk with a lanyard while working the rope.](/lessons/photo-tiedin.jpg)

### When to use two points of attachment
- Whenever you're using a **cutting tool,** including a handsaw or pole saw
- When you're moving your main tie-in or changing over systems
- On any spar or awkward spot where a slip would mean a long fall

Your lanyard is usually the second point. Wrap it around the trunk or a strong limb and adjust it snug.

> **Safety:** Never cut with your rope or lanyard near the blade. Know where your lines are before every cut. That's true for a handsaw too.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Tying in twice and staying tied in$tic$);

update public.lessons set module=$tic$Climbing the tree$tic$, position=405, description=$tic$Coming down smooth and slow every time.$tic$, body=$tic$Descending is where many accidents happen, because climbers get tired and rush.

### How to descend
- Grip the hitch and **slide it slowly.** Use your other hand on the tail to control speed.
- **Go slow.** Fast descents glaze ropes, overheat hitches and cause crashes into limbs.
- Watch below for limbs, people and the ground.
- On the last few feet, slow down even more and land on your feet.

### Before untying
Only unclip once both feet are solidly on the ground and you've told your crew you're down.

### Module checklist
- [ ] I can ascend and descend 10 feet smoothly on the ground practice line
- [ ] I keep my hitch tended with no slack
- [ ] I use my lanyard as a second point whenever I use a tool
- [ ] I can explain the difference between doubled and single rope$tic$ where product_id='course' and title=$tic$Descending under control$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Climbing the tree$tic$, 405, $tic$Descending under control$tic$, $tic$Coming down smooth and slow every time.$tic$, $tic$Descending is where many accidents happen, because climbers get tired and rush.

### How to descend
- Grip the hitch and **slide it slowly.** Use your other hand on the tail to control speed.
- **Go slow.** Fast descents glaze ropes, overheat hitches and cause crashes into limbs.
- Watch below for limbs, people and the ground.
- On the last few feet, slow down even more and land on your feet.

### Before untying
Only unclip once both feet are solidly on the ground and you've told your crew you're down.

### Module checklist
- [ ] I can ascend and descend 10 feet smoothly on the ground practice line
- [ ] I keep my hitch tended with no slack
- [ ] I use my lanyard as a second point whenever I use a tool
- [ ] I can explain the difference between doubled and single rope$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Descending under control$tic$);

update public.lessons set module=$tic$Chainsaw work aloft$tic$, position=501, description=$tic$What makes a climbing saw different, and when you're ready to carry one.$tic$, body=$tic$Climbers who run a saw in the tree use a **top-handle chainsaw**: small, light and balanced so it can be controlled while you're tied in. Ground saws (rear-handle) are bigger and are mostly used on the ground.

### Before you ever carry a saw up
You should already be able to:
- Climb, move and descend smoothly with no wasted motion
- Set your lanyard as a second point of attachment without thinking
- Run a saw on the ground with good habits, under supervision

### The rules that matter most
- **Top-handle saws are only for trained climbers who are tied in.** They're not one-handed tools.
- **Use both hands on the saw.** Most serious top-handle injuries happen when a climber cuts one-handed. The safety standard only allows it in very limited situations. Make two hands your habit, every cut.
- **Always be secured with two points of attachment** while the saw is running aloft.

> **Safety:** Saw work aloft must be learned hands-on with an experienced trainer. Use these lessons to know what good looks like, then train in person before you cut at height.$tic$ where product_id='course' and title=$tic$Top-handle saws: the climber's chainsaw$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Chainsaw work aloft$tic$, 501, $tic$Top-handle saws: the climber's chainsaw$tic$, $tic$What makes a climbing saw different, and when you're ready to carry one.$tic$, $tic$Climbers who run a saw in the tree use a **top-handle chainsaw**: small, light and balanced so it can be controlled while you're tied in. Ground saws (rear-handle) are bigger and are mostly used on the ground.

### Before you ever carry a saw up
You should already be able to:
- Climb, move and descend smoothly with no wasted motion
- Set your lanyard as a second point of attachment without thinking
- Run a saw on the ground with good habits, under supervision

### The rules that matter most
- **Top-handle saws are only for trained climbers who are tied in.** They're not one-handed tools.
- **Use both hands on the saw.** Most serious top-handle injuries happen when a climber cuts one-handed. The safety standard only allows it in very limited situations. Make two hands your habit, every cut.
- **Always be secured with two points of attachment** while the saw is running aloft.

> **Safety:** Saw work aloft must be learned hands-on with an experienced trainer. Use these lessons to know what good looks like, then train in person before you cut at height.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Top-handle saws: the climber's chainsaw$tic$);

update public.lessons set module=$tic$Chainsaw work aloft$tic$, position=502, description=$tic$The parts of the saw that protect you, and what to wear.$tic$, body=$tic$### Safety features to check every day
- **Chain brake:** stops the chain in a fraction of a second if the saw kicks back. Test it before work.
- **Chain catcher:** a small hook under the bar that catches a broken or thrown chain.
- **Throttle lockout:** the throttle can't run unless your hand is properly on the handle.
- **Muffler and spark arrestor:** in good condition, no cracks.
- **Sharp, correctly tensioned chain:** a dull chain makes you push, and pushing causes accidents.

### Kickback: know the zone

![The kickback zone is the upper quarter of the bar tip.](/lessons/kickback.svg)
The **upper quarter of the bar tip** is the kickback zone. If it touches wood while the chain is moving, the saw can jump back toward you in an instant. Never cut with the tip, keep your body out of line with the bar, and let the chain brake do its job.

### PPE for saw work
- Helmet with face screen or safety glasses, and **hearing protection**
- **Cut-resistant leg protection:** chaps or chainsaw pants. Required on the ground and worn by many climbers aloft.
- Gloves, and boots with good grip$tic$ where product_id='course' and title=$tic$Saw safety features and PPE$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Chainsaw work aloft$tic$, 502, $tic$Saw safety features and PPE$tic$, $tic$The parts of the saw that protect you, and what to wear.$tic$, $tic$### Safety features to check every day
- **Chain brake:** stops the chain in a fraction of a second if the saw kicks back. Test it before work.
- **Chain catcher:** a small hook under the bar that catches a broken or thrown chain.
- **Throttle lockout:** the throttle can't run unless your hand is properly on the handle.
- **Muffler and spark arrestor:** in good condition, no cracks.
- **Sharp, correctly tensioned chain:** a dull chain makes you push, and pushing causes accidents.

### Kickback: know the zone

![The kickback zone is the upper quarter of the bar tip.](/lessons/kickback.svg)
The **upper quarter of the bar tip** is the kickback zone. If it touches wood while the chain is moving, the saw can jump back toward you in an instant. Never cut with the tip, keep your body out of line with the bar, and let the chain brake do its job.

### PPE for saw work
- Helmet with face screen or safety glasses, and **hearing protection**
- **Cut-resistant leg protection:** chaps or chainsaw pants. Required on the ground and worn by many climbers aloft.
- Gloves, and boots with good grip$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Saw safety features and PPE$tic$);

update public.lessons set module=$tic$Chainsaw work aloft$tic$, position=503, description=$tic$Getting the saw into the tree without hurting yourself or your crew.$tic$, body=$tic$### Starting the saw
- **Engage the chain brake** before starting, every time.
- On the ground: saw on the ground, foot through the rear handle (for ground saws), or the method the maker shows.
- In the tree: only once you're secured with two points, saw lanyard attached, chain brake on.
- **Never "drop start"** by throwing the saw down while pulling the cord.

### Carrying the saw
- Attach the saw to your saddle with a **saw lanyard** so it can't fall.
- **Turn the saw off or engage the chain brake** whenever you move or reposition.
- Keep the saw away from your climbing line and lanyard. Know where every rope is before you pull the trigger.

### Handing up a saw
The groundie can send the saw up on a tool line. The climber takes it, clips it to the saw lanyard, and only then unclips it from the line.$tic$ where product_id='course' and title=$tic$Starting, carrying and handing up the saw$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Chainsaw work aloft$tic$, 503, $tic$Starting, carrying and handing up the saw$tic$, $tic$Getting the saw into the tree without hurting yourself or your crew.$tic$, $tic$### Starting the saw
- **Engage the chain brake** before starting, every time.
- On the ground: saw on the ground, foot through the rear handle (for ground saws), or the method the maker shows.
- In the tree: only once you're secured with two points, saw lanyard attached, chain brake on.
- **Never "drop start"** by throwing the saw down while pulling the cord.

### Carrying the saw
- Attach the saw to your saddle with a **saw lanyard** so it can't fall.
- **Turn the saw off or engage the chain brake** whenever you move or reposition.
- Keep the saw away from your climbing line and lanyard. Know where every rope is before you pull the trigger.

### Handing up a saw
The groundie can send the saw up on a tool line. The climber takes it, clips it to the saw lanyard, and only then unclips it from the line.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Starting, carrying and handing up the saw$tic$);

update public.lessons set module=$tic$Chainsaw work aloft$tic$, position=504, description=$tic$The basic cuts for pruning and for taking wood down in controlled pieces.$tic$, body=$tic$### Pruning cuts
Use the **three-cut method** on bigger limbs so the bark doesn't tear:

![The three-cut method. Cut 3 goes just outside the branch collar.](/lessons/three-cut.svg)
1. **Undercut** a few inches out from the trunk
2. **Top cut** a bit farther out, so the limb drops cleanly
3. **Final cut** just outside the **branch collar** (the swollen ring where the limb meets the trunk). Don't cut flush, and don't leave a long stub.

### Taking wood down in pieces

![Notch, back cut and hinge. The hinge steers the piece as it falls.](/lessons/notch-hinge.svg)
- **Drop cuts:** small pieces cut and dropped into a clear drop zone.
- **Notch and back cut:** a notch on the side you want the piece to fall toward, and a back cut that leaves a **hinge** of wood to control the fall.
- **Rigged pieces:** tied off and lowered by the ground crew (see the rigging module).

### Before every cut, ask
- Where is my rope? Where is my lanyard?
- Where will this piece go? Is the drop zone clear?
- Did I call **"Stand clear!"** and get an answer?

> **Safety:** Never cut above shoulder height aloft, and never cut anything you're tied to or standing on.$tic$ where product_id='course' and title=$tic$Cuts aloft: pruning, notches and pieces$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Chainsaw work aloft$tic$, 504, $tic$Cuts aloft: pruning, notches and pieces$tic$, $tic$The basic cuts for pruning and for taking wood down in controlled pieces.$tic$, $tic$### Pruning cuts
Use the **three-cut method** on bigger limbs so the bark doesn't tear:

![The three-cut method. Cut 3 goes just outside the branch collar.](/lessons/three-cut.svg)
1. **Undercut** a few inches out from the trunk
2. **Top cut** a bit farther out, so the limb drops cleanly
3. **Final cut** just outside the **branch collar** (the swollen ring where the limb meets the trunk). Don't cut flush, and don't leave a long stub.

### Taking wood down in pieces

![Notch, back cut and hinge. The hinge steers the piece as it falls.](/lessons/notch-hinge.svg)
- **Drop cuts:** small pieces cut and dropped into a clear drop zone.
- **Notch and back cut:** a notch on the side you want the piece to fall toward, and a back cut that leaves a **hinge** of wood to control the fall.
- **Rigged pieces:** tied off and lowered by the ground crew (see the rigging module).

### Before every cut, ask
- Where is my rope? Where is my lanyard?
- Where will this piece go? Is the drop zone clear?
- Did I call **"Stand clear!"** and get an answer?

> **Safety:** Never cut above shoulder height aloft, and never cut anything you're tied to or standing on.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Cuts aloft: pruning, notches and pieces$tic$);

update public.lessons set module=$tic$Chainsaw work aloft$tic$, position=505, description=$tic$A sharp, clean saw is a safe saw.$tic$, body=$tic$### Daily
- Check chain sharpness and tension
- Check the chain brake, throttle lockout and chain catcher
- Fill bar oil every time you fuel
- Clean the air filter and the sprocket area

### Sharpening
Use the correct file size for your chain, keep the angle consistent, and file every tooth the same number of strokes. A sharp chain pulls itself into the wood and throws chips, not dust.

### Fuel safety
Fuel the saw on the ground, away from people, with the engine cool. Start it at least 10 feet from where you fueled.

### Module checklist
- [ ] I can name the saw's safety features and test the chain brake
- [ ] I know the kickback zone and keep both hands on the saw
- [ ] I can explain the three-cut pruning method
- [ ] I've trained with saws on the ground with an experienced climber$tic$ where product_id='course' and title=$tic$Saw care and daily checks$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Chainsaw work aloft$tic$, 505, $tic$Saw care and daily checks$tic$, $tic$A sharp, clean saw is a safe saw.$tic$, $tic$### Daily
- Check chain sharpness and tension
- Check the chain brake, throttle lockout and chain catcher
- Fill bar oil every time you fuel
- Clean the air filter and the sprocket area

### Sharpening
Use the correct file size for your chain, keep the angle consistent, and file every tooth the same number of strokes. A sharp chain pulls itself into the wood and throws chips, not dust.

### Fuel safety
Fuel the saw on the ground, away from people, with the engine cool. Start it at least 10 feet from where you fueled.

### Module checklist
- [ ] I can name the saw's safety features and test the chain brake
- [ ] I know the kickback zone and keep both hands on the saw
- [ ] I can explain the three-cut pruning method
- [ ] I've trained with saws on the ground with an experienced climber$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Saw care and daily checks$tic$);

update public.lessons set module=$tic$Aerial rescue basics$tic$, position=601, description=$tic$If something goes wrong up high, minutes matter.$tic$, body=$tic$A climber who's injured, unconscious or stuck in a tree can't wait for the fire department. Hanging still in a harness can become dangerous fast, and help may take a long time to arrive.

### The rule
**Never climb alone.** Someone on the ground must be trained, equipped and ready to:
1. Call 911 and give the exact address
2. Get up the tree, or lower the climber, quickly and safely
3. Give first aid once the climber is down

This is why reputable companies train every crew member in aerial rescue and first aid/CPR.$tic$ where product_id='course' and title=$tic$Why every climb needs a trained rescuer on the ground$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Aerial rescue basics$tic$, 601, $tic$Why every climb needs a trained rescuer on the ground$tic$, $tic$If something goes wrong up high, minutes matter.$tic$, $tic$A climber who's injured, unconscious or stuck in a tree can't wait for the fire department. Hanging still in a harness can become dangerous fast, and help may take a long time to arrive.

### The rule
**Never climb alone.** Someone on the ground must be trained, equipped and ready to:
1. Call 911 and give the exact address
2. Get up the tree, or lower the climber, quickly and safely
3. Give first aid once the climber is down

This is why reputable companies train every crew member in aerial rescue and first aid/CPR.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Why every climb needs a trained rescuer on the ground$tic$);

update public.lessons set module=$tic$Aerial rescue basics$tic$, position=602, description=$tic$Answer these questions during the job briefing, every time.$tic$, body=$tic$- **Who** is the rescuer today? Do they have gear ready?
- **How** would they get to the climber: on the climber's line, their own line, or a ladder?
- **Where** is the first-aid kit? Where's the closest hospital?
- **What's the address,** and how would an ambulance reach the backyard?
- Is there a **second tie-in point** ready for a rescuer?

Keep a rescue kit on site: a spare climbing line, saddle, helmet, carabiners and a knife.$tic$ where product_id='course' and title=$tic$Planning the rescue before the climb$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Aerial rescue basics$tic$, 602, $tic$Planning the rescue before the climb$tic$, $tic$Answer these questions during the job briefing, every time.$tic$, $tic$- **Who** is the rescuer today? Do they have gear ready?
- **How** would they get to the climber: on the climber's line, their own line, or a ladder?
- **Where** is the first-aid kit? Where's the closest hospital?
- **What's the address,** and how would an ambulance reach the backyard?
- Is there a **second tie-in point** ready for a rescuer?

Keep a rescue kit on site: a spare climbing line, saddle, helmet, carabiners and a knife.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Planning the rescue before the climb$tic$);

update public.lessons set module=$tic$Aerial rescue basics$tic$, position=603, description=$tic$You won't rise to the occasion. You'll fall to your level of training.$tic$, body=$tic$Run rescue drills regularly with a training dummy or a willing climber, **low to the ground** with an experienced instructor.

### Drills to practice
1. **Lowering a climber on their own line** from the ground (when the system allows it)
2. **Climbing to a climber** on a separate line, securing them, and bringing them down
3. **Talking a conscious climber down** who's panicking or hurt
4. **Calling 911** with clear info: address, what happened, where you are

> **Safety:** Aerial rescue must be learned hands-on from a qualified instructor. Use this lesson to know what to ask for, then take a rescue course. TCIA and many arborist training companies offer one.

### Module checklist
- [ ] I know who the rescuer is before every climb
- [ ] I can explain our crew's rescue plan out loud
- [ ] I've signed up for, or completed, hands-on aerial rescue and first aid/CPR$tic$ where product_id='course' and title=$tic$Practice rescue drills on the ground$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Aerial rescue basics$tic$, 603, $tic$Practice rescue drills on the ground$tic$, $tic$You won't rise to the occasion. You'll fall to your level of training.$tic$, $tic$Run rescue drills regularly with a training dummy or a willing climber, **low to the ground** with an experienced instructor.

### Drills to practice
1. **Lowering a climber on their own line** from the ground (when the system allows it)
2. **Climbing to a climber** on a separate line, securing them, and bringing them down
3. **Talking a conscious climber down** who's panicking or hurt
4. **Calling 911** with clear info: address, what happened, where you are

> **Safety:** Aerial rescue must be learned hands-on from a qualified instructor. Use this lesson to know what to ask for, then take a rescue course. TCIA and many arborist training companies offer one.

### Module checklist
- [ ] I know who the rescuer is before every climb
- [ ] I can explain our crew's rescue plan out loud
- [ ] I've signed up for, or completed, hands-on aerial rescue and first aid/CPR$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Practice rescue drills on the ground$tic$);

update public.lessons set module=$tic$Rigging and groundwork$tic$, position=701, description=$tic$How crews lower heavy wood without dropping it.$tic$, body=$tic$When a limb can't be dropped freely, it's **rigged:** tied off and lowered with a rope.

![A basic rigging system: block above, piece tied off, lowering device at the base.](/lessons/rigging-system.svg)

### The parts
- **Rigging line:** a strong rope made for rigging (separate from climbing line, never mixed up)
- **Rigging block or pulley:** hung in the tree above the piece, so the rope runs smoothly
- **Lowering device (port-a-wrap or similar):** attached to the trunk at the base. The groundie wraps the rope around it to add friction and control the speed.
- **Slings:** connect blocks to the tree

### Why friction matters
A heavy piece falling even a short distance creates huge forces. The lowering device lets the groundie **let it run** a little to soften the stop. Too little friction and the rope runs away. Too much and everything shock-loads.

> **Safety:** Rigging forces can break gear and tie-in points. Rigging is planned by experienced people. When you're learning, you run the rope while someone experienced calls the plan.$tic$ where product_id='course' and title=$tic$Rigging blocks, lowering devices and friction$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Rigging and groundwork$tic$, 701, $tic$Rigging blocks, lowering devices and friction$tic$, $tic$How crews lower heavy wood without dropping it.$tic$, $tic$When a limb can't be dropped freely, it's **rigged:** tied off and lowered with a rope.

![A basic rigging system: block above, piece tied off, lowering device at the base.](/lessons/rigging-system.svg)

### The parts
- **Rigging line:** a strong rope made for rigging (separate from climbing line, never mixed up)
- **Rigging block or pulley:** hung in the tree above the piece, so the rope runs smoothly
- **Lowering device (port-a-wrap or similar):** attached to the trunk at the base. The groundie wraps the rope around it to add friction and control the speed.
- **Slings:** connect blocks to the tree

### Why friction matters
A heavy piece falling even a short distance creates huge forces. The lowering device lets the groundie **let it run** a little to soften the stop. Too little friction and the rope runs away. Too much and everything shock-loads.

> **Safety:** Rigging forces can break gear and tie-in points. Rigging is planned by experienced people. When you're learning, you run the rope while someone experienced calls the plan.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Rigging blocks, lowering devices and friction$tic$);

update public.lessons set module=$tic$Rigging and groundwork$tic$, position=702, description=$tic$The knots for tying off pieces, and how a lowering goes.$tic$, body=$tic$### Common rigging knots
- **Running bowline:** a loop that cinches around the piece
- **Timber hitch with half hitches:** grabs a log tightly. Good for long pieces.
- **Clove hitch with a stopper:** quick and adjustable

### How a lowering goes
1. The climber ties the piece off and calls **"Ready on the rope?"**
2. The groundie takes their position at the lowering device, out of the drop zone, and calls **"Ready!"**
3. The piece is released and lowered under control.
4. Ground crew waits for **"Clear to come in"** before walking under or untying.$tic$ where product_id='course' and title=$tic$Rigging knots and lowering wood safely$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Rigging and groundwork$tic$, 702, $tic$Rigging knots and lowering wood safely$tic$, $tic$The knots for tying off pieces, and how a lowering goes.$tic$, $tic$### Common rigging knots
- **Running bowline:** a loop that cinches around the piece
- **Timber hitch with half hitches:** grabs a log tightly. Good for long pieces.
- **Clove hitch with a stopper:** quick and adjustable

### How a lowering goes
1. The climber ties the piece off and calls **"Ready on the rope?"**
2. The groundie takes their position at the lowering device, out of the drop zone, and calls **"Ready!"**
3. The piece is released and lowered under control.
4. Ground crew waits for **"Clear to come in"** before walking under or untying.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Rigging knots and lowering wood safely$tic$);

update public.lessons set module=$tic$Rigging and groundwork$tic$, position=703, description=$tic$The most important job on the crew: everything the climber can't see.$tic$, body=$tic$A good groundie makes a crew fast and safe.

- **Watch the climber.** Keep eyes up whenever someone is climbing.
- **Run the lowering line** and send gear up when asked.
- **Keep the drop zone clear** of people, tools and brush.
- **Drag and stack brush** neatly, butts facing the chipper.
- **Chipper safety:** feed butt-first, never reach in, stand to the side, and know the stop bar. Wear eye and hearing protection. Never wear loose clothing near a chipper.
- **Clean up** so the customer's yard looks better than before.

Groundies who are reliable, hungry to learn and safe are the ones who get trained to climb.$tic$ where product_id='course' and title=$tic$Groundie duties$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Rigging and groundwork$tic$, 703, $tic$Groundie duties$tic$, $tic$The most important job on the crew: everything the climber can't see.$tic$, $tic$A good groundie makes a crew fast and safe.

- **Watch the climber.** Keep eyes up whenever someone is climbing.
- **Run the lowering line** and send gear up when asked.
- **Keep the drop zone clear** of people, tools and brush.
- **Drag and stack brush** neatly, butts facing the chipper.
- **Chipper safety:** feed butt-first, never reach in, stand to the side, and know the stop bar. Wear eye and hearing protection. Never wear loose clothing near a chipper.
- **Clean up** so the customer's yard looks better than before.

Groundies who are reliable, hungry to learn and safe are the ones who get trained to climb.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Groundie duties$tic$);

update public.lessons set module=$tic$Rigging and groundwork$tic$, position=704, description=$tic$Clear communication stops accidents.$tic$, body=$tic$Chainsaws and chippers are loud. Crews use simple, repeated calls and signals.

### Standard calls
- **"Stand clear!" / "Headache!"**: something is falling
- **"Coming in?"** asked from the ground, and **"Come in"** answered by the climber, before entering the drop zone
- **"Ready on the rope?" / "Ready!"**: before rigging
- **"Stop!"** anyone can call it, any time, and everyone stops

### Rules
- **Command and response:** every call gets an answer. If you don't hear it, it didn't happen.
- Agree on hand signals during the job briefing (stop, lower, hold, come up).
- Radios or headsets help a lot on big jobs.

### Module checklist
- [ ] I can name the parts of a rigging system
- [ ] I can tie a running bowline and timber hitch
- [ ] I know every standard call and use command-and-response
- [ ] I know chipper safety rules by heart$tic$ where product_id='course' and title=$tic$Talking to the climber: calls and hand signals$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Rigging and groundwork$tic$, 704, $tic$Talking to the climber: calls and hand signals$tic$, $tic$Clear communication stops accidents.$tic$, $tic$Chainsaws and chippers are loud. Crews use simple, repeated calls and signals.

### Standard calls
- **"Stand clear!" / "Headache!"**: something is falling
- **"Coming in?"** asked from the ground, and **"Come in"** answered by the climber, before entering the drop zone
- **"Ready on the rope?" / "Ready!"**: before rigging
- **"Stop!"** anyone can call it, any time, and everyone stops

### Rules
- **Command and response:** every call gets an answer. If you don't hear it, it didn't happen.
- Agree on hand signals during the job briefing (stop, lower, hold, come up).
- Radios or headsets help a lot on big jobs.

### Module checklist
- [ ] I can name the parts of a rigging system
- [ ] I can tie a running bowline and timber hitch
- [ ] I know every standard call and use command-and-response
- [ ] I know chipper safety rules by heart$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Talking to the climber: calls and hand signals$tic$);

update public.lessons set module=$tic$Getting paid in tree work$tic$, position=801, description=$tic$Climber, groundie, rigger, storm crew, estimator, sales. Pick your lane.$tic$, body=$tic$You've learned the skills. Now let's turn them into money. Here are the main ways to get paid in tree work, with or without running the saw.

- **Groundie:** the easiest way in. Learn on the job, show up every day and you'll get trained up.
- **Climber with a saw:** pruning and removals aloft. Usually the best-paid crew role once you're trusted.
- **Climber (pruning, deadwood, line setting):** many jobs are pruning and canopy work, not removals.
- **Rigger:** skilled, valued and in demand on removal crews.
- **Storm crew:** after big storms, crews need extra hands fast. It's hard work in tough conditions.
- **Estimator / sales:** walk properties, spot problems, write quotes and close jobs. Often paid with commission, and this is where many people earn the most.
- **Specialty work:** holiday lights, swings, cameras, cabling and bracing.

### How to find what pays in your area
Call or visit three local tree companies and ask what they pay groundies and climbers. Check job postings for "tree climber," "arborist" and "groundsperson" near you. Pay varies a lot by area and experience.$tic$ where product_id='course' and title=$tic$Roles that pay$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Getting paid in tree work$tic$, 801, $tic$Roles that pay$tic$, $tic$Climber, groundie, rigger, storm crew, estimator, sales. Pick your lane.$tic$, $tic$You've learned the skills. Now let's turn them into money. Here are the main ways to get paid in tree work, with or without running the saw.

- **Groundie:** the easiest way in. Learn on the job, show up every day and you'll get trained up.
- **Climber with a saw:** pruning and removals aloft. Usually the best-paid crew role once you're trusted.
- **Climber (pruning, deadwood, line setting):** many jobs are pruning and canopy work, not removals.
- **Rigger:** skilled, valued and in demand on removal crews.
- **Storm crew:** after big storms, crews need extra hands fast. It's hard work in tough conditions.
- **Estimator / sales:** walk properties, spot problems, write quotes and close jobs. Often paid with commission, and this is where many people earn the most.
- **Specialty work:** holiday lights, swings, cameras, cabling and bracing.

### How to find what pays in your area
Call or visit three local tree companies and ask what they pay groundies and climbers. Check job postings for "tree climber," "arborist" and "groundsperson" near you. Pay varies a lot by area and experience.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Roles that pay$tic$);

update public.lessons set module=$tic$Getting paid in tree work$tic$, position=802, description=$tic$What owners actually look for, and how to stand out.$tic$, body=$tic$Tree company owners say the same thing: **finding reliable people is the hardest part of the business.** Here's how to be the person they hire.

### What owners want
1. **Shows up on time, every day.** This matters more than anything.
2. **Safety-minded.** You wear your PPE and follow the plan.
3. **Hungry to learn.** You ask questions and take correction well.
4. **Has the basics:** knots, gear, calls. This course gives you that head start.
5. A valid driver's license helps (many crews need drivers).

### How to apply
- Walk in or call. Many tree companies hire by word of mouth.
- Say what you know: "I've trained in climbing systems, knots, rigging calls and groundwork, and I'm ready to start on the ground."
- Bring your gear and offer a working interview.
- Follow up in a week.$tic$ where product_id='course' and title=$tic$Getting hired by tree companies$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Getting paid in tree work$tic$, 802, $tic$Getting hired by tree companies$tic$, $tic$What owners actually look for, and how to stand out.$tic$, $tic$Tree company owners say the same thing: **finding reliable people is the hardest part of the business.** Here's how to be the person they hire.

### What owners want
1. **Shows up on time, every day.** This matters more than anything.
2. **Safety-minded.** You wear your PPE and follow the plan.
3. **Hungry to learn.** You ask questions and take correction well.
4. **Has the basics:** knots, gear, calls. This course gives you that head start.
5. A valid driver's license helps (many crews need drivers).

### How to apply
- Walk in or call. Many tree companies hire by word of mouth.
- Say what you know: "I've trained in climbing systems, knots, rigging calls and groundwork, and I'm ready to start on the ground."
- Bring your gear and offer a working interview.
- Follow up in a week.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Getting hired by tree companies$tic$);

update public.lessons set module=$tic$Getting paid in tree work$tic$, position=803, description=$tic$Working for yourself, climbing for crews that need a climber.$tic$, body=$tic$Once you're experienced and safe on your own, some companies hire **contract (sub) climbers** by the day or job. This is for **experienced climbers only.**

### What you need first
- Real experience under a lead climber
- Your own inspected gear
- Business basics: a business name, insurance and a written agreement (see the lesson on insurance)

### Getting work
Build relationships with owners who are short a climber. Show up early, work safe and clean, and they'll call you back.$tic$ where product_id='course' and title=$tic$Contract climbing for other companies$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Getting paid in tree work$tic$, 803, $tic$Contract climbing for other companies$tic$, $tic$Working for yourself, climbing for crews that need a climber.$tic$, $tic$Once you're experienced and safe on your own, some companies hire **contract (sub) climbers** by the day or job. This is for **experienced climbers only.**

### What you need first
- Real experience under a lead climber
- Your own inspected gear
- Business basics: a business name, insurance and a written agreement (see the lesson on insurance)

### Getting work
Build relationships with owners who are short a climber. Show up early, work safe and clean, and they'll call you back.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Contract climbing for other companies$tic$);

update public.lessons set module=$tic$Getting paid in tree work$tic$, position=804, description=$tic$Small jobs you can sell and do yourself.$tic$, body=$tic$Plenty of homeowners need work that doesn't involve removals:

- Removing deadwood over a house, driveway or play area
- Thinning and raising canopies with a handsaw and pole saw
- Clearing limbs off roofs and away from homes (never near power lines)
- Installing swings, lights or cameras
- Small cabling and bracing jobs (after proper training)

### Pricing basics
Figure out how long it will take, how many people you need, your costs (gear wear, fuel, disposal) and the profit you need. **Never price just to beat the next guy.** Price for safe, quality work.$tic$ where product_id='course' and title=$tic$Pruning, deadwood and light canopy work you can quote yourself$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Getting paid in tree work$tic$, 804, $tic$Pruning, deadwood and light canopy work you can quote yourself$tic$, $tic$Small jobs you can sell and do yourself.$tic$, $tic$Plenty of homeowners need work that doesn't involve removals:

- Removing deadwood over a house, driveway or play area
- Thinning and raising canopies with a handsaw and pole saw
- Clearing limbs off roofs and away from homes (never near power lines)
- Installing swings, lights or cameras
- Small cabling and bracing jobs (after proper training)

### Pricing basics
Figure out how long it will take, how many people you need, your costs (gear wear, fuel, disposal) and the profit you need. **Never price just to beat the next guy.** Price for safe, quality work.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Pruning, deadwood and light canopy work you can quote yourself$tic$);

update public.lessons set module=$tic$Getting paid in tree work$tic$, position=805, description=$tic$Protect yourself before you take a customer's money.$tic$, body=$tic$Rules are different in every state and city. Before you work for yourself:

- **Business setup:** many people form an LLC. Talk to an accountant about what's right for you.
- **Insurance:** general liability insurance is a must. Workers' comp is required in most states once you have employees. Ask an insurance agent who covers tree work.
- **Licenses:** some states and cities require a tree service or contractor license. Some require a certified arborist for certain work. Check your state and city.
- **Contracts:** put every job in writing: what you'll do, the price, and who's responsible for what.

> **Safety:** Insurance companies often require ANSI Z133 compliance and documented training. The habits you learned in this course help you qualify.

### Module checklist
- [ ] I've called three local companies and asked about pay
- [ ] I know which role I'm going for first
- [ ] I know what insurance and licenses my state requires$tic$ where product_id='course' and title=$tic$Insurance, licensing and staying legal$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Getting paid in tree work$tic$, 805, $tic$Insurance, licensing and staying legal$tic$, $tic$Protect yourself before you take a customer's money.$tic$, $tic$Rules are different in every state and city. Before you work for yourself:

- **Business setup:** many people form an LLC. Talk to an accountant about what's right for you.
- **Insurance:** general liability insurance is a must. Workers' comp is required in most states once you have employees. Ask an insurance agent who covers tree work.
- **Licenses:** some states and cities require a tree service or contractor license. Some require a certified arborist for certain work. Check your state and city.
- **Contracts:** put every job in writing: what you'll do, the price, and who's responsible for what.

> **Safety:** Insurance companies often require ANSI Z133 compliance and documented training. The habits you learned in this course help you qualify.

### Module checklist
- [ ] I've called three local companies and asked about pay
- [ ] I know which role I'm going for first
- [ ] I know what insurance and licenses my state requires$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Insurance, licensing and staying legal$tic$);

update public.lessons set module=$tic$Building your own lane$tic$, position=901, description=$tic$Run the saw yourself, or own the business and hire the cutting.$tic$, body=$tic$Some owners run the saw every day. Many successful owners don't. They **sell, plan and manage,** and hire or sub out the cutting.

### The model
1. **You sell and plan the job:** customer relationships, estimates and scheduling.
2. **You do the work you're trained for** yourself or with your crew: saw work aloft, pruning, rigging and clean-up.
3. **You hire or sub out what you can't do yet,** like big removals or crane jobs, to a trusted, insured company.

### Start small
Begin with pruning, deadwood and clean-up jobs. Build reviews, savings and reputation. Grow into bigger jobs as your crew grows.$tic$ where product_id='course' and title=$tic$Starting a small tree business$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Building your own lane$tic$, 901, $tic$Starting a small tree business$tic$, $tic$Run the saw yourself, or own the business and hire the cutting.$tic$, $tic$Some owners run the saw every day. Many successful owners don't. They **sell, plan and manage,** and hire or sub out the cutting.

### The model
1. **You sell and plan the job:** customer relationships, estimates and scheduling.
2. **You do the work you're trained for** yourself or with your crew: saw work aloft, pruning, rigging and clean-up.
3. **You hire or sub out what you can't do yet,** like big removals or crane jobs, to a trusted, insured company.

### Start small
Begin with pruning, deadwood and clean-up jobs. Build reviews, savings and reputation. Grow into bigger jobs as your crew grows.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Starting a small tree business$tic$);

update public.lessons set module=$tic$Building your own lane$tic$, position=902, description=$tic$Facebook, Google, door-knocking and referrals.$tic$, body=$tic$- **Google Business Profile:** free, and it puts you on the map when people search "tree service near me." Add photos of every job and ask for reviews.
- **Facebook and Instagram:** post before-and-after photos and short climbing videos. Video gets attention. You already know that.
- **Neighborhood groups and Nextdoor:** answer people asking for tree help.
- **Door-knocking:** after a storm, or when you're working on a street, knock on neighbors' doors. "We're working next door this week. Want a free look at your trees?"
- **Referrals:** ask every happy customer to tell a friend. Thank them when they do.$tic$ where product_id='course' and title=$tic$Finding customers$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Building your own lane$tic$, 902, $tic$Finding customers$tic$, $tic$Facebook, Google, door-knocking and referrals.$tic$, $tic$- **Google Business Profile:** free, and it puts you on the map when people search "tree service near me." Add photos of every job and ask for reviews.
- **Facebook and Instagram:** post before-and-after photos and short climbing videos. Video gets attention. You already know that.
- **Neighborhood groups and Nextdoor:** answer people asking for tree help.
- **Door-knocking:** after a storm, or when you're working on a street, knock on neighbors' doors. "We're working next door this week. Want a free look at your trees?"
- **Referrals:** ask every happy customer to tell a friend. Thank them when they do.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Finding customers$tic$);

update public.lessons set module=$tic$Building your own lane$tic$, position=903, description=$tic$Walk the property, see the risks and write a quote that's fair and profitable.$tic$, body=$tic$### On the walk-through
- Look at the tree, the target areas (house, fence, cars) and the access
- Check for hazards and power lines
- Ask the customer what they want, and what's bugging them about the tree

### Build the price

![Every price is built from the same five parts.](/lessons/pricing-formula.svg)
**Time × crew rate + equipment + disposal + profit.** Add more for difficult access, big targets or rigging-heavy work. Write it all down so you get faster every time.

### Present the quote
Explain what you'll do, why it matters and how you'll protect their property. Customers pay more for crews they trust. That's selling, and it's a skill you can become an asset with.$tic$ where product_id='course' and title=$tic$Pricing and estimating jobs$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Building your own lane$tic$, 903, $tic$Pricing and estimating jobs$tic$, $tic$Walk the property, see the risks and write a quote that's fair and profitable.$tic$, $tic$### On the walk-through
- Look at the tree, the target areas (house, fence, cars) and the access
- Check for hazards and power lines
- Ask the customer what they want, and what's bugging them about the tree

### Build the price

![Every price is built from the same five parts.](/lessons/pricing-formula.svg)
**Time × crew rate + equipment + disposal + profit.** Add more for difficult access, big targets or rigging-heavy work. Write it all down so you get faster every time.

### Present the quote
Explain what you'll do, why it matters and how you'll protect their property. Customers pay more for crews they trust. That's selling, and it's a skill you can become an asset with.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Pricing and estimating jobs$tic$);

update public.lessons set module=$tic$Building your own lane$tic$, position=904, description=$tic$Where to go after this course.$tic$, body=$tic$This course gives you the knowledge. These programs give you hands-on skills and credentials:

- **TCIA (Tree Care Industry Association):** Tree Climber Specialist courses, aerial rescue and safety training
- **ISA (International Society of Arboriculture):** ISA Certified Arborist and Tree Worker/Climber Specialist certifications
- **Local arborist training companies:** hands-on climbing and rescue workshops
- **First aid/CPR:** from the Red Cross or a local provider

### Final checklist
- [ ] I've practiced every system on the ground with an experienced climber
- [ ] I've taken, or signed up for, hands-on rescue and first aid/CPR
- [ ] I know my first role and have contacted local companies
- [ ] I have a plan for my next certification

Congratulations on finishing the course. Now go climb safe, and get paid.$tic$ where product_id='course' and title=$tic$Next steps: certifications and hands-on training$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'course', $tic$Building your own lane$tic$, 904, $tic$Next steps: certifications and hands-on training$tic$, $tic$Where to go after this course.$tic$, $tic$This course gives you the knowledge. These programs give you hands-on skills and credentials:

- **TCIA (Tree Care Industry Association):** Tree Climber Specialist courses, aerial rescue and safety training
- **ISA (International Society of Arboriculture):** ISA Certified Arborist and Tree Worker/Climber Specialist certifications
- **Local arborist training companies:** hands-on climbing and rescue workshops
- **First aid/CPR:** from the Red Cross or a local provider

### Final checklist
- [ ] I've practiced every system on the ground with an experienced climber
- [ ] I've taken, or signed up for, hands-on rescue and first aid/CPR
- [ ] I know my first role and have contacted local companies
- [ ] I have a plan for my next certification

Congratulations on finishing the course. Now go climb safe, and get paid.$tic$
where not exists (select 1 from public.lessons where product_id='course' and title=$tic$Next steps: certifications and hands-on training$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=101, description=$tic$How to read this guide, and an honest look at the numbers.$tic$, body=$tic$This guide is about one thing: **growing tree climbing skills into a full-time income,** and building toward $100,000 a year or more.

### Let's be honest first
Six figures is a goal, not a promise. Most people starting out won't earn that in year one. Your results depend on your area, your skills, how hard you work, your business decisions and the market. This guide shows you the paths that get people there.

### How to use this guide
Read it once all the way through. Then come back to the chapter that fits where you are right now.$tic$ where product_id='guide' and title=$tic$Start here: what "six figure" really means$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 101, $tic$Start here: what "six figure" really means$tic$, $tic$How to read this guide, and an honest look at the numbers.$tic$, $tic$This guide is about one thing: **growing tree climbing skills into a full-time income,** and building toward $100,000 a year or more.

### Let's be honest first
Six figures is a goal, not a promise. Most people starting out won't earn that in year one. Your results depend on your area, your skills, how hard you work, your business decisions and the market. This guide shows you the paths that get people there.

### How to use this guide
Read it once all the way through. Then come back to the chapter that fits where you are right now.$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$Start here: what "six figure" really means$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=102, description=$tic$Work backward from the goal so you know what it takes.$tic$, body=$tic$$100,000 a year sounds big. Broken down, it's a plan:

![$100,000 a year, broken into month, week and day.](/lessons/six-figure-math.svg)

- About **$8,350 a month**
- About **$1,925 a week**
- About **$385 a day,** working 5 days a week for 52 weeks

Now ask: **which mix of work gets me to $385 a day?** That might be a day rate as an experienced climber, commission from selling jobs, profit from your own jobs, or a combination.

### Your exercise
Write down your current weekly earnings. Then write the gap to $1,925. Every chapter that follows is about closing that gap.

> Taxes, gear, insurance and slow seasons come out of what you earn. Plan for them, and talk to an accountant once you're self-employed.$tic$ where product_id='guide' and title=$tic$The math: how $100k breaks down$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 102, $tic$The math: how $100k breaks down$tic$, $tic$Work backward from the goal so you know what it takes.$tic$, $tic$$100,000 a year sounds big. Broken down, it's a plan:

![$100,000 a year, broken into month, week and day.](/lessons/six-figure-math.svg)

- About **$8,350 a month**
- About **$1,925 a week**
- About **$385 a day,** working 5 days a week for 52 weeks

Now ask: **which mix of work gets me to $385 a day?** That might be a day rate as an experienced climber, commission from selling jobs, profit from your own jobs, or a combination.

### Your exercise
Write down your current weekly earnings. Then write the gap to $1,925. Every chapter that follows is about closing that gap.

> Taxes, gear, insurance and slow seasons come out of what you earn. Plan for them, and talk to an accountant once you're self-employed.$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$The math: how $100k breaks down$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=103, description=$tic$The more you can do, the more you're worth.$tic$, body=$tic$Every skill you add makes you more valuable to a crew, or lets you charge more on your own jobs.

1. **Groundwork:** the starting point
2. **Climbing and pruning:** you can now do work most crew members can't
3. **Saw work aloft:** often the biggest pay jump for a crew climber
4. **Rigging:** you're trusted on big removals
5. **Aerial rescue and first aid:** you make the whole crew safer
6. **Certifications (ISA, TCIA):** proof of skill for employers, insurers and customers
7. **Sales:** you bring in the work itself

Each step up is a conversation with your boss about pay, or a reason to raise your own prices.$tic$ where product_id='guide' and title=$tic$Stack your skills to raise your rate$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 103, $tic$Stack your skills to raise your rate$tic$, $tic$The more you can do, the more you're worth.$tic$, $tic$Every skill you add makes you more valuable to a crew, or lets you charge more on your own jobs.

1. **Groundwork:** the starting point
2. **Climbing and pruning:** you can now do work most crew members can't
3. **Saw work aloft:** often the biggest pay jump for a crew climber
4. **Rigging:** you're trusted on big removals
5. **Aerial rescue and first aid:** you make the whole crew safer
6. **Certifications (ISA, TCIA):** proof of skill for employers, insurers and customers
7. **Sales:** you bring in the work itself

Each step up is a conversation with your boss about pay, or a reason to raise your own prices.$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$Stack your skills to raise your rate$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=104, description=$tic$Climbers make money. People who bring in the work make more.$tic$, body=$tic$Every tree company runs on one thing: **jobs sold.** If you can find customers, earn their trust and close the deal, you're one of the most valuable people in the business, whether you climb that day or not.

### The sales skills that pay
- **Show up and look professional.** On time, clean truck, clean shirt.
- **Listen first.** Ask what the customer is worried about.
- **Explain the risk and the fix** in plain words.
- **Give options:** "Here's what we must do, and here's what would make it even better."
- **Ask for the job.** "Want me to get you on the schedule?"
- **Follow up** within two days on every quote.

### How sales gets paid
Many companies pay estimators a base plus commission on jobs sold. Others pay a straight percentage. On your own business, every job you sell is revenue. Ask local companies how they pay their salespeople.$tic$ where product_id='guide' and title=$tic$Become an asset through sales$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 104, $tic$Become an asset through sales$tic$, $tic$Climbers make money. People who bring in the work make more.$tic$, $tic$Every tree company runs on one thing: **jobs sold.** If you can find customers, earn their trust and close the deal, you're one of the most valuable people in the business, whether you climb that day or not.

### The sales skills that pay
- **Show up and look professional.** On time, clean truck, clean shirt.
- **Listen first.** Ask what the customer is worried about.
- **Explain the risk and the fix** in plain words.
- **Give options:** "Here's what we must do, and here's what would make it even better."
- **Ask for the job.** "Want me to get you on the schedule?"
- **Follow up** within two days on every quote.

### How sales gets paid
Many companies pay estimators a base plus commission on jobs sold. Others pay a straight percentage. On your own business, every job you sell is revenue. Ask local companies how they pay their salespeople.$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$Become an asset through sales$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=105, description=$tic$Stop working cheap. Price for skill, safety and profit.$tic$, body=$tic$The fastest way to stay broke in tree work is underpricing.

### Price every job on purpose

![The five parts of every job price.](/lessons/pricing-formula.svg)
**Labor (hours × crew) + equipment + disposal + overhead + profit.**

- **Overhead** is insurance, truck, phone, marketing and gear replacement. Every job has to pay its share.
- **Profit** is what lets you grow and survive slow months. It's not greed.

### Raise your prices when
- You're booked out more than two weeks
- Customers say yes to every quote without asking questions
- You've added a new skill, certification or piece of equipment$tic$ where product_id='guide' and title=$tic$Pricing that actually pays$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 105, $tic$Pricing that actually pays$tic$, $tic$Stop working cheap. Price for skill, safety and profit.$tic$, $tic$The fastest way to stay broke in tree work is underpricing.

### Price every job on purpose

![The five parts of every job price.](/lessons/pricing-formula.svg)
**Labor (hours × crew) + equipment + disposal + overhead + profit.**

- **Overhead** is insurance, truck, phone, marketing and gear replacement. Every job has to pay its share.
- **Profit** is what lets you grow and survive slow months. It's not greed.

### Raise your prices when
- You're booked out more than two weeks
- Customers say yes to every quote without asking questions
- You've added a new skill, certification or piece of equipment$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$Pricing that actually pays$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=106, description=$tic$Smooth out the slow seasons.$tic$, body=$tic$- **Storm season:** be ready with a crew, gear and a plan for storm calls.
- **Winter:** dormant pruning, deadwood and holiday light installs.
- **Maintenance plans:** offer yearly tree check-ups and pruning to past customers.
- **Partner with other trades:** landscapers, roofers, realtors and property managers all see tree problems first.
- **Content:** post your work. People hire who they've seen.$tic$ where product_id='guide' and title=$tic$Finding steady work all year$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 106, $tic$Finding steady work all year$tic$, $tic$Smooth out the slow seasons.$tic$, $tic$- **Storm season:** be ready with a crew, gear and a plan for storm calls.
- **Winter:** dormant pruning, deadwood and holiday light installs.
- **Maintenance plans:** offer yearly tree check-ups and pruning to past customers.
- **Partner with other trades:** landscapers, roofers, realtors and property managers all see tree problems first.
- **Content:** post your work. People hire who they've seen.$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$Finding steady work all year$tic$);

update public.lessons set module=$tic$The "Six Figure" Tree Climber Guide$tic$, position=107, description=$tic$The step from good income to big income.$tic$, body=$tic$When you're booked out and turning work away, it's time to grow.

1. **Hire a reliable groundie first.** You do more per day immediately.
2. **Train your people** using the habits from the course: safety first, job briefings and command-and-response.
3. **Get the business right:** insurance (including workers' comp), payroll and contracts.
4. **Spend more time selling and managing,** and less time doing every task yourself.

The six-figure climbers and owners didn't get there by working harder every day. They got there by **raising their value, pricing right, selling well and building a team.**

> Income examples are goals, not guarantees. Results vary.$tic$ where product_id='guide' and title=$tic$Building a crew and getting off the tools$tic$;
insert into public.lessons (product_id, module, position, title, description, body)
select 'guide', $tic$The "Six Figure" Tree Climber Guide$tic$, 107, $tic$Building a crew and getting off the tools$tic$, $tic$The step from good income to big income.$tic$, $tic$When you're booked out and turning work away, it's time to grow.

1. **Hire a reliable groundie first.** You do more per day immediately.
2. **Train your people** using the habits from the course: safety first, job briefings and command-and-response.
3. **Get the business right:** insurance (including workers' comp), payroll and contracts.
4. **Spend more time selling and managing,** and less time doing every task yourself.

The six-figure climbers and owners didn't get there by working harder every day. They got there by **raising their value, pricing right, selling well and building a team.**

> Income examples are goals, not guarantees. Results vary.$tic$
where not exists (select 1 from public.lessons where product_id='guide' and title=$tic$Building a crew and getting off the tools$tic$);

