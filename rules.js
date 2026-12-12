/* option lists for class choices (PHB). Text is a short summary. */
const STYLES={Archery:'+2 to attack rolls with ranged weapons',Defense:'+1 AC while wearing armor',Dueling:'+2 damage with a one-handed melee weapon and no other weapon','Great Weapon Fighting':'reroll 1s and 2s on damage dice of two-handed or versatile melee weapons',Protection:'reaction with a shield: impose disadvantage on an attack against an ally within 5 ft','Two-Weapon Fighting':'add your ability modifier to the off-hand attack\'s damage'};
const STYLE_SETS={Fighter:Object.keys(STYLES),Paladin:['Defense','Dueling','Great Weapon Fighting','Protection'],Ranger:['Archery','Defense','Dueling','Two-Weapon Fighting']};
const MANEUVERS={"Commander's Strike":'forgo an attack so an ally can use its reaction to attack, adding the superiority die to damage','Disarming Attack':'add the die to damage; the target makes a Str save or drops an item','Distracting Strike':'add the die to damage; the next attack on the target by someone else has advantage','Evasive Footwork':'add the die to AC while moving','Feinting Attack':'bonus action: advantage on your next attack against a creature within 5 ft, adding the die to damage','Goading Attack':'add the die to damage; the target makes a Wis save or has disadvantage attacking anyone but you','Lunging Attack':'+5 ft reach for one attack, adding the die to damage','Maneuvering Attack':'add the die to damage; an ally can move half speed without provoking from the target',
 'Menacing Attack':'add the die to damage; the target makes a Wis save or is frightened until your next turn ends','Parry':'reaction: reduce melee damage by the die + Dex modifier','Precision Attack':'add the die to an attack roll','Pushing Attack':'add the die to damage; a Large or smaller target makes a Str save or is pushed 15 ft','Rally':'bonus action: an ally gains temp HP equal to the die + your Cha modifier','Riposte':'reaction when a creature misses you in melee: attack it, adding the die to damage','Sweeping Attack':'on a hit, deal the die as damage to another creature within 5 ft','Trip Attack':'add the die to damage; a Large or smaller target makes a Str save or falls prone'};
const METAMAGIC={'Careful Spell':'1 point: chosen creatures automatically succeed on the spell\'s save','Distant Spell':'1 point: double the range (touch becomes 30 ft)','Empowered Spell':'1 point: reroll up to Cha modifier damage dice','Extended Spell':'1 point: double the duration (max 24 hours)','Heightened Spell':'3 points: one target has disadvantage on its first save','Quickened Spell':'2 points: cast a 1-action spell as a bonus action','Subtle Spell':'1 point: cast without verbal or somatic components','Twinned Spell':'points equal to spell level (1 for cantrips): target a second creature with a single-target spell'};
/* eldritch invocations: [summary, prerequisite text, check(c) using warlock level and pact] */
const INVOCATIONS={'Agonizing Blast':['add Cha modifier to Eldritch Blast damage','Eldritch Blast',c=>c.knows('Eldritch Blast')],'Armor of Shadows':['cast Mage Armor on yourself at will','',()=>1],'Ascendant Step':['cast Levitate on yourself at will','9th level',c=>c.wl>=9],'Beast Speech':['cast Speak with Animals at will','',()=>1],'Beguiling Influence':['proficiency in Deception and Persuasion','',()=>1],'Bewitching Whispers':['cast Compulsion once per long rest with a warlock slot','7th level',c=>c.wl>=7],'Book of Ancient Secrets':['inscribe and cast rituals in your Book of Shadows','Pact of the Tome',c=>c.pact==='Pact of the Tome'],'Chains of Carceri':['cast Hold Monster at will on celestials, fiends or elementals','15th level, Pact of the Chain',c=>c.wl>=15&&c.pact==='Pact of the Chain'],
 "Devil's Sight":['see normally in darkness, magical or not, to 120 ft','',()=>1],'Dreadful Word':['cast Confusion once per long rest with a warlock slot','7th level',c=>c.wl>=7],'Eldritch Sight':['cast Detect Magic at will','',()=>1],'Eldritch Spear':['Eldritch Blast range becomes 300 ft','Eldritch Blast',c=>c.knows('Eldritch Blast')],'Eyes of the Rune Keeper':['read all writing','',()=>1],'Fiendish Vigor':['cast False Life on yourself at will as a 1st-level spell','',()=>1],'Gaze of Two Minds':['perceive through a willing humanoid\'s senses','',()=>1],'Lifedrinker':['melee pact weapon hits deal extra necrotic damage equal to Cha modifier','12th level, Pact of the Blade',c=>c.wl>=12&&c.pact==='Pact of the Blade'],
 'Mask of Many Faces':['cast Disguise Self at will','',()=>1],'Master of Myriad Forms':['cast Alter Self at will','15th level',c=>c.wl>=15],'Minions of Chaos':['cast Conjure Elemental once per long rest with a warlock slot','9th level',c=>c.wl>=9],'Mire the Mind':['cast Slow once per long rest with a warlock slot','5th level',c=>c.wl>=5],'Misty Visions':['cast Silent Image at will','',()=>1],'One with Shadows':['in dim light or darkness, become invisible until you move or act','5th level',c=>c.wl>=5],'Otherworldly Leap':['cast Jump on yourself at will','9th level',c=>c.wl>=9],'Repelling Blast':['Eldritch Blast pushes the target 10 ft','Eldritch Blast',c=>c.knows('Eldritch Blast')],
 'Sculptor of Flesh':['cast Polymorph once per long rest with a warlock slot','7th level',c=>c.wl>=7],'Sign of Ill Omen':['cast Bestow Curse once per long rest with a warlock slot','5th level',c=>c.wl>=5],'Thief of Five Fates':['cast Bane once per long rest with a warlock slot','',()=>1],'Thirsting Blade':['attack twice with your pact weapon','5th level, Pact of the Blade',c=>c.wl>=5&&c.pact==='Pact of the Blade'],'Visions of Distant Realms':['cast Arcane Eye at will','15th level',c=>c.wl>=15],'Voice of the Chain Master':['communicate through and see with your familiar at any distance on the same plane','Pact of the Chain',c=>c.pact==='Pact of the Chain'],'Whispers of the Grave':['cast Speak with Dead at will','9th level',c=>c.wl>=9],'Witch Sight':['see the true form of shapechangers and illusions within 30 ft','15th level',c=>c.wl>=15]};
const PACTS={'Pact of the Chain':'learn Find Familiar; your familiar can be an imp, pseudodragon, quasit or sprite, and can attack with its reaction when you forgo an attack','Pact of the Blade':'create a pact weapon in your hand as an action; you are proficient with it and can bond a magic weapon','Pact of the Tome':'a Book of Shadows with three cantrips from any class list, always known'};
const ENEMIES=['Aberrations','Beasts','Celestials','Constructs','Dragons','Elementals','Fey','Fiends','Giants','Monstrosities','Oozes','Plants','Undead','Two races of humanoid'];
const TERRAINS=['Arctic','Coast','Desert','Forest','Grassland','Mountain','Swamp','Underdark'];
const TOTEMS={Bear:['while raging, resistance to all damage except psychic','advantage on Str checks to push, pull, lift or break; carrying capacity doubled','while raging, enemies within 5 ft have disadvantage attacking anyone but you'],
 Eagle:['while raging, opportunity attacks against you have disadvantage and Dash is a bonus action','see up to 1 mile clearly; dim light doesn\'t hamper Perception','while raging, you can fly at your walking speed (you fall if you end your turn in the air)'],
 Wolf:['while raging, allies have advantage on melee attacks against enemies within 5 ft of you','track at a fast pace; move stealthily at a normal pace','while raging, a melee hit can knock a Large or smaller creature prone (bonus action)']};
const HUNTER={3:{'Colossus Slayer':'once per turn, +1d8 damage to a creature below its HP maximum','Giant Killer':'reaction attack when a Large or larger creature within 5 ft attacks you','Horde Breaker':'once per turn, a second attack against a different creature within 5 ft of the first'},
 7:{'Escape the Horde':'opportunity attacks against you have disadvantage','Multiattack Defense':'after a creature hits you, +4 AC against its other attacks this turn','Steel Will':'advantage on saves against being frightened'},
 11:{Volley:'ranged attack against any number of creatures within 10 ft of a point','Whirlwind Attack':'melee attack against any number of creatures within 5 ft'},
 15:{'Evasion':'no damage on a successful Dex save for half, half on a failure','Stand Against the Tide':'when a hostile creature misses you in melee, make it attack another creature','Uncanny Dodge':'reaction: halve the damage of an attack from an attacker you can see'}};
const LAND_SPELLS={Arctic:{3:['Hold Person','Spike Growth'],5:['Sleet Storm','Slow'],7:['Freedom of Movement','Ice Storm'],9:['Commune with Nature','Cone of Cold']},Coast:{3:['Mirror Image','Misty Step'],5:['Water Breathing','Water Walk'],7:['Control Water','Freedom of Movement'],9:['Conjure Elemental','Scrying']},
 Desert:{3:['Blur','Silence'],5:['Create Food and Water','Protection from Energy'],7:['Blight','Hallucinatory Terrain'],9:['Insect Plague','Wall of Stone']},Forest:{3:['Barkskin','Spider Climb'],5:['Call Lightning','Plant Growth'],7:['Divination','Freedom of Movement'],9:['Commune with Nature','Tree Stride']},
 Grassland:{3:['Invisibility','Pass without Trace'],5:['Daylight','Haste'],7:['Divination','Freedom of Movement'],9:['Dream','Insect Plague']},Mountain:{3:['Spider Climb','Spike Growth'],5:['Lightning Bolt','Meld into Stone'],7:['Stone Shape','Stoneskin'],9:['Passwall','Wall of Stone']},
 Swamp:{3:['Darkness',"Melf's Acid Arrow"],5:['Water Walk','Stinking Cloud'],7:['Freedom of Movement','Locate Creature'],9:['Insect Plague','Scrying']},Underdark:{3:['Spider Climb','Web'],5:['Gaseous Form','Stinking Cloud'],7:['Greater Invisibility','Stone Shape'],9:['Cloudkill','Insect Plague']}};
/* Way of the Four Elements disciplines: [ki, min monk level, summary] */
const DISCIPLINES={'Elemental Attunement':[0,3,'minor elemental effects (always known)'],'Fangs of the Fire Snake':[1,3,'+10 ft reach on unarmed strikes, which deal fire damage; 1 ki for +1d10 fire'],'Fist of Four Thunders':[2,3,'cast Thunderwave'],'Fist of Unbroken Air':[2,3,'Str save or 3d10 bludgeoning, pushed 20 ft and knocked prone (+1d10 per extra ki)'],'Rush of the Gale Spirits':[2,3,'cast Gust of Wind'],'Shape the Flowing River':[1,3,'reshape water and ice within 120 ft'],'Sweeping Cinder Strike':[2,3,'cast Burning Hands'],'Water Whip':[2,3,'Dex save or 3d10 bludgeoning and pulled 25 ft or knocked prone'],
 'Clench of the North Wind':[3,6,'cast Hold Person'],'Gong of the Summit':[3,6,'cast Shatter'],'Flames of the Phoenix':[4,11,'cast Fireball'],'Mist Stance':[4,11,'cast Gaseous Form on yourself'],'Ride the Wind':[4,11,'cast Fly on yourself'],'Breath of Winter':[6,17,'cast Cone of Cold'],'Eternal Mountain Defense':[5,17,'cast Stoneskin on yourself'],'River of Hungry Flame':[5,17,'cast Wall of Fire'],'Wave of Rolling Earth':[6,17,'cast Wall of Stone']};
