(() => {
  const extras = window.HISTORY_EXTRAS;
  const question = (stem, choices, answer, why, hints) => ({ stem, choices, answer, why, hints });
  const single = (suffix, skill, stem, choices, answer, why) => ({
    id: "early-" + suffix, skill, stem, type: "single", points: 1, choices, answer, why
  });
  const pair = (suffix, skill, stem, parts, answer, why) => ({
    id: "early-" + suffix, skill, stem, type: "pair", points: 2, parts, answer, why
  });

  Object.assign(extras.exit, {
    1: question("Imagine a late-1600s customs ledger showing two sugar shipments on qualifying ships with qualifying crews. An England-bound shipment was cleared. A shipment bound directly for a foreign buyer was seized. Which inference best fits this contrast?", [
      "The empire regulated who could operate a ship, and the crew difference explains the seizure.",
      "The empire restricted sugar shipments to approved destinations, even when both the ship and its crew qualified.",
      "The empire used duties on colonial printed materials to help pay for a war.",
      "The empire regulated how much sugar a single shipment could carry."
    ], 1, "Both crews qualified, while the destinations differed. Rules on destinations directed enumerated goods through the imperial trade network.", [
      "The crews satisfy the same rule. Look for the condition that differs.",
      "",
      "The Stamp Act taxed printed materials much later. These entries concern sugar shipments.",
      "The ledger compares destinations and gives no evidence of a cargo-size limit."
    ]),
    2: question("An archive holds a surgeon’s ship log listing dates, illnesses and deaths, and a formerly enslaved passenger’s later account of confinement and threats from the crew. Which research claim needs the passenger’s account most directly?", [
      "Illness and death were recorded at different points during the voyage.",
      "Frederick Douglass described restrictions on learning to read while enslaved.",
      "People held aboard understood the crew’s actions as intimidation and punishment.",
      "A crew member recorded the timing and symptoms of an outbreak at sea."
    ], 2, "The passenger’s testimony can explain how an enslaved person understood events. The log supplies the crew’s recorded observations and cannot establish that perspective on its own.", [
      "The surgeon’s log already offers those records.",
      "Douglass’s account concerns a different person and setting. Focus on the passenger aboard this voyage.",
      "",
      "This question about the crew’s records can be investigated with the log."
    ]),
    3: question("Compare two proposed resolutions. Resolution 1 asks a distant legislature to repeal a duty while affirming loyalty to the Crown. Resolution 2 calls for an assembly chosen by local voters to make laws and negotiate with other nations. What changed?", [
      "The authors moved from appealing to imperial authorities to claiming independent political authority.",
      "The authors moved from opposing a duty to establishing a coordinated boycott of imported goods.",
      "The authors moved from debating independence to giving Congress the power to levy federal taxes.",
      "The authors replaced a request for one tax repeal with a request for relief from several taxes."
    ], 0, "The first resolution assumes imperial authority. The second places decisions about domestic laws and foreign relations in a government chosen locally.", [
      "",
      "Colonists did organize boycotts, but the second resolution describes a government exercising authority.",
      "The later Constitution gave Congress taxing power. These resolutions address the earlier question of who governs.",
      "The second resolution addresses who makes laws rather than which taxes should be repealed."
    ]),
    4: question("In a map exercise based on the 1781 siege of Pensacola, Spanish troops approach British fortifications and Spanish ships threaten British boats trying to move through the bay. Which explanation combines the two clues?", [
      "The Louisiana Purchase later gave the United States control of New Orleans, near the mouth of the Mississippi.",
      "Spanish ships improved access to the harbor for British supply vessels.",
      "The Spanish fleet achieved its purpose once it entered the bay, so the attack on land added little.",
      "Pressure at the forts and risk in the bay made British resupply and escape harder."
    ], 3, "The army put pressure on the defenses. The ships made a water route for supplies or withdrawal harder to use. The effects reinforce each other.", [
      "The Louisiana Purchase later gave the United States control of New Orleans. It does not explain British options at Pensacola.",
      "The scenario describes Spanish ships threatening British boats, not supplying them.",
      "The movement against the forts explains why pressure on a water route mattered.",
      ""
    ]),
    5: question("A former soldier holds a national government bond. In System A, payments depend on separate state legislatures meeting national revenue requests. In System B, Congress can levy a federal tax to pay public debts. Why might the same bond seem less risky under System B?", [
      "Protective tariffs can give domestic manufacturers an advantage over foreign competitors.",
      "Congress can collect money to pay debts even if individual state legislatures resist.",
      "The federal government can guarantee that bondholders in every state will earn an identical return.",
      "Congress can rely on separate state decisions, which spread responsibility across more legislatures."
    ], 1, "An independent way to raise revenue reduces uncertainty about whether Congress can pay. The change concerns authority to collect money rather than a guarantee of any particular return.", [
      "Protective tariffs served a goal of the later American System. Here the bondholder is assessing whether the government can raise revenue.",
      "",
      "The new authority enables taxation and does not promise identical bond returns.",
      "Waiting on states describes System A."
    ]),
    6: question("In the 1820s an American diplomat reviews a report that Spain still governs Cuba and a separate report that European governments may send forces to restore European rule over a newly independent American republic. Which recommendation would fit Monroe’s policy at the time?", [
      "Warn against intervention in the independent republic and recognize Cuba’s existing colonial status.",
      "Demand that Spain withdraw from Cuba before responding to the threat against the independent republic.",
      "Assert a U.S. right to police neighboring countries to keep European powers out.",
      "Avoid addressing either report because foreign conflicts are beyond the policy’s scope."
    ], 0, "The policy opposed new European intervention in independent countries in the Americas. It expressly distinguished existing European colonies.", [
      "",
      "The policy distinguishes existing European colonies from intervention against independent governments.",
      "The Roosevelt Corollary asserted such a policing role much later.",
      "One report concerns plans for new intervention in the Americas, which is the issue Monroe addressed."
    ]),
    7: question("A newspaper says a land agreement represents the decision of a Native nation. A historian finds council records rejecting the agreement and instructions that neither signer had authority to negotiate it. What can the historian establish from the two accounts?", [
      "A federal policy can divide reservation lands into individual allotments.",
      "The council’s opposition shows the signatures must have been forged.",
      "The signers’ actions alone cannot establish that the nation had authorized the agreement.",
      "The public newspaper report shows that the council later approved the agreement."
    ], 2, "Evidence of authority to represent the nation is separate from evidence that people signed a document. The council records undercut the public claim of consent.", [
      "The later Dawes Act addressed allotment. This comparison is about authority to bind the nation.",
      "A signature can be genuine even if made without authorization.",
      "",
      "A report asserting consent is not evidence of a later council vote."
    ]),
    8: question("In 1855, two groups organize migration to the same territory. Both devote resources to electing lawmakers there, even though the federal boundary has not changed. What policy made the territorial election so consequential to both groups?", [
      "The Compromise of 1850 strengthened federal procedures for the return of people who had escaped slavery.",
      "A federal restriction permanently prevented lawmakers there from permitting slavery.",
      "The Emancipation Proclamation applied to designated areas of the Confederacy during the Civil War.",
      "Congress put the decision about territorial slavery in local hands and removed an earlier restriction."
    ], 3, "Popular sovereignty made control of the territorial government important to both sides. The Kansas-Nebraska Act removed the earlier federal restriction in the affected area.", [
      "The Fugitive Slave Act concerned recapture. It did not make this territorial election decide slavery's status.",
      "A permanent federal ban would make the proposed local vote unable to remove it.",
      "Lincoln’s wartime order concerned liberation in areas in rebellion. It did not govern this territorial election.",
      ""
    ])
  });

  Object.assign(extras.retry, {
    1: question("A customs rule says tobacco may travel only to licensed destinations. A separate rule says who may crew the ship. Your ship has an approved crew. What still stops you from sailing directly to an unlicensed destination?", [
      "The rule that limits which ports can receive the tobacco.",
      "The rule about how many crew members are required.",
      "A statement that the ship has a captain.",
      "A record of how much tobacco is on board."
    ], 0, "Follow the cargo to its destination. A rule about the port addresses that stage of the trip.", [
      "You found the rule specifying where the cargo may go.",
      "An approved crew qualifies the ship. Look for the rule that qualifies a destination.",
      "Knowing who leads the crew does not give permission to enter a port.",
      "The amount loaded does not answer where the shipment can go."
    ]),
    2: question("A diagram shows the decks and dimensions of a ship used to transport enslaved Africans. An account by a person held there describes fear and sickness below deck. What does the account add?", [
      "Exact measurements of every deck of the ship.",
      "A total population count for all colonies.",
      "The experience of captivity inside the space shown in the diagram.",
      "Proof that all ships had the same shape."
    ], 2, "A firsthand account helps the reader understand living conditions and human experience in the measured space.", [
      "Look for a difference between a dimension and a lived experience.",
      "A personal narrative describes a person and their observations. It cannot give a complete colonial census.",
      "You connected the physical space to what it was like for a person held there.",
      "A single account cannot establish the design of every ship."
    ]),
    3: question("One broadside asks Parliament to remove a duty on paper. Another argues that the colonies should establish their own representative republic. Which best describes the difference?", [
      "Both broadsides ask only for a lower tax.",
      "The first asks for a policy change, while the second asks for political separation.",
      "The first proposes a new government, while the second keeps Parliament in charge.",
      "Both call for the end of trade with all countries."
    ], 1, "Compare the authority in each demand. A repeal leaves the government in place. Establishing a republic changes who governs.", [
      "This understates the second proposal. Look at who would make laws under a republic.",
      "You recognized the difference between changing a law and creating a government.",
      "Check which speaker wants to repeal a British law and which wants a republic.",
      "The statements address political authority. Neither statement lists trading partners."
    ]),
    4: question("A map exercise shows land forces surrounding a port, but the harbor entrance is still open. An allied fleet arrives to block that entrance. What can the allies accomplish together?", [
      "Open more roads that the defenders can use for retreat.",
      "Give defending ships an easier path through the harbor.",
      "Move the land battle to a different colony.",
      "Close routes on land and water that the defenders could otherwise use."
    ], 3, "The allied fleet closes the route the army could not block from land.", [
      "The map shows a harbor entrance. See what changes when ships guard it.",
      "The fleet is blocking the entrance. Consider the effect on the defenders' ships.",
      "No movement to a different position is needed. Look at the change to routes near this port.",
      "You found how the fleet and army work together around the port."
    ]),
    5: question("Under an old agreement, a national council asks each member state to collect money. A replacement agreement lets the national legislature enact a tax itself. Which weakness does the new provision address?", [
      "The national government's dependence on state legislatures to raise its revenue.",
      "The absence of any national expenses.",
      "The requirement that a national legislature name individual states.",
      "The lack of a court to settle overseas boundary disputes."
    ], 0, "The change moves authority to levy a tax from individual states to the national legislature.", [
      "You identified who controls the flow of revenue in the new plan.",
      "Both systems need money. The collection process is what changes.",
      "Look for a change with an immediate effect on finances.",
      "No provision in the comparison addresses courts or boundaries."
    ]),
    6: question("A European ruler proposes sending officials and troops to take over a country in South America that has already declared and maintained its independence. How would Monroe classify this action?", [
      "As a policy dispute entirely within Europe.",
      "As the routine government of an existing European dependency.",
      "As new interference in the Americas to which the United States would object.",
      "As a request for the United States to join a European war."
    ], 2, "The country is already independent. Reestablishing European control would cross the line Monroe described.", [
      "The proposed takeover is in South America.",
      "Look at the country's current status in the prompt. It is independent.",
      "You applied the distinction between existing colonies and new interference.",
      "Monroe's policy draws a line around intervention in the Americas. The prompt does not ask the United States to fight in Europe."
    ]),
    7: question("A small group signs an agreement in the name of a nation. The nation's governing council says it never gave them authority to negotiate. Which question would directly test whether the agreement reflects the nation's consent?", [
      "Was the paper printed in the same city where it was signed?",
      "Did the nation's authorized decision-making body endorse the agreement or empower the signers?",
      "Was the agreement longer than other documents signed that year?",
      "Could an outside government read the signers' handwriting?"
    ], 1, "Look for evidence connecting the signers to the political body they claimed to represent.", [
      "The place is much less useful than the process of authorization.",
      "This asks for direct evidence of representative authority or endorsement.",
      "Length does not show whether the signers were empowered.",
      "Legibility might identify someone. It cannot demonstrate the nation's permission."
    ]),
    8: question("A law used to ban slavery in a territory. Congress revokes the ban and says the territory's settlers can decide the issue. Which action would you expect from groups strongly divided over slavery?", [
      "Both groups ignore the territory because national law has settled it for good.",
      "Both groups ask the president to keep a British colony in the territory.",
      "Only one side can vote because the federal rule guarantees the outcome.",
      "The groups organize to influence who settles, votes, and gains control of the territorial government."
    ], 3, "Once the outcome depends on a local decision, the makeup and actions of the electorate matter to the groups.", [
      "The old federal decision has been removed. The new decision is still open.",
      "The change is in domestic territorial law, and slavery is the contested issue.",
      "A local decision can draw organized participation from rival sides.",
      "You connected the new location of political power to the competition for it."
    ])
  });

  extras.a.push(
    single("a-1-town", 2, "A historian studying colonial self-government compares records from several settlements. Which evidence would best support a claim that Salutary Neglect gave colonists room to build local governing habits?", [
      "Trade records showing colonial boats arriving in England.",
      "A British law naming the duties payable on imported textiles.",
      "Local assembly minutes showing elected representatives deciding how to raise money for roads.",
      "A ship manifest listing the numbers of crew members from each port."
    ], 2, "The minutes document elected colonists making a local public decision. The other records describe trade rather than governance."),
    single("a-1-declaration", 4, "The Declaration sets out general rights and then lists grievances, including the king's dissolution of representative bodies. How does that structure support its purpose?", [
      "It establishes a principle of legitimate government and offers examples of how British rule violated that principle.",
      "It shows that only direct royal rule can protect natural rights.",
      "It makes the treaty terms for New England binding on France.",
      "It separates each colony from the others by forbidding common action."
    ], 0, "The list of grievances supplies evidence for the argument that the government failed to protect rights and respect consent."),
    single("a-2-sedition", 6, "A newspaper editor is prosecuted in 1799 for certain published attacks on the government. In the election of 1800, opponents cite the prosecutions as a threat to political criticism. Which conclusion is best supported?", [
      "The Sedition Act ended conflict between the Federalists and their opponents.",
      "Enforcement of the Sedition Act gave opponents a reason to campaign against Adams and the Federalists.",
      "Washington signed the Sedition Act to discourage U.S. neutrality.",
      "The Louisiana Purchase made criticism of the president a federal offense."
    ], 1, "Prosecuting critics under the Sedition Act created a political liability for Adams's administration."),
    single("a-2-abolition", 7, "An abolitionist newspaper prints accounts of slavery and calls on readers to petition Congress. Some members of Congress try to block discussion of petitions on slavery. What does this response show?", [
      "Slavery had lost its importance in national politics.",
      "Members of Congress had unanimously agreed to end slavery.",
      "Abolitionists had abandoned print and petition campaigns.",
      "Anti-slavery organizing brought slavery into national politics and prompted resistance from its defenders."
    ], 3, "The decision to try to block discussion demonstrates how politically contentious the petitions had become."),
    pair("a-2-amendments", 10, "A state law treats U.S.-born Black residents as noncitizens and denies them legal protections available to white residents. Consider the constitutional response during Reconstruction.", [
      { stem: "Part A. Which amendment offers the most direct basis for challenging this law?", choices: ["Thirteenth Amendment", "Fourteenth Amendment", "Fifteenth Amendment", "Tenth Amendment"] },
      { stem: "Part B. Which provision most directly supports that choice?", choices: ["No state may deny any person equal protection of the laws.", "Congress may lay and collect federal taxes.", "The right to vote cannot be denied on account of race.", "Slavery and involuntary servitude are prohibited, with an exception for punishment of crime."] }
    ], [1, 0], "The Fourteenth Amendment establishes birthright citizenship subject to U.S. jurisdiction and prohibits states from denying equal protection of the laws.")
  );

  extras.b.push(
    single("b-1-southern", 1, "A seventeenth-century settlement report describes profitable tobacco exports, new farms along tidewater rivers, and encroachment on Powhatan land. Which conclusion best connects the details?", [
      "Crops and Indigenous relations had little influence on where colonists settled.",
      "Deep ports led colonists to abandon all farming for shipbuilding.",
      "A long, profitable tobacco harvest depended on cooler conditions and rocky soil.",
      "Waterways supported a tobacco export economy, and acquiring land for it increased pressure on Powhatan communities."
    ], 3, "The waterways offered access to export markets, while expanding the land used for cultivation brought colonists into sharper conflict with Indigenous communities."),
    pair("b-1-ratify", 5, "During ratification, one group defends a stronger national government with separated powers. A second group says the proposed Constitution lacks explicit guarantees for individuals.", [
      { stem: "Part A. Who most closely matches the second group?", choices: ["Federalists", "Loyalists", "Anti-Federalists", "British governors"] },
      { stem: "Part B. Which later development directly responded to the concern?", choices: ["Shays' Rebellion", "Ratification of the Bill of Rights", "Creation of the Northwest Territory", "Recognition of independence in the Treaty of Paris"] }
    ], [2, 1], "Anti-Federalists pushed for express protections. The ratification of the Bill of Rights added those safeguards."),
    single("b-2-cession", 8, "An 1848 treaty transfers California and a large part of the Southwest to the United States. In Congress, representatives from different regions immediately dispute how to organize the land. Which question is most likely to deepen the sectional divide?", [
      "Whether slavery would be permitted in the newly acquired territories.",
      "Whether France would rejoin the alliance formed during the Revolution.",
      "Whether the national government should restore the Articles of Confederation.",
      "Whether the country should end all trade with Latin America."
    ], 0, "The Mexican Cession reopened debate about how far slavery could spread and how new states would affect political power."),
    single("b-2-vicksburg", 9, "On a Civil War map, Vicksburg sits on a bluff overlooking a bend in the Mississippi River. Union forces already control much of the river above and below the city. What would taking Vicksburg help the Union accomplish?", [
      "Gain direct access to all Confederate ports on the Atlantic coast.",
      "Cut a major supply and communication route between eastern and western parts of the Confederacy.",
      "Force Britain to formally recognize the Confederate government.",
      "Move the Confederate army's headquarters from Richmond to Washington, D.C."
    ], 1, "Capturing Vicksburg helped secure the Mississippi River for the Union and split the Confederacy's east-west connections."),
    pair("b-2-reform", 7, "Reform societies in the 1830s and 1840s promote sobriety and argue that communities should provide schooling broadly. Some speakers present these changes as part of a spiritual duty to improve society.", [
      { stem: "Part A. Which movement most directly contributed to the outlook described?", choices: ["The First Great Awakening", "Manifest Destiny", "The Second Great Awakening", "The Nullification Crisis"] },
      { stem: "Part B. Which evidence would most directly support that link?", choices: ["A court map identifying territorial boundaries", "A newspaper quoting reformers who drew on revival teachings when organizing temperance societies", "A ledger of import duties collected at one port", "An ordinance voiding a federal tariff within a state"] }
    ], [2, 1], "Reformers influenced by religious revivals linked personal moral duties to public campaigns such as temperance and education reform.")
  );

  extras.diagnostic.push(
    single("d-1-war-cost", 3, "Britain gains territory after 1763 and tries to raise money from its North American colonies. Colonists organize to oppose the new taxes. What relationship does this sequence show?", [
      "American independence created debts from the next European war.",
      "Britain's war costs and tighter imperial policy helped create colonial resistance.",
      "Britain taxed the colonies because they had already ratified the Constitution.",
      "The taxes gave Parliament a reason to restore French rule over the colonies."
    ], 1, "The fiscal and territorial aftermath of the French and Indian War contributed to Britain's tighter policies and colonial protest."),
    single("d-1-ordinance", 5, "A 1787 law provides territorial government, describes how new states can enter the Union, and prohibits slavery in the Northwest Territory. What does this show about Congress under the Articles of Confederation?", [
      "Congress could abolish slavery in every existing state.",
      "Congress had no authority to agree on policies for western lands.",
      "Congress required existing states to give up their own legislatures.",
      "Congress was able to set rules for territorial growth and statehood."
    ], 3, "The Northwest Ordinance was a legislative achievement under the Articles that established rules for governing a territory and admitting new states."),
    single("d-2-1812", 6, "British warships stopped some American vessels and took sailors into British service. American leaders also complained about British interference with neutral trade. Which U.S. response followed disputes like these during Madison's presidency?", [
      "Congress declared war on Britain in 1812.",
      "Jefferson purchased Louisiana from France.",
      "Washington issued his first neutrality proclamation.",
      "Monroe warned against additional European colonies in the Americas."
    ], 0, "Impressment and restrictions on neutral trade were among the grievances contributing to the War of 1812."),
    single("d-2-recon", 10, "After emancipation, a Southern state passes laws that restrict Black residents' movement and work. What historical pattern does this illustrate?", [
      "The state's enforcement of voting rights regardless of race.",
      "The immediate end of racial discrimination after the war.",
      "Efforts to limit the practical freedom of formerly enslaved people through Black Codes.",
      "The Supreme Court ending military occupation before the Civil War."
    ], 2, "Black Codes were state laws that sought to restrict the freedom and economic options of African Americans after slavery.")
  );
})();
