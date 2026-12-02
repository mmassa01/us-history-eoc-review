(() => {
  const item = (stem, choices, answer, why, hints) => ({ stem, choices, answer, why, hints });
  window.HISTORY_CASES.push(
    {
      id: 1,
      title: "Who controls the cargo?",
      question: "How did geography and England's trade rules shape different colonial economies?",
      hook: "A tobacco shipment is waiting at a Virginia dock. A grain shipment is ready in Philadelphia. A fishing boat is unloading in New England. Why did the same empire end up with three very different waterfronts?",
      teach: [
        "Compare each region by asking who settled there, what the land and water made possible, and who did the work. The Chesapeake grew tobacco on riverfront plantations. New England's coastal towns drew income from fishing, shipbuilding, and trade. Mid-Atlantic farmers grew grain, and ports such as Philadelphia and New York connected their farms to wider markets.",
        "Now put the ports on a bigger map. England used mercantilism to direct trade for the empire's benefit. In the Navigation Act, Parliament specified which ships could carry colonial goods and where products such as tobacco could be sent. Geography helps explain which goods a colony produced. The act helps explain who could carry those goods and where they could go."
      ],
      source: {
        title: "Navigation Act (1660)",
        url: "https://www.legislation.gov.uk/aep/Cha2/12/18/enacted/data.html",
        label: "Adapted from the English Parliament's act, sections I and XVIII",
        lines: [
          "Goods entering or leaving English colonies must travel on qualifying English or colonial ships.",
          "The ship's captain and at least three quarters of the crew must be English under the law's rules.",
          "Colonial products such as sugar and tobacco may be shipped only to specified destinations within England's trade system.",
          "Ships and cargo can be seized for violating the restrictions."
        ]
      },
      writing: {
        prompt: "Make a claim about how this law helped England control Atlantic trade. Cite the rule that supports your claim and explain how it would affect a merchant.",
        claim: "England protected its own shipping industry by regulating who could carry colonial goods.",
        evidence: [0, 1, 2],
        reason: "Requiring qualifying ships or limiting where tobacco could go steered cargo through approved merchants and ports, allowing England to capture more of the trade.",
        terms: [["ship", "crew", "destination", "port", "merchant", "tobacco"], ["control", "direct", "steer", "protect", "profit", "benefit", "restrict", "limit"]]
      },
      check: item("Which piece of evidence best explains why a Virginia tobacco merchant could not simply sell and ship to any foreign port?", [
        "The act names which destinations could receive tobacco.",
        "The act names who could serve as a captain.",
        "The act allowed some goods to move in colonial ships.",
        "The act imposed forfeiture for violations."
      ], 0, "The rule on destinations directly limits where tobacco can legally be shipped.", [
        "This rule directly addresses the available destinations.",
        "The captain rule concerns who can carry goods. Find the rule for the port that can receive them.",
        "Permission to use a ship answers who can transport a cargo. Find the separate rule about where it can go.",
        "The penalty tells what happens after a violation. Which rule tells the merchant where to ship?"
      ]),
      practice: [
        item("A port ledger lists cod shipments, timber for shipyards, and imports handled by coastal merchants. Nearby farms are small and the growing season is short. Which explanation best fits the 1600s settlement pattern?", [
          "Southern planters relied on long growing seasons to cultivate tobacco.",
          "New England communities used Atlantic access and local resources to develop maritime industries.",
          "Mid-Atlantic grain farms developed because most merchants abandoned shipping.",
          "The Navigation Acts required every colony to specialize in fishing."
        ], 1, "Fishing, shipyards, and a short growing season point to New England's maritime economy.", [
          "Look for the entry that explains the port's cargo and local conditions together.",
          "That explanation connects the economy to both coastal access and available resources.",
          "The ledger shows an active shipping economy and gives little evidence of grain production.",
          "The clues show environmental advantages. The act did not prescribe one occupation for all colonies."
        ]),
        item("An early Philadelphia merchant buys wheat from inland farms and ships flour out of the colony. Which feature best explains how the region developed this business?", [
          "Rocky farms made grain scarce, so the port mostly exported fish.",
          "A single large plantation supplied the entire region with rice.",
          "Productive farmland and a major port connected grain growers to overseas customers.",
          "British officials kept Mid-Atlantic merchants from participating in overseas trade."
        ], 2, "Fertile farmland supplied grain, while Philadelphia's waterways and ports gave merchants access to buyers beyond the region.", [
          "The clue is production of grain and flour. Compare the region to New England's better-known exports.",
          "The case describes inland wheat farms and a city export network, a different pattern from a rice plantation.",
          "This identifies both the source of the product and a route to market.",
          "The excerpt shows flour being sold overseas. Find the geographic explanation for that trade."
        ])
      ],
      elements: [
        ["a", "Mercantilism treated colonies as suppliers and markets for England. Atlantic trade moved goods, wealth, and enslaved people under unequal legal and economic systems."],
        ["b", "Virginia and other Southern colonies grew cash crops using waterways and a long growing season. Colonists traded and fought with Indigenous peoples such as the Powhatan, and plantation agriculture increasingly relied on enslaved labor."],
        ["c", "Religious communities shaped much of New England's settlement. Shorter growing seasons and strong harbors supported trade, fishing, and shipbuilding. Indigenous alliances and trade coexisted with colonial expansion and warfare."],
        ["d", "Places such as New York and Pennsylvania combined fertile land, ports, religious diversity, and commercial settlement. Early diplomacy with Indigenous nations existed alongside pressure for land as settlement expanded."]
      ],
      media: { url: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd391:g3910:g3910:ar151700/full/1500,/0/default.jpg", title: "Explore the 1757 map of South Carolina and part of Georgia", kind: "document" }
    },
    {
      id: 2,
      title: "Two views of the same voyage",
      question: "What can a firsthand account reveal about colonial Atlantic society that a ship plan leaves out?",
      hook: "A ship plan shows rows of marks measured in inches. Turn to the account of a person held below deck. What can he tell you that the marks never could?",
      teach: [
        "The Middle Passage was the forced ocean crossing that carried enslaved Africans to the Americas. A ship plan records spaces and dimensions. Olaudah Equiano's published narrative describes crowding and violence through the eyes of someone held captive. The two sources answer different questions about the same system.",
        "Colonial society also developed through what people did after they arrived. Africans and their descendants shaped agriculture, architecture, and foodways. European settlers brought varied religious and ethnic traditions. Local assemblies and town meetings built habits of self-government, and revival preaching crossed colonial boundaries during the Great Awakening."
      ],
      source: {
        title: "Olaudah Equiano, The Interesting Narrative, Chapter II (1789)",
        url: "https://www.english.ox.ac.uk/ten-minute-book-club/equiano-the-interesting-narrative",
        label: "Adapted from Equiano's account",
        lines: [
          "When I first reached the coast, I saw the sea and a slave ship waiting offshore.",
          "As the ship filled, the crowded hold grew so hot and foul that captives struggled to breathe and many became sick.",
          "When I refused food because I was sick and frightened, the crew bound and whipped me.",
          "When we reached Barbados, merchants came on board to examine those they intended to buy."
        ]
      },
      writing: {
        prompt: "What can Equiano's account teach a historian about conditions or control on the crossing? Cite a line from the narrative and explain what it tells you about the system.",
        claim: "The Middle Passage subjected captives to dangerous conditions and force.",
        evidence: [1, 2],
        reason: "The crowded hold spread sickness, and the crew's response to a captive refusing food shows that the people on board had little control over their own bodies or movement.",
        terms: [["captiv", "enslav", "people", "prison"], ["sick", "breath", "crowd", "whip", "force", "control", "bound"]]
      },
      check: item("Which comparison between Equiano's account and a ship plan is most useful to a historian?", [
        "Both documents measure the exact population of each English colony.",
        "The account makes the ship plan unnecessary because testimony settles every factual question.",
        "The plan shows the physical arrangement, while the account describes how people experienced captivity.",
        "The ship plan proves that every Atlantic crossing had identical conditions."
      ], 2, "The two source types offer different evidence. Reading them together connects the built space to lived experience.", [
        "Neither source is a census. Ask what each document can directly show.",
        "A personal account cannot supply every measurement. Pair its perspective with the plan.",
        "One source shows design. The other records how conditions and force affected a person.",
        "A plan of one ship cannot establish that every ship followed the same design or conditions."
      ]),
      practice: [
        item("A Massachusetts town record lists residents voting on local spending. A Virginia record describes elected burgesses debating local laws. What do these records show together?", [
          "Parliament made each local decision directly.",
          "Different colonies developed local forms of representative or participatory government.",
          "All adults in both colonies had equal voting rights.",
          "Both colonies used identical institutions to make decisions."
        ], 1, "Town meetings and elected assemblies were different ways some colonists participated in local government.", [
          "Look at who is shown making decisions in each record.",
          "The cases show different institutions carrying out similar local responsibilities.",
          "Participation by residents or elected officials does not establish universal suffrage.",
          "Town meetings and a legislature are distinct institutions. Look for the shared practice."
        ]),
        item("A preacher visits towns across several colonies and attracts listeners from different churches, while some established ministers object to the revivals. Which change is best supported?", [
          "The revivals ended all religious disagreement.",
          "The revivals gave the governor control of every church.",
          "The revivals prevented ideas from moving across colonial borders.",
          "The revivals encouraged connections across colonies and challenged established religious authority."
        ], 3, "Travel linked audiences across colonies, while disagreements with established ministers reveal a challenge to traditional authority.", [
          "The ministers' objections show that disagreement persisted.",
          "The evidence concerns preachers and ministers. It gives no new legal power to a governor.",
          "Follow the travelling preacher to see how ideas crossed local borders.",
          "This explains both the wider networks and the resistance described in the source."
        ])
      ],
      elements: [
        ["a", "English Puritans shaped New England. Pennsylvania's Quakers attracted settlers of multiple faiths and origins, including German-speaking communities that contributed skills, trade, and religious diversity."],
        ["b", "The Middle Passage was forced transportation. People of African descent grew in number through forced migration and births and shaped colonial agriculture, foodways, and building traditions, including in the Lowcountry."],
        ["c", "During Salutary Neglect, British oversight and trade enforcement were often loose. Colonial town meetings and elected assemblies, such as Virginia's House of Burgesses, developed local governing habits despite limits on participation."],
        ["d", "The First Great Awakening brought itinerant ministers and religious revivals to multiple colonies. Shared meetings created connections while challenging established leaders and churches."]
      ],
      media: { url: "https://tile.loc.gov/storage-services/service/pnp/cph/3a40000/3a44000/3a44200/3a44236v.jpg", title: "Examine the Brookes ship plan", kind: "document" }
    },
    {
      id: 3,
      title: "When a protest became a break",
      question: "How did colonists move from protesting British policies to demanding independence?",
      hook: "Picture an argument at a print shop. One customer wants Parliament to repeal a tax. Another wants the colonies to leave the empire altogether. How did the debate travel that far?",
      teach: [
        "After the French and Indian War, Britain gained territory and faced war costs. The Crown limited western settlement in 1763, and Parliament's Stamp Act imposed duties on printed materials. Protesters used boycotts, public pressure, and networks between colonies to respond. Parliament's punishment of Massachusetts in 1774 drew more colonies into collective resistance.",
        "A tax protest asks the government to change a law. In Common Sense, Thomas Paine asks readers to change who governs them. When you read the passage, separate his support for trade with Europe from his rejection of British political control. That distinction explains why his argument went beyond another request to Parliament."
      ],
      source: {
        title: "Thomas Paine, Common Sense (1776)",
        url: "https://www.loc.gov/exhibits/america-reads/1750-to-1899.html",
        label: "Adapted from Paine's argument on American affairs",
        lines: [
          "Trade can connect America to countries across Europe.",
          "British rule draws America into conflicts that arise from Britain's ties with other European powers.",
          "An island governing a much larger continent reverses the usual order of things.",
          "America should separate from Britain and take charge of its own affairs."
        ]
      },
      writing: {
        prompt: "Explain how Paine's argument changed the terms of the colonial debate. Cite a line and connect it to independence.",
        claim: "Paine argued for ending British rule, going beyond earlier demands for a repeal of specific laws.",
        evidence: [1, 2, 3],
        reason: "Paine treated the political connection to Britain as the underlying problem. Separation would give the colonies the power to make their own decisions instead of seeking permission from Parliament.",
        terms: [["independ", "separat", "self-govern", "self govern"], ["brit", "king", "parliament", "empire", "repeal", "tax"]]
      },
      check: item("Which change in colonial thinking is clearest in the passage?", [
        "From demanding the return of French territory to accepting the Treaty of Paris.",
        "From protesting particular laws to rejecting Britain's authority to rule the colonies.",
        "From buying goods in Europe to ending all overseas trade.",
        "From coordinating colonial protests to accepting permanent parliamentary control."
      ], 1, "Paine asks for political separation and self-government. That goes further than trying to change a British law.", [
        "The passage concerns who should govern America rather than French territorial claims.",
        "This identifies the shift from changing policy to changing political authority.",
        "Paine distinguishes trade relationships from political rule. He does not argue for an end to overseas commerce.",
        "The final line proposes separation from Britain. Read that alongside the argument about the island and continent."
      ]),
      practice: [
        item("A 1765 newspaper announces that merchants will refuse to import British goods until the duties on newspapers and legal papers are removed. What was the strategy?", [
          "Use an economic boycott to pressure Parliament to repeal the Stamp Act.",
          "Support the Proclamation of 1763 by limiting travel west.",
          "Ask France to reopen the French and Indian War.",
          "Seek immediate independence through a treaty with Parliament."
        ], 0, "Organized nonimportation targeted British trade to build pressure against the Stamp Act.", [
          "The means is a trade boycott. The stated goal is a change to the duties.",
          "The restriction concerns purchased goods and printed material, rather than western travel.",
          "Britain's earlier conflict with France is background. The newspaper proposes a commercial tactic.",
          "The merchants named repeal as the goal and put a condition on resuming imports."
        ]),
        item("After Parliament shut Boston's port, colonists in another colony gathered supplies for Boston and exchanged news through correspondence networks. Which effect is best supported?", [
          "Boston's response remained isolated within Massachusetts.",
          "The committees enforced British taxes across the colonies.",
          "A punishment directed at one colony helped encourage organized resistance across multiple colonies.",
          "Coastal trade ended throughout the British Atlantic."
        ], 2, "Supplying Boston and sharing information turned a local crisis into a broader colonial issue.", [
          "The action by another colony shows involvement beyond Massachusetts.",
          "Sharing news and providing supplies helped Massachusetts respond to punishment. It did not collect taxes.",
          "The two actions show practical support and coordination across colonies.",
          "The prompt describes one closed port. It gives no evidence that all Atlantic shipping stopped."
        ])
      ],
      elements: [
        ["a", "The 1763 Treaty of Paris ended the French and Indian War and expanded Britain's holdings. War costs and frontier management led Britain to tighten its policies toward the colonies."],
        ["b", "The Proclamation of 1763 restricted settlement west of the Appalachian boundary. The Stamp Act taxed printed materials, and the Intolerable Acts punished Massachusetts. The Sons and Daughters of Liberty used organizing and boycotts, while Committees of Correspondence spread information and coordinated action."],
        ["c", "Common Sense made a direct case for separation and republican government, widening the debate from resistance to British policies to independence."]
      ],
      media: { url: "https://tile.loc.gov/image-services/iiif/service:gmd:gmd3:g3300:g3300:np000009/full/1500,/0/default.jpg", title: "Explore a British map from the opening of the French and Indian War", kind: "document" }
    },
    {
      id: 4,
      title: "The trap at Yorktown",
      question: "Why did the French alliance and the geography of Yorktown matter together?",
      hook: "A British general holds a town on a river. His army can stay behind its defenses as long as ships can get through. Then a French fleet reaches the Chesapeake.",
      teach: [
        "At Yorktown in 1781, the British army faced troops led by Washington and the French general Rochambeau on land. Admiral de Grasse's fleet prevented British naval relief from reaching Cornwallis. A siege surrounds a position and cuts it off. Here the geography made both land and water important.",
        "Read Washington's letter as a record of his plan while troops were still moving. He describes a combined operation and mentions where the French fleet is expected. Use that detail to explain why the alliance mattered on the battlefield. France also provided money, weapons, and earlier aid. The 1783 peace treaty formally recognized U.S. independence after the major fighting ended."
      ],
      source: {
        title: "George Washington, letter from Williamsburg (September 28, 1781)",
        url: "https://tile.loc.gov/storage-services/service/mss/mgw/mgw3b/014/014.pdf",
        label: "Adapted from Washington's account of his army's change of plans",
        lines: [
          "Our earlier plan contemplated an attack on New York.",
          "Our campaign plan changed and our troops advanced to Virginia.",
          "We moved to begin a combined operation against Lord Cornwallis with the French fleet expected in the Chesapeake."
        ]
      },
      writing: {
        prompt: "Explain how allied planning and geography made the Yorktown operation possible. Cite evidence from Washington's letter and explain what the French fleet could do.",
        claim: "Washington's allies made Yorktown a strong target because they could threaten Cornwallis from both land and water.",
        evidence: [2],
        reason: "With land troops approaching, French ships in the Chesapeake could prevent British relief or evacuation by water, leaving Cornwallis with fewer options.",
        terms: [["french", "all", "fleet"], ["chesapeake", "water", "sea", "relief", "block", "escape", "evacuat"]]
      },
      check: item("How does Washington's letter explain the strategic value of the French alliance at Yorktown?", [
        "Its fleet helped block an escape or supply route while land troops advanced.",
        "Its diplomats drew the boundaries in the 1783 peace treaty.",
        "Its army replaced every American unit in Virginia.",
        "Its fleet followed through on the planned attack on New York."
      ], 0, "The French fleet's arrival in the Chesapeake made coordinated land and naval action possible.", [
        "This inference links the fleet's location to what land forces could accomplish.",
        "Peace negotiations came later. The letter describes an immediate military operation.",
        "A combined operation involved allies cooperating, including Washington's troops.",
        "Washington identifies New York as an earlier idea and describes a different destination for this operation."
      ]),
      practice: [
        item("Reports from 1777 describe a British army marching south along the Hudson corridor while American forces cut off approaches near Saratoga. The British army surrenders. Which consequence best connects this outcome to diplomacy?", [
          "The defeat persuaded Britain to sign the final peace treaty that year.",
          "The victory helped persuade France that an alliance with the Americans could succeed.",
          "The victory caused the United States to withdraw from negotiations with France.",
          "The battle led France to join Britain and seize New York."
        ], 1, "Victory at Saratoga gave France a reason to believe the Americans could win and strengthened the case for an alliance.", [
          "Formal peace came in 1783. Which diplomatic development followed Saratoga sooner?",
          "The battlefield victory strengthened the Americans' credibility as an ally.",
          "A stronger bargaining position encouraged, rather than ended, negotiations.",
          "Check which country benefited from the British defeat and ultimately gained French support."
        ]),
        item("A diplomat explains that a final agreement recognizes the United States as independent and sets its western boundary at the Mississippi River. What is this agreement's historical significance?", [
          "It ended the French and Indian War in 1763.",
          "It gave George Washington command of the Continental Army.",
          "It formally ended the American Revolution and defined the new nation's boundaries.",
          "It announced the decision to seek independence before the fighting ended."
        ], 2, "The 1783 Treaty of Paris recorded Britain's recognition of independence and set boundaries for the new nation.", [
          "Both events are associated with treaties signed in Paris. The key clue here is formal recognition of the United States.",
          "The army was organized earlier. This document settles a war.",
          "Recognition of independence and the Mississippi boundary identify the 1783 peace treaty.",
          "The Declaration announced independence. This agreement recognizes it internationally at the end of the war."
        ])
      ],
      elements: [
        ["a", "Jefferson drafted the Declaration for the Committee of Five. Natural rights and consent support its argument, grievances describe alleged abuses, and the conclusion declares independence."],
        ["b", "Saratoga encouraged France to enter an alliance. Franklin helped obtain French support and Adams pursued Dutch recognition and financing. Troops, supplies, money, and naval power strengthened the American war effort."],
        ["c", "Washington kept the army together at Valley Forge. Baron von Steuben helped standardize training and discipline, and Lafayette contributed as a leader and a link to France."],
        ["d", "At Trenton, crossing the Delaware enabled surprise. At Saratoga, terrain and river corridors shaped British movements. At Yorktown, land forces and French naval control of the Chesapeake trapped Cornwallis."],
        ["e", "Women supported households, supplied armies, gathered intelligence, and sometimes served directly. Native nations made distinct choices to defend their interests. Free and enslaved Black people sought security, freedom, or opportunity on both sides."],
        ["f", "The Treaty of Paris of 1783 ended the war, secured British recognition of independence, and established U.S. boundaries extending west to the Mississippi River."]
      ],
      media: { url: "https://www.battlefields.org/learn/maps/siege-yorktown-animated-map", title: "Watch the American Battlefield Trust's animated Yorktown map", kind: "video" }
    },
    {
      id: 5,
      title: "Who pays the nation's bills?",
      question: "Why did replacing the Articles of Confederation change how the national government could act?",
      hook: "The country owes money after the Revolution. Congress can ask a state to raise its share. What happens when the state cannot pay promptly, or refuses?",
      teach: [
        "Think of one bill shared by 13 states. Under the Articles, Congress could request money, but state legislatures raised their shares. That made reliable national revenue difficult. The Articles did support domestic policy, including organizing western territories. Debt, interstate disputes, and the crisis over Shays' Rebellion strengthened calls for change.",
        "Read the verbs in each plan. The Articles assign the taxing work to state legislatures. The Constitution authorizes Congress to lay and collect federal taxes. That increases national power, and it also specifies who can exercise it. Arguments about limits on that power continued through ratification and led to the Bill of Rights."
      ],
      source: {
        title: "Articles of Confederation (1777) and U.S. Constitution (1787)",
        url: "https://www.archives.gov/founding-docs/constitution-transcript",
        label: "Adapted comparison of Articles VIII and IX and U.S. Constitution Article I",
        lines: [
          "Under the Articles, a common treasury pays expenses for defense and general welfare.",
          "Under the Articles, state legislatures levy the taxes needed for each state's assigned share.",
          "Under the Constitution, Congress may levy and collect taxes to pay debts and provide for the common defense and general welfare.",
          "Under the Constitution, Congress consists of a Senate and a House of Representatives."
        ]
      },
      writing: {
        prompt: "Explain how the Constitution addressed a financial weakness of the Articles. Cite a line and explain why the change mattered.",
        claim: "The Constitution changed how Congress could obtain revenue to pay national expenses.",
        evidence: [1, 2],
        reason: "Instead of depending on the states to raise their assigned shares, Congress could collect taxes itself and use the money to meet national obligations.",
        terms: [["congress", "national", "federal"], ["tax", "revenue", "treasury", "fund", "debt", "money"]]
      },
      check: item("Which comparison best explains how the new plan addressed a financial weakness?", [
        "The Articles created two houses of Congress. The Constitution abolished one.",
        "The Articles gave Congress tax power. The Constitution assigned all taxing work to the states.",
        "The Articles relied on state legislatures to raise each state's share. The Constitution authorized Congress to collect taxes.",
        "The Articles required national bills. The Constitution eliminated the need for public revenue."
      ], 2, "The key difference is the institution legally responsible for levying and collecting revenue.", [
        "Read the line about the Senate and House carefully. It describes the Constitution.",
        "These roles are reversed in the passage. Match the tax authority to the right plan.",
        "This identifies the shift in taxing authority and explains why the national government could raise funds more reliably.",
        "Both systems recognized common expenses. They differed in how funds would be raised."
      ]),
      practice: [
        item("At the convention, a large state's delegates want both houses based on population. A small state's delegates want each state to have the same vote. Which design addresses both demands?", [
          "Equal representation in the Senate and population-based representation in the House.",
          "Population-based representation in both chambers.",
          "Equal representation in both chambers.",
          "Members of both chambers appointed by the president."
        ], 0, "The Great Compromise paired equal state representation in the Senate with population-based apportionment in the House.", [
          "The two chambers each meet a different concern about representation.",
          "That meets the large state's objective without addressing the small state's request.",
          "That meets the small state's objective without addressing the large state's request.",
          "The conflict is about how seats are distributed among states, rather than presidential appointments."
        ]),
        item("A ratification convention asks for an explicit safeguard against the new national government suppressing public criticism. Which response most directly addresses the request?", [
          "Give each state two senators regardless of its population.",
          "Authorize Congress to collect taxes for common expenses.",
          "Add a rights amendment protecting freedom of speech and of the press.",
          "Create procedures for territories to become states."
        ], 2, "The speech and press protections in the First Amendment answer a concern about restricting criticism of government.", [
          "Senate representation affects voting power among states. The concern is about protecting individual expression.",
          "Taxing authority addresses finances. Find a provision that limits censorship.",
          "An explicit protection for speech and press directly responds to this objection.",
          "Admission procedures address geographic growth and representation, not restrictions on criticism."
        ])
      ],
      elements: [
        ["a", "Under the Articles, the Land Ordinance of 1785 organized land surveys and set aside land for schools. The Northwest Ordinance of 1787 provided a path to statehood, encouraged education, and prohibited slavery in the Northwest Territory."],
        ["b", "Congress had no independent power to levy federal taxes or regulate interstate commerce under the Articles. Shays' Rebellion, driven by debt and taxes in Massachusetts, strengthened calls for a more effective national government."],
        ["c", "The Great Compromise paired a population-based House with a Senate of equal state representation. Separated powers and defined authority limited government. Counting three fifths of the enslaved population for apportionment and direct taxation increased slave states' representation without granting enslaved people political rights."],
        ["d", "Federalists, including Hamilton and Madison, argued in The Federalist Papers that a stronger union and constitutional checks could work together. Anti-Federalists warned that centralized power and the absence of explicit rights protections threatened liberty."],
        ["e", "The Bill of Rights, ratified in 1791, addressed fears about national power through protections such as speech, religious freedom, and legal safeguards."]
      ],
      media: { url: "https://www.archives.gov/milestone-documents/articles-of-confederation", title: "Read the Articles of Confederation in the National Archives", kind: "document" }
    },
    {
      id: 6,
      title: "A warning across the Atlantic",
      question: "How did early presidents respond when European powers threatened U.S. interests?",
      hook: "Several Latin American nations win their independence. European powers might try to reassert control. In 1823, President James Monroe uses his annual message to say where the United States draws a line.",
      teach: [
        "The first five presidents faced different versions of the same question: how could a young nation protect its independence and exercise its new power? Washington set precedents and pursued neutrality in European wars. Adams faced a domestic fight over criticism of his administration. Jefferson expanded U.S. territory, and Madison led the country through the War of 1812.",
        "In Monroe's message, locate what he says about existing colonies, then find what he says about future colonization. His policy warned European governments against additional colonization and intervention in the Americas. It distinguished those concerns from U.S. involvement in European affairs."
      ],
      source: {
        title: "James Monroe, annual message to Congress (1823)",
        url: "https://www.archives.gov/milestone-documents/monroe-doctrine",
        label: "Adapted from the passage known as the Monroe Doctrine",
        lines: [
          "The Americas should be closed to future colonization by European powers.",
          "The United States has stayed out of wars between European powers over their own affairs.",
          "The United States will leave existing European colonies and dependencies alone.",
          "European intervention against independent governments in the Americas would be seen as unfriendly to the United States."
        ]
      },
      writing: {
        prompt: "Make a claim about the limits Monroe sought to place on European involvement in the Americas. Cite a line and explain what European powers were being warned against.",
        claim: "Monroe warned European powers against new colonization or intervention in the Americas.",
        evidence: [0, 3],
        reason: "The policy singled out future European control or interference because the United States viewed developments in the Americas as a concern for its own peace and security.",
        terms: [["europe", "spain", "foreign"], ["coloniz", "colonis", "interf", "interven", "independen", "control"]]
      },
      check: item("Which European action would Monroe's message most clearly oppose?", [
        "Maintaining a colony already under European control.",
        "Settling a disagreement among European powers within Europe.",
        "Keeping diplomatic relations open with the United States.",
        "Taking control of a newly independent country in the Americas."
      ], 3, "Monroe objected to new European intervention against independent governments in the Western Hemisphere.", [
        "Check the line distinguishing existing colonies from new intervention.",
        "Monroe discusses those disputes separately from policy toward the Americas.",
        "The warning is about extending political control, rather than diplomacy by itself.",
        "The source describes intervention against independent American nations as an unfriendly act."
      ]),
      practice: [
        item("In the 1790s, Britain and France go to war. Advisers disagree about which side the United States should support. Washington issues a proclamation asking Americans to avoid taking part in hostilities. What does this decision show?", [
          "Washington committed the United States to French military operations.",
          "Washington established an early policy of neutrality in a major European conflict.",
          "Washington declared that Europeans must give up every existing colony in the Americas.",
          "Washington used the Sedition Act to prevent all discussion of foreign affairs."
        ], 1, "Urging Americans to stay out of the fighting was a decision to remain neutral.", [
          "The proclamation applies to involvement on either side. That differs from an alliance.",
          "This connects Washington's decision to the policy of remaining outside the war.",
          "Distinguish a response to a current European war from Monroe's later warning about future colonization.",
          "The evidence concerns foreign hostilities. The Sedition Act was adopted under Adams."
        ]),
        item("In 1803, negotiators are authorized to seek access to New Orleans but are offered a much larger territory. The president backs the purchase, and an expedition is sent to explore the territory. Which conclusion is best supported?", [
          "The War of 1812 gave the United States control of the Mississippi River.",
          "Adams used a law about political criticism to gain western land.",
          "Jefferson used diplomacy and exploration to extend federal influence across the Louisiana Territory.",
          "Monroe used his annual message to buy coastal territory from Spain."
        ], 2, "The purchase expanded U.S. territory, and the expedition explored its geography and routes.", [
          "The date and the purchase point to a different event from the War of 1812.",
          "The clue is a purchase and expedition. Look for the president associated with both.",
          "The answer links the diplomatic acquisition to the expedition that followed.",
          "Monroe's message came two decades later. France sold the Louisiana Territory."
        ])
      ],
      elements: [
        ["a", "Washington created enduring precedents by consulting a cabinet, proclaiming neutrality in the war between Britain and France, and stepping down after two terms."],
        ["b", "The Sedition Act criminalized certain criticism of the government. Controversy over the law and Federalist policies helped Jefferson defeat Adams in the election of 1800."],
        ["c", "Jefferson chose to complete the Louisiana Purchase from France despite constitutional doubts. Lewis and Clark led an expedition to explore routes, resources, and relations with Native nations."],
        ["d", "During Madison's presidency, disputes over trade, British impressment of sailors, and frontier conflict contributed to the War of 1812. Wartime resistance helped strengthen national identity despite the treaty restoring prewar boundaries."],
        ["e", "Monroe's doctrine opposed new European colonization and intervention in the Americas while distinguishing existing colonies and purely European conflicts."]
      ],
      media: { url: "https://visit.archives.gov/whats-on/explore-exhibits/200th-anniversary-monroe-document", title: "Inspect the original Monroe Doctrine manuscript", kind: "document" }
    },
    {
      id: 7,
      title: "Whose consent counts?",
      question: "What does Cherokee resistance to removal reveal about political power in the Jackson era?",
      hook: "A treaty reaches Washington saying Cherokee land will be ceded. Cherokee leaders send their own document to Congress. The question they raise is simple: who had authority to sign?",
      teach: [
        "As voting expanded for many white men, other groups remained excluded from political power. The United States passed the Indian Removal Act in 1830, and a small Cherokee faction signed the Treaty of New Echota in 1835. Principal Chief John Ross and other Cherokee leaders challenged both the treaty's authority and its consequences.",
        "Notice the difference between signing and consent. The protest asks whether the signers represented the Cherokee Nation. Its argument is about sovereignty, the power of a nation to govern its own affairs. It also shows a specific strategy of resistance: using petitions and delegation to contest a federal policy."
      ],
      source: {
        title: "Cherokee delegation, Memorial and Protest (1836)",
        url: "https://dlg.usg.edu/record/dlg_zlna_pam017",
        label: "Adapted from the protest accompanying Principal Chief John Ross's letter",
        lines: [
          "The delegation addresses the Senate and House of Representatives of the United States.",
          "The Treaty of New Echota was made by individuals without authority to represent the Cherokee Nation.",
          "The agreement was made against the wishes of the great body of the Cherokee people.",
          "The delegation protests the agreement and appeals to the United States to recognize the objection."
        ]
      },
      writing: {
        prompt: "Explain why the Cherokee delegation challenged the treaty's legitimacy. Cite a line and show what it reveals about Cherokee sovereignty.",
        claim: "The delegation argued the Treaty of New Echota lacked legitimate Cherokee consent.",
        evidence: [1, 2],
        reason: "If the signers were unauthorized and most Cherokee people opposed the agreement, their signatures could not speak for the Cherokee Nation as a sovereign political community.",
        terms: [["treaty", "agreement", "signer"], ["consent", "authoriz", "authoris", "represent", "sovereig", "wishes", "legitim"]]
      },
      check: item("Which argument is most clearly supported by the Cherokee delegation's protest?", [
        "A majority vote in Congress demonstrated Cherokee consent.",
        "Sovereignty meant the United States could select anyone to speak for the Cherokee people.",
        "The treaty's signers had no authority to speak for the Cherokee Nation.",
        "Because the delegation petitioned Congress, it supported immediate removal."
      ], 2, "The protest distinguishes the people who signed from the nation they claimed to represent.", [
        "A U.S. congressional vote concerns U.S. institutions. What does the protest say about Cherokee consent?",
        "Sovereignty concerns the Cherokee Nation's authority over representation. Read the second line.",
        "That is the protest's basis for challenging whether the agreement binds the nation.",
        "Petitioning is the means of protest. The stated purpose was to challenge the treaty."
      ]),
      practice: [
        item("In 1832, a South Carolina ordinance declares a federal tariff invalid within the state. Jackson rejects the claim and backs legislation allowing federal enforcement. What disagreement is at the center?", [
          "Whether a state can set aside a federal law within its own borders.",
          "Whether the president can buy western territory without France's approval.",
          "Whether the Senate must reserve seats for Native nations.",
          "Whether Congress can require temperance societies to close."
        ], 0, "The Nullification Crisis raised the conflict between state claims of a veto and federal authority.", [
          "This directly addresses what the ordinance tried to do and what Jackson rejected.",
          "The dispute concerns the effect of a law within South Carolina, rather than acquiring land.",
          "Representation is a different issue from whether the tariff applies.",
          "There is no evidence about reform associations. Focus on the state ordinance and the federal tariff."
        ]),
        item("A supporter proposes a tariff to protect domestic industry, a national bank to support stable credit, and roads and canals to move regional goods. What is the common purpose of the proposals?", [
          "Prevent western farmers from selling goods in eastern markets.",
          "Connect regional economies and support domestic economic growth.",
          "Shift manufacturing abroad by eliminating protection for domestic industry.",
          "End federal involvement in the economy."
        ], 1, "Henry Clay's American System linked credit, protection, and transportation to regional trade and domestic development.", [
          "Better transportation could connect farmers with more customers. Follow the likely effect of roads and canals.",
          "The proposals address production, money, and movement as parts of one economy.",
          "The proposal specifically describes a protective tariff. Consider what it protects.",
          "A tariff, bank, and internal improvements involve national economic policy."
        ])
      ],
      elements: [
        ["a", "As many states dropped property requirements, more white men could vote. Jackson rejected South Carolina's claim that it could nullify federal tariffs. His administration also promoted the Indian Removal Act, which led to forced migration including the Trail of Tears."],
        ["b", "Henry Clay's American System proposed protective tariffs, a national bank, and internal improvements. Factories, cotton production, western farms, and canals tied the regions together through trade and dependence on different kinds of labor."],
        ["c", "The Second Great Awakening inspired organized reform. Activists pursued temperance, wider access to public education, and women's rights, including the right to vote."],
        ["d", "Enslaved people resisted, including through uprisings such as Nat Turner's revolt. Abolitionists used newspapers, lectures, and petitions. Slaveholders' repression and the abolition campaign made slavery more contentious in national politics."]
      ],
      media: { url: "https://www.archives.gov/milestone-documents/jacksons-message-to-congress-on-indian-removal", title: "Compare President Jackson's message on Indian Removal", kind: "document" }
    },
    {
      id: 8,
      title: "When Congress erased the line",
      question: "How did expansion and the Kansas-Nebraska Act intensify the conflict over slavery?",
      hook: "A line on a map seems to settle where slavery can spread. Then Congress changes the rule and people on both sides rush to Kansas. What changed on paper, and why did it matter on the ground?",
      teach: [
        "As the United States added territory, each new area raised questions about slavery and political power. The Missouri Compromise drew a boundary for most of the Louisiana Purchase. The war with Mexico then brought in new territory, and the Compromise of 1850 responded to California's application for statehood and to disputes over slavery in lands gained from Mexico.",
        "The Kansas-Nebraska Act replaced the older boundary restriction with popular sovereignty, the idea that settlers would decide whether slavery would be legal there. The wording sounds like a way to move a debate out of Congress. In Kansas, it gave supporters and opponents of slavery a reason to organize for control and led to violence."
      ],
      source: {
        title: "Kansas-Nebraska Act, section 14 (1854)",
        url: "https://www.archives.gov/milestone-documents/kansas-nebraska-act",
        label: "Adapted from the act's repeal and decision clauses",
        lines: [
          "Federal laws and the Constitution generally apply in the territory.",
          "The Missouri Compromise provision restricting slavery in territory is declared inoperative and void.",
          "The act leaves people in the territory free to decide their domestic institutions, subject to the Constitution.",
          "The act creates a territorial government and provides for qualified voters to elect a congressional delegate."
        ]
      },
      writing: {
        prompt: "Explain how the act changed the method for deciding whether slavery could expand. Cite a line and explain why the change could sharpen the conflict.",
        claim: "The Kansas-Nebraska Act reopened a struggle over slavery in a territory where Congress had previously barred it.",
        evidence: [1, 2],
        reason: "Once the boundary restriction was removed, settlers could compete over the outcome. That created incentives for proslavery and antislavery groups to organize and fight over Kansas.",
        terms: [["slav", "proslav", "antislav"], ["compromise", "line", "boundary", "settler", "popular sovereignty", "territor"]]
      },
      check: item("Which explanation correctly links the source's policy change to violence in Kansas?", [
        "Maintaining the Missouri Compromise gave neither side a reason to contest the decision.",
        "Leaving the slavery decision to settlers gave rival groups a reason to compete for control of Kansas.",
        "Congressional admission of Kansas as a slave state immediately ended the dispute.",
        "A new foreign treaty forced settlers on both sides to move out of Kansas."
      ], 1, "Local control over the decision drew organized groups into the territory, escalating an existing sectional conflict.", [
        "The source says the old compromise restriction ceased to operate. Trace what replaced it.",
        "This connects the new rule to the competing groups' incentive to influence the outcome.",
        "The act organized a territory and did not settle the slavery question through immediate slave-state admission.",
        "The cited clauses are laws about territorial policy rather than a foreign treaty."
      ]),
      practice: [
        item("In 1850, Congress considers a rapidly growing California's request for admission as a free state. Other proposals concern slavery in Utah and New Mexico and a stronger law for returning people who escaped slavery. What best explains why the policy issues were negotiated together?", [
          "They were necessary to make Texas a colony of Mexico again.",
          "The Mexican War gave Congress no new questions about slavery.",
          "They were unrelated local laws with no effect on national politics.",
          "Territorial gains and new statehood raised questions about slavery and the balance of political power."
        ], 3, "The compromise addressed disputes over slavery in the context of new territory and a new free state.", [
          "The problem concerns U.S. land and statehood after the war, rather than restoring Mexican rule.",
          "The status of slavery in lands gained from Mexico was part of the debate.",
          "Admission and slavery affected representation and sectional interests. Consider which concerns reached Congress.",
          "This explanation connects the territorial gains, state admission, and competing interests."
        ]),
        item("In 1857, the Supreme Court holds that Congress lacks authority to prohibit slavery in federal territories. Which consequence follows most directly from that reasoning?", [
          "It strengthened confidence that Congress could preserve restrictions on slavery through a territorial boundary.",
          "It undermined congressional compromises that had tried to restrict slavery in parts of the federal territory.",
          "It automatically admitted California as a slave state.",
          "It made the United States abandon the Oregon boundary settlement."
        ], 1, "Dred Scott challenged the constitutionality of congressional restrictions on slavery in the territories and intensified the sectional dispute.", [
          "The ruling removed the claimed authority. Reconsider its effect on a restriction Congress had created.",
          "This links the court's reasoning to the legal basis of earlier territorial compromises.",
          "California was already a state. The ruling described here concerns federal territories.",
          "Oregon's international boundary is a different question from Congress's authority in a territory."
        ])
      ],
      elements: [
        ["a", "The Missouri Compromise admitted Missouri as a slave state and Maine as a free state, and prohibited slavery north of 36 degrees 30 minutes in the remaining Louisiana Purchase territory, except Missouri."],
        ["b", "Polk backed expansion under Manifest Destiny. Texas entered the Union after annexation in 1845, and the United States and Britain settled their Oregon boundary dispute in 1846."],
        ["c", "The Mexican-American War led to the acquisition of territory in the Southwest and California. Debate over whether slavery could spread to that territory deepened the sectional divide."],
        ["d", "California's rapid growth and free-state application helped bring about the Compromise of 1850. It also organized Utah and New Mexico without a federal ban on slavery and toughened the federal fugitive slave law."],
        ["e", "Popular sovereignty in Kansas led to violence. Dred Scott challenged Congress's power to prohibit territorial slavery. John Brown's raid at Harpers Ferry and Lincoln's election in 1860 deepened sectional conflict and accelerated secession."]
      ],
      media: { url: "https://www.loc.gov/exhibits/lincoln/the-new-lincoln.html", title: "Examine the 1856 Reynolds political map and its partisan viewpoint", kind: "document" }
    }
  );
})();