const SKILL_LIST=['Acrobatics','Animal Handling','Arcana','Athletics','Deception','History','Insight','Intimidation','Investigation','Medicine','Nature','Perception','Performance','Persuasion','Religion','Sleight of Hand','Stealth','Survival'];
/* PHB races. Trait text is a short summary, not the book's wording. */
const LANGS=['Common','Dwarvish','Elvish','Giant','Gnomish','Goblin','Halfling','Orc','Abyssal','Celestial','Draconic','Deep Speech','Infernal','Primordial','Sylvan','Undercommon'];
const DRAGON_ANC={Black:['acid','5 by 30 ft line','Dex'],Blue:['lightning','5 by 30 ft line','Dex'],Brass:['fire','5 by 30 ft line','Dex'],Bronze:['lightning','5 by 30 ft line','Dex'],Copper:['acid','5 by 30 ft line','Dex'],Gold:['fire','15 ft cone','Dex'],Green:['poison','15 ft cone','Con'],Red:['fire','15 ft cone','Dex'],Silver:['cold','15 ft cone','Con'],White:['cold','15 ft cone','Con']};
const RACES={
 Dwarf:{speed:25,size:'Medium',asi:{con:2},langs:['Common','Dwarvish'],dv:60,weapons:['Battleaxe','Handaxe','Light hammer','Warhammer'],toolChoice:["Smith's tools","Brewer's supplies","Mason's tools"],
  traits:[['Darkvision','see 60 ft in darkness as dim light'],['Dwarven Resilience','advantage on saves against poison; resistance to poison damage'],['Dwarven Combat Training','proficient with battleaxe, handaxe, light hammer and warhammer'],['Stonecunning','double proficiency on History checks about stonework'],['Speed','not reduced by wearing heavy armor']],
  subs:{'Hill Dwarf':{asi:{wis:1},hpPerLevel:1,traits:[['Dwarven Toughness','+1 hit point per level']]},'Mountain Dwarf':{asi:{str:2},armor:['light','medium'],traits:[['Dwarven Armor Training','proficient with light and medium armor']]}}},
 Elf:{speed:30,size:'Medium',asi:{dex:2},langs:['Common','Elvish'],dv:60,skills:['Perception'],
  traits:[['Darkvision','see 60 ft in darkness as dim light'],['Keen Senses','proficient in Perception'],['Fey Ancestry','advantage on saves against being charmed; magic can\'t put you to sleep'],['Trance','4 hours of meditation counts as a long rest\'s sleep']],
  subs:{'High Elf':{asi:{int:1},weapons:['Longsword','Shortsword','Shortbow','Longbow'],cantrip:{from:'Wizard',ab:'int'},extraLang:1,traits:[['Elf Weapon Training','proficient with longsword, shortsword, shortbow and longbow'],['Cantrip','one wizard cantrip (Intelligence)'],['Extra Language','one extra language']]},
   'Wood Elf':{asi:{wis:1},speed:35,weapons:['Longsword','Shortsword','Shortbow','Longbow'],traits:[['Elf Weapon Training','proficient with longsword, shortsword, shortbow and longbow'],['Fleet of Foot','base speed 35 ft'],['Mask of the Wild','can try to hide when only lightly obscured by nature']]},
   'Drow':{asi:{cha:1},dv:120,weapons:['Rapier','Shortsword','Hand crossbow'],innate:{ab:'cha',spells:[[1,'Dancing Lights'],[3,'Faerie Fire','1/day'],[5,'Darkness','1/day']]},traits:[['Superior Darkvision','darkvision 120 ft'],['Sunlight Sensitivity','disadvantage on attacks and sight-based Perception in direct sunlight'],['Drow Magic','Dancing Lights; Faerie Fire at 3rd level and Darkness at 5th, each once per long rest (Charisma)'],['Drow Weapon Training','proficient with rapier, shortsword and hand crossbow']]}}},
 Halfling:{speed:25,size:'Small',asi:{dex:2},langs:['Common','Halfling'],
  traits:[['Lucky','reroll a natural 1 on an attack roll, ability check or saving throw'],['Brave','advantage on saves against being frightened'],['Halfling Nimbleness','move through the space of any larger creature']],
  subs:{'Lightfoot':{asi:{cha:1},traits:[['Naturally Stealthy','can try to hide behind a creature at least one size larger']]},'Stout':{asi:{con:1},traits:[['Stout Resilience','advantage on saves against poison; resistance to poison damage']]}}},
 Human:{speed:30,size:'Medium',asi:{},langs:['Common'],extraLang:1,
  subs:{'Human':{asi:{str:1,dex:1,con:1,int:1,wis:1,cha:1},traits:[['Ability Score Increase','+1 to every ability score']]},
   'Variant Human':{asiChoice:{n:2,amt:1},skillChoice:1,featChoice:1,traits:[['Ability Score Increase','+1 to two abilities of your choice'],['Skills','proficiency in one skill of your choice'],['Feat','one feat of your choice']]}},traits:[]},
 Dragonborn:{speed:30,size:'Medium',asi:{str:2,cha:1},langs:['Common','Draconic'],ancestry:true,
  traits:[['Draconic Ancestry','your dragon type sets your breath weapon and resistance'],['Breath Weapon','action: each creature in the area makes a save (DC 8 + Con mod + prof) for 2d6 (3d6 at 6th, 4d6 at 11th, 5d6 at 16th), half on a success; once per short rest'],['Damage Resistance','resistance to your ancestry\'s damage type']],
  subs:{'Dragonborn':{asi:{},traits:[]}}},
 Gnome:{speed:25,size:'Small',asi:{int:2},langs:['Common','Gnomish'],dv:60,
  traits:[['Darkvision','see 60 ft in darkness as dim light'],['Gnome Cunning','advantage on Int, Wis and Cha saves against magic']],
  subs:{'Forest Gnome':{asi:{dex:1},innate:{ab:'int',spells:[[1,'Minor Illusion']]},traits:[['Natural Illusionist','you know Minor Illusion (Intelligence)'],['Speak with Small Beasts','communicate simple ideas with Small or smaller beasts']]},
   'Rock Gnome':{asi:{con:1},tools:["Tinker's tools"],traits:[["Artificer's Lore",'double proficiency on History checks about magic items, alchemical objects and technological devices'],['Tinker','proficient with tinker\'s tools; build tiny clockwork devices']]}}},
 'Half-Elf':{speed:30,size:'Medium',asi:{cha:2},asiChoice:{n:2,amt:1,not:['cha']},langs:['Common','Elvish'],extraLang:1,dv:60,skillChoice:2,
  traits:[['Darkvision','see 60 ft in darkness as dim light'],['Fey Ancestry','advantage on saves against being charmed; magic can\'t put you to sleep'],['Skill Versatility','proficiency in two skills of your choice'],['Ability Score Increase','+2 Charisma and +1 to two other abilities']],
  subs:{'Half-Elf':{asi:{},traits:[]}}},
 'Half-Orc':{speed:30,size:'Medium',asi:{str:2,con:1},langs:['Common','Orc'],dv:60,skills:['Intimidation'],
  traits:[['Darkvision','see 60 ft in darkness as dim light'],['Menacing','proficient in Intimidation'],['Relentless Endurance','when reduced to 0 HP but not killed, drop to 1 HP instead; once per long rest'],['Savage Attacks','on a melee weapon critical hit, roll one weapon damage die an extra time']],
  subs:{'Half-Orc':{asi:{},traits:[]}}},
 Tiefling:{speed:30,size:'Medium',asi:{int:1,cha:2},langs:['Common','Infernal'],dv:60,innate:{ab:'cha',spells:[[1,'Thaumaturgy'],[3,'Hellish Rebuke','1/day, as 2nd level'],[5,'Darkness','1/day']]},
  traits:[['Darkvision','see 60 ft in darkness as dim light'],['Hellish Resistance','resistance to fire damage'],['Infernal Legacy','Thaumaturgy; Hellish Rebuke (as 2nd level) at 3rd level and Darkness at 5th, each once per long rest (Charisma)']],
  subs:{'Tiefling':{asi:{},traits:[]}}}
};
/* PHB backgrounds: skills, tools, languages, starting gear, feature (summarised) */
const BACKGROUNDS={
 Acolyte:{skills:['Insight','Religion'],langs:2,gold:15,gear:['Holy symbol','Prayer book','5 sticks of incense','Vestments','Common clothes'],feature:['Shelter of the Faithful','you and your companions get free healing and care at temples of your faith, and the support of its priests']},
 Charlatan:{skills:['Deception','Sleight of Hand'],tools:['Disguise kit','Forgery kit'],gold:15,gear:['Fine clothes','Disguise kit','Con tools (of your choice)'],feature:['False Identity','a second identity with documents and contacts; you can forge papers you have seen']},
 Criminal:{skills:['Deception','Stealth'],tools:["Thieves' tools"],toolChoice:['Gaming set'],gold:15,gear:['Crowbar','Dark common clothes with a hood'],feature:['Criminal Contact','a reliable contact who links you to a network of criminals']},
 Entertainer:{skills:['Acrobatics','Performance'],tools:['Disguise kit'],toolChoice:['Musical instrument'],gold:15,gear:['Musical instrument','Favor of an admirer','Costume'],feature:['By Popular Demand','you can always find a place to perform, earning free lodging and food']},
 'Folk Hero':{skills:['Animal Handling','Survival'],tools:['Vehicles (land)'],toolChoice:["Artisan's tools"],gold:10,gear:["Artisan's tools",'Shovel','Iron pot','Common clothes'],feature:['Rustic Hospitality','common folk will shelter and hide you, unless that puts them in danger']},
 'Guild Artisan':{skills:['Insight','Persuasion'],toolChoice:["Artisan's tools"],langs:1,gold:15,gear:["Artisan's tools",'Letter of introduction from your guild',"Traveler's clothes"],feature:['Guild Membership','your guild provides lodging, legal help and contacts, for dues of 5 gp a month']},
 Hermit:{skills:['Medicine','Religion'],tools:['Herbalism kit'],langs:1,gold:5,gear:['Scroll case of notes','Winter blanket','Common clothes','Herbalism kit'],feature:['Discovery','your seclusion gave you a unique and powerful discovery (work it out with the DM)']},
 Noble:{skills:['History','Persuasion'],toolChoice:['Gaming set'],langs:1,gold:25,gear:['Fine clothes','Signet ring','Scroll of pedigree'],feature:['Position of Privilege','people assume you belong in high society; you can secure audiences with local nobles']},
 Outlander:{skills:['Athletics','Survival'],toolChoice:['Musical instrument'],langs:1,gold:10,gear:['Staff','Hunting trap','Trophy from an animal you killed',"Traveler's clothes"],feature:['Wanderer','excellent memory for geography; you can find food and water for yourself and five others each day']},
 Sage:{skills:['Arcana','History'],langs:2,gold:10,gear:['Bottle of black ink','Quill','Small knife','Letter from a dead colleague','Common clothes'],feature:['Researcher','when you don\'t know a piece of lore, you often know where or from whom to learn it']},
 Sailor:{skills:['Athletics','Perception'],tools:["Navigator's tools",'Vehicles (water)'],gold:10,gear:['Belaying pin (club)','50 feet of silk rope','Lucky charm','Common clothes'],feature:["Ship's Passage",'you can secure free passage on a sailing ship for yourself and companions']},
 Soldier:{skills:['Athletics','Intimidation'],tools:['Vehicles (land)'],toolChoice:['Gaming set'],gold:10,gear:['Insignia of rank','Trophy from a fallen enemy','Bone dice or deck of cards','Common clothes'],feature:['Military Rank','soldiers loyal to your old organisation recognise your authority']},
 Urchin:{skills:['Sleight of Hand','Stealth'],tools:['Disguise kit',"Thieves' tools"],gold:10,gear:['Small knife','Map of your home city','Pet mouse','Token from your parents','Common clothes'],feature:['City Secrets','you know the secret ways of cities; travel between places in a city at twice normal speed']}
};
const TOOLS_ALL={"Artisan's tools":["Alchemist's supplies","Brewer's supplies","Calligrapher's supplies","Carpenter's tools","Cartographer's tools","Cobbler's tools","Cook's utensils","Glassblower's tools","Jeweler's tools","Leatherworker's tools","Mason's tools","Painter's supplies","Potter's tools","Smith's tools","Tinker's tools","Weaver's tools","Woodcarver's tools"],
 'Gaming set':['Dice set','Dragonchess set','Playing card set','Three-Dragon Ante set'],
 'Musical instrument':['Bagpipes','Drum','Dulcimer','Flute','Lute','Lyre','Horn','Pan flute','Shawm','Viol']};
const OTHER_TOOLS=['Disguise kit','Forgery kit','Herbalism kit',"Navigator's tools","Poisoner's kit","Thieves' tools",'Vehicles (land)','Vehicles (water)'];
const ALL_TOOLS=[...Object.values(TOOLS_ALL).flat(),...OTHER_TOOLS];
/* PHB feats. asi: abilities you may raise by 1 (pick one). pre: prerequisite check. Text is a short summary. */
const FEATS={
 Actor:{asi:['cha'],text:'advantage on Deception and Performance checks when passing yourself off as someone else; mimic voices'},
 Alert:{init:5,text:'+5 initiative; can\'t be surprised while conscious; hidden attackers gain no advantage against you'},
 Athlete:{asi:['str','dex'],text:'standing up costs 5 ft; climbing costs no extra movement; running jumps need only a 5-ft run-up'},
 Charger:{text:'after you Dash, bonus action: one melee attack (+5 damage) or shove if you moved 10 ft straight'},
 'Crossbow Expert':{text:'ignore loading; no disadvantage on ranged attacks within 5 ft; bonus-action hand crossbow attack after attacking with a one-handed weapon'},
 'Defensive Duelist':{pre:c=>c.sc.dex>=13,preText:'Dexterity 13',text:'reaction: add proficiency bonus to AC against a melee hit while wielding a finesse weapon you are proficient with'},
 'Dual Wielder':{text:'+1 AC while holding a melee weapon in each hand; two-weapon fighting with non-light one-handed weapons; draw or stow two weapons at once'},
 'Dungeon Delver':{text:'advantage on checks to find secret doors and saves against traps; resistance to trap damage; search for traps at normal pace'},
 Durable:{asi:['con'],text:'when you roll a hit die to heal, the minimum you regain is twice your Con modifier (at least 2)'},
 'Elemental Adept':{pre:c=>c.caster,preText:'the ability to cast at least one spell',choose:['acid','cold','fire','lightning','thunder'],text:'your spells ignore resistance to the chosen damage type and treat 1s on its damage dice as 2s'},
 Grappler:{pre:c=>c.sc.str>=13,preText:'Strength 13',text:'advantage on attacks against a creature you are grappling; can try to pin it (both restrained)'},
 'Great Weapon Master':{text:'bonus-action attack after a critical hit or dropping a creature to 0 HP; may take −5 to hit for +10 damage with a heavy weapon'},
 Healer:{text:'stabilize with a healer\'s kit and restore 1 HP; or spend a use to heal 1d6 + 4 + target\'s HD count (once per creature per rest)'},
 'Heavily Armored':{pre:c=>c.armor.has('medium'),preText:'proficiency with medium armor',asi:['str'],armor:['heavy'],text:'proficiency with heavy armor'},
 'Heavy Armor Master':{pre:c=>c.armor.has('heavy'),preText:'proficiency with heavy armor',asi:['str'],text:'in heavy armor, nonmagical bludgeoning, piercing and slashing damage to you is reduced by 3'},
 'Inspiring Leader':{pre:c=>c.sc.cha>=13,preText:'Charisma 13',text:'10-minute speech: up to six creatures gain temp HP equal to your level + Cha modifier (once per rest each)'},
 'Keen Mind':{asi:['int'],text:'always know north and hours until sunrise or sunset; recall anything seen or heard in the past month'},
 'Lightly Armored':{asi:['str','dex'],armor:['light'],text:'proficiency with light armor'},
 Linguist:{asi:['int'],langs:3,text:'learn three languages; create written ciphers (Int check DC = your Int score + prof to break)'},
 Lucky:{uses:3,text:'3 luck points per long rest: roll an extra d20 for an attack, check or save (yours or one against you) and choose'},
 'Mage Slayer':{text:'reaction attack against an adjacent caster; casters you damage have disadvantage on concentration saves; advantage on saves against spells cast within 5 ft'},
 'Magic Initiate':{chooseClass:['Bard','Cleric','Druid','Sorcerer','Warlock','Wizard'],text:'learn two cantrips and one 1st-level spell (cast once per long rest) from one class\'s list'},
 'Martial Adept':{maneuvers:2,text:'learn two Battle Master maneuvers and gain one d6 superiority die (regained on a short rest)'},
 'Medium Armor Master':{pre:c=>c.armor.has('medium'),preText:'proficiency with medium armor',text:'medium armor doesn\'t impose disadvantage on Stealth; you can add up to +3 Dexterity to AC in it'},
 Mobile:{speed:10,text:'+10 ft speed; Dash ignores difficult terrain; creatures you attack in melee can\'t make opportunity attacks against you that turn'},
 'Moderately Armored':{pre:c=>c.armor.has('light'),preText:'proficiency with light armor',asi:['str','dex'],armor:['medium','shield'],text:'proficiency with medium armor and shields'},
 'Mounted Combatant':{text:'advantage on melee attacks against unmounted creatures smaller than your mount; protect your mount'},
 Observant:{asi:['int','wis'],passive:5,text:'read lips; +5 to passive Perception and passive Investigation'},
 'Polearm Master':{text:'bonus-action butt-end attack (1d4) with glaive, halberd or quarterstaff; opportunity attack when a creature enters your reach'},
 Resilient:{asi:['str','dex','con','int','wis','cha'],saveProf:true,text:'+1 to an ability and proficiency in that ability\'s saving throws'},
 'Ritual Caster':{pre:c=>c.sc.int>=13||c.sc.wis>=13,preText:'Intelligence or Wisdom 13',chooseClass:['Bard','Cleric','Druid','Sorcerer','Warlock','Wizard'],text:'a ritual book with two 1st-level ritual spells of one class; you can cast them as rituals and copy more'},
 'Savage Attacker':{text:'once per turn, reroll a melee weapon\'s damage dice and use either total'},
 Sentinel:{text:'opportunity attacks stop movement; Disengage doesn\'t stop them; reaction attack when an adjacent enemy attacks someone else'},
 Sharpshooter:{text:'no disadvantage at long range; ignore half and three-quarters cover; may take −5 to hit for +10 damage with a ranged weapon'},
 'Shield Master':{text:'bonus-action shove after attacking; add shield AC to Dex saves against single-target effects; Evasion-like benefit with a shield'},
 Skilled:{skillsOrTools:3,text:'proficiency in any combination of three skills or tools'},
 Skulker:{pre:c=>c.sc.dex>=13,preText:'Dexterity 13',text:'hide when lightly obscured; missing with a ranged attack doesn\'t reveal you; dim light doesn\'t hinder your Perception'},
 'Spell Sniper':{pre:c=>c.caster,preText:'the ability to cast at least one spell',text:'double the range of attack-roll spells; ignore half and three-quarters cover; learn one attack-roll cantrip'},
 'Tavern Brawler':{asi:['str','con'],text:'proficient with improvised weapons; unarmed strike deals 1d4; bonus-action grapple after hitting with an unarmed or improvised attack'},
 Tough:{hpPerLevel:2,text:'+2 hit points per level'},
 'War Caster':{pre:c=>c.caster,preText:'the ability to cast at least one spell',text:'advantage on concentration saves; cast somatic components with hands full; cast a spell as an opportunity attack'},
 'Weapon Master':{asi:['str','dex'],weaponsN:4,text:'proficiency with four weapons of your choice'}
};
/* weapons: dmg, type, cat (simple/martial), kind (melee/ranged), props */
const WEAPON_ROWS=`Club|1d4|bludgeoning|simple|melee|light
Dagger|1d4|piercing|simple|melee|finesse,light,thrown 20/60
Greatclub|1d8|bludgeoning|simple|melee|two-handed
Handaxe|1d6|slashing|simple|melee|light,thrown 20/60
Javelin|1d6|piercing|simple|melee|thrown 30/120
Light hammer|1d4|bludgeoning|simple|melee|light,thrown 20/60
Mace|1d6|bludgeoning|simple|melee|
Quarterstaff|1d6|bludgeoning|simple|melee|versatile 1d8
Sickle|1d4|slashing|simple|melee|light
Spear|1d6|piercing|simple|melee|thrown 20/60,versatile 1d8
Light crossbow|1d8|piercing|simple|ranged|range 80/320,loading,two-handed
Dart|1d4|piercing|simple|ranged|finesse,thrown 20/60
Shortbow|1d6|piercing|simple|ranged|range 80/320,two-handed
Sling|1d4|bludgeoning|simple|ranged|range 30/120
Battleaxe|1d8|slashing|martial|melee|versatile 1d10
Flail|1d8|bludgeoning|martial|melee|
Glaive|1d10|slashing|martial|melee|heavy,reach,two-handed
Greataxe|1d12|slashing|martial|melee|heavy,two-handed
Greatsword|2d6|slashing|martial|melee|heavy,two-handed
Halberd|1d10|slashing|martial|melee|heavy,reach,two-handed
Lance|1d12|piercing|martial|melee|reach,special
Longsword|1d8|slashing|martial|melee|versatile 1d10
Maul|2d6|bludgeoning|martial|melee|heavy,two-handed
Morningstar|1d8|piercing|martial|melee|
Pike|1d10|piercing|martial|melee|heavy,reach,two-handed
Rapier|1d8|piercing|martial|melee|finesse
Scimitar|1d6|slashing|martial|melee|finesse,light
Shortsword|1d6|piercing|martial|melee|finesse,light
Trident|1d6|piercing|martial|melee|thrown 20/60,versatile 1d8
War pick|1d8|piercing|martial|melee|
Warhammer|1d8|bludgeoning|martial|melee|versatile 1d10
Whip|1d4|slashing|martial|melee|finesse,reach
Blowgun|1|piercing|martial|ranged|range 25/100,loading
Hand crossbow|1d6|piercing|martial|ranged|range 30/120,light,loading
Heavy crossbow|1d10|piercing|martial|ranged|range 100/400,heavy,loading,two-handed
Longbow|1d8|piercing|martial|ranged|range 150/600,heavy,two-handed
Net|0|none|martial|ranged|thrown 5/15,special`;
const WEAPONS={};for(const r of WEAPON_ROWS.split('\n')){const[n,d,t,cat,kind,p]=r.split('|');const props=p?p.split(','):[];
  const g=k=>(props.find(x=>x.startsWith(k))||'').slice(k.length+1)||null;
  WEAPONS[n]={name:n,d,t,cat,kind,props,fin:props.includes('finesse'),light:props.includes('light'),heavy:props.includes('heavy'),two:props.includes('two-handed'),r:g('range'),thrown:g('thrown'),v:g('versatile'),reach:props.includes('reach')}}
/* armor: base AC, dex cap (99 = none), type, str requirement, stealth disadvantage */
const ARMOR={'Padded armor':{ac:11,dex:99,type:'light',stealth:1},'Leather armor':{ac:11,dex:99,type:'light'},'Studded leather armor':{ac:12,dex:99,type:'light'},
 'Hide armor':{ac:12,dex:2,type:'medium'},'Chain shirt':{ac:13,dex:2,type:'medium'},'Scale mail':{ac:14,dex:2,type:'medium',stealth:1},'Breastplate':{ac:14,dex:2,type:'medium'},'Half plate':{ac:15,dex:2,type:'medium',stealth:1},
 'Ring mail':{ac:14,dex:0,type:'heavy',stealth:1},'Chain mail':{ac:16,dex:0,type:'heavy',str:13,stealth:1},'Splint armor':{ac:17,dex:0,type:'heavy',str:15,stealth:1},'Plate armor':{ac:18,dex:0,type:'heavy',str:15,stealth:1}};
