"use strict";

// Broader context for guided reading and form preparation. Independent items use new evidence.
const historyCaseBriefs = [
  [
    1,
    "How geography shaped what colonists produced and how mercantilist rules directed Atlantic trade",
    [
      [
        "b",
        "Southern colonies",
        "The Chesapeake's rivers linked plantations to Atlantic buyers. Long growing seasons supported cash crops, while forced labor increasingly sustained plantation production."
      ],
      [
        "c",
        "New England colonies",
        "Look at coast and climate together. Shorter growing seasons made large-scale grain production harder, while fish, timber and harbors supported work tied to the ocean."
      ],
      [
        "d",
        "Mid-Atlantic colonies",
        "Fertile farmland supplied ports such as Philadelphia with grain. Merchants connected inland producers to buyers overseas. Religious and ethnic diversity also helped shape the region."
      ]
    ],
    [
      "New England maritime economy",
      "Mid-Atlantic farms and ports"
    ],
    "Ask one person to explain the origin of a cargo and another to explain who could ship it. Which claim needs the map, and which needs the law?"
  ],
  [
    2,
    "What ship plans and firsthand testimony contribute to an account of the Middle Passage",
    [
      [
        "a",
        "Colonial communities",
        "Puritans helped shape New England. Pennsylvania's Quaker leadership attracted settlers of several faiths and origins, including German-speaking communities. Compare who settled in a colony with how they shaped it."
      ],
      [
        "b",
        "Life after the crossing",
        "African-descended colonial communities grew through forced migration and births. Their members drew on knowledge of agriculture, buildings and foodways, including Lowcountry rice cultivation and cooking traditions."
      ],
      [
        "c",
        "Local government under Salutary Neglect",
        "Britain retained authority, but oversight was often loose. New England town meetings let some residents make local decisions. Elected assemblies such as Virginia's House of Burgesses debated colonial laws. Participation had sharp limits."
      ],
      [
        "d",
        "First Great Awakening",
        "Traveling preachers stirred revivals in several colonies. Shared meetings linked people across communities, while appeals to personal faith challenged some established church leaders."
      ]
    ],
    [
      "Local self-government under Salutary Neglect",
      "The First Great Awakening and religious authority"
    ],
    "Compare a town meeting with a revival meeting. What kind of authority does each involve, and what record would you look for to study it?"
  ],
  [
    3,
    "How protesters moved from demanding policy changes to arguing for independence",
    [
      [
        "a",
        "After the French and Indian War",
        "The Treaty of Paris in 1763 enlarged British claims in North America. War costs and frontier administration gave Parliament reasons to pursue tighter rules and new revenue."
      ],
      [
        "b",
        "What colonists resisted",
        "The Proclamation of 1763 restricted western settlement, the Stamp Act taxed many printed materials, and the Intolerable Acts punished Massachusetts and closed Boston's port."
      ],
      [
        "b",
        "How resistance spread",
        "Liberty groups organized protests and boycotts. Committees of Correspondence circulated news and helped colonies coordinate. Ask whether an action put pressure on merchants, shared information, or did both."
      ]
    ],
    [
      "Boycotts in response to the Stamp Act",
      "Intercolonial coordination after the Intolerable Acts"
    ],
    "Ask the group to place a boycott, an intercolonial letter and a call for separation on a timeline. Which one challenges who should govern?"
  ],
  [
    4,
    "How allies combined naval and land operations at Yorktown",
    [
      [
        "a",
        "A declaration and a war",
        "The Declaration used natural rights and consent to justify separation. Its grievances make a political argument, while Washington's correspondence offers evidence about how the war was fought."
      ],
      [
        "b,d",
        "Battles, geography and foreign aid",
        "Crossing the Delaware helped Washington surprise troops at Trenton. The Hudson corridor mattered at Saratoga. A British surrender there helped persuade France to ally with the Americans, and Franklin and Adams pursued support abroad."
      ],
      [
        "c,e",
        "Who sustained the effort",
        "Valley Forge tested the Continental Army, and von Steuben helped standardize training. Lafayette contributed military leadership. Women supplied and supported armies, while Native nations and Black people made different choices shaped by their own interests and circumstances."
      ],
      [
        "f",
        "The peace treaty",
        "The Treaty of Paris in 1783 secured British recognition of U.S. independence and set the western boundary at the Mississippi River. A battle report and a treaty establish different outcomes."
      ]
    ],
    [
      "Saratoga and French participation",
      "Treaty of Paris recognition and boundaries"
    ],
    "Ask the group to point to a route on the map, then describe what might change if an allied fleet could not control the sea approach."
  ],
  [
    5,
    "How the Articles and the Constitution gave Congress different fiscal powers",
    [
      [
        "a,b",
        "What the Articles could and could not do",
        "Land ordinances helped organize western surveys, education and a route to statehood. Congress depended on state contributions for revenue. Shays' Rebellion added urgency to calls for a stronger national government."
      ],
      [
        "c",
        "Representation at the convention",
        "The Great Compromise tied House representation to population and gave states equal Senate representation. A separate rule counted three fifths of the enslaved population for apportionment and direct taxation, giving slave states more representation without granting enslaved people political rights."
      ],
      [
        "d,e",
        "Ratification and rights",
        "Federalists defended a stronger union with constitutional checks. Anti-Federalists warned about concentrated power and gaps in rights protections. The Bill of Rights addressed concerns such as restrictions on speech and religious practice."
      ]
    ],
    [
      "Great Compromise and representation",
      "Bill of Rights and ratification concerns"
    ],
    "Ask the group who would be responsible for collecting a tax under each system and what records a historian could use to distinguish them."
  ],
  [
    6,
    "How Monroe drew a boundary around European intervention in the Americas",
    [
      [
        "a,b",
        "Precedents and political limits",
        "Washington relied on a cabinet and proclaimed neutrality in the war between Britain and France. Under Adams, the Sedition Act penalized certain criticism of government and became controversial in the election of 1800."
      ],
      [
        "c",
        "Expansion under Jefferson",
        "Negotiators seeking New Orleans were offered a much larger territory. Jefferson accepted the Louisiana Purchase, and the Lewis and Clark expedition explored routes and resources and met with Native nations."
      ],
      [
        "d",
        "Madison and the War of 1812",
        "Impressment, maritime trade disputes and frontier conflict helped lead to war. The peace restored prewar boundaries, while wartime resistance contributed to a stronger sense of national identity."
      ]
    ],
    [
      "Washington's neutrality",
      "Jefferson's Louisiana Purchase"
    ],
    "Ask the group to distinguish a decision to stay neutral, a decision to acquire territory and a warning to a foreign power."
  ],
  [
    7,
    "How Cherokee resistance raised questions about consent and political power",
    [
      [
        "a",
        "Jacksonian political power",
        "Voting expanded for many white men as property restrictions fell, while other groups remained excluded. Jackson rejected South Carolina's claim it could void a federal tariff and backed Indian removal, showing different uses of national power."
      ],
      [
        "b",
        "The American System",
        "Clay supported a protective tariff, a national bank and roads and canals. Think about what each piece was meant to do for trade, credit or domestic manufacturing."
      ],
      [
        "c,d",
        "Reform and opposition to slavery",
        "The Second Great Awakening encouraged some reformers to organize for temperance, schooling and women's rights. Enslaved people resisted slavery. Abolitionists used print, lectures and petitions to bring the issue into national politics."
      ]
    ],
    [
      "Nullification and federal power",
      "Henry Clay's American System"
    ],
    "Ask the group which group gave a signer negotiating power. Then have them name a record that could establish whether that authority existed."
  ],
  [
    8,
    "How replacing a geographical line with popular sovereignty raised the stakes of territorial settlement",
    [
      [
        "a",
        "The earlier boundary",
        "Missouri joined as a slave state and Maine as a free state. Congress generally barred slavery north of 36 degrees 30 minutes in the remaining Louisiana Purchase territory, with the exception of Missouri."
      ],
      [
        "b,c,d",
        "Expansion brought more disputes",
        "Polk backed expansion into Texas and the Pacific Northwest. The Mexican-American War brought new territory. California's growth and bid for admission reopened disputes over the balance of power and slavery in the West."
      ],
      [
        "e",
        "A sequence of escalating conflicts",
        "Distinguish Congress changing territorial rules, the Supreme Court ruling in Dred Scott that Congress lacked power to prohibit slavery in territories, and political shocks such as John Brown's raid and Lincoln's election."
      ]
    ],
    [
      "Territorial expansion and the Compromise of 1850",
      "Dred Scott and congressional power"
    ],
    "Ask the table what both sides could try to influence if a territorial vote determined whether slavery could expand."
  ],
  [
    9,
    "How the Emancipation Proclamation linked military action to emancipation",
    [
      [
        "a",
        "War capacity",
        "The Union's larger population, industrial production and functioning railroads made it easier to replace troops and move or make supplies. Local terrain and shorter transport routes could still matter to the Confederacy."
      ],
      [
        "b",
        "Lincoln's wartime statements",
        "The Gettysburg Address honored wartime sacrifice while looking toward a new birth of freedom. The Second Inaugural named slavery as a cause of the war and called for a just peace. Habeas corpus raised a separate question about detention and the courts."
      ],
      [
        "c,d",
        "Commanders and geographic targets",
        "Grant's campaign at Vicksburg opened Union control of the Mississippi. Lee and Jackson commanded Confederate forces. Sherman took the rail hub at Atlanta, while Jefferson Davis led the Confederate government."
      ]
    ],
    [
      "Vicksburg and control of the Mississippi",
      "Compare the Gettysburg and Second Inaugural Addresses"
    ],
    "Ask the group to separate what Lincoln could declare, whom it covered, and what would affect enforcement on the ground."
  ],
  [
    10,
    "How the Reconstruction amendments changed constitutional rights and what states owed citizens",
    [
      [
        "a,b",
        "Who led Reconstruction",
        "Johnson favored rapid restoration, while congressional lawmakers imposed new conditions and protections. The Freedmen's Bureau provided aid, education support and help with labor contracts to formerly enslaved people and Southern refugees."
      ],
      [
        "d",
        "Resistance on the ground",
        "Black Codes tried to restrict work and movement. The Ku Klux Klan used terror against Black voters and officeholders. Ask what a law required and what people were able to do in practice."
      ],
      [
        "e",
        "Withdrawal and enforcement",
        "A dispute over the 1876 election ended with Hayes taking office. Federal troops withdrew from their remaining posts supporting Southern Republican governments in 1877, weakening federal protection."
      ]
    ],
    [
      "Black Codes and restrictions on freedom",
      "The election of 1876 and withdrawal of troops"
    ],
    "Ask someone to identify the right at stake and someone else to identify the actor who could protect or violate it."
  ],
  [
    11,
    "How firms could grow efficiently and how conduct could restrain competition",
    [
      [
        "a,b",
        "Networks, scale and ownership",
        "Railroads opened national markets and needed steel, coal and oil products. Carnegie gained control of inputs and transport in steel, while Rockefeller expanded oil control through acquisitions and favorable shipping arrangements."
      ],
      [
        "c,d",
        "Infrastructure and immigration",
        "Telegraph lines sped up railroad dispatch. Telephones and electric lights changed how offices and workplaces operated. Ellis Island processed many immigrants from Europe, while Angel Island processed many from Asia under restrictive laws."
      ],
      [
        "e",
        "Union organizing",
        "Workers formed unions to bargain together for wages, hours and conditions. The AFL organized mostly skilled workers in craft unions. Think about how a group can change the balance of power between employer and employee."
      ]
    ],
    [
      "Vertical integration in steel",
      "Collective bargaining tactics"
    ],
    "Ask for one fact about how a firm reduced costs and a different fact that would show it restricted competitors."
  ],
  [
    12,
    "What a railroad map and a treaty can each establish about Plains land",
    [
      [
        "a",
        "Building the railroad",
        "The Union Pacific built west from Omaha and the Central Pacific east from Sacramento. Federal support and immigrant labor mattered. Chinese workers were central to Central Pacific construction; Irish and other immigrant workers helped build the Union Pacific."
      ],
      [
        "b",
        "How the Plains changed",
        "Rail access linked ranchers to markets, while settlement and barbed wire enclosed land. Commercial hunting drastically reduced bison herds. Think about what happened to access to hunting grounds and resources."
      ],
      [
        "c",
        "Different kinds of resistance",
        "Plains nations used diplomacy, treaties and military action. The defeat of Custer's forces at Little Bighorn did not end federal pressure, and the United States later took control of the Black Hills."
      ]
    ],
    [
      "Rail access, settlement and bison loss",
      "Building the railroad and Chinese workers' contributions"
    ],
    "Have someone point to where tracks would go, and someone else read the treaty rule that could apply to that location."
  ],
  [
    13,
    "What a Progressive reform photograph shows and what its caption adds",
    [
      [
        "a",
        "Reform and public evidence",
        "Hine documented child labor, Tarbell investigated Standard Oil, and Sinclair exposed conditions in meatpacking. Reporting drew public attention to abuses and could create support for new rules."
      ],
      [
        "b,c",
        "Different approaches to reform",
        "Addams helped build settlement-house services and suffragists campaigned for voting rights. Plessy upheld state segregation under the separate-but-equal doctrine. The NAACP organized and challenged discrimination."
      ],
      [
        "d",
        "Reform tools",
        "Initiatives and referendums involve voters directly in legislation; recall can remove some elected officials. Other reforms focused on labor standards or conservation."
      ]
    ],
    [
      "Investigative reporting and food safety reform",
      "Plessy and the NAACP"
    ],
    "Ask the table to identify one claim the picture supports and one claim that needs the caption or another record."
  ],
  [
    14,
    "How the Roosevelt Corollary expanded the U.S. role claimed under the Monroe Doctrine",
    [
      [
        "a",
        "Imperialism after the Spanish-American War",
        "The United States took control of Puerto Rico, Guam and the Philippines after the war. Filipinos resisted U.S. rule. Supporters of imperialism emphasized trade and naval positions, while opponents argued for self-government."
      ],
      [
        "b",
        "What the canal changed",
        "U.S. support for Panama's independence helped secure canal rights. A shorter passage between oceans helped both merchants and naval planners. Compare what a travel map can show with what a treaty or policy statement can establish."
      ]
    ],
    [
      "Imperialism and consent in the Philippines",
      "Commercial and strategic value of the Panama Canal"
    ],
    "Ask students to separate a map-based claim about travel from a policy claim about who could intervene."
  ],
  [
    15,
    "How the Zimmermann Telegram and submarine attacks changed the debate over neutrality",
    [
      [
        "b",
        "The war on the home front",
        "Northern wartime jobs and racism and violence in the South helped drive the Great Migration. The Espionage and later Sedition Acts restricted some opposition; Eugene V. Debs was convicted for a speech against the war and conscription."
      ],
      [
        "c",
        "Wilson's peace plan",
        "The Fourteen Points proposed a League of Nations. Supporters expected collective security, while opponents worried about future military commitments and U.S. control of foreign policy. The Senate did not ratify the treaty."
      ]
    ],
    [
      "Fourteen Points and the League of Nations",
      "Wartime jobs and the Great Migration"
    ],
    "Ask which evidence shows what Germany proposed, what made the threat more credible, and which claim would go beyond the document."
  ],
  [
    16,
    "How mass production and national advertising helped create a shared consumer culture",
    [
      [
        "a,b",
        "Politics and rights in the 1920s",
        "The first Red Scare targeted suspected radicals and immigration quotas limited entry based on national origin. The Eighteenth Amendment prohibited producing, selling and transporting intoxicating liquor. The Nineteenth barred denying the vote based on sex."
      ],
      [
        "c,d",
        "From the factory to the buyer",
        "Assembly lines increased output. Installment plans spread payments over time, and advertising reached consumers through networks such as radio. A photo of production tells less about who could afford the product."
      ],
      [
        "e",
        "Jazz and the Harlem Renaissance",
        "Jazz grew in African American communities and spread through records, migration and performances. Black writers such as Langston Hughes reached wider audiences through the Harlem Renaissance."
      ]
    ],
    [
      "Radio networks and shared experiences",
      "Expanded voting rights and restrictive immigration quotas"
    ],
    "Ask which record shows factory output and which would show the size or reach of a national audience."
  ],
  [
    17,
    "How families drew decisions about migration from drought and crop failure",
    [
      [
        "a",
        "Why the economy was vulnerable",
        "Production outran what some consumers could afford, and investors speculated in stocks. The 1929 crash intensified falling confidence and spending. These pressures were broader than any one family's experience."
      ],
      [
        "b",
        "Why dust storms intensified",
        "Plowing removed grasses that helped hold the soil in place. When drought dried the ground, wind could lift exposed topsoil. The two effects worked together."
      ],
      [
        "c",
        "Urban unemployment and housing",
        "People who lost wages often struggled to keep housing. Some made shelters in informal settlements called Hoovervilles. The nickname signaled criticism of Hoover's response."
      ]
    ],
    [
      "Drought, plowing and exposed topsoil",
      "Unemployment, housing loss and Hoovervilles"
    ],
    "Ask the group to distinguish a reason the family left home from an obstacle they faced once they were traveling."
  ],
  [
    18,
    "How New Deal relief, recovery and reform addressed different problems",
    [
      [
        "a",
        "Three jobs for New Deal programs",
        "Relief helped households facing immediate hardship, recovery aimed to restart activity, and reform changed rules or protections for the future. CCC jobs, emergency banking actions and the FDIC illustrate different purposes."
      ],
      [
        "b",
        "The Second New Deal",
        "The Social Security Act created ongoing old-age and unemployment protections. Early exclusions left many agricultural and domestic workers without federal old-age coverage."
      ],
      [
        "c,d",
        "Political pressure and public leadership",
        "Huey Long pressed for redistribution. Some programs faced constitutional challenges, and Roosevelt's plan to enlarge the Supreme Court met opposition. Eleanor Roosevelt traveled, heard directly from communities and promoted projects such as Arthurdale."
      ]
    ],
    [
      "Deposit insurance and confidence in banks",
      "CCC wages as immediate relief"
    ],
    "Give the group one immediate need and one future risk. Ask them to justify which tool addresses each and whether it can serve both."
  ],
  [
    19,
    "How wartime mobilization expanded federal authority and affected people at home",
    [
      [
        "a,b,c",
        "From aid to global war",
        "Lend-Lease sent aid before formal U.S. entry, and Pearl Harbor led to war with Japan. Midway shifted momentum in the Pacific, while the Manhattan Project developed atomic bombs. In Europe, Atlantic supply routes and the D-Day landings sustained the campaign against Germany."
      ],
      [
        "d",
        "Mobilizing people and supplies",
        "Wartime rationing helped reserve scarce goods for priority uses. Factories converted to war production. Women and Black Americans joined the industrial and military effort despite barriers."
      ],
      [
        "e",
        "Two orders with different effects",
        "Executive Order 8802 prohibited certain kinds of discrimination in defense employment. Executive Order 9066 authorized military exclusion zones and led to the forced removal and incarceration of Japanese Americans."
      ]
    ],
    [
      "Rationing and mobilization",
      "Executive Order 8802 and defense employment"
    ],
    "Ask which line grants authority and what later record would show how a particular community experienced its use."
  ],
  [
    20,
    "How a federal court ruling and executive enforcement worked together at Little Rock",
    [
      [
        "a",
        "Cold War foreign policy",
        "The Truman Doctrine provided aid against communist pressure, the Marshall Plan supported European recovery, and the Korean War involved U.S. forces fighting under United Nations command. Each used a different method to pursue containment."
      ],
      [
        "b",
        "Different changes at home",
        "The G.I. Bill supported veterans' education and housing, though access was unequal. Truman ordered equal treatment and opportunity in the armed forces. Brown addressed segregation in public schools. The policies differed in who acted and where they applied."
      ],
      [
        "b,c",
        "Postwar fear, transport and technology",
        "McCarthyism spread accusations and fear. Highways changed travel and settlement. After Sputnik, federal policy supported space technology and greater investment in mathematics and science education."
      ]
    ],
    [
      "Federal enforcement of a desegregation ruling",
      "Military integration versus public school desegregation"
    ],
    "Ask one learner to name the authority that made a ruling, and another to point to the evidence for who enforced it."
  ],
  [
    21,
    "How congressional authority and later decisions could widen a Cold War conflict",
    [
      [
        "a",
        "Compare two Cold War flashpoints",
        "The Bay of Pigs invasion failed to overthrow Castro. The Cuban Missile Crisis involved a confrontation over Soviet missiles. In Vietnam, the Gulf of Tonkin Resolution changed the authority Johnson could cite."
      ],
      [
        "b,c,d",
        "Domestic reform and how it reached audiences",
        "Johnson signed civil rights and voting legislation and expanded social programs. Television brought public events into homes. King argued for nonviolent direct action, while Chávez helped organize farmworker strikes and boycotts."
      ],
      [
        "e",
        "Why 1968 mattered",
        "The scale of the Tet Offensive surprised many Americans. Coverage sharpened doubts about optimistic war claims. Assassinations, protests and the presidential election added to the year's political uncertainty."
      ]
    ],
    [
      "War Powers Resolution and limits on presidents",
      "Tet Offensive and public opinion"
    ],
    "Ask someone to identify the power Congress granted and someone else to describe a later action that would require separate evidence."
  ],
  [
    22,
    "How a diplomatic framework differs from a final agreement",
    [
      [
        "a",
        "Other diplomacy and foreign policy",
        "Nixon visited China in 1972 and issued a joint communiqué; formal diplomatic relations came in 1979 under Carter. Direct U.S. involvement in Vietnam ended in 1973. Carter responded to the Iranian hostage crisis with diplomacy and an unsuccessful rescue mission."
      ],
      [
        "b",
        "Reform and accountability at home",
        "The EPA began coordinating environmental enforcement, and the National Organization for Women pressed for equality. After the Watergate investigation, Nixon resigned. Ford pardoned him, a separate action taken after the transfer of power."
      ]
    ],
    [
      "Opening talks versus formal relations with China",
      "Watergate, resignation and the pardon"
    ],
    "Ask the table what changed when the negotiators signed the framework and what they would still need to see in a final treaty."
  ],
  [
    23,
    "How election records and an inaugural speech provide different evidence about a historical milestone",
    [
      [
        "a",
        "Politics in a changing world",
        "The dissolution of the Soviet Union changed U.S. relations with former Soviet republics. Clinton's impeachment illustrates conflict between branches. The September 11 attacks led George W. Bush to change foreign and security policy."
      ],
      [
        "b",
        "Economic policy",
        "Reagan advocated tax cuts and reduced regulation to encourage private investment. Distinguish a proposed mechanism from an outcome that would need long-term economic evidence."
      ],
      [
        "c",
        "Communication and organizing",
        "Personal computers and the internet changed work and communication. Email and social platforms gave campaigns new ways to reach supporters and collect many small contributions."
      ]
    ],
    [
      "The Soviet Union's dissolution",
      "Digital campaigning and fundraising"
    ],
    "Ask the table what an official vote total establishes and what would require historical context or another source."
  ]
];

window.HISTORY_CASE_BRIEFS = Object.fromEntries(historyCaseBriefs.map(
  ([id, focus, context, practiceTargets, teacherCue]) => [id, {
    focus,
    connections: context.map(([element, label, text]) => ({element, label, text})),
    practiceTargets,
    teacherCue,
  }],
));

