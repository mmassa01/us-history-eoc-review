(() => {
  const {exit, retry, diagnostic, a, b} = window.HISTORY_EXTRAS;
  const item = (stem, choices, answer, why, hints) => ({stem, choices, answer, why, hints});

  exit[9] = item("In a Civil War scenario, a newspaper in a designated Confederate district reports that people escaped slavery by reaching a Union camp. After Union troops took the district, a federal officer announced that the wartime emancipation order would be enforced there. What do the reports together show?", [
      "The Thirteenth Amendment later abolished slavery nationally, with an exception for punishment for crime.",
      "Military control and the actions of enslaved people both helped make emancipation effective in practice.",
      "The wartime order ended slavery at once in every state that stayed in the Union.",
      "Local Confederate officials had to approve a federal wartime order before it would apply."
    ], 1, "The reports name people acting to gain freedom and a change in military control that enabled enforcement. They show how a federal wartime policy took effect.", [
      "The amendment was a later constitutional measure. Explain what happened in this district during the war.",
      "",
      "The sources concern a designated Confederate district. The wartime order did not apply everywhere.",
      "The federal order’s wartime enforcement did not depend on Confederate officials’ approval."
    ]);
  retry[9] = item('A historian reads that Delaware remained loyal to the Union and still permitted slavery when the Emancipation Proclamation took effect. Which fact best explains that result?', ['The order applied to designated areas in rebellion.', 'The order covered areas where the Union already had full control.', 'Delaware joined the rebellion after the proclamation took effect.', 'The proclamation applied only after the Fourteenth Amendment.'], 0, 'A wartime order aimed at designated areas in rebellion left loyal slaveholding states outside its scope.', ['Correct. Check who controlled the area and what the order designated.', 'Existing Union control generally placed an area outside the order.', 'Delaware stayed in the Union.', 'The Fourteenth Amendment came after the Civil War.']);

  exit[10] = item("A state’s courts accept the same kind of sworn statement from white property owners and reject it when submitted by Black property owners. Which constitutional protection would directly address the unequal use of state law?", [
      "The Fifteenth Amendment’s ban on denying voting rights on the basis of race.",
      "The Thirteenth Amendment’s abolition of slavery and involuntary servitude, except as punishment for crime.",
      "The Fourteenth Amendment’s requirement that states provide equal protection of the laws.",
      "The First Amendment’s protection for people who petition the federal government."
    ], 2, "The state offers a legal procedure to one racial group and denies the same procedure to another. The equal protection provision directly addresses how states apply laws.", [
      "The scenario concerns access to court and does not describe voting.",
      "That amendment addresses slavery and involuntary servitude. Identify the clause governing unequal state treatment under this law.",
      "",
      "Petitioning the federal government is distinct from a state court offering unequal processes."
    ]);
  retry[10] = item('Suppose a state issues permits to white and Black business owners under the same written law but allows only white applicants to challenge permit denials. Which amendment supplies a direct claim against this unequal state practice?', ['The Thirteenth, which abolishes slavery', 'The Seventeenth, which provides for direct election of U.S. senators', 'The Fifteenth, which bars specified restrictions on voting', 'The Fourteenth, which limits states’ ability to deny equal legal protection'], 3, 'The state provides a legal option to one racial group while denying it to another. The Fourteenth Amendment’s equal protection clause addresses that differential treatment.', ['This scenario concerns access to state legal processes.', 'Senate elections are a separate question.', 'Decide whether the dispute is about voting or state treatment of permit applicants.', 'Correct. Compare who receives the legal protection.']);

  exit[11] = item("Competing carriers’ letters document a plan to set one high freight rate for independent sellers and a lower rate for the carriers’ own merchandise. The firms stayed separately owned. Which conclusion best fits the evidence and the purpose of federal antitrust law?", [
      "The coordinated rate agreement could restrain competition even though the firms kept separate ownership.",
      "The letters show a shared quality standard meant to protect customers’ goods from damage.",
      "Federal securities reforms later required certain companies to disclose financial information to investors.",
      "Separate ownership means investigators should focus on whether the new carrier advertised accurately."
    ], 0, "The letters show coordination to give the carriers’ own goods an advantage over independent sellers. Separate corporate names do not erase that coordination.", [
      "",
      "The letters set prices by who owns the goods. They do not establish quality standards.",
      "Financial disclosures address a different issue. Identify the action that restricts a rival carrier.",
      "The issue documented by the letters is the competing carriers’ agreement."
    ]);
  retry[11] = item('Several competing stove manufacturers agree that no dealer may buy a stove from an unapproved manufacturer and keep access to their combined regional network. Which detail would matter most under the Sherman Antitrust Act?', ['The product is a useful household invention.', 'The firms worked together to restrict which manufacturers could sell in the market.', 'The dealers operate shops of different sizes.', 'Customers use the same product in several states.'], 1, 'The combination closes an important path to the market for competitors. That coordinated restriction is the central antitrust concern.', ['A useful product can still be sold under anticompetitive terms.', 'Correct. Look for a shared agreement excluding rivals.', 'Store size does not tell you whether the firms restricted trade.', 'A product can be sold across states without restricting competition.']);

  exit[12] = item("An engineer’s survey places a proposed rail depot inside the boundaries of a reservation. A treaty excerpt permits a road across the reservation on agreed terms and does not mention a depot. Which conclusion uses both sources carefully?", [
      "Progressive conservation later used federal law to set aside some land for public protection.",
      "The written permission for a road shows that work on the depot was completed.",
      "A road permit does not establish authority to build a depot on reserved land.",
      "The surveyed boundary shows where construction happened and that the treaty was enforced."
    ], 2, "The survey locates the proposed depot. The treaty describes what was authorized. Neither document by itself shows what was actually constructed or how the agreement was enforced.", [
      "Later conservation policy did not determine the terms of this reservation agreement.",
      "Treaty language addresses permission, not what builders completed.",
      "",
      "A proposal map does not prove construction or enforcement."
    ]);
  retry[12] = item('A treaty sets aside a district for a Plains nation’s exclusive use and permits rail lines that remain outside it. An engineer proposes one route around the district and another through a corner of it. Which detail resolves which route respects that term?', ['Which route carried more freight once it opened', 'Which route used more immigrant labor', 'Which route had the shortest travel time', 'Which route stayed beyond the surveyed boundary'], 3, 'The clause controls entry into the territory. A route through even a corner crosses the boundary.', ['Freight volume measures use, rather than whether a line crosses protected land.', 'The number or origin of the workers does not locate the tracks.', 'A shorter route may still cross the boundary.', 'Correct. The clause is a geographic condition.']);

  exit[13] = item("In a practice example, an early-1900s investigator photographs a family outside a mill. A pay sheet lists two children together earning $3 a week and an adult earning $5. Which inference does the pay sheet make possible that the photograph alone does not?", [
      "The children earned over a third of the household’s recorded pay, making their wages important.",
      "The children and adult must have put in about the same number of hours.",
      "Moving assembly lines let companies produce the same basic goods in greater quantities at lower cost.",
      "Most mill households likely had the same ratio of children’s earnings to adult earnings."
    ], 0, "The pay sheet gives $3 of $8 in recorded wages. It supports an inference about this family’s dependence on child labor, without establishing hours or a pattern across all families.", [
      "",
      "Pay amounts alone do not show hours or rates.",
      "Assembly-line production is a separate industrial development and is not recorded by this pay sheet.",
      "A sample of one household cannot support a conclusion about most households."
    ]);
  retry[13] = item('In another mill record, a parent reports $6 a week in wages and two children report $2 a week each. A law would limit the hours the children could work. Which concern can a reader infer from the wage figures alone?', ['The law would make all workers’ hourly pay the same.', 'The family could lose a substantial fraction of its weekly income.', 'The factory hired only adults with earlier farm experience.', 'The local government had written the report to defend the mill.'], 1, 'The children contributed $4 out of a reported $10. That is a substantial share of this family’s earnings.', ['Hours and hourly wages are separate.', 'Correct. Compare the total children earned with the household total.', 'The workers named include children.', 'The recorded amounts do not identify who wrote or financed the report.']);

  exit[14] = item("A 1900s memorandum says unpaid debts in a Caribbean country might lead European fleets to intervene, and recommends that the United States take charge of collecting that country’s customs duties. Which policy development best explains the recommendation?", [
      "The Monroe Doctrine originally opposed new European interference in independent countries in the Americas.",
      "The United States acquired a right to build and operate a canal across Panama.",
      "The Roosevelt Corollary used opposition to European intervention to justify a direct U.S. role in the dispute.",
      "American officials accepted that European powers would resolve disputes over Caribbean debts."
    ], 2, "The new step was assuming an active U.S. policing or intervention role. Earlier opposition to European interference does not by itself explain taking over duties.", [
      "The original Monroe Doctrine supplies the background. Identify the additional U.S. action the memorandum proposes.",
      "Canal rights concern a particular route. The memorandum proposes intervention in debt collection.",
      "",
      "The memorandum recommends action intended to prevent European intervention."
    ]);
  retry[14] = item('In 1905 the United States took charge of collecting customs duties in the Dominican Republic to address debt payments and reduce the risk of European intervention. What feature most clearly reflects Roosevelt’s interpretation of U.S. policy?', ['The United States invited European countries to control those customs duties.', 'The United States transferred control of its own ports to other nations.', 'The United States used the policy only to regulate trade between its states.', 'The United States intervened in a neighboring country’s affairs to forestall European action.'], 3, 'The customs arrangement shows the United States taking an active role it claimed was necessary to keep European intervention out.', ['Check which government accepted responsibility for collection.', 'The country involved is the Dominican Republic.', 'The action took place in another country.', 'Correct. Identify who intervened and whose intervention it sought to prevent.']);

  exit[15] = item("One March 1917 newspaper reports German attacks on merchant ships. Another prints a conditional German offer to Mexico involving cooperation if the United States enters the war. What conclusion makes the best use of both documents?", [
      "The reports revealed separate risks at sea and closer to home, making neutrality harder to maintain.",
      "The alliance offer shows that Mexico had already declared war against the United States.",
      "The United States later authorized material aid to countries resisting the Axis before formally entering World War II.",
      "The reports show the German proposal removed the threat to merchant ships."
    ], 0, "One source describes a danger to shipping. The other describes a conditional proposal that brought a potential threat closer to the United States. Neither demonstrates that Mexico accepted the offer.", [
      "",
      "A conditional offer does not establish acceptance or a declaration of war.",
      "That later episode describes Lend-Lease. The two 1917 reports describe a different decision about neutrality.",
      "The two reports describe different risks, and the offer did not withdraw the threat at sea."
    ]);
  retry[15] = item('Suppose a U.S. editor in 1917 learns that an intercepted message proposes military cooperation only if a future war with the United States occurs. What wording would best report what the editor knows?', ['The proposed military cooperation was carried out last week.', 'The message reveals a conditional proposal that could increase fears about entering the war.', 'The message confirms that the proposed partner has already declared war.', 'The proposal had no possible significance until foreign troops were present.'], 1, 'A conditional proposal can change how people perceive risk without proving that a partner agreed or attacked.', ['A proposal is different from evidence it was carried out.', 'Correct. Separate possible consequences from actual events.', 'The scenario gives no evidence of a declaration by another country.', 'Political concern can rise because people learn about a possible future threat.']);

  exit[16] = item("In a practice example, a 1920s factory photograph shows the same electric fan model in several stages on a conveyor. A mail-order catalog offers that model for delivery and payment in installments. What conclusion do the sources together support most directly?", [
      "Railroad connections gave many American factories access to a national market in the late nineteenth century.",
      "Retail catalog sales show that most households in every region bought the fan.",
      "The firm made a standardized product and offered it on installment to dispersed customers.",
      "The photograph and catalog show that installment buying caused wider use of conveyor systems."
    ], 2, "The photograph documents staged production of a standardized product. The catalog documents a method of offering it to customers beyond a single store. It does not establish purchases or causation.", [
      "Railroads helped expand national distribution. Identify what the evidence says about this product and how it was offered.",
      "An installment offer is evidence of marketing, not the number of purchases.",
      "",
      "Together the sources show two practices. They do not establish that one caused the other."
    ]);
  retry[16] = item('A 1920s film shows rows of identical refrigerators coming off a conveyor. A separate retail catalog shows the price and offers payment in installments. What further evidence would best show how widely families actually bought refrigerators?', ['A second photograph of the same conveyor', 'A factory plan showing where the conveyor began', 'A patent for one refrigerator part', 'Household ownership figures or sales records from multiple areas'], 3, 'Sales or household ownership data can establish how widespread purchases became. Production and advertising sources show supply and marketing.', ['A conveyor image shows production rather than household purchases.', 'The factory plan explains layout rather than purchases.', 'A patent shows a technical design rather than sales.', 'Correct. Match the source to what the question asks you to measure.']);

  const single = (id, skill, stem, choices, answer, why) => ({id:`mid-${id}`, skill, stem, type:'single', points:1, choices, answer, why});

  a.push(
    single('a-coal', 11, 'A railroad installs a new route between coal fields and a city with steelworks. Which change most directly shows rail growth affecting another industry?', ['The steelworks can import more fuel and ship finished steel farther.', 'The rail company has to buy every mine before transporting its coal.', 'Steelmakers must produce only goods that are used on rail lines.', 'Long-distance transport rules out national markets for steel.'], 0, 'Lower transport barriers expand access to raw materials and connect industrial producers to customers.'),
    single('a-plains', 12, 'Farmers and ranchers on the Great Plains adopt new techniques and use wire fencing to enclose larger areas. Which consequence would this combination most likely produce?', ['Less European competition for land abroad', 'More restricted access for Plains nations traveling to hunt or use traditional land', 'A stronger federal obligation to create open corridors through every private property', 'Immediate recovery of wild bison herds'], 1, 'Fencing and expanded agricultural settlement changed who had practical access to land.'),
    {id:'mid-a-progress', skill:13, type:'pair', points:2, stem:'A state adopts the initiative, which lets voters put a proposed law on the ballot. During the same decade Black residents in parts of the state face poll taxes and intimidation.', parts:[{stem:'Which goal did the initiative serve?', choices:['Greater direct influence for voters', 'Greater reliance on appointed federal officials', 'Making the governor the only source of proposed laws', 'Reducing the need to organize campaigns']},{stem:'Which limit complicates the reform’s impact?', choices:['No one in the state could vote on proposed laws.', 'Federal law required initiatives to be written by judges.', 'Barriers meant the opportunity to influence government was unevenly available.', 'The initiative transferred the power to vote from people to businesses.']}], answer:[0,2], why:'The initiative gives eligible participants more direct influence. Poll taxes and intimidation could still exclude many people from using that influence.'}
  );

  b.push(
    single('b-aid', 11, 'A company stores petroleum near a rail hub and uses a telegraph office to track incoming orders. How did both technologies help large firms grow?', ['Both eliminated the need for distributors.', 'Both allowed firms to coordinate sales and shipments across greater distances.', 'Both gave local governments control over national prices.', 'Both encouraged producers to sell only to neighbors.'], 1, 'Railroads connected distant places physically. The telegraph connected them by fast communication.'),
    single('b-elect', 13, 'Before the Seventeenth Amendment, state legislatures chose U.S. senators. What Progressive goal did direct popular election of senators advance?', ['Return selection of senators to state governors.', 'Place national senators under the authority of city governments.', 'Make senators directly accountable to voters.', 'Replace all senators with appointed regulators.'], 2, 'Direct election gives eligible voters a direct role in choosing their U.S. senators.'),
    single('b-islands', 14, 'After the Spanish-American War, a U.S. official says possession of islands in the Pacific could help protect American trade routes. Which argument does this illustrate?', ['Opposition to expanding naval access abroad', 'Support for full independence of all newly acquired islands', 'Support for ending U.S. trade with Asia', 'Support for overseas expansion on economic and strategic grounds'], 3, 'Naval reach and access to trade were key arguments for expansion.')
  );

  diagnostic.push(
    single('d-cartoon', 11, 'A political cartoon shows a giant oil executive looming over lawmakers and small oil firms. What issue is the cartoonist most likely asking readers to consider?', ['Whether concentrated business power could influence both government and competition', 'Whether oil companies should build separate roads in every city', 'Whether oil production can continue without shipping', 'Whether factories should move closer to their customers'], 0, 'The contrast in scale suggests concern about corporate power over political and economic institutions.'),
    single('d-canal', 14, 'U.S. leaders supported Panama’s separation from Colombia and negotiated canal rights with Panama. A shipping map shows the canal linking routes across two oceans. What does this combination help explain?', ['Why Colombia sought new routes in the Pacific Northwest', 'How economic and naval goals contributed to U.S. involvement in Latin America', 'How the canal made migration across the Great Plains less expensive', 'Why U.S. leaders stopped considering overseas transportation strategic'], 1, 'The United States acted in Latin America to obtain a route with major commercial and naval value.')
  );
})();