const ARMOR_ALIAS={'leather':'Leather armor','studded leather':'Studded leather armor','padded':'Padded armor','hide':'Hide armor','splint':'Splint armor','plate':'Plate armor','plate mail':'Plate armor','scale':'Scale mail'};
const PACKS={"Burglar's pack":'backpack, 1,000 ball bearings, 10 ft string, bell, 5 candles, crowbar, hammer, 10 pitons, hooded lantern, 2 flasks of oil, 5 days rations, tinderbox, waterskin, 50 ft hempen rope',
 "Diplomat's pack":'chest, 2 map or scroll cases, fine clothes, ink, pen, lamp, 2 flasks of oil, 5 sheets of paper, perfume, sealing wax, soap',
 "Dungeoneer's pack":'backpack, crowbar, hammer, 10 pitons, 10 torches, tinderbox, 10 days rations, waterskin, 50 ft hempen rope',
 "Entertainer's pack":'backpack, bedroll, 2 costumes, 5 candles, 5 days rations, waterskin, disguise kit',
 "Explorer's pack":'backpack, bedroll, mess kit, tinderbox, 10 torches, 10 days rations, waterskin, 50 ft hempen rope',
 "Priest's pack":'backpack, blanket, 10 candles, tinderbox, alms box, 2 blocks of incense, censer, vestments, 2 days rations, waterskin',
 "Scholar's pack":'backpack, book of lore, ink, pen, 10 sheets of parchment, little bag of sand, small knife'};
const SIMPLE_W=Object.values(WEAPONS).filter(w=>w.cat==='simple').map(w=>w.name),MARTIAL_W=Object.values(WEAPONS).filter(w=>w.cat==='martial').map(w=>w.name);
const SIMPLE_MELEE=Object.values(WEAPONS).filter(w=>w.cat==='simple'&&w.kind==='melee').map(w=>w.name),MARTIAL_MELEE=Object.values(WEAPONS).filter(w=>w.cat==='martial'&&w.kind==='melee').map(w=>w.name);
/* PHB spells: name|level|school|casting time|range|components|duration|flags (C concentration, R ritual)|classes
   classes: B bard, C cleric, D druid, P paladin, R ranger, S sorcerer, K warlock, W wizard. M* = costly or consumed material */
