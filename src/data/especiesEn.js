/* =========================================================
   ESPÉCIES E PLANETAS EM INGLÊS — texto do QuickStart (p. 51–56).
   Mesmos ids e mesma ordem da versão em português;
   especies.js e planetas.js montam a lista inglesa a partir daqui.
   Pelarota Arburiano: espécie criada para o site.
========================================================= */

/* caminhos: [titulo, descricao, beneficio] na mesma ordem do PT */
export const BIOLOGIA_EN = {
    terra: {
        notaAptidoes: 'Omni-Tech Arsenal and Versatility (a bonus Skill and a Basic Trait for free).',
        percepcaoUnica: {
            titulo: '"Does Anybody Else Find This Strange?"',
            descricao: "The universe has trillions of planets and you probably grew up in a completely average human town. Now you keep ending up in situations straight out of a '60s sci-fi movie.\n\nYour greatest asset is common sense: it's obvious that the totally-not-a-bounty-hunter who just walked into the cantina isn't what he seems, and that spaceships shouldn't have an entrance shaped like the mouth of an alien predator."
        },
        complicacoes: [['Unenhanced Vulnerability', 'No natural armor, no energy resistance. Without the right gear, you have Disadvantage on Resistance Tests against cosmic or elemental environments.']],
        caminhos: [
            ['Tactical Leader', 'You keep the squad going when everything falls apart.', 'BENEFIT: Once per Round, as a Free Action, give an ally a bonus equal to your Tier on their next roll during a crisis.'],
            ['Universal Adaptor', 'You learn fast and make the most of what you know.', 'BENEFIT: Gain a bonus equal to your Tier on Skill Tests for Skills you have.'],
            ['Unwavering Will', 'No cosmic horror can bend your resolve.', 'BENEFIT: Gain a bonus equal to your Tier on all Spirit Tests made to resist mental control, fear, or despair.']
        ]
    },
    kylmyys: {
        percepcaoUnica: {
            titulo: 'Thermal Sight',
            descricao: "You can see the heat trails left by living creatures and recently used machinery, even in total darkness or when they're invisible.\n\nGain Advantage on Mind (Investigation) Tests to track movement or tell when an area was recently left."
        },
        complicacoes: [['Heat & Solar Vulnerability', 'Extreme heat or solar fire messes with your density control. Those attacks deal double damage to you.']],
        caminhos: [
            ['Cooler Than Cool', 'You just stand there being cool... and vanish.', 'BENEFIT: Once per Scene, as a Free Action, vanish and instantly reappear somewhere within Near range.'],
            ['Frostbite Phantom', 'Your phased form is almost impossible to hurt.', 'BENEFIT: While Phasing, gain extra Damage Reduction (DR) equal to your Tier.'],
            ['Ice Ghost', 'You glide right through the enemy and leave the cold inside.', "BENEFIT: Once per Round, while Phasing, glide through a target: Opposed Spirit Test against their Agility or Resistance (whichever is higher). On a success, the target is Slowed until the end of your next Turn."]
        ]
    },
    khoros: {
        percepcaoUnica: {
            titulo: 'Quad-Grip',
            descricao: 'Your brain is wired for leverage and structural stress.\n\nWatch a creature take one step and you know its bone density and how much it can lift. Look at a barrier or vehicle and you know exactly how much force it takes, and where to hit, to shatter, bend, or rip it loose.'
        },
        complicacoes: [['Overbearing Pride', 'Refusing a direct physical challenge or backing down from a fight bruises your warrior pride. You have Disadvantage on your next Test.']],
        caminhos: [
            ['Four-Armed Gladiator', 'Four fists, no breaks.', 'BENEFIT: The second melee Attack you make each Turn deals extra damage equal to your Tier.'],
            ['Shockwave Champion', 'You slam the ground and everyone nearby feels it.', 'BENEFIT: Spend 2 Actions to slam out a shockwave: every Close target makes an Opposed Resistance Test against your Force. If they lose, they fall Prone and take damage equal to your Tier Die + your Tier.'],
            ['Titan Wrestler', 'When everything comes down, you hold it up.', 'BENEFIT: Gain a bonus equal to your Tier on Force Tests to lift heavy debris during Rescue Scenes.']
        ]
    },
    pyros: {
        percepcaoUnica: {
            titulo: 'Heat Vision',
            descricao: 'To a Pyronite, intense heat feels comforting, vibrant, and safe, while ordinary room temperature feels like a dark, hostile void.\n\nGain Advantage on Mind (Survival or Investigation) Tests to judge how flammable something is, its melting point, and how "thermally safe" an area is.\n\nCold-blooded creatures, cryogenic traps, coolant leaks, and hidden drafts stand out like black silhouettes in a bright room. They can\'t hide from you.'
        },
        complicacoes: [['Extinguishing Submersion', "Water or fire-retardant foam puts out your flame. You take 1 Tier Die of damage and can't use fire powers for 2 rounds."]],
        caminhos: [
            ['Flare Aviator', 'Ride your own fire propulsion.', 'BENEFIT: While flying, your first Move Action each Turn carries you 1 extra Range category.'],
            ['Molten Armor', 'Touching you is a bad idea.', 'BENEFIT: Enemies attacking you in melee take fire damage equal to your Tier.'],
            ['Supernova Blaster', "Whoever's already burning feels it even more.", 'BENEFIT: Your fire blasts deal extra fire damage equal to your Tier to targets that are already Burned.']
        ]
    },
    kinet: {
        percepcaoUnica: {
            titulo: 'Everything Is So Slow',
            descricao: 'Your brain processes everything so fast that the rest of the world seems to move in slow motion.\n\nYou can count the bullets in a volley, read a 500-page book in seconds just by flipping the pages, and memorize where everything in a room is during a single flash of lightning.'
        },
        complicacoes: [['Cold Sensitivity', "Extreme cold or sticky adhesive hazards lock up your feet-orbs. You're Slowed and can't use speed abilities for 2 rounds."]],
        caminhos: [
            ['Sonic Accelerator', 'You create a vacuum as you sprint past.', "BENEFIT: Spend 1 Action and 2 Energy: Close targets must win an Opposed Agility Test against your Agility + Tier or fall Prone and drop whatever they're holding."],
            ['Speed-Beast Striker', 'Hit them before they know what happened.', 'BENEFIT: When you hit with a Melee Attack, you can spend 1 Action to strike again, adding +1 Tier Die.'],
            ['Surface Skimmer', 'Water, lava, ice: it\'s all a racetrack.', 'BENEFIT: Run across water and hazardous surfaces, and gain a bonus equal to your Tier on Agility Tests made at high speed.']
        ]
    },
    'galvan-prime': {
        percepcaoUnica: {
            titulo: 'MicroDiagnostic',
            descricao: 'Your compound-lens eyes work like microscopes.\n\nYou can zoom in to the cellular level and read chemical residue on a keyboard, spot hairline fractures in a starship engine, or identify a poison in a glass of water just by looking at it.'
        },
        complicacoes: [['Physical Fragility', "You're tiny, so blunt hits and explosions deal +1 extra Tier Die to you."]],
        caminhos: [
            ['Cyber-Infiltrator', 'No computer system is safe from you.', 'BENEFIT: Gain a bonus equal to your Tier on Hack Tests.'],
            ['Master Architect', 'You understand machines better than the people who built them.', 'BENEFIT: Gain a bonus equal to your Tier on all Tests to repair, bypass, or sabotage physical machinery.'],
            ['Micro-Acrobat', 'Being tiny is its own defense.', 'BENEFIT: Gain a bonus equal to your Tier to Defense against physical attacks from larger foes.']
        ]
    },
    solumbra: {
        percepcaoUnica: {
            titulo: 'Songtide Mapping',
            descricao: "You hear echoes as information about buildings and bodies.\n\nJust by listening to footsteps, you can tell whether a place is structurally sound, find the frequency that will shatter an unfortified barrier (glass, wood, masonry), and hear someone's heart rate spike when they lie or get ready to fight."
        },
        complicacoes: [['Cadence Fixation', 'Auguravians are tuned to planetary rhythms and aerodynamic momentum.\n\nWhen an opponent throws off your rhythm with an erratic feint, an unpredictable hazard, or an irregular sonic pulse, you can trigger this Complication: you hesitate or overcommit, take Disadvantage on your roll, and gain 1 Hero Point.']],
        caminhos: [
            ['Cantavian Harmonic Mimic', 'Your specialized vocal syrinx can fake any sound or voice perfectly.', 'BENEFIT: Gain a bonus equal to your Tier on Subterfuge and social Tests involving voice mimicry or misdirecting sounds.\n\nYou can also spend 1 Action and 2 Energy to let out a disorienting false sound or screech at a Near enemy; they take a penalty equal to your Tier on their next Attack roll or Mind Test.'],
            ['Minimus Night-Raptor', 'Soft, specialized feathers make your movements completely silent.', 'BENEFIT: Gain a bonus equal to your Tier on Agility Tests to sneak or hide, and to your Defense when you use Active Dodge.\n\nYour melee and natural weapon strikes against unaware targets (or targets cut off from their allies) ignore DR equal to your Tier.'],
            ['Spurian Spur-Striker', 'Your powerful legs and elbow spurs hit like a cannon.', 'BENEFIT: Deal extra Physical damage equal to your Tier on all unarmed strikes, kicks, and natural weapon attacks, and gain a bonus equal to your Tier on Force Tests to shove, trip, or knock targets Prone.']
        ]
    },
    arburia: {
        percepcaoUnica: {
            titulo: 'Kinetic-Acoustic Sense',
            descricao: "Your keen hearing and your fur, sensitive to shifts in the air, work like an echolocation that doesn't rely on sound alone: you sense creatures and objects moving even without seeing them.\n\nGain Advantage on Mind (Investigation or Survival) Tests to notice creatures moving nearby, sense something approaching through changes in the air and noise, follow trajectories when your sight is partly blocked, and pinpoint where nearby impacts and movements come from.\n\nIt doesn't reveal objects that are completely still, doesn't see through walls, and doesn't replace sight."
        },
        complicacoes: [
            ['Built-Up Inertia', "Your sphere form obeys reflection and conservation of momentum: stopping or turning suddenly is very hard.\n\nIf you move 2 or more Range categories in Sphere Form in one turn and try to stop short or sharply change course, you take Disadvantage on the Agility Test. On a failure, you keep going 1 Range category in your original direction or crash into an obstacle, depending on the situation.\n\nGain 1 Hero Point when this actually causes trouble."],
            ['Sticky Situation', "Sticky surfaces can glue themselves to your shell and trap your sphere form, keeping you from moving or unrolling.\n\nIn Sphere Form, touching a sticky enough surface leaves you Immobilized. To break free, spend 1 Action and win a Challenging Force Test (Tension 15); while stuck, you can't use Tuck & Roll or leave sphere form.\n\nGain 1 Hero Point when this actually causes trouble. If both Complications are triggered by the same event, the GM grants only 1 Hero Point."]
        ],
        caminhos: [
            ['Ricochet Ram', 'You turn your own momentum into a weapon, bouncing off walls and obstacles without losing speed.', 'BENEFIT: In Sphere Form, after moving at least 1 Range category with Tuck & Roll, gain a bonus equal to your Tier on your next melee Attack roll that turn.'],
            ['Arburian Bastion', 'Your plates grow even tougher and your sphere form becomes a moving shelter for allies and civilians.', 'BENEFIT: In Rescue Scenes, in Sphere Form, gain a bonus equal to your Tier on Force Tests to protect, carry, or pull creatures out of dangerous areas.\n\nYou can also shelter one willing creature that fits inside your sphere; it gets the same protection as your shell, as the GM rules.'],
            ['Subterranean Burrower', 'Mass, strength, and spin: you drill through the ground and open paths to places the surface can\'t reach.', 'BENEFIT: Gain a bonus equal to your Tier on Force Tests to dig, drill through terrain, and break natural barriers.\n\nOnce per Scene, spend 1 Action and 1 Energy to burrow 1 Range category through dirt, sand, or loose rubble, coming up in an open area. Solid rock, reinforced structures, and metal still require Tests.']
        ]
    }
};

