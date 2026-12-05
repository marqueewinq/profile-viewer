var data = [
    {
        name: "Luck of the Laughing God",
        kind: "ArmyRuleProfile",
        description:
            "At the start of the battle round you get number of Luck Points depending on the battle size.<p />In addition, at the start of the battle round, you can make a Luck of the Laughing God roll to try to increase the number of Luck Points gained. To do so, roll up to six D6. If <b>every result is unique</b> or <b>every result is the same</b>, you gain a number of additional Luck Points equal to the number of D6 rolled.<p />Each Luck Point can be used to change the value of one or more die roll in Advance, Hit, Wound, Damage rolls and/or Saving throws made for a Harlequin unit from your army. For each Luck Point spent, you may increase or decrease the result of your roll by 1. You may spend several Luck Points on one roll. If you are using fast dice rolling, this change can be done after rolling multiple rolls or saving throws at once. Treat the changed roll results as if they were unmodified.<p />Any Luck Points not used by the end of that battle round are lost.<p />You can also spend Luck Points to perform a Masterful Performance. Find the list of Masterful Performances below:",
        luckPoints: [
            { size: 1000, points: "1 / round" },
            { size: 2000, points: "2 / round" },
            { size: 3000, points: "3 / round" },
        ],
        masterfulPerformances: [
            {
                name: "Brilliance of Light",
                trigger:
                    "When an eligible unit makes a Normal, Advance or Fall Back move, is set up on the battlefield or declares a charge.",
                effect:
                    "Until the end of the phase, that unit can't be targeted by Overwatch stratagem.",
                restrictions: "Once per phase.",
                cost: 1,
            },
            {
                name: "Shadow Leap",
                trigger:
                    "In your opponent's Shooting phase, when the enemy unit selects its targets.",
                effect:
                    "Your unit which was selected as a target of the enemy unit's attacks can make a Normal move of up to D6+1\". If that unit stops being a valid target of the enemy unit's attacks, that enemy unit can select a new targets.",
                restrictions: "Once per phase.",
                cost: 1,
            },
            {
                name: "Twilight Dance",
                trigger:
                    "Fight phase, just after an enemy unit has selected its targets.",
                effect:
                    "Until the end of the phase, each time a model in your unit is destroyed, roll a D6. On a 4+, do not remove the destroyed model from play; it can fight after the attacking unit has finished making its attacks, and is then removed from play. Character models get +1 to this roll.",
                restrictions: "Once per phase.",
                cost: 1,
            },
            {
                name: "Leading Role",
                trigger:
                    "Start of the battle round.",
                effect:
                    "Select a unit from your army, which is not Battle-Shocked. Until the end of the battle round, models in that unit get +1 to their OC characteristic.",
                restrictions: "Once per battle round.",
                cost: 1,
            },
        ]
        // battleFocusTokens: [
        //     { size: 1000, tokens: "2 / round" },
        //     { size: 2000, tokens: "4 / round" },
        //     { size: 3000, tokens: "6 / round" },
        // ],
        // agileManeuvers: [
        //     {
        //         name: "Swift As The Wind",
        //         trigger:
        //             "When an eligible unit makes a Normal, Advance or Fall Back move.",
        //         effect:
        //             "Until the end of the phase, add +2\" to the unit's Move characteristic.",
        //         restrictions: "Once per unit per phase.",
        //     },
        //     {
        //         name: "Flitting Shadows",
        //         trigger:
        //             "When an eligible unit makes a Normal, Advance or Fall Back move, is set up on the battlefield or declares a charge.",
        //         effect:
        //             "Until the end of the phase, that unit can't be targeted by Overwatch stratagem.",
        //         restrictions: "Once per phase.",
        //     },
        //     {
        //         name: "Star Engines",
        //         trigger: "When an eligible Vehicle unit makes a Normal move.",
        //         effect:
        //             "Until the end of the phase, add D6+1\" to the unit models' Move characteristic.",
        //         restrictions: "Once per phase.",
        //     },
        //     {
        //         name: "Sudden Strike",
        //         trigger:
        //             "When an eligible unit from your army is selected to fight.",
        //         effect:
        //             'Until the end of the phase, each time a model in that unit makes a Pile-In or Consolidate move, it can move up to 6" instead of 3".',
        //         restrictions: "Once per phase.",
        //     },
        //     {
        //         name: "Opportunity Seized",
        //         trigger: "When an enemy unit ends the Fall Back move.",
        //         effect:
        //             'One eligible unit from your army that started the phase within the Engagement Range of the enemy unit can make a Normal move of up to D6+1".',
        //         restrictions: "Once per phase.",
        //     },
        //     {
        //         name: "Fade Back",
        //         trigger:
        //             "In your opponent's Shooting phase, just after the enemy unit has shot.",
        //         effect:
        //             'One eligible unit from your army (excluding Titanic units) that was hit by one or more enemy attacks can make a Normal move of up to D6+1".',
        //         restrictions: "Once per phase.",
        //     },
        // ],
        // description:
        //     "At the start of the battle round, you receive a number of Battle Focus tokens depending on the battle size.<br />You can spend Battle Focus tokens to perform an Agile Maneuver. A unit is eligible to perform an Agile Maneuver if it has this ability and hasn't performed an Agile Maneuver this phase. Unless otherwise stated, you can only perform an Agile Maneuver once per phase. At the end of the round, you lose any unused Battle Focus tokens.",
        // disparatePaths:
        //     "You can include Harlequin units in your army, even though they do not have the Asuryani keyword. Unless otherwise stated, Unless otherwise stated, you can't select Harlequin or Ynnari as your Army Faction.",
    },
    {
        name: "Ghosts of the Webway",
        kind: "DetachmentProfile",
        rules: [
            {
                name: "Acrobatic Onslaught",
                description: 
                    "Each time a Harlequins model from your army makes a Normal, Fall Back, Advance or a Charge move, it can move through enemy models. Add 1\" to Normal, Fall Back, Advance and Charge moves for a Harlequin models in your army."
            },
            {
                name: "Travelling Players",
                description:
                    "Troupe units in your army get Battleline keyword and get OC characteristic of 2.",
            },
        ],
        enhancements: [
            {
                name: "Cegorach's Coil",
                cost: 25,
                description:
                    "Troupe Master model only. Each time the bearer's unit makes a Charge move, select one unit within the Engagement Range of the bearer's unit, then roll one D6 for each model in the bearer's unit that in within the Engagement Range. For each 4+, that enemy unit suffers 1 mortal wound.",
            },
            {
                name: "Mask of Secrets",
                cost: 20,
                description:
                    "Troupe Master or Shadowseer model only. Each time the bearer's unit selects the one Dance of Death ability, it can select two of those abilities instead.",
            },
            {
                name: "Murder's Jest",
                cost: 10,
                description:
                    "Death Jester model only. Each time the bearer makes a ranged attack, you can change the result of one of the dice to an unmodified 6.",
            },
            {
                name: "Mistweave",
                cost: 15,
                description:
                    "Shadowseer model only. While the bearer is leading the unit, models in that unit have Stealth and Infiltrators ability.",
            },
        ],
        stratagems: [
            {
                name: "Staged Death",
                color: "green",
                when: "Any phase",
                target:
                    "One Harlequin Character model from your army that was just destroyed.",
                effect:
                    "At the end of the phase, set your model back up on the battlefield as close as possible to where it was destroyed and not within the Engagement Range of the enemy units, with half of it's full wounds remaining.",
                restrictions:
                    "Each model can only be targeted with this Stratagem once per battle.",
            },
            {
                name: "Cegorach Grace",
                color: "green",
                when: "Any phase, just after you make an Advance, Hit, Wound, Damage roll or a Saving Throw.",
                target: null,
                effect:
                    "You can immediately make an additional Luck of the Laughing God roll. You can then spend available Luck Points on this roll.",
                restrictions: null,
                cost: 1,
            },
            // {
            //     name: "Heroes' Fall",
            //     color: "green",
            //     when: "Fight phase, just after an enemy unit has selected its targets.",
            //     target:
            //         "One Harlequins unit from your army that was selected as the target of one or more of the attacking unit’s attacks.",
            //     effect:
            //         "Until the end of the phase, each time a model in your unit is destroyed, if that model has not fought this phase, roll one D6. On a 3+, do not remove the destroyed model from play; it can fight after the attacking unit has finished making its attacks, and is then removed from play.",
            // },
            {
                name: "Mocking Flight",
                color: "blue",
                when:
                    "Your Movement phase, just after the Harlequin unit from your army Falls Back.",
                target: "That Harlequin unit.",
                effect:
                    "Until the end of the turn, that unit is eligible to shoot and charge in a turn in which it Fell Back.",
                restrictions: null,
                cost: 1,
            },
            {
                name: "Trickster's Retort",
                color: "red",
                when:
                    "Your opponent's Movement phase, just after an enemy unit ends a Normal, Advance or a Fall Back move.",
                target:
                    'One Troupe unit from your army that is within 9" from enemy unit.',
                effect: 'Your unit can make a Normal move of up to 6".',
                restrictions: null,
                cost: 1,
            },
            {
                name: "Bloody Dance",
                color: "red",
                when: "The start of your or your opponent's Fight phase.",
                target:
                    "One Harlequin Infantry or Harlequin Mounted unit from your army, that was selected to fight.",
                effect:
                    "Until the end of the phase, this unit scores Critical Wounds on a roll of 5+.",
                restrictions: null,
                cost: 1,
            },
            {
                name: "Exit the Stage",
                color: "red",
                when: "When an enemy unit ends the Fall Back move.",
                target:
                    "One Harlequin unit from your army that started the phase within the Engagement Range of the enemy unit.",
                effect:
                    "That unit can make a Normal move of up to D6+1. After that, if that unit is not within 9\" from enemy units, you may remove this unit from the battlefield and place it into Strategic Reserves.",
                restrictions: null,
                cost: 1,
            },
        ],
    },
    {
        name: "Skyweavers",
        kind: "UnitProfile",
        stats: {
            M: '14"',
            T: 4,
            Sv: "4+/4++",
            W: 3,
            Ld: "6+",
            OC: 2,
        },
        rangedWeapons: [
            {
                name: "Shuriken Cannon",
                range: '24"',
                A: 3,
                BS: "3+",
                S: 6,
                AP: -1,
                D: 2,
                rules: ["LETHAL HITS"],
            },
            {
                name: "Haywire Cannon",
                range: '24"',
                A: 2,
                BS: "3+",
                S: 3,
                AP: -1,
                D: 3,
                rules: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS"],
            },
            {
                name: "Star bolas",
                range: '12"',
                A: "D3",
                BS: "3+",
                S: 7,
                AP: -2,
                D: 3,
                rules: [],
            },
        ],
        meleeWeapons: [
            {
                name: "Close-combat weapon",
                range: "Melee",
                A: 4,
                WS: "3+",
                S: 3,
                AP: 0,
                D: 1,
                rules: [],
            },
            {
                name: "Zephyrglaive",
                range: "Melee",
                A: 4,
                WS: "3+",
                S: 6,
                AP: -2,
                D: 2,
                rules: [],
            },
        ],
        options: [
            "Any number of models can replace Shuriken Cannon with Haywire Cannon",
            "Any number of models can each replace Star Bolas with Zephyrglaive",
        ],
        composition: {
            description:
                "Skyweavers with Shuriken Cannon, Star Bolas and Close-combat weapon",
            cost_map: [
                { range: "1-2", cost: 95 },
                { range: "3-4", cost: 180 },
            ],
        },
        abilities: [
            "Luck of the Laughing God",
            "Acrobatic Grace: Each time an attack targets this unit, subtract 1 from the Hit roll.",
        ],
        keywords: ["Skyweavers", "Mounted", "Aeldari", "Fly", "Smoke"],
        faction: "Harlequins",
    },
    {
        name: "Voidweaver",
        kind: "UnitProfile",
        stats: {
            M: '14"',
            T: 6,
            Sv: "4+/4++",
            W: 6,
            Ld: "6+",
            OC: 2,
        },
        rangedWeapons: [
            {
                name: "Prismatic Cannon (dispersed)",
                range: '24"',
                A: "2D6",
                BS: "3+",
                S: 4,
                AP: -1,
                D: 2,
                rules: ["BLAST"],
            },
            {
                name: "Prismatic Cannon (focussed)",
                range: '24"',
                A: 3,
                BS: "3+",
                S: 12,
                AP: -3,
                D: 4,
                rules: [],
            },
            {
                name: "Shuriken Cannon",
                range: '24"',
                A: 3,
                BS: "3+",
                S: 6,
                AP: -1,
                D: 2,
                rules: ["LETHAL HITS"],
            },
            {
                name: "Voidweaver Haywire Cannon",
                range: '24"',
                A: 3,
                BS: "3+",
                S: 4,
                AP: -1,
                D: 3,
                rules: ["ANTI-VEHICLE 3+", "DEVASTATING WOUNDS"],
            },
        ],
        meleeWeapons: [
            {
                name: "Close-combat weapon",
                range: "Melee",
                A: 4,
                WS: "3+",
                S: 3,
                AP: 0,
                D: 1,
                rules: [],
            },
        ],
        options: ["Haywire cannon can be replaced with Prismatic Cannon"],
        composition: {
            description:
                "Voidweaver with 2x Shuriken Cannon and 1x Haywire Cannon",
            cost_map: [{ range: "1", cost: 125 }],
        },
        abilities: [
            "Deadly Demise 1",
            "Stealth",
            "Luck of the Laughing God",
            'Psychromatic Camouflage: This unit can only be the target of a ranged attack if the attacking model is within 18".',
        ],
        keywords: ["Vehicle", "Aeldari", "Fly", "Voidweaver"],
        faction: "Harlequins",
    },
    {
        name: "Starweaver",
        kind: "UnitProfile",
        stats: {
            M: '14"',
            T: 6,
            Sv: "4+/4++",
            W: 6,
            Ld: "6+",
            OC: 2,
        },
        rangedWeapons: [
            {
                name: "Shuriken Cannon",
                range: '24"',
                A: 3,
                BS: "3+",
                S: 6,
                AP: -1,
                D: 2,
                rules: ["LETHAL HITS"],
            },
        ],
        meleeWeapons: [
            {
                name: "Close-combat weapon",
                range: "Melee",
                A: 4,
                WS: "3+",
                S: 3,
                AP: 0,
                D: 1,
                rules: [],
            },
        ],
        abilities: [
            "Deadly Demise 1",
            "Transport capacity: 6 Harlequin Infantry models.",
            "Firing Deck 6",
            "Luck of the Laughing God",
            'Rapid Embarkation: At the end of the Fight phase, if there are no models currently embarked in this Transport, you can select one Harlequin Infantry unit that has 6 or fewer models and is wholly within 6" of this Transport. Unless that unit is within the Engagement Range of enemy models, it can embark within this Transport.',
        ],
        composition: {
            description:
                "Starweaver with 2x Shuriken Cannon and Close-combat weapon",
            cost_map: [{ range: "1", cost: 80 }],
        },
        keywords: [
            "Vehicle",
            "Aeldari",
            "Transport",
            "Dedicated Transport",
            "Smoke",
            "Fly",
            "Starweaver",
        ],
        faction: "Harlequins",
    },
    {
        name: "Troupe Master",
        kind: "UnitProfile",
        stats: {
            M: '8"',
            T: 3,
            Sv: "6+/4++",
            W: 4,
            Ld: "6+",
            OC: 1,
        },
        rangedWeapons: [
            {
                name: "Fusion Pistol",
                range: '6"',
                A: 1,
                BS: "2+",
                S: 8,
                AP: -4,
                D: "D6",
                rules: ["ASSAULT", "PISTOL", "MELTA 2"],
            },
            {
                name: "Neuro-disruptor",
                range: '12"',
                A: 1,
                BS: "2+",
                S: 4,
                AP: -2,
                D: 1,
                rules: ["ASSAULT", "PISTOL", "ANTI-INFANTRY 2+"],
            },
            {
                name: "Shuriken Pistol",
                range: '12"',
                A: 1,
                BS: "2+",
                S: 4,
                AP: -1,
                D: 1,
                rules: ["ASSAULT", "PISTOL"],
            },
        ],
        meleeWeapons: [
            {
                name: "Troupe Master Blade",
                range: "Melee",
                A: 5,
                WS: "2+",
                S: 5,
                AP: -2,
                D: 2,
                rules: ["DEVASTATING WOUNDS"],
            },
            {
                name: "Harlequin Special Weapon",
                range: "Melee",
                A: 6,
                WS: "2+",
                S: 4,
                AP: -1,
                D: 2,
                rules: ["DEVASTATING WOUNDS"],
            },
        ],
        composition: {
            description:
                "Troupe Master with Shuriken Pistol, Troupe Master Blade and Flip-Belt",
            cost_map: [{ range: "1", cost: 75 }],
        },
        options: [
            "Shuriken Pistol can be replaced with Fusion Pistol or Neuro-disruptor",
            "Troupe Master Blade can be replaced with Harlequin Special Weapon",
        ],
        abilities: [
            "Leader: Troupe",
            "Luck of the Laughing God",
            'Choreographer of War: When this model is leading the unit, each time the model in that unit makes a Pile In or Consolidation move, it can move up to 6" and it does not need to end that move closer to the closest enemy model, provided it moves as close as possible to the closest enemy unit.',
            "Cegorach's Favour: Each time this model makes a melee attack, re-roll a To Hit roll of 1 and add +1 to the Wound roll.",
        ],
        wargearAbilities: [
            "Flip Belt: Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore the vertical distance when determining the range of that move.",
        ],
        keywords: [
            "Infantry",
            "Character",
            "Aeldari",
            "Grenades",
            "Troupe Master",
        ],
        faction: "Harlequins"
    },
    {
        name: "Troupe",
        kind: "UnitProfile",
        stats: {
            M: '8"',
            T: 3,
            Sv: "6+/4++",
            W: 1,
            Ld: "6+",
            OC: 1,
        },
        rangedWeapons: [
            {
                name: "Shuriken Pistol",
                range: '12"',
                A: 1,
                BS: "3+",
                S: 4,
                AP: -1,
                D: 1,
                rules: ["ASSAULT", "PISTOL"],
            },
            {
                name: "Fusion Pistol",
                range: '6"',
                A: 1,
                BS: "3+",
                S: 8,
                AP: -4,
                D: "D6",
                rules: ["MELTA 2"],
            },
            {
                name: "Neuro-disruptor",
                range: '12"',
                A: 1,
                BS: "3+",
                S: 4,
                AP: -2,
                D: 1,
                rules: ["ANTI-INFANTRY 2+", "PISTOL"],
            },
        ],
        meleeWeapons: [
            {
                name: "Harlequin Blade",
                range: "Melee",
                A: 5,
                WS: "3+",
                S: 3,
                AP: -1,
                D: 1,
                rules: ["DEVASTATING WOUNDS"],
            },
            {
                name: "Harlequin Special Weapon",
                range: "Melee",
                A: 4,
                WS: "3+",
                S: 4,
                AP: -1,
                D: 1,
                rules: ["DEVASTATING WOUNDS"],
            },
        ],
        wargearAbilities: [
            "Flip Belt: Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore the vertical distance when determining the range of that move.",
        ],
        abilities: [
            "Luck of the Laughing God",
            "Dance of Death: At the start of the Fight phase, select one of the following abilities this unit gets until the end of the phase:<ul><li>Hero's Prowess: Each time this unit makes a melee attack, re-roll To Hit rolls of 1.</li><li>Villain's Doom: Each time this unit makes a melee attack, add +1 to the To Wound roll.</li><li>Trickster's Grace: Each time an attack targets this unit, subtract 1 from the To Hit roll.</li></ul>",
        ],
        options: [
            "Any number of models can replace Harlequin Blade with Harlequin Special Weapon",
            "If the unit contains 9 or fewer models, up to 2 models can replace their Shuriken Pistol with a Fusion Pistol and up to 2 other models can replace their Shuriken Pistol with a Neuro-disruptor.",
            "If the unit contains 10 or more models, up to 4 models can replace their Shuriken Pistol with a Fusion Pistol and up to 4 other models can replace their Shuriken Pistol with a Neuro-disruptor.",
        ],
        composition: {
            description:
                "1 Lead Player and [[range]] Players with Harlequin Blade, Shuriken Pistol, and Flip Belt.",
            cost_map: [
                { range: "4", cost: 85 },
                { range: "5", cost: 100 },
                { range: "6-10", cost: 190 },
                { range: "11", cost: 205 },
            ],
        },
        keywords: ["Infantry", "Aeldari", "Grenades", "Troupe"],
        faction: "Harlequins",
    },
    {
        name: "Artisans",
        kind: "UnitProfile",
        stats: {
            M: '8"',
            T: 3,
            Sv: "6+/4++",
            W: 1,
            Ld: "6+",
            OC: 1,
        },
        rangedWeapons: [
            {
                name: "Neuro-disruptor",
                range: '12"',
                A: 1,
                BS: "3+",
                S: 4,
                AP: -2,
                D: 1,
                rules: ["ANTI-INFANTRY 2+", "PISTOL"],
            },
            {
                name: "Star bolas",
                range: '12"',
                A: "D3",
                BS: "3+",
                S: 7,
                AP: -2,
                D: 3,
                rules: [],
            },
            {
                name: "Haywire Grenades",
                range: '12"',
                A: "D3",
                BS: "3+",
                S: 3,
                AP: -1,
                D: 2,
                rules: ["ANTI-VEHICLE 4+", "DEVASTATING WOUNDS"],
            },
            {
                name: "Psychotrope Flares",
                range: '12"',
                A: "D3",
                BS: "3+",
                S: 3,
                AP: -2,
                D: 2,
                rules: ["ANTI-INFANTRY 2+", "ANTI-MONSTER 4+"],
            },
            {
                name: "Monofilament Traps",
                range: '12"',
                A: "D3",
                BS: "3+",
                S: 4,
                AP: -2,
                D: 2,
                rules: ["DEVASTATING WOUNDS"],
            },
            {
                name: "Synapse Blasters",
                range: '12"',
                A: "D3",
                BS: "3+",
                S: 3,
                AP: -2,
                D: 2,
                rules: ["ANTI-PSYKER 2+", "PRECISION"],
            },
        ],
        meleeWeapons: [
            {
                name: "Close-combat weapon",
                range: "Melee",
                A: 2,
                WS: "3+",
                S: 3,
                AP: 0,
                D: 1,
                rules: [],
            }
        ],
        wargearAbilities: [
            "Flip Belt: Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore the vertical distance when determining the range of that move.",
            "Psychotrope Flares: Each time the bearer's unit makes a ranged attack against the enemy INFANTRY unit, that unit must take a Battle-Shock test.",
            "Monofilament Traps: When the bearer's unit hits an enemy unit with a ranged attack, the next time that enemy unit moves this battle round, it must take a D3 mortal wounds.",
        ],
        abilities: [
            "Luck of the Laughing God",
            "Artisan's Tricks: In your Shooting phase, after this unit has shot, it can make a Normal move of up to 6\".",
            "Sleight of Hand: Models in this unit can fire their ranged weapons in the Fight phase instead of attacking with the melee weapons.",
        ],
        options: [
            "Any Artisan models replace their Neuro-Distruptor with any one of the following weapons, with maximum of 2 models taking the same weapon: Star Bolas, Haywire Grenades, Psychotrope Flares, Monofilament Traps, Synapse Blasters.",
            "Lead Artisan can replace their Neuro-Distruptor with any one of the weapons above.",
        ],
        composition: {
            description:
                "1 Lead Artisan and [[range]] Artisans with Close-combat weapons, Neuro-Distruptors and Flip Belt.",
            cost_map: [
                { range: "4", cost: 85 },
                { range: "6", cost: 115 },
                { range: "8", cost: 145 },
                { range: "10", cost: 175 },
            ],
        },
        keywords: ["Infantry", "Aeldari", "Grenades", "Artisans"],
        faction: "Harlequins",
    },
    {
        name: "Death Jester",
        kind: "UnitProfile",
        stats: {
            M: '8"',
            T: 3,
            Sv: "6+/4++",
            W: 4,
            Ld: "6+",
            OC: 1,
        },
        rangedWeapons: [
            {
                name: "Shrieker's Cannon",
                range: '24"',
                A: 3,
                BS: "2+",
                S: 6,
                AP: -2,
                D: 2,
                rules: [],
            },
        ],
        meleeWeapons: [
            {
                name: "Jester's Blade",
                range: "Melee",
                A: 4,
                WS: "2+",
                S: 4,
                AP: 0,
                D: 1,
                rules: [],
            },
        ],
        wargearAbilities: [
            "Flip Belt: Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore the vertical distance when determining the range of that move.",
        ],
        composition: {
            description:
                "Death Jester with Shrieker's Cannon, Jester's Blade and Flip Belt.",
            cost_map: [{ range: "1", cost: 90 }],
        },
        abilities: [
            "Lone Operative",
            "Luck of the Laughing God",
            "Death is not Enough: Each time the this model makes a ranged attack that targets the unit Below Starting Strength, each successful hit on 5+ becomes a Critical Hit.",
            "Cruel Amusement: In your Shooting Phase, each time this model is selected to shoot, select one of the abilities below; Shrieker's Cannon gets this ability until the end of the phase: <ul><li>[IGNORES COVER]</li><li>[PRECISION]</li><li>[SUSTAINED HITS 3]</li></ul>",
        ],
        keywords: ["Infantry", "Character", "Aeldari", "Death Jester"],
        faction: "Harlequins",
    },
    {
        name: "Shadowseer",
        kind: "UnitProfile",
        stats: {
            M: '8"',
            T: 3,
            Sv: "6+/4++",
            W: 4,
            Ld: "6+",
            OC: 1,
        },
        rangedWeapons: [
            {
                name: "Neuro-disruptor",
                range: '12"',
                A: 1,
                BS: "2+",
                S: 4,
                AP: -2,
                D: "D3",
                rules: ["ASSAULT", "PISTOL", "PSYCHIC", "ANTI-INFANTRY 2+"],
            },
            {
                name: "Shuriken Pistol",
                range: '12"',
                A: 1,
                BS: "2+",
                S: 4,
                AP: -1,
                D: 1,
                rules: ["ASSAULT", "PISTOL"],
            },
        ],
        meleeWeapons: [
            {
                name: "Miststave",
                range: "Melee",
                A: 4,
                WS: "2+",
                S: 5,
                AP: -1,
                D: "D3",
                rules: ["PSYCHIC", "PRECISION"],
            },
        ],
        wargearAbilities: [
            "Flip Belt: Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore the vertical distance when determining the range of that move.",
        ],
        options: ["Shuriken Pistol can be replaced with Neuro-disruptor"],
        composition: {
            description:
                "Shadowseer with Shuriken Pistol, Miststave, and Flip Belt",
            cost_map: [{ range: "1", cost: 75 }],
        },
        abilities: [
            "Leader: Troupe, Artisans",
            "Luck of the Laughing God",
            'Fog of Dreams (Psychic): When this model is leading the unit, that unit can only be selected as a target of a ranged attack if the attacking model is within 15".',
            "Treacherous Toxins (Psychic): When this model is leading a unit, Neuro-distruptor weapons of that unit get Psychic keyword and have their Damage characteristic increased to D3."
        ],
        keywords: [
            "Infantry",
            "Character",
            "Aeldari",
            "Psyker",
            "Grenades",
            "Shadowseer",
        ],
        faction: "Harlequins",
    },
    {
        name: "Solitaire",
        kind: "UnitProfile",
        stats: {
            M: '12"',
            T: 3,
            Sv: "6+/4++",
            W: 4,
            Ld: "6+",
            OC: 1,
        },
        meleeWeapons: [
            {
                name: "Solitaire Weapons",
                range: "Melee",
                A: 9,
                WS: "2+",
                S: 6,
                AP: -2,
                D: 2,
                rules: ["PRECISION", "DEVASTATING WOUNDS"],
            },
        ],
        wargearAbilities: [
            "Flip Belt: Each time the bearer's unit makes a Normal, Advance, Fall Back or Charge move, ignore the vertical distance when determining the range of that move.",
        ],
        abilities: [
            "Fights First",
            "Lone Operative",
            "Stealth",
            "Luck of the Laughing God",
            "Blitz: Once per game, in your Movement phase, before this model makes a Normal move, it can use this ability. If it does, add 2D6 to its Move characteristic and add 3 to the Solitaire Weapons' Attacks until the end of this turn.",
            "Blur of Movement: This model is eligible to declare a charge in the turn in which it Advanced.",
        ],
        composition: {
            description: "Solitaire with Solitaire Weapons and Flip Belt",
            cost_map: [{ range: "1", cost: 125 }],
        },
        keywords: [
            "Infantry",
            "Character",
            "Epic Hero",
            "Aeldari",
            "Solitaire",
        ],
        faction: "Harlequins",
    },
    {
        name: "Mimes",
        kind: "UnitProfile",
        stats: {
            M: '7"',
            T: 5,
            Sv: "6+/4++",
            W: 3,
            Ld: "6+",
            OC: 1,
        },
        rangedWeapons: [],
        meleeWeapons: [
            {
                name: "Wraithclaws",
                range: "Melee",
                A: 4,
                WS: "3+",
                S: 5,
                AP: -2,
                D: 2,
                rules: [],
            }
        ],
        wargearAbilities: [],
        abilities: [
            "Luck of the Laughing God",
        ],
        options: [],
        composition: {
            description: "[[range]] Mimes with Wraithclaws",
            cost_map: [{ range: "5", cost: 50 }],
        },
        keywords: ["Infantry", "Character", "Aeldari", "Mimes", "Wraith Construct"],
        faction: "Harlequins",
    }
];