const SPELL_ROWS=`Acid Splash|0|con|1 action|60 ft|V,S|Instantaneous||SW
Blade Ward|0|abj|1 action|Self|V,S|1 round||BSKW
Chill Touch|0|nec|1 action|120 ft|V,S|1 round||SKW
Dancing Lights|0|evo|1 action|120 ft|V,S,M|1 minute|C|BSW
Druidcraft|0|tra|1 action|30 ft|V,S|Instantaneous||D
Eldritch Blast|0|evo|1 action|120 ft|V,S|Instantaneous||K
Fire Bolt|0|evo|1 action|120 ft|V,S|Instantaneous||SW
Friends|0|enc|1 action|Self|S,M|1 minute|C|BSKW
Guidance|0|div|1 action|Touch|V,S|1 minute|C|CD
Light|0|evo|1 action|Touch|V,M|1 hour||BCSW
Mage Hand|0|con|1 action|30 ft|V,S|1 minute||BSKW
Mending|0|tra|1 minute|Touch|V,S,M|Instantaneous||BCDSW
Message|0|tra|1 action|120 ft|V,S,M|1 round||BSW
Minor Illusion|0|ill|1 action|30 ft|S,M|1 minute||BSKW
Poison Spray|0|con|1 action|10 ft|V,S|Instantaneous||DSKW
Prestidigitation|0|tra|1 action|10 ft|V,S|Up to 1 hour||BSKW
Produce Flame|0|con|1 action|Self|V,S|10 minutes||D
Ray of Frost|0|evo|1 action|60 ft|V,S|Instantaneous||SW
Resistance|0|abj|1 action|Touch|V,S,M|1 minute|C|CD
Sacred Flame|0|evo|1 action|60 ft|V,S|Instantaneous||C
Shillelagh|0|tra|1 bonus action|Touch|V,S,M|1 minute||D
Shocking Grasp|0|evo|1 action|Touch|V,S|Instantaneous||SW
Spare the Dying|0|nec|1 action|Touch|V,S|Instantaneous||C
Thaumaturgy|0|tra|1 action|30 ft|V|Up to 1 minute||C
Thorn Whip|0|tra|1 action|30 ft|V,S,M|Instantaneous||D
True Strike|0|div|1 action|30 ft|S|1 round|C|BSKW
Vicious Mockery|0|enc|1 action|60 ft|V|Instantaneous||B
Alarm|1|abj|1 minute|30 ft|V,S,M|8 hours|R|RW
Animal Friendship|1|enc|1 action|30 ft|V,S,M|24 hours||BDR
Armor of Agathys|1|abj|1 action|Self|V,S,M|1 hour||K
Arms of Hadar|1|con|1 action|Self (10-ft radius)|V,S|Instantaneous||K
Bane|1|enc|1 action|30 ft|V,S,M|1 minute|C|BC
Bless|1|enc|1 action|30 ft|V,S,M|1 minute|C|CP
Burning Hands|1|evo|1 action|Self (15-ft cone)|V,S|Instantaneous||SW
Charm Person|1|enc|1 action|30 ft|V,S|1 hour||BDSKW
Chromatic Orb|1|evo|1 action|90 ft|V,S,M*|Instantaneous||SW
Color Spray|1|ill|1 action|Self (15-ft cone)|V,S,M|1 round||SW
Command|1|enc|1 action|60 ft|V|1 round||CP
Compelled Duel|1|enc|1 bonus action|30 ft|V|1 minute|C|P
Comprehend Languages|1|div|1 action|Self|V,S,M|1 hour|R|BSKW
Create or Destroy Water|1|tra|1 action|30 ft|V,S,M|Instantaneous||CD
Cure Wounds|1|evo|1 action|Touch|V,S|Instantaneous||BCDPR
Detect Evil and Good|1|div|1 action|Self|V,S|10 minutes|C|CP
Detect Magic|1|div|1 action|Self|V,S|10 minutes|CR|BCDPRSW
Detect Poison and Disease|1|div|1 action|Self|V,S,M|10 minutes|CR|CDPR
Disguise Self|1|ill|1 action|Self|V,S|1 hour||BSW
Dissonant Whispers|1|enc|1 action|60 ft|V|Instantaneous||B
Divine Favor|1|evo|1 bonus action|Self|V,S|1 minute|C|P
Ensnaring Strike|1|con|1 bonus action|Self|V|1 minute|C|R
Entangle|1|con|1 action|90 ft|V,S|1 minute|C|D
Expeditious Retreat|1|tra|1 bonus action|Self|V,S|10 minutes|C|SKW
Faerie Fire|1|evo|1 action|60 ft|V|1 minute|C|BD
False Life|1|nec|1 action|Self|V,S,M|1 hour||SW
Feather Fall|1|tra|1 reaction|60 ft|V,M|1 minute||BSW
Find Familiar|1|con|1 hour|10 ft|V,S,M*|Instantaneous|R|W
Fog Cloud|1|con|1 action|120 ft|V,S|1 hour|C|DRSW
Goodberry|1|tra|1 action|Touch|V,S,M|Instantaneous||DR
Grease|1|con|1 action|60 ft|V,S,M|1 minute||W
Guiding Bolt|1|evo|1 action|120 ft|V,S|1 round||C
Hail of Thorns|1|con|1 bonus action|Self|V|1 minute|C|R
Healing Word|1|evo|1 bonus action|60 ft|V|Instantaneous||BCD
Hellish Rebuke|1|evo|1 reaction|60 ft|V,S|Instantaneous||K
Heroism|1|enc|1 action|Touch|V,S|1 minute|C|BP
Hex|1|enc|1 bonus action|90 ft|V,S,M|1 hour|C|K
Hunter's Mark|1|div|1 bonus action|90 ft|V|1 hour|C|R
Identify|1|div|1 minute|Touch|V,S,M*|Instantaneous|R|BW
Illusory Script|1|ill|1 minute|Touch|S,M*|10 days|R|BKW
Inflict Wounds|1|nec|1 action|Touch|V,S|Instantaneous||C
Jump|1|tra|1 action|Touch|V,S,M|1 minute||DRSW
Longstrider|1|tra|1 action|Touch|V,S,M|1 hour||BDRW
Mage Armor|1|abj|1 action|Touch|V,S,M|8 hours||SW
Magic Missile|1|evo|1 action|120 ft|V,S|Instantaneous||SW
Protection from Evil and Good|1|abj|1 action|Touch|V,S,M*|10 minutes|C|CPKW
Purify Food and Drink|1|tra|1 action|10 ft|V,S|Instantaneous|R|CDP
Ray of Sickness|1|nec|1 action|60 ft|V,S|Instantaneous||SW
Sanctuary|1|abj|1 bonus action|30 ft|V,S,M|1 minute||C
Searing Smite|1|evo|1 bonus action|Self|V|1 minute|C|P
Shield|1|abj|1 reaction|Self|V,S|1 round||SW
Shield of Faith|1|abj|1 bonus action|60 ft|V,S,M|10 minutes|C|CP
Silent Image|1|ill|1 action|60 ft|V,S,M|10 minutes|C|BSW
Sleep|1|enc|1 action|90 ft|V,S,M|1 minute||BSW
Speak with Animals|1|div|1 action|Self|V,S|10 minutes|R|BDR
Tasha's Hideous Laughter|1|enc|1 action|30 ft|V,S,M|1 minute|C|BW
Tenser's Floating Disk|1|con|1 action|30 ft|V,S,M|1 hour|R|W
Thunderous Smite|1|evo|1 bonus action|Self|V|1 minute|C|P
Thunderwave|1|evo|1 action|Self (15-ft cube)|V,S|Instantaneous||BDSW
Unseen Servant|1|con|1 action|60 ft|V,S,M|1 hour|R|BKW
Witch Bolt|1|evo|1 action|30 ft|V,S,M|1 minute|C|SKW
Wrathful Smite|1|evo|1 bonus action|Self|V|1 minute|C|P
Aid|2|abj|1 action|30 ft|V,S,M|8 hours||CP
Alter Self|2|tra|1 action|Self|V,S|1 hour|C|SW
Animal Messenger|2|enc|1 action|30 ft|V,S,M|24 hours|R|BDR
Arcane Lock|2|abj|1 action|Touch|V,S,M*|Until dispelled||W
Augury|2|div|1 minute|Self|V,S,M*|Instantaneous|R|C
Barkskin|2|tra|1 action|Touch|V,S,M|1 hour|C|DR
Beast Sense|2|div|1 action|Touch|S|1 hour|CR|DR
Blindness/Deafness|2|nec|1 action|30 ft|V|1 minute||BCSW
Blur|2|ill|1 action|Self|V|1 minute|C|SW
Branding Smite|2|evo|1 bonus action|Self|V|1 minute|C|P
Calm Emotions|2|enc|1 action|60 ft|V,S|1 minute|C|BC
Cloud of Daggers|2|con|1 action|60 ft|V,S,M|1 minute|C|BSKW
Continual Flame|2|evo|1 action|Touch|V,S,M*|Until dispelled||CW
Cordon of Arrows|2|tra|1 action|5 ft|V,S,M|8 hours||R
Crown of Madness|2|enc|1 action|120 ft|V,S|1 minute|C|BSKW
Darkness|2|evo|1 action|60 ft|V,M|10 minutes|C|SKW
Darkvision|2|tra|1 action|Touch|V,S,M|8 hours||DRSW
Detect Thoughts|2|div|1 action|Self|V,S,M|1 minute|C|BSW
Enhance Ability|2|tra|1 action|Touch|V,S,M|1 hour|C|BCDS
Enlarge/Reduce|2|tra|1 action|30 ft|V,S,M|1 minute|C|SW
Enthrall|2|enc|1 action|60 ft|V,S|1 minute||BK
Find Steed|2|con|10 minutes|30 ft|V,S|Instantaneous||P
Find Traps|2|div|1 action|120 ft|V,S|Instantaneous||CDR
Flame Blade|2|evo|1 bonus action|Self|V,S,M|10 minutes|C|D
Flaming Sphere|2|con|1 action|60 ft|V,S,M|1 minute|C|DW
Gentle Repose|2|nec|1 action|Touch|V,S,M|10 days|R|CW
Gust of Wind|2|evo|1 action|Self (60-ft line)|V,S,M|1 minute|C|DSW
Heat Metal|2|tra|1 action|60 ft|V,S,M|1 minute|C|BD
Hold Person|2|enc|1 action|60 ft|V,S,M|1 minute|C|BCDSKW
Invisibility|2|ill|1 action|Touch|V,S,M|1 hour|C|BSKW
Knock|2|tra|1 action|60 ft|V|Instantaneous||BSW
Lesser Restoration|2|abj|1 action|Touch|V,S|Instantaneous||BCDPR
Levitate|2|tra|1 action|60 ft|V,S,M|10 minutes|C|SW
Locate Animals or Plants|2|div|1 action|Self|V,S,M|Instantaneous|R|BDR
Locate Object|2|div|1 action|Self|V,S,M|10 minutes|C|BCDPRW
Magic Mouth|2|ill|1 minute|30 ft|V,S,M*|Until dispelled|R|BW
Magic Weapon|2|tra|1 bonus action|Touch|V,S|1 hour|C|PW
Melf's Acid Arrow|2|evo|1 action|90 ft|V,S,M|Instantaneous||W
Mirror Image|2|ill|1 action|Self|V,S|1 minute||SKW
Misty Step|2|con|1 bonus action|Self|V|Instantaneous||SKW
Moonbeam|2|evo|1 action|120 ft|V,S,M|1 minute|C|D
Nystul's Magic Aura|2|ill|1 action|Touch|V,S,M|24 hours||W
Pass without Trace|2|abj|1 action|Self|V,S,M|1 hour|C|DR
Phantasmal Force|2|ill|1 action|60 ft|V,S,M|1 minute|C|BSW
Prayer of Healing|2|evo|10 minutes|30 ft|V|Instantaneous||C
Protection from Poison|2|abj|1 action|Touch|V,S|1 hour||CDPR
Ray of Enfeeblement|2|nec|1 action|60 ft|V,S|1 minute|C|KW
Rope Trick|2|tra|1 action|Touch|V,S,M|1 hour||W
Scorching Ray|2|evo|1 action|120 ft|V,S|Instantaneous||SW
See Invisibility|2|div|1 action|Self|V,S,M|1 hour||BSW
Shatter|2|evo|1 action|60 ft|V,S,M|Instantaneous||BSKW
Silence|2|ill|1 action|120 ft|V,S|10 minutes|CR|BCR
Spider Climb|2|tra|1 action|Touch|V,S,M|1 hour|C|SKW
Spike Growth|2|tra|1 action|150 ft|V,S,M|10 minutes|C|DR
Spiritual Weapon|2|evo|1 bonus action|60 ft|V,S|1 minute||C
Suggestion|2|enc|1 action|30 ft|V,M|8 hours|C|BSKW
Warding Bond|2|abj|1 action|Touch|V,S,M*|1 hour||C
Web|2|con|1 action|60 ft|V,S,M|1 hour|C|SW
Zone of Truth|2|enc|1 action|60 ft|V,S|10 minutes||BCP
Animate Dead|3|nec|1 minute|10 ft|V,S,M|Instantaneous||CW
Aura of Vitality|3|evo|1 action|Self (30-ft radius)|V|1 minute|C|P
Beacon of Hope|3|abj|1 action|30 ft|V,S|1 minute|C|C
Bestow Curse|3|nec|1 action|Touch|V,S|1 minute|C|BCW
Blinding Smite|3|evo|1 bonus action|Self|V|1 minute|C|P
Blink|3|tra|1 action|Self|V,S|1 minute||SW
Call Lightning|3|con|1 action|120 ft|V,S|10 minutes|C|D
Clairvoyance|3|div|10 minutes|1 mile|V,S,M*|10 minutes|C|BCSW
Conjure Animals|3|con|1 action|60 ft|V,S|1 hour|C|DR
Conjure Barrage|3|con|1 action|Self (60-ft cone)|V,S,M|Instantaneous||R
Counterspell|3|abj|1 reaction|60 ft|S|Instantaneous||SKW
Create Food and Water|3|con|1 action|30 ft|V,S|Instantaneous||CP
Crusader's Mantle|3|evo|1 action|Self (30-ft radius)|V|1 minute|C|P
Daylight|3|evo|1 action|60 ft|V,S|1 hour||CDPRS
Dispel Magic|3|abj|1 action|120 ft|V,S|Instantaneous||BCDPSKW
Elemental Weapon|3|tra|1 action|Touch|V,S|1 hour|C|P
Fear|3|ill|1 action|Self (30-ft cone)|V,S,M|1 minute|C|BSKW
Feign Death|3|nec|1 action|Touch|V,S,M|1 hour|R|BCDW
Fireball|3|evo|1 action|150 ft|V,S,M|Instantaneous||SW
Fly|3|tra|1 action|Touch|V,S,M|10 minutes|C|SKW
Gaseous Form|3|tra|1 action|Touch|V,S,M|1 hour|C|SKW
Glyph of Warding|3|abj|1 hour|Touch|V,S,M*|Until dispelled or triggered||BCW
Haste|3|tra|1 action|30 ft|V,S,M|1 minute|C|SW
Hunger of Hadar|3|con|1 action|150 ft|V,S,M|1 minute|C|K
Hypnotic Pattern|3|ill|1 action|120 ft|S,M|1 minute|C|BSKW
Leomund's Tiny Hut|3|evo|1 minute|Self (10-ft hemisphere)|V,S,M|8 hours|R|BW
Lightning Arrow|3|tra|1 bonus action|Self|V,S|1 minute|C|R
Lightning Bolt|3|evo|1 action|Self (100-ft line)|V,S,M|Instantaneous||SW
Magic Circle|3|abj|1 minute|10 ft|V,S,M*|1 hour||CPKW
Major Image|3|ill|1 action|120 ft|V,S,M|10 minutes|C|BSKW
Mass Healing Word|3|evo|1 bonus action|60 ft|V|Instantaneous||C
Meld into Stone|3|tra|1 action|Touch|V,S|8 hours|R|CD
Nondetection|3|abj|1 action|Touch|V,S,M*|8 hours||BRW
Phantom Steed|3|ill|1 minute|30 ft|V,S|1 hour|R|W
Plant Growth|3|tra|1 action or 8 hours|150 ft|V,S|Instantaneous||BDR
Protection from Energy|3|abj|1 action|Touch|V,S|1 hour|C|CDRSW
Remove Curse|3|abj|1 action|Touch|V,S|Instantaneous||CPKW
Revivify|3|nec|1 action|Touch|V,S,M*|Instantaneous||CP
Sending|3|evo|1 action|Unlimited|V,S,M|1 round||BCW
Sleet Storm|3|con|1 action|150 ft|V,S,M|1 minute|C|DSW
Slow|3|tra|1 action|120 ft|V,S,M|1 minute|C|SW
Speak with Dead|3|nec|1 action|10 ft|V,S,M|10 minutes||BC
Speak with Plants|3|tra|1 action|Self (30-ft radius)|V,S|10 minutes||BDR
Spirit Guardians|3|con|1 action|Self (15-ft radius)|V,S,M|10 minutes|C|C
Stinking Cloud|3|con|1 action|90 ft|V,S,M|1 minute|C|BSW
Tongues|3|div|1 action|Touch|V,M|1 hour||BCSKW
Vampiric Touch|3|nec|1 action|Self|V,S|1 minute|C|KW
Water Breathing|3|tra|1 action|30 ft|V,S,M|24 hours|R|DRSW
Water Walk|3|tra|1 action|30 ft|V,S,M|1 hour|R|CDRS
Wind Wall|3|evo|1 action|120 ft|V,S,M|1 minute|C|DR
Arcane Eye|4|div|1 action|30 ft|V,S,M|1 hour|C|W
Aura of Life|4|abj|1 action|Self (30-ft radius)|V|10 minutes|C|P
Aura of Purity|4|abj|1 action|Self (30-ft radius)|V|10 minutes|C|P
Banishment|4|abj|1 action|60 ft|V,S,M|1 minute|C|CPSKW
Blight|4|nec|1 action|30 ft|V,S|Instantaneous||DSKW
Compulsion|4|enc|1 action|30 ft|V,S|1 minute|C|B
Confusion|4|enc|1 action|90 ft|V,S,M|1 minute|C|BDSW
Conjure Minor Elementals|4|con|1 minute|90 ft|V,S|1 hour|C|DW
Conjure Woodland Beings|4|con|1 action|60 ft|V,S,M|1 hour|C|DR
Control Water|4|tra|1 action|300 ft|V,S,M|10 minutes|C|CDW
Death Ward|4|abj|1 action|Touch|V,S|8 hours||CP
Dimension Door|4|con|1 action|500 ft|V|Instantaneous||BSKW
Divination|4|div|1 action|Self|V,S,M*|Instantaneous|R|C
Dominate Beast|4|enc|1 action|60 ft|V,S|1 minute|C|DS
Evard's Black Tentacles|4|con|1 action|90 ft|V,S,M|1 minute|C|W
Fabricate|4|tra|10 minutes|120 ft|V,S|Instantaneous||W
Fire Shield|4|evo|1 action|Self|V,S,M|10 minutes||W
Freedom of Movement|4|abj|1 action|Touch|V,S,M|1 hour||BCDR
Giant Insect|4|tra|1 action|30 ft|V,S|10 minutes|C|D
Grasping Vine|4|con|1 bonus action|30 ft|V,S|1 minute|C|DR
Greater Invisibility|4|ill|1 action|Touch|V,S|1 minute|C|BSW
Guardian of Faith|4|con|1 action|30 ft|V|8 hours||C
Hallucinatory Terrain|4|ill|10 minutes|300 ft|V,S,M|24 hours||BDKW
Ice Storm|4|evo|1 action|300 ft|V,S,M|Instantaneous||DSW
Leomund's Secret Chest|4|con|1 action|Touch|V,S,M*|Instantaneous||W
Locate Creature|4|div|1 action|Self|V,S,M|1 hour|C|BCDPRW
Mordenkainen's Faithful Hound|4|con|1 action|30 ft|V,S,M|8 hours||W
Mordenkainen's Private Sanctum|4|abj|10 minutes|120 ft|V,S,M|24 hours||W
Otiluke's Resilient Sphere|4|evo|1 action|30 ft|V,S,M|1 minute|C|W
Phantasmal Killer|4|ill|1 action|120 ft|V,S|1 minute|C|W
Polymorph|4|tra|1 action|60 ft|V,S,M|1 hour|C|BDSW
Staggering Smite|4|evo|1 bonus action|Self|V|1 minute|C|P
Stone Shape|4|tra|1 action|Touch|V,S,M|Instantaneous||CDW
Stoneskin|4|abj|1 action|Touch|V,S,M*|1 hour|C|DRSW
Wall of Fire|4|evo|1 action|120 ft|V,S,M|1 minute|C|DSW
Animate Objects|5|tra|1 action|120 ft|V,S|1 minute|C|BSW
Antilife Shell|5|abj|1 action|Self (10-ft radius)|V,S|1 hour|C|D
Awaken|5|tra|8 hours|Touch|V,S,M*|Instantaneous||BD
Banishing Smite|5|abj|1 bonus action|Self|V|1 minute|C|P
Bigby's Hand|5|evo|1 action|120 ft|V,S,M|1 minute|C|W
Circle of Power|5|abj|1 action|Self (30-ft radius)|V|10 minutes|C|P
Cloudkill|5|con|1 action|120 ft|V,S|10 minutes|C|SW
Commune|5|div|1 minute|Self|V,S,M|1 minute|R|C
Commune with Nature|5|div|1 minute|Self|V,S|Instantaneous|R|DR
Cone of Cold|5|evo|1 action|Self (60-ft cone)|V,S,M|Instantaneous||SW
Conjure Elemental|5|con|1 minute|90 ft|V,S,M|1 hour|C|DW
Conjure Volley|5|con|1 action|150 ft|V,S,M|Instantaneous||R
Contact Other Plane|5|div|1 minute|Self|V|1 minute|R|KW
Contagion|5|nec|1 action|Touch|V,S|7 days||CD
Creation|5|ill|1 minute|30 ft|V,S,M|Special||SW
Destructive Wave|5|evo|1 action|Self (30-ft radius)|V|Instantaneous||P
Dispel Evil and Good|5|abj|1 action|Self|V,S,M|1 minute|C|CP
Dominate Person|5|enc|1 action|60 ft|V,S|1 minute|C|BSW
Dream|5|ill|1 minute|Special|V,S,M|8 hours||BKW
Flame Strike|5|evo|1 action|60 ft|V,S,M|Instantaneous||C
Geas|5|enc|1 minute|60 ft|V|30 days||BCDPW
Greater Restoration|5|abj|1 action|Touch|V,S,M*|Instantaneous||BCD
Hallow|5|evo|24 hours|Touch|V,S,M*|Until dispelled||C
Hold Monster|5|enc|1 action|90 ft|V,S,M|1 minute|C|BSKW
Insect Plague|5|con|1 action|300 ft|V,S,M|10 minutes|C|CDS
Legend Lore|5|div|10 minutes|Self|V,S,M*|Instantaneous||BCW
Mass Cure Wounds|5|evo|1 action|60 ft|V,S|Instantaneous||BCD
Mislead|5|ill|1 action|Self|S|1 hour|C|BW
Modify Memory|5|enc|1 action|30 ft|V,S|1 minute|C|BW
Passwall|5|tra|1 action|30 ft|V,S,M|1 hour||W
Planar Binding|5|abj|1 hour|60 ft|V,S,M*|24 hours||BCDKW
Raise Dead|5|nec|1 hour|Touch|V,S,M*|Instantaneous||BCP
Rary's Telepathic Bond|5|div|1 action|30 ft|V,S,M|1 hour|R|W
Reincarnate|5|tra|1 hour|Touch|V,S,M*|Instantaneous||D
Scrying|5|div|10 minutes|Self|V,S,M*|10 minutes|C|BCDKW
Seeming|5|ill|1 action|30 ft|V,S|8 hours||BSW
Swift Quiver|5|tra|1 bonus action|Touch|V,S,M|1 minute|C|R
Telekinesis|5|tra|1 action|60 ft|V,S|10 minutes|C|SW
Teleportation Circle|5|con|1 minute|10 ft|V,M*|1 round||BSW
Tree Stride|5|con|1 action|Self|V,S|1 minute|C|DR
Wall of Force|5|evo|1 action|120 ft|V,S,M|10 minutes|C|W
Wall of Stone|5|evo|1 action|120 ft|V,S,M|10 minutes|C|DSW
Arcane Gate|6|con|1 action|500 ft|V,S|10 minutes|C|SKW
Blade Barrier|6|evo|1 action|90 ft|V,S|10 minutes|C|C
Chain Lightning|6|evo|1 action|150 ft|V,S,M|Instantaneous||SW
Circle of Death|6|nec|1 action|150 ft|V,S,M*|Instantaneous||SKW
Conjure Fey|6|con|1 minute|90 ft|V,S|1 hour|C|DK
Contingency|6|evo|10 minutes|Self|V,S,M*|10 days||W
Create Undead|6|nec|1 minute|10 ft|V,S,M*|Instantaneous||CKW
Disintegrate|6|tra|1 action|60 ft|V,S,M|Instantaneous||SW
Drawmij's Instant Summons|6|con|1 minute|Touch|V,S,M*|Until dispelled|R|W
Eyebite|6|nec|1 action|Self|V,S|1 minute|C|BSKW
Find the Path|6|div|1 minute|Self|V,S,M*|1 day|C|BCD
Flesh to Stone|6|tra|1 action|60 ft|V,S,M|1 minute|C|KW
Forbiddance|6|abj|10 minutes|Touch|V,S,M*|1 day|R|C
Globe of Invulnerability|6|abj|1 action|Self (10-ft radius)|V,S,M|1 minute|C|SW
Guards and Wards|6|abj|10 minutes|Touch|V,S,M*|24 hours||BW
Harm|6|nec|1 action|60 ft|V,S|Instantaneous||C
Heal|6|evo|1 action|60 ft|V,S|Instantaneous||CD
Heroes' Feast|6|con|10 minutes|30 ft|V,S,M*|Instantaneous||CD
Magic Jar|6|nec|1 minute|Self|V,S,M*|Until dispelled||W
Mass Suggestion|6|enc|1 action|60 ft|V,M|24 hours||BSKW
Move Earth|6|tra|1 action|120 ft|V,S,M|2 hours|C|DSW
Otiluke's Freezing Sphere|6|evo|1 action|300 ft|V,S,M|Instantaneous||W
Otto's Irresistible Dance|6|enc|1 action|30 ft|V|1 minute|C|BW
Planar Ally|6|con|10 minutes|60 ft|V,S|Instantaneous||C
Programmed Illusion|6|ill|1 action|120 ft|V,S,M*|Until dispelled||BW
Sunbeam|6|evo|1 action|Self (60-ft line)|V,S,M|1 minute|C|DSW
Transport via Plants|6|con|1 action|10 ft|V,S|1 round||D
True Seeing|6|div|1 action|Touch|V,S,M*|1 hour||BCSKW
Wall of Ice|6|evo|1 action|120 ft|V,S,M|10 minutes|C|W
Wall of Thorns|6|con|1 action|120 ft|V,S,M|10 minutes|C|D
Wind Walk|6|tra|1 minute|30 ft|V,S,M|8 hours||D
Word of Recall|6|con|1 action|5 ft|V|Instantaneous||C
Conjure Celestial|7|con|1 minute|90 ft|V,S|1 hour|C|C
Delayed Blast Fireball|7|evo|1 action|150 ft|V,S,M|1 minute|C|SW
Divine Word|7|evo|1 bonus action|30 ft|V|Instantaneous||C
Etherealness|7|tra|1 action|Self|V,S|Up to 8 hours||BCSKW
Finger of Death|7|nec|1 action|60 ft|V,S|Instantaneous||SKW
Fire Storm|7|evo|1 action|150 ft|V,S|Instantaneous||CDS
Forcecage|7|evo|1 action|100 ft|V,S,M*|1 hour||BKW
Mirage Arcane|7|ill|10 minutes|Sight|V,S|10 days||BDW
Mordenkainen's Magnificent Mansion|7|con|1 minute|300 ft|V,S,M*|24 hours||BW
Mordenkainen's Sword|7|evo|1 action|60 ft|V,S,M*|1 minute|C|BW
Plane Shift|7|con|1 action|Touch|V,S,M*|Instantaneous||CDSKW
Prismatic Spray|7|evo|1 action|Self (60-ft cone)|V,S|Instantaneous||SW
Project Image|7|ill|1 action|500 miles|V,S,M*|1 day|C|BW
Regenerate|7|tra|1 minute|Touch|V,S,M|1 hour||BCD
Resurrection|7|nec|1 hour|Touch|V,S,M*|Instantaneous||BC
Reverse Gravity|7|tra|1 action|100 ft|V,S,M|1 minute|C|DSW
Sequester|7|tra|1 action|Touch|V,S,M*|Until dispelled||W
Simulacrum|7|ill|12 hours|Touch|V,S,M*|Until dispelled||W
Symbol|7|abj|1 minute|Touch|V,S,M*|Until dispelled or triggered||BCDW
Teleport|7|con|1 action|10 ft|V|Instantaneous||BSKW
Animal Shapes|8|tra|1 action|30 ft|V,S|24 hours|C|D
Antimagic Field|8|abj|1 action|Self (10-ft sphere)|V,S,M|1 hour|C|CW
Antipathy/Sympathy|8|enc|1 hour|60 ft|V,S,M|10 days||DW
Clone|8|nec|1 hour|Touch|V,S,M*|Instantaneous||W
Control Weather|8|tra|10 minutes|Self (5-mile radius)|V,S,M|8 hours|C|CDW
Demiplane|8|con|1 action|60 ft|S|1 hour||KW
Dominate Monster|8|enc|1 action|60 ft|V,S|1 hour|C|BSKW
Earthquake|8|evo|1 action|500 ft|V,S,M|1 minute|C|CDS
Feeblemind|8|enc|1 action|150 ft|V,S,M|Instantaneous||BDKW
Glibness|8|tra|1 action|Self|V|1 hour||BK
Holy Aura|8|abj|1 action|Self|V,S,M*|1 minute|C|C
Incendiary Cloud|8|con|1 action|150 ft|V,S|1 minute|C|SW
Maze|8|con|1 action|60 ft|V,S|10 minutes|C|W
Mind Blank|8|abj|1 action|Touch|V,S|24 hours||BW
Power Word Stun|8|enc|1 action|60 ft|V|Instantaneous||BSKW
Sunburst|8|evo|1 action|150 ft|V,S,M|Instantaneous||DSW
Telepathy|8|evo|1 action|Unlimited|V,S,M|24 hours||W
Tsunami|8|con|1 minute|Sight|V,S|6 rounds|C|D
Astral Projection|9|nec|1 hour|10 ft|V,S,M*|Special||CKW
Foresight|9|div|1 minute|Touch|V,S,M|8 hours||BDKW
Gate|9|con|1 action|60 ft|V,S,M*|1 minute|C|CSW
Imprisonment|9|abj|1 minute|30 ft|V,S,M*|Until dispelled||KW
Mass Heal|9|evo|1 action|60 ft|V,S|Instantaneous||C
Meteor Swarm|9|evo|1 action|1 mile|V,S|Instantaneous||SW
Power Word Heal|9|evo|1 action|Touch|V,S|Instantaneous||B
Power Word Kill|9|enc|1 action|60 ft|V|Instantaneous||BSKW
Prismatic Wall|9|abj|1 action|60 ft|V,S|10 minutes||W
Shapechange|9|tra|1 action|Self|V,S,M*|1 hour|C|DW
Storm of Vengeance|9|con|1 action|Sight|V,S|1 minute|C|D
Time Stop|9|tra|1 action|Self|V|Instantaneous||SW
True Polymorph|9|tra|1 action|30 ft|V,S,M|1 hour|C|BKW
True Resurrection|9|nec|1 hour|Touch|V,S,M*|Instantaneous||CD
Weird|9|ill|1 action|120 ft|V,S,M|1 minute|C|W
Wish|9|con|1 action|Self|V|Instantaneous||SW`;
const SCHOOLS={abj:'abjuration',con:'conjuration',div:'divination',enc:'enchantment',evo:'evocation',ill:'illusion',nec:'necromancy',tra:'transmutation'};
const CLASS_CODE={B:'Bard',C:'Cleric',D:'Druid',P:'Paladin',R:'Ranger',S:'Sorcerer',K:'Warlock',W:'Wizard'};
const SPELLDB={};
for(const row of SPELL_ROWS.split('\n')){const[n,l,s,ct,rg,cp,du,f,cl]=row.split('|');
  SPELLDB[n]={name:n,level:+l,school:SCHOOLS[s],ct,range:rg,comp:cp,dur:(f.includes('C')?'Concentration, up to ':'')+du,conc:f.includes('C'),ritual:f.includes('R'),classes:[...cl].map(k=>CLASS_CODE[k])}}
