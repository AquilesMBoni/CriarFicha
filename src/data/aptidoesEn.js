/* =========================================================
   APTIDÕES EVOLUTIVAS — texto original do QuickStart (inglês),
   p. 56–68. Mesmos ids e mesma ordem de habilidades da versão
   em português (aptidoes.js); o resto (custo, bônus) vem de lá.
   habilidades: [nome, ativação, texto]
========================================================= */

export const APTIDOES_EN = {
    'regeneracao-celular': {
        descricao: 'Heal wounds, regrow lost limbs, and, in extreme cases, rebuild your whole body after being seemingly destroyed.',
        criativos: ['Instantly heal small cuts, scrapes, or bruises outside of battle (clearing Conditions takes a Grade ability).', 'Pop dislocated joints back into place without physical pain.', 'Regrow clipped fingernails, shed plant quills, or chipped crystal shards.'],
        habilidades: [
            ['Basic Regeneration', 'Passive', 'At the beginning of your Turn, you recover a number of Energy Points equal to your Tier.'],
            ['Cleanse', '2 Actions', "Your body pushes out whatever's hurting it. Remove one ongoing negative status, such as Bleeding, Blinded, Burned, Corroded, or Poisoned."]
        ]
    },
    criocinese: {
        descricao: 'Create and control ice. Unleash freezing blasts, shape ice into weapons and tools, and chill your surroundings, which also keeps your smoothies nice and cold.',
        criativos: ['Chill beverages or freeze small puddles of water instantly.', 'Walk across ice sheets or frozen ponds without slipping or making balance Tests.', 'Breathe out a thick cloud of freezing mist that blocks sight and counts as partial cover.'],
        habilidades: [
            ['Frost Stream', '1 Action', 'Make a Ranged Attack against a Near target, using Precision or Spirit. On a hit, deal Elemental damage equal to your Tier Die + Spirit. On a Critical Hit, the target is also Slowed.'],
            ['Glacial Slide', '1 Action', 'Coat the floor in slick ice and slide 2 Range categories as a Move Action. The ice stays for 1 round, creating Difficult Terrain for everyone else.'],
            ['Sub-Zero Parry', 'Reaction', "Use this as your Active Block against a physical weapon: add your Resistance to your Defense, and freeze the weapon's joint so the attacker's next attack roll takes −2."]
        ]
    },
    'manipulacao-de-densidade': {
        descricao: 'Change your own mass. Move with incredible lightness, or become completely immovable.',
        criativos: ['Freely adjust your mass for minor story stuff outside of battle.', 'Make your footsteps silent on creaky wooden floors.', 'Anchor yourself against strong winds.'],
        habilidades: [
            ['Alloy Compression Strike', '1 Action', 'Make your body super-dense for a moment. Your next unarmed melee attack (including Natural Weapons) deals +1 extra Tier Die on a hit.'],
            ['Dense Footing', 'Passive', "While you're standing on solid ground, gain Advantage on all Tests to resist being shoved, thrown, or knocked Prone."],
            ['Weightless Feather', 'Free Action', "Until the end of your Turn your mass drops to almost nothing: you're immune to fall damage and, with a Challenging Agility Test, one Move Action carries you 2 Range categories. But you have Disadvantage against being pushed, knocked Prone, or blown away."]
        ]
    },
    duplicacao: {
        descricao: 'You can create a copy of yourself. And another one, and another one, and another one...',
        criativos: ['Form a multi-person bucket brigade or search multiple rooms of a building at once.', 'Hold multiple security or elevator doors open across a hall.'],
        habilidades: [
            ['Coordinated Distraction', 'Free Action', 'Once per Turn, have a clone wave, yell, or taunt, giving an ally in Close range Advantage on their next Attack roll.'],
            ['Mitotic Split', '1 Action', "Create one duplicate in Close range with your stats and Skills; it acts on your Turn using your Action Points, but any direct damage pops it. Up to 2 clones at this Grade (the second one takes another Action)."],
            ['Shared Awareness', 'Passive', 'All your duplicates share what they see and hear. Gain a bonus to Defense equal to your Tier against enemies who share a Zone with any of your clones.']
        ]
    },
    'rajada-de-energia': {
        descricao: 'Fire raw energy beams. When you take this Aptitude, choose Force or Spirit as your Damage Attribute (Energy damage).',
        criativos: ['Project pinpoint laser dots to mark distant targets or signal coordinates.', 'Heat coffee or weld broken wire leads with micro-beams.'],
        habilidades: [
            ['Focused Blast', '1 Action', 'Make a Ranged Attack against a Near target. On a hit, deal your Tier Die + your Damage Attribute.'],
            ['Precision Cutter', '1 Action', 'Focus a micro-beam to silently melt through ordinary padlocks or glass panes, no roll needed (military-grade or high-tech security still takes a Hack Test).'],
            ['Recoil Propel', 'Reaction', 'Blast the floor to launch yourself out of the way: use this as your Active Dodge against one attack, adding your Grade + 1 to your Defense.']
        ]
    },
    'agilidade-aprimorada': {
        descricao: 'Gymnastics, dodging, spatial awareness, balance, and flexibility (not straight-line speed).',
        criativos: ['Always land cleanly on your feet from falls or leaps without losing balance.', 'Walk across thin wires, ropes, tree branches, or pipes without making balance Tests.'],
        habilidades: [
            ['Cat-Like Reflexes', 'Passive', 'Gain +3 Initiative, and +2 to Defense when you use Active Dodge.'],
            ['Surface Wall-Runner', 'Passive', "Run up walls, windows, and tree trunks as part of normal movement. Climbing doesn't count as Difficult Terrain for you."],
            ['Tumble Recovery', 'Reaction', 'When an attack or tremor would knock you Prone, roll with it and stay on your feet.']
        ]
    },
    'durabilidade-aprimorada': {
        descricao: 'Superhuman toughness on the inside: dense muscle, shock absorption, and staying in one piece.',
        criativos: ['Walk through shattered windows or barbed wire without flinching or bruising.', 'Shrug off falling crates, low-speed fender benders, and other workplace accidents.'],
        habilidades: [
            ['Brace for Impact', 'Reaction', 'When a physical or ballistic attack hits you, tense up and take it. Reduce the damage by your Resistance + Tier.'],
            ['Dense Physiology', 'Passive', 'Your insides are reinforced. Gain +1 Resistance per Grade.'],
            ['Unshakable Posture', '1 Action', 'Shake it off. Clear the Shaken status, or ignore the knockback from an ongoing tremor.']
        ]
    },
    'sentidos-aprimorados': {
        descricao: "Your senses of sight, hearing, and smell are way sharper than most beings'.",
        criativos: ['Read small text on microchips or distant street signs miles away.', 'Pick out a single heartbeat or a conversation through a steel door.'],
        habilidades: [
            ['Anti-Concealment Sweep', '1 Action', 'Filter light and sound to pinpoint any Invisible, phased, or camouflaged threat within Near range.'],
            ['Reflexive Tracking', 'Reaction', 'Hear an attack coming a split second before it lands. Add your Grade + 1 to Defense against that one attack.'],
            ['Sensory Radar', 'Passive', 'Gain +5 Initiative, and Advantage on Mind (Investigation) and Survival Tests where sharp senses would actually help.']
        ]
    },
    'derme-exoesqueletica': {
        descricao: 'Ultra-tough plates cover your body, protecting you from harsh environments and all sorts of attacks.',
        criativos: ['Ignore minor cuts, glass scratches, and mundane physical scrapes.', 'Lean on hot engine pipes or barbed wire without a care.'],
        habilidades: [
            ['Flex Plates', '1 Action', 'Flex your armor plates, doubling your natural DR against the next physical strike you take this round.'],
            ['Deflective Shell', 'Reaction', 'Angle your plates against incoming ranged fire, adding +2 to Defense.'],
            ['Dense Chitin Plating', 'Passive', 'Gain +2 Damage Reduction (DR) and +1 to Resistance per Grade.']
        ]
    },
    'organicos-extensiveis': {
        descricao: 'Any body part that can stretch, lengthen, and grab: plant tendrils, muscular tongues, woven fibers, or gooey bodily fluid.',
        criativos: ['Stretch out to grab light items from up to Near range.', 'Hang from ceiling girders, pipes, or tree branches by wrapping your limbs around them.'],
        habilidades: [
            ['Elongated Grasp', '1 Action', 'Stretch your limbs way out. Your unarmed and melee reach extends to Near range for 1 round.'],
            ['Prehensile Snatch', '1 Action', 'Lash out at an item or weapon held by an enemy in Near range. Make an Opposed Precision or Agility Test against their Force or Agility; on a success, yank it into your grip.'],
            ['Tensile Physiology', 'Passive', 'Squeeze through grates and pipes just a few inches wide, and gain +2 Damage Reduction (DR) against blunt physical attacks.']
        ]
    },
    voo: {
        descricao: 'Any natural or energy-based way of staying in the air: insect wings, jets of fire, planetary magnetic currents.',
        criativos: ['Hover in place, fly over ground obstacles, and ignore land-based Difficult Terrain.', 'Carry light items while flying without losing altitude.', 'Land softly on any surface without making footstep noise.', 'Launch into the air and keep flying as long as you have Energy left.'],
        habilidades: [
            ['Aerial Extraction', 'Passive', 'Carry an ally or civilian while flying at no extra movement cost.'],
            ['Aerial Touchdown', 'Passive', 'Swooping into a battle from the air adds your Flight Grade to your Initiative.'],
            ['Tactical Flight', 'Passive', 'Gain Advantage on Agility Tests for aerial maneuvers while flying.']
        ]
    },
    'aceleracao-sem-atrito': {
        exclusiva: 'Exclusive to Kinecelerans (XLR8): foot-orb friction wheels, magnetic acceleration, and super-fast reflexes.',
        descricao: 'Raw straight-line speed and running across tricky surfaces.',
        criativos: ['Do routine tasks at blinding speed: clean a room or search every drawer in seconds.', 'Run across smooth floors, ice, or loose gravel without losing your balance.'],
        habilidades: [
            ['Enhanced Reflexes', 'Passive', 'Gain +5 Initiative, and Advantage on Agility Tests to dodge environmental obstacles.'],
            ['Frictionless Defense', 'Free Action', 'If you move 2 or more Range categories during your turn, gain +2 Defense against ranged attacks until your next turn.'],
            ['Sprint Acceleration', '1 Action', 'Cover 2 Range categories with a single Move Action.']
        ]
    },
    geocinese: {
        descricao: 'Control the ground under your feet to get around, protect yourself, and wreck the battlefield.',
        criativos: ['Shape raw stone, crystal, or asphalt into simple tools like wedges or hammers.', 'Smooth jagged rock edges or pave small gravel patches flat.'],
        habilidades: [
            ['Seismic Footing', 'Passive', 'While touching stone, concrete, or soil, gain Advantage on Mind Tests to track moving targets through ground vibrations.'],
            ['Shard Projectile', '1 Action', 'Fire crystal shards or stone fragments at Near range. Choose Force or Precision for both the attack roll and Physical damage. A Critical Hit knocks the target Prone.'],
            ['Tectonic Bastion', 'Reaction', 'Raise a slab of stone or crystal to block an attack, adding your Grade + 2 to Defense. The slab stays as cover for the rest of the Scene.']
        ]
    },
    'salto-aprimorado': {
        descricao: 'Strong legs, mechanical prosthetics, or a bit of both: you can cover huge distances in a single bound.',
        criativos: ['Vault effortlessly over street fences, overturned vehicles, or alleys.', 'Jump down from 1–2 story roofs and land on your feet.'],
        habilidades: [
            ['Heroic Landing', 'Free Action', 'When you arrive in a Scene with a stylish jump, add your Grade in this Aptitude to your Initiative.'],
            ['Mighty Spring', '1 Action', "Spring 2 Range categories with a single Move Action, up and over anything in between. You ignore ground hazards along the way, but not whatever's waiting where you land."],
            ['Vaulting Strike', 'Free Action', 'Kick off a wall or obstacle as you move to gain +1 damage on your next melee attack this Turn.']
        ]
    },
    'hiper-cognicao': {
        descricao: 'Your brain runs faster than most starship computers.',
        criativos: ['Crunch complex math, trajectories, or alien quantum code in your head.', 'Read blueprints, schematics, or ancient star charts at a single glance.', 'See how any ordinary machine was meant to work, and where its weak spots are.'],
        habilidades: [
            ['Bigger Brain', 'Passive', 'Gain +3 Mind.'],
            ['Predictive Targeting', '1 Action', 'Attack with a blaster or energy weapon, using Mind instead of Precision.'],
            ['Quick Code Hack', '1 Action', 'Make a Hack Test with Advantage to bypass electronic security locks, cameras, or sensors.']
        ]
    },
    'hiper-musculatura': {
        descricao: 'Truly Herculean strength: lift incredibly heavy objects and even challenge a Tetramand to an arm(s)-wrestling match.',
        criativos: ['Lift hover-cars, bend steel bars, or break padlocks outside battle, no roll needed.', 'Smash through drywall, wooden doors, or thin brick walls simply by walking through them.'],
        habilidades: [
            ['Brute Force', '1 Action', 'Hit hard. Add your Hyper-Musculature Grade to your Physical damage on a hit.'],
            ['Heavy Push', '1 Action', "On a successful melee hit, make an Opposed Force Test against the target's Force. On a success, push them back 2 Range categories and knock them Prone."],
            ['Rescue Strength', '1 Action', 'Gain Advantage on Force Tests in Rescue Scenes to lift collapsed beams or hold up falling debris.']
        ]
    },
    'intangibilidade-molecular': {
        descricao: 'Change your molecular structure to become intangible and pass through solid matter.',
        criativos: ['Phase your hands or feet through walls, locks, or grates without breaking them.', 'Walk across tripwires or pressure plates without triggering them.'],
        habilidades: [
            ['Ethereal Step', 'Free Action', 'Your next Movement Action ignores Difficult Terrain or floor hazards.'],
            ['Phasing', '1 Action', "Pass through solid objects until the start of your next Turn, gaining a bonus to DR and Defense equal to your Grade + 1. You can't make physical attacks while phased, except with specific abilities."],
            ['Weightless Drift', 'Passive', "Gain Advantage on balance Tests, and you're immune to fall damage."]
        ]
    },
    'armas-naturais': {
        descricao: 'Any dangerous body part: retractable blades, tail spikes, bone spurs, mandibles, crushing jaws, horns, or launchable spines.',
        criativos: ['Extend or retract your natural weapons instantly, hiding them from view.', 'Use sharp claws to carve trees, cut ropes, or pry open metal cans without tools.'],
        habilidades: [
            ['Biological Lethality', 'Passive', 'Add your Grade in this Aptitude to attack rolls with your natural weapons, and re-roll any 1s on Damage dice.'],
            ['Rending Laceration', '1 Action', "On a hit, make an Opposed Force or Precision Test against the target's Resistance. On a success, the target is Bleeding for 1 round."],
            ['Unsheathed Ambush', 'Free Action', 'Pop out a hidden blade, stinger, or jaw mid-swing. Gain Advantage on your first melee strike in a Scene.']
        ]
    },
    'arsenal-omni-tech-universal': {
        descricao: 'Any Hero can buy it, whatever their species. Hacking, powered armor, blasters, drones, and gadgets rolled into one Aptitude.',
        criativos: ["Tell an item's exact Tech Level (1 to 20), who made it, and its structural flaws at a glance.", 'Take apart, hotwire, or repair everyday devices and Level 1–5 alien tech in seconds, no roll needed.', "Link wirelessly with consoles, cockpits, or terminals through your Plumber Badge's universal probe."],
        habilidades: [
            ['Deflector Micro-Mesh', 'Reaction', 'Flare a personal shield or kinetic armor plates: add your Mind or Precision + 2 to your Defense against one melee or ranged attack.'],
            ['Proto-Tool Modular Configuration', 'Free Action', 'Switch your multi-form weapon into: an Energy Blade (melee, Tier Die + Force Energy damage), a Plasma Carbine (ranged at Near range, same as a Blaster), an Energy Net (grapple at Near range), or a Kinetic Grapple Cable (move 1 Range category or snatch loose items).'],
            ['Scout Drone', '1 Action, Range: Far', 'Scout rooms through air ducts, track heat and motion, or project a 3D holo-decoy. Enemies in its Zone must pass a Challenging Mind Test or waste their next attack on the decoy.'],
            ['System Infiltration', '1 Action, Range: Near', "Open sealed blast doors, loop cameras, shut off laser tripwires, or set off sprinklers. Make a Mind Test with Advantage against the device's Tension."]
        ]
    },
    fitocinese: {
        descricao: 'Control, influence, and grow plant life around you.',
        criativos: ['Talk with local plants and ask simple questions ("Who passed by here recently?").', 'Once per Scene, recover 1 Energy while standing on natural soil, grass, or plants.', 'Grow small flowers or berries from your palm.'],
        habilidades: [
            ['Entangling Roots', '1 Action', 'Command vines or roots to grab a target at Near range. They must pass a Challenging Agility Test or become Immobilized.'],
            ['Irritant Puff', '1 Action', 'Puff pollen or spores at a Close target. They make a Resistance Test against your Spirit or become Shaken.'],
            ['Plant Whispers', '1 Action', 'Read chemical traces in plants to track hidden targets. Ask the GM one question about the environment; they have to answer truthfully.']
        ]
    },
    'musculatura-polimembros': {
        descricao: "You've got extra arms, legs, or other hard-to-describe limbs: more than two, whatever they look like.",
        criativos: ['Wield two two-handed weapons, or work several computer consoles at once.', 'Catch falling things, use tools, or hold a juice box mid-fight without dropping anything.'],
        habilidades: [
            ['Interposing Arm Guard', 'Reaction', 'Throw up your extra limbs as your Active Block against a melee strike, adding your Grade + 2 to your Defense instead of your Resistance.'],
            ['Multi-Grip Advantage', 'Passive', 'Gain Advantage on Force and Agility Tests to grapple, climb, avoid being disarmed, or hold heavy doors open.'],
            ['Synchronized Flurry', '1 Action', 'Attack up to 2 Close targets at once with different limbs. Make one attack roll and deal base Physical damage to each target you hit.']
        ]
    },
    pirocinese: {
        descricao: 'Create fire and control heat. When you take this Aptitude, choose Force or Spirit as your Damage Attribute. Taking Pyrokinesis makes you immune to fire, whatever your species.',
        criativos: ['Ignite campfires, welding torches, or pilot lights with a fingertip.', 'Heat rations or boil water just by holding the container.'],
        habilidades: [
            ['Cauterize Wound', '1 Action', 'Touch a Bleeding ally in Close range to instantly clear Bleeding. Once per Episode, you can also remove one Condition from an ally this way.'],
            ['Plasma Stream', '1 Action', 'Make a Ranged Attack against a Near target. On a hit, deal Fire damage equal to your Tier Die + your Damage Attribute. Flammable terrain caught in the blast ignites.'],
            ['Thermal Retaliation', 'Reaction', 'When a physical melee attack hits you, flare up with searing heat. The attacker takes Fire damage equal to your Grade.']
        ]
    },
    autossustentacao: {
        descricao: 'Eating, breathing, and sleeping are basically a waste of time: you can even survive the vacuum of space.',
        criativos: ['Hold your breath forever in smoke, underwater, or thin air.', 'Handle extreme cold, desert heat, or crushing ocean depths without shivering or sweating.'],
        habilidades: [
            ['Metabolic Purge', '1 Action', 'Flush the bad stuff out of your system. Instantly clear the Poisoned or Bleeding status.'],
            ['Sealed Respiration', 'Passive', "You're immune to drowning, smoke, thin air, and all toxic gases, including chemical weapons and spores."],
            ['Thermal Regulation', 'Reaction', 'When exposed to a sudden temperature shift or a heat or cold attack, ignore the environmental hazard for 1 round and take half damage from heat and cold attacks.']
        ]
    },
    'forma-esferica': {
        descricao: 'Your body turns into, well, into a sphere. It is self-explanatory.',
        criativos: ['Stay in Sphere Form as long as you like outside battle, protected from gravel, broken glass, or thorns.', 'Roll effortlessly down staircases or hills.', 'Enclose small handheld items inside your shell to keep them dry and safe.'],
        habilidades: [
            ['Momentum Cushion', 'Passive', 'While curled into Sphere Form, you take no fall damage, no matter how far you fall.'],
            ['Shell Deflection', 'Reaction', "While you're curled up, angle your shell against incoming ranged fire, adding your Grade + 1 to Defense."],
            ['Tuck & Roll', '1 Action', 'Curl into a sphere (unroll as a Free Action). While rolled up, gain +2 Damage Reduction (DR) against physical strikes and move 2 Range categories per Move Action.']
        ]
    },
    toxicidade: {
        descricao: 'Produce and manipulate acids, venoms, and other foul substances within your body. Ew.',
        criativos: ["Safely handle and neutralize chemical spills or acid splashes (this doesn't make you immune to every toxin).", 'Spit stinky mucus to leave scent markers.'],
        habilidades: [
            ['Adhesive Slime Puddle', '1 Action', 'Spit sticky sludge onto the floor of an adjacent Zone, turning it into Difficult Terrain for 1 round, for allies and enemies alike.'],
            ['Caustic Spit', '1 Action', 'Make a Ranged Attack at Near range, dealing Acid damage equal to your Tier Die + Spirit. The target must win an Opposed Resistance Test against your Spirit or become Corroded for 1 round.'],
            ['Venomous Reaction', 'Passive', 'Anyone who hits you with a Close melee strike takes 2 Acid or Poison damage. This triggers on every melee hit.']
        ]
    },
    'ressonadores-vocais': {
        descricao: 'Tone it down! You can produce powerful, deafening sonic waves using your voice.',
        criativos: ['Shatter glass bottles, windows, or delicate ceramics just by humming.', 'Project your voice across miles without straining your throat.', "Tune your voice to copy any tone, mechanical buzz, or alarm you've heard."],
        habilidades: [
            ['Acoustic Pulse', '1 Action', 'Make a Ranged Attack at Near range, dealing Energy damage equal to your Tier Die + Spirit. On a Critical Hit, push the target back 1 Range category.'],
            ['Echolocation Sweep', '1 Action', 'Once per Round, send out an ultrasonic pulse to pinpoint every hidden, invisible, or phased target touching a solid surface in the Location.'],
            ['Vibrational Deflection', 'Reaction', 'When targeted by glass, crystal, or other fragile projectiles, throw up an acoustic barrier that shatters them, adding +3 to Defense.']
        ]
    }
};
