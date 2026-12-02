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
    1: question("A Caribbean planter asks to send sugar straight to a foreign European port. The customs officer says the ship meets crew requirements, but the port is outside the empire's approved trade network. What best explains the refusal?", [
      "The law prevented planters from hiring sailors born in Britain.",
      "The law regulated where certain colonial products could be sold and shipped.",
      "The customs officer could not inspect a ship carrying sugar.",
      "The island's climate made sugar shipments illegal during harvest."
    ], 1, "An eligible ship still must obey the trade restrictions on destinations. The policy directs business through the empire's approved trade network."),
    2: question("Two sources describe the forced Atlantic crossing. An arrival ledger records the number of people who survived a voyage. A survivor describes the crowded hold and how the crew imposed discipline. Which conclusion requires the survivor's account?", [
      "How many people were listed as arriving on the voyage.",
      "Which ship was identified in the arrival record.",
      "How the conditions and crew's actions felt to someone forced to endure them.",
      "Whether the surviving arrival record shows the same date as another ledger."
    ], 2, "A ledger records administrative facts about the cargo or arrival. The narrative supplies a perspective on the experience of the people recorded in it."),
    3: question("A 1760s petition asks the king to remove a tax because colonists have the rights of British subjects. A 1776 pamphlet argues that Americans should elect their own government and make agreements with other countries. How did the goal change?", [
      "The goal shifted from securing rights within the empire to forming an independent government.",
      "The goal shifted from local protests to asking for another tax.",
      "The goal shifted from seeking foreign ties to refusing all dealings abroad.",
      "The goal shifted from independence to loyal acceptance of Parliament's authority."
    ], 0, "The first text appeals to an existing authority. The second calls for Americans to exercise political authority as a separate country."),
    4: question("At Pensacola in 1781, Spanish troops approach British forts over land while Spanish ships enter the bay. Which conclusion best explains how the joint approach made the British position harder to defend?", [
      "The army's advance made the location of the ships irrelevant.",
      "The fleet gave defenders easier access to the harbor.",
      "The presence of ships meant the troops no longer had to approach the defenses.",
      "Pressure on land and in the harbor reduced the defenders' options for supplies, relief, or escape."
    ], 3, "Both approaches mattered because reaching a coastal position by water could sustain it even when the land approach was under attack."),
    5: question("A national treasury needs a dependable way to repay loans. In Plan X, it asks state legislatures to collect a fixed amount. In Plan Y, Congress enacts and administers the tax. Which inference follows from the difference?", [
      "Plan X gives Congress more control over who pays the tax.",
      "Plan Y reduces Congress's dependence on separate state taxing decisions.",
      "Both plans prohibit the national treasury from paying debts.",
      "Both plans let individual states repeal federal taxes."
    ], 1, "Plan Y puts the power to levy and collect revenue with Congress, addressing the dependence on state legislatures in Plan X."),
    6: question("An American diplomat in the 1820s compares two reports. One describes Spain governing Cuba, which it already controls. The other describes a European alliance preparing to restore Spanish rule over an independent republic in the Americas. Under Monroe's policy, which report would prompt a warning?", [
      "Only the second report, because it involves new European intervention against an independent government.",
      "Only the first report, because every existing colony must immediately be turned over to the United States.",
      "Both reports, because Monroe demanded the immediate end of every remaining European colony.",
      "Neither report, because Monroe's message expressed no concern with events outside Europe."
    ], 0, "Monroe distinguished existing European colonies from new colonization or interference with independent countries in the Americas."),
    7: question("Suppose a historian compares an official's statement claiming a treaty had unanimous tribal support with contemporary council records showing a majority rejected it and the signatories lacked a negotiating vote. Which inference is best supported?", [
      "A federal official's statement gives the signatories authority to represent the whole nation.",
      "Council opposition proves the nation had no institutions for collective decision-making.",
      "Signatures alone do not establish consent if the signatories lacked authority to speak for the nation.",
      "Any dispute over consent proves none of the signatures were authentic."
    ], 2, "The key question is authority to represent a sovereign community. A genuine signature can still lack the backing of that community."),
    8: question("In 1855, rival groups arrive at a Kansas polling place. Each side wants the territorial legislature to adopt its position on slavery. Which earlier change explains why control of this election mattered?", [
      "Congress had decided that the old federal restriction would continue with no possibility of a local decision.",
      "The Oregon agreement let British voters determine whether slavery was legal.",
      "The Mexican Cession required federal territories to admit only free states.",
      "Congress had removed a territorial restriction and put the slavery decision in the hands of settlers."
    ], 3, "Popular sovereignty placed the outcome in the territory, creating an incentive for rival groups to try to control local institutions.")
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