const spellsFor=(cls,lvl)=>Object.values(SPELLDB).filter(s=>s.classes.includes(cls)&&(lvl==null||s.level===lvl)).map(s=>s.name);
/* PHB classes. Feature text is a short summary. Feature options: use = limited uses {key,max(x),rec};
   ch = a choice the player makes (see CHOICE_KINDS in the app). x = {L (class level), m (mods), pb, cha, ...}. */
const U=(key,max,rec)=>({use:{key,max,rec}});
const by=(L,steps)=>{let v=steps[0][1];for(const[l,n]of steps)if(L>=l)v=n;return v};
const ASI5=[4,8,12,16,19];
const CLASSES={
Barbarian:{hd:12,saves:['str','con'],armor:['light','medium','shield'],weapons:['simple','martial'],skills:{n:2,from:['Animal Handling','Athletics','Intimidation','Nature','Perception','Survival']},
 equip:[['Greataxe','{martial melee}'],['2 Handaxe','{simple}'],["Explorer's pack + 4 Javelin"]],gold:'2d4x10',asi:ASI5,subLevel:3,subName:'Primal Path',
 multi:{pre:{str:13},armor:['shield'],weapons:['simple','martial']},
 rage:L=>L>=20?99:by(L,[[1,2],[3,3],[6,4],[12,5],[17,6]]),rageDmg:L=>by(L,[[1,2],[9,3],[16,4]]),
 features:{1:[['Rage','bonus action: advantage on Str checks and saves, +rage damage on Str melee attacks, resistance to bludgeoning, piercing and slashing; lasts 1 minute',U('rage',x=>CLASSES.Barbarian.rage(x.L),'long')],['Unarmored Defense','without armor, AC = 10 + Dex + Con (shield allowed)']],
  2:[['Reckless Attack','advantage on Str melee attacks this turn; attacks against you have advantage until your next turn'],['Danger Sense','advantage on Dex saves against effects you can see']],
  3:[['Primal Path','choose your path']],5:[['Extra Attack','attack twice when you take the Attack action'],['Fast Movement','+10 ft speed without heavy armor']],
  7:[['Feral Instinct','advantage on initiative; can act when surprised if you rage first']],9:[['Brutal Critical (1 die)','roll one extra weapon damage die on a melee critical hit']],
  11:[['Relentless Rage','while raging, drop to 1 HP instead of 0 on a DC 10 Con save (DC +5 each time, resets on a rest)']],13:[['Brutal Critical (2 dice)','']],15:[['Persistent Rage','rage only ends early if you fall unconscious or choose to end it']],
  17:[['Brutal Critical (3 dice)','']],18:[['Indomitable Might','a Str check total below your Str score uses the score instead']],20:[['Primal Champion','Strength and Constitution +4 (maximum 24)']]},
 subs:{Berserker:{features:{3:[['Frenzy','while raging, a bonus-action melee attack each turn; one exhaustion level when the rage ends']],6:[['Mindless Rage','can\'t be charmed or frightened while raging']],10:[['Intimidating Presence','action: frighten a creature within 30 ft (Wis save, DC 8 + prof + Cha)']],14:[['Retaliation','reaction: melee attack against a creature within 5 ft that damages you']]}},
  'Totem Warrior':{features:{3:[['Spirit Seeker','cast Beast Sense and Speak with Animals as rituals'],['Totem Spirit','choose a totem animal',{ch:'totem',tier:0}]],6:[['Aspect of the Beast','choose a totem animal',{ch:'totem',tier:1}]],10:[['Spirit Walker','cast Commune with Nature as a ritual']],14:[['Totemic Attunement','choose a totem animal',{ch:'totem',tier:2}]]}}}},
Bard:{hd:8,saves:['dex','cha'],armor:['light'],weapons:['simple','Hand crossbow','Longsword','Rapier','Shortsword'],toolPick:{n:3,from:'Musical instrument'},skills:{n:3,from:SKILL_LIST},
 equip:[['Rapier','Longsword','{simple}'],["Diplomat's pack","Entertainer's pack"],['Lute','{instrument}'],['Leather armor + Dagger']],gold:'5d4x10',asi:ASI5,subLevel:3,subName:'Bard College',
 cast:{ab:'cha',type:'full',prep:'known',cantrips:[2,2,2,3,3,3,3,3,3,4],known:[4,5,6,7,8,9,10,11,12,14,15,15,16,18,19,19,20,22,22,22],ritual:true,focus:'Musical instrument'},
 multi:{pre:{cha:13},armor:['light'],skillN:1,toolN:{n:1,from:'Musical instrument'}},
 insp:L=>'d'+by(L,[[1,6],[5,8],[10,10],[15,12]]),
 features:{1:[['Spellcasting','Charisma-based; you know a fixed number of bard spells'],['Bardic Inspiration','bonus action: a creature within 60 ft gains an inspiration die to add to one roll within 10 minutes',U('inspiration',x=>Math.max(1,x.m.cha),x=>x.L>=5?'short':'long')]],
  2:[['Jack of All Trades','add half your proficiency bonus to ability checks you aren\'t proficient in'],['Song of Rest','allies who spend hit dice during your short rest regain an extra d6 (d8 at 9th, d10 at 13th, d12 at 17th)']],
  3:[['Bard College','choose your college'],['Expertise','double proficiency for two skills',{ch:'expertise',n:2}]],5:[['Font of Inspiration','Bardic Inspiration recharges on a short or long rest']],
  6:[['Countercharm','action: you and allies within 30 ft have advantage on saves against being frightened or charmed while you perform']],
  10:[['Expertise','two more skills',{ch:'expertise',n:2}],['Magical Secrets','learn two spells from any class',{ch:'secrets',n:2}]],14:[['Magical Secrets','two more spells from any class',{ch:'secrets',n:2}]],18:[['Magical Secrets','two more spells from any class',{ch:'secrets',n:2}]],
  20:[['Superior Inspiration','regain one Bardic Inspiration use when you roll initiative with none left']]},
 subs:{'College of Lore':{features:{3:[['Bonus Proficiencies','three skills of your choice',{ch:'skills',n:3}],['Cutting Words','reaction: spend an inspiration die to subtract it from a creature\'s attack, check or damage roll']],6:[['Additional Magical Secrets','learn two spells from any class',{ch:'secrets',n:2}]],14:[['Peerless Skill','spend an inspiration die on your own ability check']]}},
  'College of Valor':{armor:['medium','shield'],weapons:['martial'],features:{3:[['Bonus Proficiencies','medium armor, shields and martial weapons'],['Combat Inspiration','an inspiration die can also add to damage or to AC against one attack']],6:[['Extra Attack','attack twice when you take the Attack action']],14:[['Battle Magic','after casting a bard spell with your action, make one weapon attack as a bonus action']]}}}},
Cleric:{hd:8,saves:['wis','cha'],armor:['light','medium','shield'],weapons:['simple'],skills:{n:2,from:['History','Insight','Medicine','Persuasion','Religion']},
 equip:[['Mace','Warhammer (if proficient)'],['Scale mail','Leather armor','Chain mail (if proficient)'],['Light crossbow + 20 bolts','{simple}'],["Priest's pack","Explorer's pack"],['Shield + Holy symbol']],gold:'5d4x10',asi:ASI5,subLevel:1,subName:'Divine Domain',
 cast:{ab:'wis',type:'full',prep:'prepared',cantrips:[3,3,3,4,4,4,4,4,4,5],ritual:true,focus:'Holy symbol'},multi:{pre:{wis:13},armor:['light','medium','shield']},
 cd:L=>by(L,[[2,1],[6,2],[18,3]]),
 features:{1:[['Spellcasting','Wisdom-based; prepare Wis modifier + cleric level spells each day'],['Divine Domain','choose your domain']],
  2:[['Channel Divinity','uses recharge on a short or long rest',U('channel',x=>CLASSES.Cleric.cd(x.L),'short')],['Channel Divinity: Turn Undead','undead within 30 ft that fail a Wis save flee for 1 minute']],
  5:[['Destroy Undead (CR 1/2)','undead of this CR or lower that fail Turn Undead are destroyed']],8:[['Destroy Undead (CR 1)','']],
  10:[['Divine Intervention','call on your deity: succeeds if d100 ≤ your cleric level; once a week on success',U('intervention',()=>1,'long')]],11:[['Destroy Undead (CR 2)','']],14:[['Destroy Undead (CR 3)','']],17:[['Destroy Undead (CR 4)','']],20:[['Divine Intervention Improvement','your call for intervention succeeds automatically']]},
 subs:{Knowledge:{spells:{1:['Command','Identify'],3:['Augury','Suggestion'],5:['Nondetection','Speak with Dead'],7:['Arcane Eye','Confusion'],9:['Legend Lore','Scrying']},
   features:{1:[['Blessings of Knowledge','two languages, and two of Arcana, History, Nature or Religion with double proficiency',{ch:'knowledgeSkills'}]],2:[['Channel Divinity: Knowledge of the Ages','proficiency with one skill or tool for 10 minutes']],6:[['Channel Divinity: Read Thoughts','read a creature\'s surface thoughts; can cast Suggestion on it without a slot']],8:[['Potent Spellcasting','add Wis modifier to cleric cantrip damage']],17:[['Visions of the Past','meditate to see recent visions about an object or area']]}},
  Life:{armor:['heavy'],spells:{1:['Bless','Cure Wounds'],3:['Lesser Restoration','Spiritual Weapon'],5:['Beacon of Hope','Revivify'],7:['Death Ward','Guardian of Faith'],9:['Mass Cure Wounds','Raise Dead']},
   features:{1:[['Bonus Proficiency','heavy armor'],['Disciple of Life','healing spells of 1st level or higher restore an extra 2 + spell level HP']],2:[['Channel Divinity: Preserve Life','share out HP equal to 5 × cleric level among creatures within 30 ft, up to half their maximum']],6:[['Blessed Healer','when your healing spell heals someone else, you regain 2 + spell level HP']],8:[['Divine Strike','once per turn, weapon hits deal +1d8 radiant (2d8 at 14th)']],17:[['Supreme Healing','healing spell dice always roll their maximum']]}},
  Light:{spells:{1:['Burning Hands','Faerie Fire'],3:['Flaming Sphere','Scorching Ray'],5:['Daylight','Fireball'],7:['Guardian of Faith','Wall of Fire'],9:['Flame Strike','Scrying']},bonusCantrip:'Light',
   features:{1:[['Bonus Cantrip','you know Light'],['Warding Flare','reaction: impose disadvantage on an attack against you by a creature within 30 ft',U('flare',x=>Math.max(1,x.m.wis),'long')]],2:[['Channel Divinity: Radiance of the Dawn','dispel magical darkness within 30 ft; hostile creatures take 2d10 + cleric level radiant (Con save half)']],6:[['Improved Flare','Warding Flare can protect others']],8:[['Potent Spellcasting','add Wis modifier to cleric cantrip damage']],17:[['Corona of Light','sunlight aura; enemies have disadvantage on saves against fire and radiant spells']]}},
  Nature:{armor:['heavy'],spells:{1:['Animal Friendship','Speak with Animals'],3:['Barkskin','Spike Growth'],5:['Plant Growth','Wind Wall'],7:['Dominate Beast','Grasping Vine'],9:['Insect Plague','Tree Stride']},
   features:{1:[['Acolyte of Nature','one druid cantrip and one of Animal Handling, Nature or Survival',{ch:'natureAcolyte'}],['Bonus Proficiency','heavy armor']],2:[['Channel Divinity: Charm Animals and Plants','beasts and plants within 30 ft that fail a Wis save are charmed for 1 minute']],6:[['Dampen Elements','reaction: grant resistance to acid, cold, fire, lightning or thunder damage']],8:[['Divine Strike','once per turn, weapon hits deal +1d8 cold, fire or lightning (2d8 at 14th)']],17:[['Master of Nature','command charmed beasts and plants as a bonus action']]}},
  Tempest:{armor:['heavy'],weapons:['martial'],spells:{1:['Fog Cloud','Thunderwave'],3:['Gust of Wind','Shatter'],5:['Call Lightning','Sleet Storm'],7:['Control Water','Ice Storm'],9:['Destructive Wave','Insect Plague']},
   features:{1:[['Bonus Proficiencies','martial weapons and heavy armor'],['Wrath of the Storm','reaction when hit: 2d8 lightning or thunder to the attacker (Dex save half)',U('wrath',x=>Math.max(1,x.m.wis),'long')]],2:[['Channel Divinity: Destructive Wrath','deal maximum damage with a lightning or thunder spell']],6:[['Thunderbolt Strike','your lightning damage can push Large or smaller creatures 10 ft']],8:[['Divine Strike','once per turn, weapon hits deal +1d8 thunder (2d8 at 14th)']],17:[['Stormborn','fly at your walking speed outdoors']]}},
  Trickery:{spells:{1:['Charm Person','Disguise Self'],3:['Mirror Image','Pass without Trace'],5:['Blink','Dispel Magic'],7:['Dimension Door','Polymorph'],9:['Dominate Person','Modify Memory']},
   features:{1:[['Blessing of the Trickster','give another creature advantage on Stealth checks for 1 hour']],2:[['Channel Divinity: Invoke Duplicity','an illusory double for 1 minute; cast spells from its space; advantage when you and it are near a target']],6:[['Channel Divinity: Cloak of Shadows','become invisible until the end of your next turn']],8:[['Divine Strike','once per turn, weapon hits deal +1d8 poison (2d8 at 14th)']],17:[['Improved Duplicity','up to four duplicates']]}},
  War:{armor:['heavy'],weapons:['martial'],spells:{1:['Divine Favor','Shield of Faith'],3:['Magic Weapon','Spiritual Weapon'],5:["Crusader's Mantle",'Spirit Guardians'],7:['Freedom of Movement','Stoneskin'],9:['Flame Strike','Hold Monster']},
   features:{1:[['Bonus Proficiencies','martial weapons and heavy armor'],['War Priest','bonus-action weapon attack after taking the Attack action',U('warPriest',x=>Math.max(1,x.m.wis),'long')]],2:[['Channel Divinity: Guided Strike','+10 to one attack roll']],6:[["Channel Divinity: War God's Blessing",'reaction: +10 to an ally\'s attack roll within 30 ft']],8:[['Divine Strike','once per turn, weapon hits deal +1d8 of the weapon\'s damage type (2d8 at 14th)']],17:[['Avatar of Battle','resistance to nonmagical bludgeoning, piercing and slashing damage']]}}}},
Druid:{hd:8,saves:['int','wis'],armor:['light','medium','shield'],armorNote:'druids won\'t wear metal armor or shields',weapons:['Club','Dagger','Dart','Javelin','Mace','Quarterstaff','Scimitar','Sickle','Sling','Spear'],tools:['Herbalism kit'],skills:{n:2,from:['Arcana','Animal Handling','Insight','Medicine','Nature','Perception','Religion','Survival']},
 equip:[['Wooden shield','{simple}'],['Scimitar','{simple melee}'],["Leather armor + Explorer's pack + Druidic focus"]],gold:'2d4x10',asi:ASI5,subLevel:2,subName:'Druid Circle',
 cast:{ab:'wis',type:'full',prep:'prepared',cantrips:[2,2,2,3,3,3,3,3,3,4],ritual:true,focus:'Druidic focus'},multi:{pre:{wis:13},armor:['light','medium','shield']},
 features:{1:[['Druidic','you know Druidic, the secret language of druids'],['Spellcasting','Wisdom-based; prepare Wis modifier + druid level spells each day']],
  2:[['Wild Shape','action: become a beast you have seen (max CR 1/4, no flying or swimming speed) for half your druid level in hours',U('wildShape',()=>2,'short')],['Druid Circle','choose your circle']],
  4:[['Wild Shape Improvement','beasts up to CR 1/2, no flying speed']],8:[['Wild Shape Improvement','beasts up to CR 1']],18:[['Timeless Body','age 1 year for every 10'],['Beast Spells','cast spells in Wild Shape (verbal and somatic components)']],20:[['Archdruid','unlimited Wild Shape; ignore non-costly components']]},
 subs:{'Circle of the Land':{features:{2:[['Bonus Cantrip','one extra druid cantrip',{ch:'cantrip',from:'Druid'}],['Natural Recovery','during a short rest, recover slots totalling half your druid level (rounded up), none 6th or higher, once per long rest',U('naturalRecovery',()=>1,'long')],['Circle Spells','choose the land where you became a druid',{ch:'land'}]],6:[["Land's Stride",'nonmagical difficult terrain costs no extra movement; advantage on saves against magical plants']],10:[["Nature's Ward",'immune to poison and disease; elementals and fey can\'t charm or frighten you']],14:[["Nature's Sanctuary",'beasts and plants must make a Wis save to attack you']]}},
  'Circle of the Moon':{features:{2:[['Combat Wild Shape','Wild Shape as a bonus action; spend a slot while transformed to heal 1d8 per slot level'],['Circle Forms','Wild Shape into beasts up to CR 1 (CR = druid level ÷ 3 from 6th)']],6:[['Primal Strike','beast-form attacks count as magical']],10:[['Elemental Wild Shape','spend two uses to become an air, earth, fire or water elemental']],14:[['Thousand Forms','cast Alter Self at will']]}}}},
Fighter:{hd:10,saves:['str','con'],armor:['light','medium','heavy','shield'],weapons:['simple','martial'],skills:{n:2,from:['Acrobatics','Animal Handling','Athletics','History','Insight','Intimidation','Perception','Survival']},
 equip:[['Chain mail','Leather armor + Longbow + 20 arrows'],['{martial} + Shield','{martial} + {martial}'],['Light crossbow + 20 bolts','2 Handaxe'],["Dungeoneer's pack","Explorer's pack"]],gold:'5d4x10',asi:[4,6,8,12,14,16,19],subLevel:3,subName:'Martial Archetype',
 multi:{pre:{or:{str:13,dex:13}},armor:['light','medium','shield'],weapons:['simple','martial']},
 features:{1:[['Fighting Style','choose a fighting style',{ch:'style',n:1}],['Second Wind','bonus action: regain 1d10 + fighter level HP',U('secondWind',()=>1,'short')]],
  2:[['Action Surge','take one extra action on your turn',U('actionSurge',x=>x.L>=17?2:1,'short')]],3:[['Martial Archetype','choose your archetype']],5:[['Extra Attack','attack twice when you take the Attack action']],
  9:[['Indomitable','reroll a failed saving throw',U('indomitable',x=>x.L>=17?3:x.L>=13?2:1,'long')]],11:[['Extra Attack (2)','attack three times when you take the Attack action']],13:[['Indomitable (two uses)','']],17:[['Action Surge (two uses)',''],['Indomitable (three uses)','']],20:[['Extra Attack (3)','attack four times when you take the Attack action']]},
 subs:{Champion:{features:{3:[['Improved Critical','weapon attacks score a critical hit on 19–20']],7:[['Remarkable Athlete','add half proficiency (rounded up) to Str, Dex and Con checks you aren\'t proficient in; longer running long jumps']],10:[['Additional Fighting Style','choose a second fighting style',{ch:'style',n:1}]],15:[['Superior Critical','weapon attacks score a critical hit on 18–20']],18:[['Survivor','regain 5 + Con modifier HP at the start of each turn while at or below half HP (above 0)']]}},
  'Battle Master':{dice:L=>L>=15?6:L>=7?5:4,die:L=>'d'+(L>=18?12:L>=10?10:8),
   features:{3:[['Combat Superiority','superiority dice fuel maneuvers (save DC 8 + prof + Str or Dex)',{ch:'maneuvers',n:3,...U('superiority',x=>CLASSES.Fighter.subs['Battle Master'].dice(x.L),'short')}],['Student of War','proficiency with one type of artisan\'s tools',{ch:'tool',from:"Artisan's tools"}]],
    7:[['Know Your Enemy','study a creature for 1 minute to learn how it compares to you'],['Additional Maneuvers','learn two more maneuvers and gain a fifth superiority die',{ch:'maneuvers',n:2}]],10:[['Improved Combat Superiority','superiority dice become d10s'],['Additional Maneuvers','two more maneuvers',{ch:'maneuvers',n:2}]],15:[['Relentless','regain a superiority die when you roll initiative with none'],['Additional Maneuvers','two more maneuvers and a sixth die',{ch:'maneuvers',n:2}]],18:[['Improved Combat Superiority','superiority dice become d12s']]}},
  'Eldritch Knight':{cast:{ab:'int',type:'third',prep:'known',list:'Wizard',schools:['abjuration','evocation'],freeAt:[3,8,14,20],cantrips:[0,0,2,2,2,2,2,2,2,3],known:[0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13]},
   features:{3:[['Spellcasting','Intelligence-based wizard spells, mostly abjuration and evocation'],['Weapon Bond','bond with up to two weapons: can\'t be disarmed, summon to hand as a bonus action']],7:[['War Magic','after casting a cantrip, make one weapon attack as a bonus action']],10:[['Eldritch Strike','a weapon hit gives the target disadvantage on its next save against your spell']],15:[['Arcane Charge','teleport 30 ft when you use Action Surge']],18:[['Improved War Magic','after casting a spell, make one weapon attack as a bonus action']]}}}},
Monk:{hd:8,saves:['str','dex'],armor:[],weapons:['simple','Shortsword'],toolPick:{n:1,from:["Artisan's tools",'Musical instrument']},skills:{n:2,from:['Acrobatics','Athletics','History','Insight','Religion','Stealth']},
 equip:[['Shortsword','{simple}'],["Dungeoneer's pack","Explorer's pack"],['10 Dart']],gold:'5d4',asi:ASI5,subLevel:3,subName:'Monastic Tradition',
 multi:{pre:{dex:13,wis:13},weapons:['simple','Shortsword']},
 ma:L=>'d'+by(L,[[1,4],[5,6],[11,8],[17,10]]),move:L=>by(L,[[1,0],[2,10],[6,15],[10,20],[14,25],[18,30]]),
 features:{1:[['Unarmored Defense','without armor or shield, AC = 10 + Dex + Wis'],['Martial Arts','Dex for unarmed strikes and monk weapons; martial arts die for damage; bonus-action unarmed strike after attacking']],
  2:[['Ki','spend ki on Flurry of Blows, Patient Defense or Step of the Wind (save DC 8 + prof + Wis)',U('ki',x=>x.L,'short')],['Unarmored Movement','extra speed without armor or shield']],
  3:[['Monastic Tradition','choose your tradition'],['Deflect Missiles','reaction: reduce ranged weapon damage by 1d10 + Dex + monk level; catch and throw back for 1 ki']],
  4:[['Slow Fall','reaction: reduce falling damage by 5 × monk level']],5:[['Extra Attack','attack twice when you take the Attack action'],['Stunning Strike','1 ki on a melee hit: Con save or stunned until the end of your next turn']],
  6:[['Ki-Empowered Strikes','unarmed strikes count as magical']],7:[['Evasion','no damage on a successful Dex save for half, half on a failure'],['Stillness of Mind','action: end a charmed or frightened effect on yourself']],
  9:[['Unarmored Movement Improvement','move along vertical surfaces and across liquids']],10:[['Purity of Body','immune to disease and poison']],13:[['Tongue of the Sun and Moon','understand all spoken languages and be understood']],
  14:[['Diamond Soul','proficiency in all saving throws; 1 ki to reroll a failed save']],15:[['Timeless Body','no frailty of old age; no need for food or water']],18:[['Empty Body','4 ki: invisible and resistant to all but force for 1 minute; 8 ki: cast Astral Projection']],20:[['Perfect Self','regain 4 ki when you roll initiative with none']]},
 subs:{'Way of the Open Hand':{features:{3:[['Open Hand Technique','Flurry of Blows hits can knock prone, push 15 ft or stop reactions']],6:[['Wholeness of Body','action: regain 3 × monk level HP',U('wholeness',()=>1,'long')]],11:[['Tranquility','Sanctuary on yourself after each long rest']],17:[['Quivering Palm','3 ki: set lethal vibrations; later a Con save or drop to 0 HP (10d10 necrotic on a success)']]}},
  'Way of Shadow':{features:{3:[['Shadow Arts','2 ki: cast Darkness, Darkvision, Pass without Trace or Silence; you know Minor Illusion']],6:[['Shadow Step','bonus action: teleport 60 ft between dim light or darkness; advantage on your next melee attack']],11:[['Cloak of Shadows','action: invisible in dim light or darkness']],17:[['Opportunist','reaction attack against a creature within 5 ft hit by someone else']]}},
  'Way of the Four Elements':{features:{3:[['Disciple of the Elements','Elemental Attunement plus one elemental discipline',{ch:'disciplines',n:1}]],6:[['Extra Elemental Discipline','learn one more discipline',{ch:'disciplines',n:1}]],11:[['Extra Elemental Discipline','learn one more discipline',{ch:'disciplines',n:1}]],17:[['Extra Elemental Discipline','learn one more discipline',{ch:'disciplines',n:1}]]}}}},
Paladin:{hd:10,saves:['wis','cha'],armor:['light','medium','heavy','shield'],weapons:['simple','martial'],skills:{n:2,from:['Athletics','Insight','Intimidation','Medicine','Persuasion','Religion']},
 equip:[['{martial} + Shield','{martial} + {martial}'],['5 Javelin','{simple melee}'],["Priest's pack","Explorer's pack"],['Chain mail + Holy symbol']],gold:'5d4x10',asi:ASI5,subLevel:3,subName:'Sacred Oath',
 cast:{ab:'cha',type:'half',prep:'prepared',half:true,focus:'Holy symbol'},multi:{pre:{str:13,cha:13},armor:['light','medium','shield'],weapons:['simple','martial']},
 features:{1:[['Divine Sense','action: sense celestials, fiends and undead within 60 ft',U('divineSense',x=>1+Math.max(0,x.m.cha),'long')],['Lay on Hands','touch to restore HP from a pool of 5 × paladin level, or 5 points to cure a disease or poison',U('layOnHands',x=>5*x.L,'long')]],
  2:[['Fighting Style','choose a fighting style',{ch:'style',n:1}],['Spellcasting','Charisma-based; prepare Cha modifier + half paladin level spells'],['Divine Smite','on a melee hit, spend a slot for +2d8 radiant (+1d8 per slot level above 1st, +1d8 against undead or fiends, max 5d8)']],
  3:[['Divine Health','immune to disease'],['Sacred Oath','choose your oath'],['Channel Divinity','one use per short or long rest',U('channel',()=>1,'short')]],5:[['Extra Attack','attack twice when you take the Attack action']],
  6:[['Aura of Protection','you and allies within 10 ft add your Cha modifier to saves']],10:[['Aura of Courage','you and allies within 10 ft can\'t be frightened']],11:[['Improved Divine Smite','melee weapon hits deal +1d8 radiant']],
  14:[['Cleansing Touch','action: end one spell on yourself or a willing creature',U('cleansing',x=>Math.max(1,x.m.cha),'long')]],18:[['Aura Improvements','your auras reach 30 ft']]},
 subs:{'Oath of Devotion':{spells:{3:['Protection from Evil and Good','Sanctuary'],5:['Lesser Restoration','Zone of Truth'],9:['Beacon of Hope','Dispel Magic'],13:['Freedom of Movement','Guardian of Faith'],17:['Commune','Flame Strike']},
   features:{3:[['Channel Divinity: Sacred Weapon','add Cha modifier to attacks with a weapon for 1 minute; it sheds light'],['Channel Divinity: Turn the Unholy','fiends and undead within 30 ft that fail a Wis save are turned']],7:[['Aura of Devotion','you and allies within 10 ft can\'t be charmed']],15:[['Purity of Spirit','always under Protection from Evil and Good']],20:[['Holy Nimbus','1 minute of sunlight aura dealing 10 radiant to enemies; advantage on saves against fiend and undead spells',U('nimbus',()=>1,'long')]]}},
  'Oath of the Ancients':{spells:{3:['Ensnaring Strike','Speak with Animals'],5:['Moonbeam','Misty Step'],9:['Plant Growth','Protection from Energy'],13:['Ice Storm','Stoneskin'],17:['Commune with Nature','Tree Stride']},
   features:{3:[["Channel Divinity: Nature's Wrath",'spectral vines restrain a creature (Str or Dex save)'],['Channel Divinity: Turn the Faithless','fey and fiends within 30 ft that fail a Wis save are turned']],7:[['Aura of Warding','you and allies within 10 ft have resistance to spell damage']],15:[['Undying Sentinel','drop to 1 HP instead of 0 once per long rest; you don\'t age',U('sentinel',()=>1,'long')]],20:[['Elder Champion','1 minute: regain 10 HP each turn, cast paladin spells as a bonus action, enemies have disadvantage on saves',U('elder',()=>1,'long')]]}},
  'Oath of Vengeance':{spells:{3:['Bane',"Hunter's Mark"],5:['Hold Person','Misty Step'],9:['Haste','Protection from Energy'],13:['Banishment','Dimension Door'],17:['Hold Monster','Scrying']},
   features:{3:[['Channel Divinity: Abjure Enemy','a creature within 60 ft is frightened (Wis save) with speed 0'],['Channel Divinity: Vow of Enmity','advantage on attacks against one creature for 1 minute']],7:[['Relentless Avenger','after an opportunity attack hit, move half speed without provoking']],15:[['Soul of Vengeance','reaction attack when the target of your Vow attacks']],20:[['Avenging Angel','1 hour: fly 60 ft and frighten enemies within 30 ft',U('angel',()=>1,'long')]]}}}},
Ranger:{hd:10,saves:['str','dex'],armor:['light','medium','shield'],weapons:['simple','martial'],skills:{n:3,from:['Animal Handling','Athletics','Insight','Investigation','Nature','Perception','Stealth','Survival']},
 equip:[['Scale mail','Leather armor'],['2 Shortsword','{simple melee} + {simple melee}'],["Dungeoneer's pack","Explorer's pack"],['Longbow + 20 arrows']],gold:'5d4x10',asi:ASI5,subLevel:3,subName:'Ranger Archetype',
 cast:{ab:'wis',type:'half',prep:'known',half:true,known:[0,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11]},multi:{pre:{dex:13,wis:13},armor:['light','medium','shield'],weapons:['simple','martial'],skillN:1,skillFrom:true},
 features:{1:[['Favored Enemy','advantage on Survival to track and Intelligence to recall lore about them; learn one of their languages',{ch:'enemy'}],['Natural Explorer','in favored terrain: double proficiency on Int and Wis checks, and many travel benefits',{ch:'terrain'}]],
  2:[['Fighting Style','choose a fighting style',{ch:'style',n:1}],['Spellcasting','Wisdom-based; you know a fixed number of ranger spells']],3:[['Ranger Archetype','choose your archetype'],['Primeval Awareness','spend a slot to sense aberrations, celestials, dragons, elementals, fey, fiends and undead nearby']],
  5:[['Extra Attack','attack twice when you take the Attack action']],6:[['Favored Enemy improvement','one more favored enemy',{ch:'enemy'}],['Natural Explorer improvement','one more favored terrain',{ch:'terrain'}]],
  8:[["Land's Stride",'nonmagical difficult terrain costs no extra movement; advantage on saves against magical plants']],10:[['Natural Explorer improvement','one more favored terrain',{ch:'terrain'}],['Hide in Plain Sight','camouflage yourself: +10 to Stealth while you stay still']],
  14:[['Favored Enemy improvement','one more favored enemy',{ch:'enemy'}],['Vanish','Hide as a bonus action; can\'t be tracked by nonmagical means']],18:[['Feral Senses','no disadvantage attacking creatures you can\'t see; sense invisible creatures within 30 ft']],20:[['Foe Slayer','once per turn, add Wis modifier to an attack or damage roll against a favored enemy']]},
 subs:{Hunter:{features:{3:[["Hunter's Prey",'choose one',{ch:'hunter',tier:3}]],7:[['Defensive Tactics','choose one',{ch:'hunter',tier:7}]],11:[['Multiattack','choose one',{ch:'hunter',tier:11}]],15:[["Superior Hunter's Defense",'choose one',{ch:'hunter',tier:15}]]}},
  'Beast Master':{features:{3:[["Ranger's Companion",'a Medium or smaller beast of CR 1/4 or lower fights beside you; it adds your proficiency bonus to AC, attacks, damage, skills and saves',{ch:'companion'}]],7:[['Exceptional Training','your companion can Dash, Disengage, Dodge or Help as a bonus action you command']],11:[['Bestial Fury','your companion makes two attacks when commanded to Attack']],15:[['Share Spells','a self-targeted spell can also affect your companion within 30 ft']]}}}},
Rogue:{hd:8,saves:['dex','int'],armor:['light'],weapons:['simple','Hand crossbow','Longsword','Rapier','Shortsword'],tools:["Thieves' tools"],skills:{n:4,from:['Acrobatics','Athletics','Deception','Insight','Intimidation','Investigation','Perception','Performance','Persuasion','Sleight of Hand','Stealth']},
 equip:[['Rapier','Shortsword'],['Shortbow + 20 arrows','Shortsword'],["Burglar's pack","Dungeoneer's pack","Explorer's pack"],["Leather armor + 2 Dagger + Thieves' tools"]],gold:'4d4x10',asi:[4,8,10,12,16,19],subLevel:3,subName:'Roguish Archetype',
 multi:{pre:{dex:13},armor:['light'],skillN:1,skillFrom:true,tools:["Thieves' tools"]},
 features:{1:[['Expertise','double proficiency for two skills (or one skill and thieves\' tools)',{ch:'expertise',n:2,tools:true}],['Sneak Attack','once per turn, extra damage with a finesse or ranged weapon when you have advantage or an ally is next to the target'],["Thieves' Cant",'secret rogue jargon and signs']],
  2:[['Cunning Action','Dash, Disengage or Hide as a bonus action']],3:[['Roguish Archetype','choose your archetype']],5:[['Uncanny Dodge','reaction: halve the damage of an attack from an attacker you can see']],
  6:[['Expertise','two more',{ch:'expertise',n:2,tools:true}]],7:[['Evasion','no damage on a successful Dex save for half, half on a failure']],11:[['Reliable Talent','on proficient ability checks, treat a d20 roll of 9 or lower as 10']],14:[['Blindsense','aware of hidden or invisible creatures within 10 ft if you can hear']],
  15:[['Slippery Mind','proficiency in Wisdom saving throws']],18:[['Elusive','no attack roll has advantage against you while you aren\'t incapacitated']],20:[['Stroke of Luck','turn a miss into a hit, or a failed check into a 20',U('strokeOfLuck',()=>1,'short')]]},
 subs:{Thief:{features:{3:[['Fast Hands','Cunning Action also covers Sleight of Hand, thieves\' tools and Use an Object'],['Second-Story Work','climbing costs no extra movement; running jumps go farther by your Dex modifier']],9:[['Supreme Sneak','advantage on Stealth if you move no more than half speed']],13:[['Use Magic Device','ignore class, race and level requirements on magic items']],17:[["Thief's Reflexes",'two turns in the first round of combat (the second at initiative − 10)']]}},
  Assassin:{tools:['Disguise kit',"Poisoner's kit"],features:{3:[['Bonus Proficiencies','disguise kit and poisoner\'s kit'],['Assassinate','advantage against creatures that haven\'t acted yet; hits against surprised creatures are critical hits']],9:[['Infiltration Expertise','create a reliable false identity over 7 days and 25 gp']],13:[['Impostor','mimic a person\'s speech, writing and behaviour after 3 hours of study']],17:[['Death Strike','a surprised creature you hit makes a Con save or takes double damage']]}},
  'Arcane Trickster':{cast:{ab:'int',type:'third',prep:'known',list:'Wizard',schools:['enchantment','illusion'],freeAt:[3,8,14,20],cantrips:[0,0,2,2,2,2,2,2,2,3],known:[0,0,3,4,4,4,5,6,6,7,8,8,9,10,10,11,11,11,12,13],bonusCantrip:'Mage Hand'},
   features:{3:[['Spellcasting','Intelligence-based wizard spells, mostly enchantment and illusion; you know Mage Hand'],['Mage Hand Legerdemain','an invisible mage hand that can stow, pick locks and disarm traps']],9:[['Magical Ambush','creatures have disadvantage on saves against your spells while you are hidden']],13:[['Versatile Trickster','bonus action: your mage hand distracts a creature, giving you advantage']],17:[['Spell Thief','reaction: steal a spell cast at you and cast it yourself within 8 hours']]}}}},
Sorcerer:{hd:6,saves:['con','cha'],armor:[],weapons:['Dagger','Dart','Sling','Quarterstaff','Light crossbow'],skills:{n:2,from:['Arcana','Deception','Insight','Intimidation','Persuasion','Religion']},
 equip:[['Light crossbow + 20 bolts','{simple}'],['Component pouch','Arcane focus'],["Dungeoneer's pack","Explorer's pack"],['2 Dagger']],gold:'3d4x10',asi:ASI5,subLevel:1,subName:'Sorcerous Origin',
 cast:{ab:'cha',type:'full',prep:'known',cantrips:[4,4,4,5,5,5,5,5,5,6],known:[2,3,4,5,6,7,8,9,10,11,12,12,13,13,14,14,15,15,15,15],focus:'Arcane focus'},multi:{pre:{cha:13}},
 features:{1:[['Spellcasting','Charisma-based; you know a fixed number of sorcerer spells'],['Sorcerous Origin','choose your origin']],
  2:[['Font of Magic','sorcery points; turn points into slots or slots into points (bonus action)',U('sorcery',x=>x.L,'long')]],3:[['Metamagic','two Metamagic options',{ch:'metamagic',n:2}]],
  10:[['Metamagic','one more option',{ch:'metamagic',n:1}]],17:[['Metamagic','one more option',{ch:'metamagic',n:1}]],20:[['Sorcerous Restoration','regain 4 sorcery points on a short rest']]},
 subs:{'Draconic Bloodline':{langs:['Draconic'],features:{1:[['Dragon Ancestor','choose your dragon ancestor; double proficiency on Cha checks with dragons',{ch:'ancestry'}],['Draconic Resilience','+1 HP per sorcerer level; unarmored AC = 13 + Dex']],6:[['Elemental Affinity','add Cha modifier to one damage roll of your ancestry\'s type; 1 point for resistance to it for an hour']],14:[['Dragon Wings','bonus action: sprout wings, flying speed equal to walking speed']],18:[['Draconic Presence','5 points: 60-ft aura of awe or fear for 1 minute (Wis save)']]}},
  'Wild Magic':{features:{1:[['Wild Magic Surge','after casting a sorcerer spell of 1st level or higher, the DM may have you roll for a surge'],['Tides of Chaos','advantage on one attack, check or save; regained on a long rest or after a surge',U('tides',()=>1,'long')]],6:[['Bend Luck','reaction: 2 points to add or subtract 1d4 from another creature\'s roll']],14:[['Controlled Chaos','roll twice on the surge table and choose']],18:[['Spell Bombardment','once per turn, reroll a maximum damage die and add it']]}}}},
Warlock:{hd:8,saves:['wis','cha'],armor:['light'],weapons:['simple'],skills:{n:2,from:['Arcana','Deception','History','Intimidation','Investigation','Nature','Religion']},
 equip:[['Light crossbow + 20 bolts','{simple}'],['Component pouch','Arcane focus'],["Scholar's pack","Dungeoneer's pack"],['Leather armor + {simple} + 2 Dagger']],gold:'4d4x10',asi:ASI5,subLevel:1,subName:'Otherworldly Patron',
 cast:{ab:'cha',type:'pact',prep:'known',cantrips:[2,2,2,3,3,3,3,3,3,4],known:[2,3,4,5,6,7,8,9,10,10,11,11,12,12,13,13,14,14,15,15],focus:'Arcane focus'},multi:{pre:{cha:13},armor:['light'],weapons:['simple']},
 pact:L=>({n:L>=17?4:L>=11?3:L>=2?2:1,lvl:Math.min(5,Math.ceil(L/2))}),invocations:L=>L<2?0:by(L,[[2,2],[5,3],[7,4],[9,5],[12,6],[15,7],[18,8]]),
 features:{1:[['Otherworldly Patron','choose your patron'],['Pact Magic','Charisma-based; few spell slots, all of the same level, recovered on a short rest']],
  2:[['Eldritch Invocations','invocations known rise with level',{ch:'invocations'}]],3:[['Pact Boon','choose a pact',{ch:'pact'}]],
  11:[['Mystic Arcanum (6th level)','one 6th-level warlock spell, cast once per long rest without a slot',{ch:'arcanum',lvl:6}]],13:[['Mystic Arcanum (7th level)','',{ch:'arcanum',lvl:7}]],15:[['Mystic Arcanum (8th level)','',{ch:'arcanum',lvl:8}]],17:[['Mystic Arcanum (9th level)','',{ch:'arcanum',lvl:9}]],
  20:[['Eldritch Master','1 minute of entreaty to regain all pact slots, once per long rest',U('eldritchMaster',()=>1,'long')]]},
 subs:{'The Archfey':{expanded:{1:['Faerie Fire','Sleep'],2:['Calm Emotions','Phantasmal Force'],3:['Blink','Plant Growth'],4:['Dominate Beast','Greater Invisibility'],5:['Dominate Person','Seeming']},
   features:{1:[['Fey Presence','action: creatures in a 10-ft cube are charmed or frightened (Wis save) until your next turn',U('feyPresence',()=>1,'short')]],6:[['Misty Escape','reaction when damaged: invisible and teleport 60 ft',U('mistyEscape',()=>1,'short')]],10:[['Beguiling Defenses','immune to being charmed; turn charm attempts back on the caster']],14:[['Dark Delirium','charm or frighten a creature into an illusory realm for 1 minute',U('delirium',()=>1,'short')]]}},
  'The Fiend':{expanded:{1:['Burning Hands','Command'],2:['Blindness/Deafness','Scorching Ray'],3:['Fireball','Stinking Cloud'],4:['Fire Shield','Wall of Fire'],5:['Flame Strike','Hallow']},
   features:{1:[["Dark One's Blessing",'when you reduce a hostile creature to 0 HP, gain temp HP equal to Cha modifier + warlock level']],6:[["Dark One's Own Luck",'add a d10 to an ability check or save',U('ownLuck',()=>1,'short')]],10:[['Fiendish Resilience','choose a damage type you resist after each rest (not from magic or silvered weapons)']],14:[['Hurl Through Hell','on a hit, send the target through the lower planes: 10d10 psychic',U('hurl',()=>1,'long')]]}},
  'The Great Old One':{expanded:{1:['Dissonant Whispers',"Tasha's Hideous Laughter"],2:['Detect Thoughts','Phantasmal Force'],3:['Clairvoyance','Sending'],4:['Dominate Beast',"Evard's Black Tentacles"],5:['Dominate Person','Telekinesis']},
   features:{1:[['Awakened Mind','speak telepathically to a creature within 30 ft']],6:[['Entropic Ward','reaction: impose disadvantage on an attack against you; advantage on your next attack if it misses',U('entropic',()=>1,'short')]],10:[['Thought Shield','your thoughts can\'t be read; resistance to psychic damage and reflect it']],14:[['Create Thrall','charm an incapacitated humanoid indefinitely']]}}}},
Wizard:{hd:6,saves:['int','wis'],armor:[],weapons:['Dagger','Dart','Sling','Quarterstaff','Light crossbow'],skills:{n:2,from:['Arcana','History','Insight','Investigation','Medicine','Religion']},
 equip:[['Quarterstaff','Dagger'],['Component pouch','Arcane focus'],["Scholar's pack","Explorer's pack"],['Spellbook']],gold:'4d4x10',asi:ASI5,subLevel:2,subName:'Arcane Tradition',
 cast:{ab:'int',type:'full',prep:'book',cantrips:[3,3,3,4,4,4,4,4,4,5],ritual:true,focus:'Arcane focus'},multi:{pre:{int:13}},
 features:{1:[['Spellcasting','Intelligence-based; a spellbook of wizard spells; prepare Int modifier + wizard level each day'],['Arcane Recovery','once a day on a short rest, recover slots totalling half your wizard level (rounded up), none 6th or higher',U('arcaneRecovery',()=>1,'long')]],
  2:[['Arcane Tradition','choose your school']],18:[['Spell Mastery','cast one 1st-level and one 2nd-level spell from your book at will',{ch:'mastery'}]],20:[['Signature Spells','two 3rd-level spells always prepared, each cast once per short rest without a slot',{ch:'signature',...U('signature',()=>2,'short')}]]},
 subs:{'School of Abjuration':{features:{2:[['Abjuration Savant','copy abjuration spells for half the gold and time'],['Arcane Ward','casting an abjuration spell of 1st level or higher creates a ward with 2 × wizard level + Int modifier HP']],6:[['Projected Ward','reaction: your ward absorbs damage for a creature within 30 ft']],10:[['Improved Abjuration','add proficiency to ability checks made as part of abjuration spells']],14:[['Spell Resistance','advantage on saves against spells; resistance to spell damage']]}},
  'School of Conjuration':{features:{2:[['Conjuration Savant','copy conjuration spells for half the gold and time'],['Minor Conjuration','conjure a nonmagical object up to 3 ft and 10 lb for 1 hour']],6:[['Benign Transposition','teleport 30 ft or swap places with a willing Small or Medium creature',U('transposition',()=>1,'long')]],10:[['Focused Conjuration','damage can\'t break concentration on conjuration spells']],14:[['Durable Summons','your summoned creatures gain 30 temp HP']]}},
  'School of Divination':{features:{2:[['Divination Savant','copy divination spells for half the gold and time'],['Portent','after a long rest, roll two d20s (three at 14th) to replace rolls you see before your next rest']],6:[['Expert Divination','casting a divination spell of 2nd level or higher recovers a lower slot']],10:[['The Third Eye','action: darkvision, ethereal sight, read any language or see invisibility until a rest']],14:[['Greater Portent','roll three d20s for Portent']]}},
  'School of Enchantment':{features:{2:[['Enchantment Savant','copy enchantment spells for half the gold and time'],['Hypnotic Gaze','action: charm a creature within 5 ft (Wis save), incapacitating it']],6:[['Instinctive Charm','reaction: redirect an attack to another creature (Wis save)']],10:[['Split Enchantment','single-target enchantment spells of 1st level or higher can target a second creature']],14:[['Alter Memories','make a charmed creature unaware of being charmed and forget time']]}},
  'School of Evocation':{features:{2:[['Evocation Savant','copy evocation spells for half the gold and time'],['Sculpt Spells','protect 1 + spell level chosen creatures from your evocation spells']],6:[['Potent Cantrip','creatures that succeed on a save against your cantrip still take half damage']],10:[['Empowered Evocation','add Int modifier to one damage roll of your wizard evocation spells']],14:[['Overchannel','deal maximum damage with a 1st–5th level spell; repeating it before a long rest costs necrotic damage']]}},
  'School of Illusion':{features:{2:[['Illusion Savant','copy illusion spells for half the gold and time'],['Improved Minor Illusion','you know Minor Illusion and can make sound and image together']],6:[['Malleable Illusions','change your lasting illusions with an action']],10:[['Illusory Self','reaction: an illusory duplicate makes an attack miss',U('illusorySelf',()=>1,'short')]],14:[['Illusory Reality','make one inanimate object in your illusion real for 1 minute']]}},
  'School of Necromancy':{features:{2:[['Necromancy Savant','copy necromancy spells for half the gold and time'],['Grim Harvest','killing with a spell heals you 2 × spell level (3 × for necromancy)']],6:[['Undead Thralls','Animate Dead raises one extra creature; your undead gain HP and damage bonuses']],10:[['Inured to Undeath','resistance to necrotic damage; your HP maximum can\'t be reduced']],14:[['Command Undead','an undead within 60 ft makes a Cha save or obeys you']]}},
  'School of Transmutation':{features:{2:[['Transmutation Savant','copy transmutation spells for half the gold and time'],['Minor Alchemy','temporarily change one material into another']],6:[["Transmuter's Stone",'a stone that grants darkvision, speed, Con save proficiency or a resistance']],10:[['Shapechanger','cast Polymorph on yourself without a slot once per rest',U('shapechanger',()=>1,'short')]],14:[['Master Transmuter','consume your stone to transmute, heal, restore youth or raise the dead']]}}}}
};
const SLOTS=[[],[2],[3],[4,2],[4,3],[4,3,2],[4,3,3],[4,3,3,1],[4,3,3,2],[4,3,3,3,1],[4,3,3,3,2],[4,3,3,3,2,1],[4,3,3,3,2,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1],[4,3,3,3,2,1,1,1,1],[4,3,3,3,3,1,1,1,1],[4,3,3,3,3,2,1,1,1],[4,3,3,3,3,2,2,1,1]];
const XP=[0,0,300,900,2700,6500,14000,23000,34000,48000,64000,85000,100000,120000,140000,165000,195000,225000,265000,305000,355000];
/* DMG magic items: name|type|rarity|attunement ("" none, "A" required, or "A:who"). Rarity c u r v l a (common uncommon rare very rare legendary artifact), "x" varies. */
const MAGIC_ROWS=`Adamantine Armor|Armor (medium or heavy)|u|
Cloak of Invisibility|Wondrous item|l|A
Efreeti Chain|Armor (chain mail)|l|A
Elixir of Health|Potion|r|
Gloves of Thievery|Wondrous item|u|
Instrument of the Bards|Wondrous item|x|A:bard
Mariner's Armor|Armor (light, medium or heavy)|u|
Moonblade|Weapon (longsword)|l|A:elf or half-elf of neutral good alignment
Potion of Fire Breath|Potion|u|
Saddle of the Cavalier|Wondrous item|u|
Scroll of Protection|Scroll|r|
Sending Stones|Wondrous item|u|
Sentinel Shield|Armor (shield)|u|
Staff of the Adder|Staff|u|A:cleric, druid or warlock
Sword of Answering|Weapon (longsword)|l|A:a creature with the same alignment as the sword
Weapon of Warning|Weapon (any)|u|A
Alchemy Jug|Wondrous item|u|
Ammunition, +1|Weapon (ammunition)|u|
Ammunition, +2|Weapon (ammunition)|r|
Ammunition, +3|Weapon (ammunition)|v|
Amulet of Health|Wondrous item|r|A
Amulet of Proof against Detection and Location|Wondrous item|u|A
Amulet of the Planes|Wondrous item|v|A
Animated Shield|Armor (shield)|v|A
Apparatus of Kwalish|Wondrous item|l|
Armor, +1|Armor (light, medium or heavy)|r|
Armor, +2|Armor (light, medium or heavy)|v|
Armor, +3|Armor (light, medium or heavy)|l|
Armor of Invulnerability|Armor (plate)|l|A
Armor of Resistance|Armor (light, medium or heavy)|r|A
Armor of Vulnerability|Armor (plate)|r|A
Arrow-Catching Shield|Armor (shield)|r|A
Arrow of Slaying|Weapon (arrow)|v|
Bag of Beans|Wondrous item|r|
Bag of Devouring|Wondrous item|v|
Bag of Holding|Wondrous item|u|
Bag of Tricks|Wondrous item|u|
Bead of Force|Wondrous item|r|
Belt of Dwarvenkind|Wondrous item|r|A
Belt of Giant Strength|Wondrous item|x|A
Berserker Axe|Weapon (any axe)|r|A
Boots of Elvenkind|Wondrous item|u|
Boots of Levitation|Wondrous item|r|A
Boots of Speed|Wondrous item|r|A
Boots of Striding and Springing|Wondrous item|u|A
Boots of the Winterlands|Wondrous item|u|A
Bowl of Commanding Water Elementals|Wondrous item|r|
Bracers of Archery|Wondrous item|u|A
Bracers of Defense|Wondrous item|r|A
Brazier of Commanding Fire Elementals|Wondrous item|r|
Brooch of Shielding|Wondrous item|u|A
Broom of Flying|Wondrous item|u|
Candle of Invocation|Wondrous item|v|A
Cap of Water Breathing|Wondrous item|u|
Cape of the Mountebank|Wondrous item|r|
Carpet of Flying|Wondrous item|v|
Censer of Controlling Air Elementals|Wondrous item|r|
Chime of Opening|Wondrous item|r|
Circlet of Blasting|Wondrous item|u|
Cloak of Arachnida|Wondrous item|v|A
Cloak of Displacement|Wondrous item|r|A
Cloak of Elvenkind|Wondrous item|u|A
Cloak of Protection|Wondrous item|u|A
Cloak of the Bat|Wondrous item|r|A
Cloak of the Manta Ray|Wondrous item|u|
Crystal Ball|Wondrous item|v|A
Crystal Ball of Mind Reading|Wondrous item|l|A
Crystal Ball of Telepathy|Wondrous item|l|A
Crystal Ball of True Seeing|Wondrous item|l|A
Cube of Force|Wondrous item|r|A
Cubic Gate|Wondrous item|l|
Dagger of Venom|Weapon (dagger)|r|
Dancing Sword|Weapon (any sword)|v|A
Decanter of Endless Water|Wondrous item|u|
Deck of Illusions|Wondrous item|u|
Deck of Many Things|Wondrous item|l|
Defender|Weapon (any sword)|l|A
Demon Armor|Armor (plate)|v|A
Dimensional Shackles|Wondrous item|r|
Dragon Scale Mail|Armor (scale mail)|v|A
Dragon Slayer|Weapon (any sword)|r|
Dust of Disappearance|Wondrous item|u|
Dust of Dryness|Wondrous item|u|
Dust of Sneezing and Choking|Wondrous item|u|
Dwarven Plate|Armor (plate)|v|
Dwarven Thrower|Weapon (warhammer)|v|A:dwarf
Quiver of Ehlonna|Wondrous item|u|
Efreeti Bottle|Wondrous item|v|
Elemental Gem|Wondrous item|u|
Elven Chain|Armor (chain shirt)|r|
Eversmoking Bottle|Wondrous item|u|
Eyes of Charming|Wondrous item|u|A
Eyes of Minute Seeing|Wondrous item|u|
Eyes of the Eagle|Wondrous item|u|A
Quaal's Feather Token|Wondrous item|r|
Figurine of Wondrous Power|Wondrous item|x|
Flame Tongue|Weapon (any sword)|r|A
Folding Boat|Wondrous item|r|
Frost Brand|Weapon (any sword)|v|A
Gauntlets of Ogre Power|Wondrous item|u|A
Gem of Brightness|Wondrous item|u|
Gem of Seeing|Wondrous item|r|A
Giant Slayer|Weapon (any axe or sword)|r|
Glamoured Studded Leather|Armor (studded leather)|r|
Gloves of Missile Snaring|Wondrous item|u|A
Gloves of Swimming and Climbing|Wondrous item|u|A
Goggles of Night|Wondrous item|u|
Hammer of Thunderbolts|Weapon (maul)|l|
Heward's Handy Haversack|Wondrous item|r|
Hat of Disguise|Wondrous item|u|A
Headband of Intellect|Wondrous item|u|A
Helm of Brilliance|Wondrous item|v|A
Helm of Comprehending Languages|Wondrous item|u|
Helm of Telepathy|Wondrous item|u|A
Helm of Teleportation|Wondrous item|r|A
Holy Avenger|Weapon (any sword)|l|A:paladin
Horn of Blasting|Wondrous item|r|
Horn of Valhalla|Wondrous item|x|
Horseshoes of a Zephyr|Wondrous item|v|
Horseshoes of Speed|Wondrous item|r|
Immovable Rod|Rod|u|
Daern's Instant Fortress|Wondrous item|r|
Ioun Stone|Wondrous item|x|A
Iron Bands of Bilarro|Wondrous item|r|
Iron Flask|Wondrous item|l|
Javelin of Lightning|Weapon (javelin)|u|
Lantern of Revealing|Wondrous item|u|
Luck Blade|Weapon (any sword)|l|A
Mace of Disruption|Weapon (mace)|r|A
Mace of Smiting|Weapon (mace)|r|
Mace of Terror|Weapon (mace)|r|A
Mantle of Spell Resistance|Wondrous item|r|A
Manual of Bodily Health|Wondrous item|v|
Manual of Gainful Exercise|Wondrous item|v|
Manual of Golems|Wondrous item|v|
Manual of Quickness of Action|Wondrous item|v|
Nolzur's Marvelous Pigments|Wondrous item|v|
Medallion of Thoughts|Wondrous item|u|A
Mirror of Life Trapping|Wondrous item|v|
Mithral Armor|Armor (medium or heavy)|u|
Necklace of Adaptation|Wondrous item|u|A
Necklace of Fireballs|Wondrous item|r|
Necklace of Prayer Beads|Wondrous item|r|A:cleric, druid or paladin
Nine Lives Stealer|Weapon (any sword)|v|A
Oathbow|Weapon (longbow)|v|A
Oil of Etherealness|Potion|r|
Oil of Sharpness|Potion|v|
Oil of Slipperiness|Potion|u|
Driftglobe|Wondrous item|u|
Orb of Dragonkind|Wondrous item|a|A
Pearl of Power|Wondrous item|u|A:spellcaster
Periapt of Health|Wondrous item|u|
Periapt of Proof against Poison|Wondrous item|r|
Periapt of Wound Closure|Wondrous item|u|A
Philter of Love|Potion|u|
Pipes of Haunting|Wondrous item|u|
Pipes of the Sewers|Wondrous item|u|A
Plate Armor of Etherealness|Armor (plate)|l|A
Portable Hole|Wondrous item|r|
Potion of Animal Friendship|Potion|u|
Potion of Clairvoyance|Potion|r|
Potion of Climbing|Potion|c|
Potion of Diminution|Potion|r|
Potion of Flying|Potion|v|
Potion of Gaseous Form|Potion|r|
Potion of Giant Strength|Potion|x|
Potion of Growth|Potion|u|
Potion of Healing|Potion|c|
Potion of Greater Healing|Potion|u|
Potion of Superior Healing|Potion|r|
Potion of Supreme Healing|Potion|v|
Potion of Heroism|Potion|r|
Potion of Invisibility|Potion|v|
Potion of Invulnerability|Potion|r|
Potion of Longevity|Potion|v|
Potion of Mind Reading|Potion|r|
Potion of Poison|Potion|u|
Potion of Resistance|Potion|u|
Potion of Speed|Potion|v|
Potion of Vitality|Potion|v|
Potion of Water Breathing|Potion|u|
Keoghtom's Ointment|Wondrous item|u|
Ring of Animal Influence|Ring|r|
Ring of Djinni Summoning|Ring|l|A
Ring of Elemental Command|Ring|l|A
Ring of Evasion|Ring|r|A
Ring of Feather Falling|Ring|r|A
Ring of Free Action|Ring|r|A
Ring of Invisibility|Ring|l|A
Ring of Jumping|Ring|u|A
Ring of Mind Shielding|Ring|u|A
Ring of Protection|Ring|r|A
Ring of Regeneration|Ring|v|A
Ring of Resistance|Ring|r|A
Ring of Shooting Stars|Ring|v|A:outdoors at night
Ring of Spell Storing|Ring|r|A
Ring of Spell Turning|Ring|l|A
Ring of Swimming|Ring|u|
Ring of Telekinesis|Ring|v|A
Ring of the Ram|Ring|r|A
Ring of Three Wishes|Ring|l|
Ring of Warmth|Ring|u|A
Ring of Water Walking|Ring|u|
Ring of X-ray Vision|Ring|r|A
Robe of Eyes|Wondrous item|r|A
Robe of Scintillating Colors|Wondrous item|v|A
Robe of Stars|Wondrous item|v|A
Robe of the Archmagi|Wondrous item|l|A:sorcerer, warlock or wizard
Robe of Useful Items|Wondrous item|u|
Rod of Absorption|Rod|v|A
Rod of Alertness|Rod|v|A
Rod of Lordly Might|Rod|l|A
Rod of Resurrection|Rod|l|A:cleric, druid or paladin
Rod of Rulership|Rod|r|A
Rod of Security|Rod|v|
Rope of Climbing|Wondrous item|u|
Rope of Entanglement|Wondrous item|r|
Scarab of Protection|Wondrous item|l|A
Scimitar of Speed|Weapon (scimitar)|v|A
Shield, +1|Armor (shield)|u|
Shield, +2|Armor (shield)|r|
Shield, +3|Armor (shield)|v|
Shield of Missile Attraction|Armor (shield)|r|A
Slippers of Spider Climbing|Wondrous item|u|A
Sovereign Glue|Wondrous item|l|
Spell Scroll|Scroll|x|
Spellguard Shield|Armor (shield)|v|A
Sphere of Annihilation|Wondrous item|l|
Staff of Charming|Staff|r|A:bard, cleric, druid, sorcerer, warlock or wizard
Staff of Fire|Staff|v|A:druid, sorcerer, warlock or wizard
Staff of Frost|Staff|v|A:druid, sorcerer, warlock or wizard
Staff of Healing|Staff|r|A:bard, cleric or druid
Staff of Power|Staff|v|A:sorcerer, warlock or wizard
Staff of Striking|Staff|v|A
Staff of Swarming Insects|Staff|r|A:bard, cleric, druid, sorcerer, warlock or wizard
Staff of the Magi|Staff|l|A:sorcerer, warlock or wizard
Staff of the Python|Staff|u|A:cleric, druid or warlock
Staff of the Woodlands|Staff|r|A:druid
Staff of Thunder and Lightning|Staff|v|A
Staff of Withering|Staff|r|A:cleric, druid or warlock
Stone of Controlling Earth Elementals|Wondrous item|r|
Stone of Good Luck (Luckstone)|Wondrous item|u|A
Sun Blade|Weapon (longsword)|r|A
Sword of Life Stealing|Weapon (any sword)|r|A
Sword of Sharpness|Weapon (any sword that deals slashing damage)|v|A
Sword of Wounding|Weapon (any sword)|r|A
Talisman of Pure Good|Wondrous item|l|A:good alignment
Talisman of the Sphere|Wondrous item|l|A
Talisman of Ultimate Evil|Wondrous item|l|A:evil alignment
Tome of Clear Thought|Wondrous item|v|
Tome of Leadership and Influence|Wondrous item|v|
Tome of the Stilled Tongue|Wondrous item|l|A:wizard
Tome of Understanding|Wondrous item|v|
Trident of Fish Command|Weapon (trident)|u|A
Universal Solvent|Wondrous item|l|
Vicious Weapon|Weapon (any)|r|
Vorpal Sword|Weapon (any sword that deals slashing damage)|l|A
Wand of Binding|Wand|r|A:spellcaster
Wand of Enemy Detection|Wand|r|A
Wand of Fear|Wand|r|A
Wand of Fireballs|Wand|r|A:spellcaster
Wand of Lightning Bolts|Wand|r|A:spellcaster
Wand of Magic Detection|Wand|u|
Wand of Magic Missiles|Wand|u|
Wand of Paralysis|Wand|r|A:spellcaster
Wand of Polymorph|Wand|v|A:spellcaster
Wand of Secrets|Wand|u|
Wand of the War Mage, +1|Wand|u|A:spellcaster
Wand of the War Mage, +2|Wand|r|A:spellcaster
Wand of the War Mage, +3|Wand|v|A:spellcaster
Wand of Web|Wand|u|A:spellcaster
Wand of Wonder|Wand|r|A:spellcaster
Weapon, +1|Weapon (any)|u|
Weapon, +2|Weapon (any)|r|
Weapon, +3|Weapon (any)|v|
Well of Many Worlds|Wondrous item|l|
Wind Fan|Wondrous item|u|
Winged Boots|Wondrous item|u|A
Wings of Flying|Wondrous item|r|A
Axe of the Dwarvish Lords|Weapon (battleaxe)|a|A
Book of Exalted Deeds|Wondrous item|a|A:good alignment
Book of Vile Darkness|Wondrous item|a|A
Eye of Vecna|Wondrous item|a|A
Hand of Vecna|Wondrous item|a|A
Orb of Dragonkind (artifact)|Wondrous item|a|A
Sword of Kas|Weapon (longsword)|a|A
Wand of Orcus|Wand|a|A
Blackrazor|Weapon (greatsword)|l|A:non-lawful
Wave|Weapon (trident)|l|A:a creature that worships a god of the sea
Whelm|Weapon (warhammer)|l|A:dwarf`;
const RARITY={c:'common',u:'uncommon',r:'rare',v:'very rare',l:'legendary',a:'artifact',x:'rarity varies'};
const RARITY_GP={c:'50–100 gp',u:'101–500 gp',r:'501–5,000 gp',v:'5,001–50,000 gp',l:'50,001+ gp',a:'priceless'};
const MAGICDB={};for(const r of MAGIC_ROWS.split('\n')){const[n,t,ra,at]=r.split('|');MAGICDB[n]={name:n,type:t,rarity:RARITY[ra],r:ra,attune:!!at,who:at.startsWith('A:')?at.slice(2):''}}
/* which magic item (if any) an equipment line names: "Cloak of Protection", "+1 Longsword", "Potion of Healing x2", "Longsword +1" */
function magicItemOf(s){const t=String(s).toLowerCase().replace(/[×x]\s*\d+\s*$/,'').replace(/\(\s*\d+\s*\)/,'').replace(/\bpotions\b/g,'potion').replace(/\b(greater |superior |supreme )?healing potion\b/g,(m,g)=>'potion of '+(g||'')+'healing').replace(/\bscrolls\b/g,'scroll').replace(/\bstones\b(?! of)/g,'stones').replace(/\bboots\b/g,'boots').trim();if(!t)return null;
  let best=null;for(const n of Object.keys(MAGICDB)){const k=n.toLowerCase().replace(/ \(.*\)$/,'');if(/^(armor|weapon|shield|ammunition), \+\d$/.test(k))continue;if(t.includes(k)&&(!best||k.length>best.k.length))best={n,k}}
  if(best)return MAGICDB[best.n];
  const m=t.match(/\+([123])/);if(m){const W=Object.keys(WEAPONS).some(w=>t.includes(w.toLowerCase()));const A=Object.keys(ARMOR).some(a=>t.includes(a.toLowerCase().split(' ')[0]))||/armor|mail|plate|leather|breastplate/.test(t);
    if(/shield/.test(t))return MAGICDB['Shield, +'+m[1]];if(/arrow|bolt|bullet|ammunition/.test(t))return MAGICDB['Ammunition, +'+m[1]];if(W)return MAGICDB['Weapon, +'+m[1]];if(A)return MAGICDB['Armor, +'+m[1]]}
  if(/spell scroll|scroll of /.test(t))return MAGICDB['Spell Scroll'];return null}