/* Planetas: só os campos de texto mudam */
export const PLANETAS_EN = {
    terra: {
        planeta: 'Earth',
        especie: 'Human',
        especieCurta: 'HUMAN',
        codigo: 'SOLAR SYSTEM',
        setor: 'SOLAR SYSTEM // LOCAL SECTOR',
        descricaoEspecie: "If you're reading this, chances are you're a human. The Homo sapiens of planet Earth hardly need any further introduction: no natural powers, but plenty of adaptability, creativity, and a huge talent for getting into intergalactic trouble.",
        descricaoPlaneta: 'Earth is a rocky planet in the Solar System, with a huge variety of natural environments, including oceans, forests, deserts, mountains, and polar regions.\n\nIt is the home world of humanity and many other forms of life.',
        designacao: 'BASE FORM // HUMAN'
    },
    kylmyys: {
        especie: 'Necrofriggian',
        especieCurta: 'NECROFRIGGIAN',
        codigo: 'KYLMYYS SYSTEM',
        setor: 'KYLMYYS SECTOR // GLACIAL REGION',
        descricaoEspecie: 'Similar in appearance to moths (an insect species native to Earth), Necrofriggians are humanoids native to the frigid planet Kylmyys. They have natural abilities such as ice manipulation, intangibility, and flight, thanks to their segmented wings.\n\nMany may come across as (you guessed it!) cold and distant, but they have a strong natural sense of community.',
        descricaoPlaneta: 'Kylmyys is the home of the Necrofriggians, a world of extreme cold that matches the biology of its species.',
        designacao: 'BASE FORM // NECROFRIGGIAN'
    },
    khoros: {
        especie: 'Tetramand',
        especieCurta: 'TETRAMAND',
        codigo: 'KHOROS SYSTEM',
        setor: 'KHOROS SECTOR // HIGH-RISK ZONE',
        descricaoEspecie: "Strong. Strong. Strong. Strong. That's probably one of the most accurate ways to describe the natives of planet Khoros: the Tetramands.\n\nHailing from a culture that values strength above all else, these four-armed, muscle-packed humanoids will punch you four times first and ask questions later.",
        descricaoPlaneta: 'Khoros is the home world of the Tetramands, known for its hostile environments and wild creatures, and for a culture that values strength and fighting skill.',
        designacao: 'BASE FORM // TETRAMAND'
    },
    pyros: {
        especie: 'Pyronite',
        especieCurta: 'PYRONITE',
        codigo: 'PYROS SYSTEM',
        setor: 'PYROS SECTOR // VOLCANIC REGION',
        descricaoEspecie: "Pyronites are magma-based beings, the very embodiment of thermodynamics.\n\nTo them, heat energy is more than a physical phenomenon; it's a way of life, a philosophical concept that guides their entire existence. To an outsider, however, they might look like little more than walking flames.",
        descricaoPlaneta: 'The planet-star Pyros is just as fiery as its inhabitants, the Pyronites: an extremely hot world of volcanic activity and blistering temperatures.',
        designacao: 'BASE FORM // PYRONITE'
    },
    kinet: {
        especie: 'Kineceleran',
        especieCurta: 'KINECELERAN',
        codigo: 'KINET SYSTEM',
        setor: 'KINET SECTOR // ELECTRIC STORM ZONE',
        descricaoEspecie: 'Kinecelerans are a reptilian species with blue skin and the ability to achieve frictionless acceleration thanks to the natural wheels attached to their feet, making them some of the fastest creatures in the universe.',
        descricaoPlaneta: 'Kinet is just as fast-paced as its natives, with storms and other climatic hazards capable of emerging in the blink of a (human) eye.\n\nTo face this hostile world, young Kinecelerans take part in a tradition called the Running of the Gauntlet, crossing dangerous terrain at high speed to recover the gliders they wear on their feet.',
        designacao: 'BASE FORM // KINECELERAN'
    },
    'galvan-prime': {
        especie: 'Galvan',
        especieCurta: 'GALVAN',
        codigo: 'GALVAN SYSTEM',
        setor: 'GALVAN SECTOR // GALACTIC SCIENCE HUB',
        descricaoEspecie: "Native to Galvan Prime, the Galvans are the very embodiment of what humans imagine when they think of little grey men. Emphasis on little.\n\nBut don't let their diminutive stature fool you: their intellect is so far beyond human comprehension that explaining the difference between an average Galvan and the smartest human would be an exercise in futility.",
        descricaoPlaneta: 'Galvan Prime is home to some of the brightest minds in the galaxy.\n\nThe planet also holds a DNA bank with the genetic information of countless alien species, making it a major center of genetic research and scientific knowledge.',
        designacao: 'BASE FORM // GALVAN'
    },
    solumbra: {
        especie: 'Auguravian',
        especieCurta: 'AUGURAVIAN',
        codigo: 'SOLUMBRA SYSTEM',
        setor: 'RAEL & DOHM BINARY SYSTEM // FORESTS OF SOLUMBRA',
        descricaoEspecie: 'Auguravians (which some of you may know as the Kickin Hawk species) are sapient birds divided into six principal groups known as Sophorniths: "wise birds" or "thinking birds."\n\nSpurianthropes ("Spurian") are powerfully built and flightless, with muscular legs and formidable claws and spurs; Minimus ("Minus") descend from nocturnal raptors and have mastered acoustic observation and silent movement; Cantavians ("Canta") have astonishing vocal flexibility and can reproduce almost any sound.',
        descricaoPlaneta: 'Solumbra is covered in forests with trees that stretch over a mile into the sky, lit by two suns: Rael, the golden sun, and Dohm, the dark star.\n\nRoughly every twenty Earth years the balance between them shifts and the planet undergoes the Mazahir, or the Songtide: forests awaken or fall dormant, entire populations migrate, territories change hands, and billions of creatures begin to sing, from the highest branches to the deepest roots.',
        designacao: 'BASE FORM // AUGURAVIAN (SPURIAN CLADE)'
    },
    arburia: {
        especie: 'Arburian Pelarota',
        especieCurta: 'PELAROTA',
        codigo: 'ARBURIA SYSTEM',
        setor: 'ARBURIA SECTOR // REMAINS OF A LOST WORLD',
        descricaoEspecie: 'Arburian Pelarotas are a species from the planet Arburia, a world that was destroyed. They are sturdy creatures with mostly white bodies, a black upper section, and natural yellow armor plates across their backs, shoulders, and arms.\n\nTheir ability to turn their bodies into a sphere lets them reach high speeds, ricochet off surfaces, and withstand extraordinary impacts. They are naturally peaceful and use these traits mainly for defense and survival.',
        descricaoPlaneta: 'Arburia was the home world of the Arburian Pelarotas, and it was destroyed. The surviving members of the species now live scattered across the galaxy.',
        tagMundo: 'HOME WORLD // DESTROYED',
        designacao: 'BASE FORM // ARBURIAN PELAROTA'
    }
};