/* DMG encounter building */
const XP_THRESH={1:[25,50,75,100],2:[50,100,150,200],3:[75,150,225,400],4:[125,250,375,500],5:[250,500,750,1100],6:[300,600,900,1400],7:[350,750,1100,1700],8:[450,900,1400,2100],9:[550,1100,1600,2400],10:[600,1200,1900,2800],11:[800,1600,2400,3600],12:[1000,2000,3000,4500],13:[1100,2200,3400,5100],14:[1250,2500,3800,5700],15:[1400,2800,4300,6400],16:[1600,3200,4800,7200],17:[2000,3900,5900,8800],18:[2100,4200,6300,9500],19:[2400,4900,7300,10900],20:[2800,5700,8500,12700]};
const DAY_XP={1:300,2:600,3:1200,4:1700,5:3500,6:4000,7:5000,8:6000,9:7500,10:9000,11:10500,12:11500,13:13500,14:15000,15:18000,16:20000,17:25000,18:27000,19:30000,20:40000};
const CR_XP={'0':10,'1/8':25,'1/4':50,'1/2':100,'1':200,'2':450,'3':700,'4':1100,'5':1800,'6':2300,'7':2900,'8':3900,'9':5000,'10':5900,'11':7200,'12':8400,'13':10000,'14':11500,'15':13000,'16':15000,'17':18000,'18':20000,'19':22000,'20':25000,'21':33000,'22':41000,'23':50000,'24':62000,'25':75000,'26':90000,'27':105000,'28':120000,'29':135000,'30':155000};
const crXp=cr=>{if(cr==null||cr==='')return null;let k=String(cr).trim().replace(/^cr\s*/i,'');if(k==='0.125')k='1/8';if(k==='0.25')k='1/4';if(k==='0.5')k='1/2';return CR_XP[k]??null};
const MULT_STEPS=[0.5,1,1.5,2,2.5,3,4,5];
function encounterMult(nMon,nPc){let i=nMon<=1?1:nMon===2?2:nMon<=6?3:nMon<=10?4:nMon<=14?5:6;if(nPc<3)i++;else if(nPc>=6)i--;return MULT_STEPS[Math.max(0,Math.min(7,i))]}
function partyThresholds(levels){const t=[0,0,0,0];for(const L of levels){const r=XP_THRESH[Math.max(1,Math.min(20,L))];r.forEach((v,i)=>t[i]+=v)}return t}
function encounterRating(monXps,levels){const xs=monXps.filter(x=>x!=null);if(!xs.length||!levels.length)return null;const base=xs.reduce((a,b)=>a+b,0);const adj=Math.round(base*encounterMult(xs.length,levels.length));const t=partyThresholds(levels);
  const label=adj>=t[3]?'Deadly':adj>=t[2]?'Hard':adj>=t[1]?'Medium':adj>=t[0]?'Easy':'Trivial';return{label,base,adj,t,each:Math.floor(base/levels.length)}}
