(() => {
  const extras = window.HISTORY_EXTRAS;
  const question = (stem, choices, answer, why, hints) => ({ stem, choices, answer, why, hints });
  const single = (id, skill, stem, choices, answer, why) => ({ id: 'modern-' + id, skill, stem, type: 'single', points: 1, choices, answer, why });
  const pair = (id, skill, stem, parts, answer, why, type = 'pair') => ({
    id: 'modern-' + id, skill, stem, type, points: 2,
    parts: parts.map(([stem, choices]) => ({ stem, choices })), answer, why
  });
  const multi = (id, skill, stem, choices, answer, why) => ({ id: 'modern-' + id, skill, stem, type: 'multi', points: 2, choices, answer, why });

  Object.assign(extras.exit, {
    17: question("A 1937 county record lists three years of failed crops and farm foreclosures. A California grower’s records list seasonal workers from the same county soon afterward. Which conclusion best connects the records?", [
      "Black Southerners moved to northern industrial cities for wartime jobs during the Great Migration.",
      "Farm losses encouraged departure and seasonal work could draw workers west.",
      "Foreclosures establish that every worker from the county lost a farm.",
      "The California records identify higher wages as the only reason the workers left."
    ], 1, "The county records show pressure to leave and the employment records show a potential destination. Neither source establishes the exact motives of every worker.", [
      "This valid example of migration has a different geography and economic context.",
      "",
      "The records do not match every worker to a particular foreclosure.",
      "The hiring records show employment. They do not establish that pay was each worker’s motive."
    ]),
    18: question("A federal law requires companies offering shares to the public to disclose their finances. The law sets a continuing rule for future sales after the market crisis. Which comparison best explains its New Deal purpose?", [
      "It supplies immediate relief by paying unemployed people for temporary projects.",
      "It stimulates immediate recovery by creating demand for manufacturers’ products through direct government purchases.",
      "It creates a lasting disclosure rule intended to reduce investor risk.",
      "It enforces the Sherman Antitrust Act’s restrictions on agreements that restrain trade."
    ], 2, "Ongoing disclosure changes the rules for future share sales. That is a long-term reform rather than emergency jobs or immediate stimulus.", [
      "Those examples describe job relief. Look at what the law requires sellers to do.",
      "The law adds an ongoing disclosure rule. It does not describe government purchasing.",
      "",
      "The Sherman Act addressed restraint of trade. This provision concerns information available to investors."
    ]),
    19: question("A 1942 military bulletin orders residents of Japanese ancestry in a defined coastal district to report for removal, limits what they may bring, and gives a reporting deadline. Which inference follows directly from the bulletin?", [
      "Military officials used federal wartime authority to compel civilians to leave a designated area.",
      "During World War I the Espionage Act restricted certain forms of interference with the war effort.",
      "American military authorities required everyone in the district, regardless of ancestry, to relocate.",
      "The listed deadline establishes when every family was able to return home."
    ], 0, "The requirement targets residents by ancestry and orders compulsory reporting for removal. The notice describes forced departure and does not describe return.", [
      "",
      "That valid example of wartime power is about a different conflict and a different policy.",
      "The notice specifies whom the military orders to report.",
      "A reporting deadline concerns departure rather than the later conditions for returning."
    ]),
    20: question("A federal court orders the University of Alabama to admit two Black students in 1963. The governor blocks the entrance until the president federalizes the Alabama National Guard. Which explanation best accounts for the students’ enrollment?", [
      "The Civil Rights Act of 1964 later banned racial segregation in many public accommodations.",
      "The governor’s earlier state action reversed the federal court’s order.",
      "The Guard issued the legal decision and the court put it into effect.",
      "The president enforced the admission requirement established by the federal court."
    ], 3, "The court ordered admission. The president’s response enforced that requirement once the governor tried to block it.", [
      "That law was enacted later and addresses a different mechanism for civil rights enforcement.",
      "The block shows resistance without establishing that the legal order changed.",
      "Compare which institution delivered the order with which institution implemented it.",
      ""
    ]),
    21: question("A congressional resolution in 1957 says the president may commit U.S. forces if a Middle Eastern government requests help against armed aggression from a country controlled by international communism. No troop deployment is mentioned. Which inference best fits the document?", [
      "The Truman Doctrine offered American aid to Greece and Turkey in response to political and military pressures.",
      "Congress authorized the president to decide whether to use force if the resolution’s conditions were met.",
      "The resolution establishes which American units were immediately sent into the region.",
      "A request from a government automatically requires the president to send armed forces."
    ], 1, "Permission changes what the president may do under the stated conditions. It does not itself record, require, or identify a military deployment.", [
      "The Truman Doctrine is a related policy. This question asks what this particular resolution authorized.",
      "",
      "The text grants authority. Look for another source to tell when and where troops actually deployed.",
      "May is permission. It does not make deployment mandatory."
    ]),
    22: question("A 1973 diplomatic record describes agreement on opening U.S. and Chinese liaison offices, while both governments still lacked formal diplomatic relations. Which inference is supported by the record?", [
      "The United States and Egypt signed a formal mutual defense treaty at Camp David.",
      "The offices show that all major diplomatic disagreements had been settled in 1973.",
      "The governments took a practical step toward a closer relationship before establishing formal diplomatic ties.",
      "Marshall Plan aid supported postwar recovery and encouraged European economic cooperation."
    ], 2, "Liaison offices let governments communicate and manage practical matters. Their establishment predates full formal diplomatic ties.", [
      "Camp David was a different negotiation. Focus on what the two governments actually agreed to here.",
      "An agreed practical step does not establish agreement on all outstanding disputes.",
      "",
      "Postwar recovery aid is a different form of international engagement in a different place."
    ]),
    23: question("A 2008 government report lists the electoral votes for Barack Obama. A museum label published afterward says he was the first African American elected U.S. president. What claim requires the historical context supplied by the museum label?", [
      "The result broke a racial barrier in presidential elections.",
      "The number of electoral votes determined which candidate won.",
      "The Voting Rights Act of 1965 addressed racial barriers to voting.",
      "Obama won the presidency through an election rather than a congressional appointment."
    ], 0, "The tally shows the result and identifies the winner. The museum label establishes what was historically new about that result.", [
      "",
      "The official tally already supplies evidence about the result of the vote.",
      "That law is earlier and addresses voting access. Identify what the museum label establishes about the office.",
      "The tally itself shows the result came from an election."
    ])
  });

  Object.assign(extras.retry, {
    17: question('A migrant worker recalls her family leaving the Plains after the well went dry and crops stopped growing. Which evidence best identifies the reason the family moved?', ['She remembers the town where she eventually worked.', 'The journey required stops for gasoline.', 'Long dry conditions made it impossible to keep farming.', 'She was traveling with relatives.'], 2, 'Only the dry well and failed crops directly explain the decision to leave.', ['That detail tells where she went.', 'A stop happened after the decision.', 'This explains how conditions at home pushed the family to leave.', 'That tells who traveled, rather than what caused the move.']),
    18: question('A city hires people to repair a bridge for immediate wages. A later program pays eligible workers some income when they lose future jobs. Which comparison is best?', ['Bridge jobs offer immediate relief, while unemployment insurance creates ongoing protection.', 'The bridge project is retirement insurance, while unemployment insurance builds infrastructure.', 'The bridge project and insurance both mainly set rules for banks.', 'Only the bridge project supplies income.'], 0, 'The jobs pay wages now. Insurance protects eligible people against a recurring future risk.', ['Distinguish when each program offers help.', 'Check whose income each program supports.', 'Neither example describes banking rules.', 'The insurance also replaces part of eligible workers’ lost income.']),
    19: question('A western county posts a notice that families in a designated area must report for removal. What does this evidence show about wartime federal authority?', ['Federal power was limited to troop decisions overseas.', 'Only food purchases changed for civilians.', 'State courts issued the notice to integrate defense factories.', 'Wartime military directives could restrict where civilians lived.'], 3, 'The notice imposed relocation on civilian residents within a designated area.', ['The source describes an order affecting a county at home.', 'Find the command about where families must go.', 'This document concerns removal rather than employment.', 'The directive reached where civilians could remain.']),
    20: question('A fictional school district refuses to follow a federal court’s desegregation order. A president directs federal officers to protect students entering the building. Which is the best interpretation?', ['The court and the president both issued a new constitutional decision.', 'The court issued the legal order and the president took steps to enforce it.', 'The district gained the final authority to review the court’s decision.', 'The officers chose which students had constitutional rights.'], 1, 'Sending officers implements the decision already made by the courts.', ['Find which branch made the original legal decision.', 'This identifies the two different jobs in the sequence.', 'The district’s resistance is what made enforcement necessary.', 'The officers carried out a decision already made.']),
    21: question('In a fictional congressional resolution, a president may act to repel a reported attack and prevent future attacks anywhere in the region. Which phrase is most important for explaining how a response could expand?', ['It mentions a reported attack.', 'It describes the body that voted.', 'It authorizes preventing future attacks anywhere in the region.', 'It describes when the vote happened.'], 2, 'The future and geographic language permits action beyond the initial incident.', ['An immediate attack is the reason for the vote.', 'Who voted matters less here than the scope of the grant.', 'This wording could justify later or broader actions.', 'Timing alone does not describe the authority given.']),
    22: question('Two governments sign a plan setting common principles in June. They keep negotiating boundaries and verification rules, then sign a formal agreement in December. What did the June plan accomplish?', ['It gave negotiators an agreed basis for working out the later treaty.', 'It formally resolved all disputes at once.', 'It made later discussion illegal.', 'It settled every technical provision on the day it was signed.'], 0, 'The plan set a common direction. Later talks supplied the detailed provisions.', ['Separate the first shared plan from the later final agreement.', 'What were the governments still negotiating after June?', 'Read the dates of continued discussions.', 'Boundaries and verification rules came later.']),
    23: question('A biography contrasts an earlier ban that limited a group’s political participation with a later election in which a member of that group won public office for the first time. What does the contrast help show?', ['The biography contains official vote totals.', 'The election erased all inequality.', 'The winner was appointed rather than elected.', 'The election marked a change in access to public office.'], 3, 'The contrast illustrates how an earlier barrier and a later historic first relate.', ['The source describes two events without giving a vote count.', 'An electoral milestone is evidence of a particular change.', 'The last event was an election.', 'This directly connects the earlier barrier to the new outcome.'])
  });

  extras.diagnostic.push(
    single('d16', 16, 'Ford lowers the time it takes to build a car by dividing work into repetitive stations. Advertisers then reach customers through national media. What result do these changes help explain?', ['More affordable products and a wider consumer market.', 'The cancellation of national advertising campaigns.', 'The return to making most household goods by hand.', 'The end of access to installment credit.'], 0, 'High output could lower unit costs, and mass advertising helped increase demand.'),
    single('d17', 17, 'An agricultural report describes drought and poor harvests after farmers had plowed up native grasses. What relationship does this support?', ['Bank failures increased rainfall.', 'Climate and land use together made wind erosion worse.', 'Growing enough food prevented regional migration.', 'Rapid population growth was the only cause of crop losses.'], 1, 'Drought dried the exposed soil, and plowing had removed the grasses that kept it in place.'),
    single('d20', 20, 'Congress expands funding for science and math education after Sputnik reaches orbit. How are the two events related?', ['The funding helped the Soviet Union launch Sputnik.', 'The funding was an effort to repeal the G.I. Bill.', 'The Soviet launch helped spur a U.S. response to technological competition.', 'The funding aimed to reduce U.S. space research.'], 2, 'The launch heightened concern about U.S. scientific and technical capacity.'),
    single('d23', 23, 'An administration argues that reducing taxes on businesses and individuals can encourage investment. Which approach does this describe?', ['A federal policy that requires all wages to be set nationally.', 'A New Deal effort to provide emergency jobs.', 'A plan to prohibit businesses from investing.', 'The supply-side economic argument associated with Reaganomics.'], 3, 'The argument uses tax cuts as incentives to expand investment and economic activity.')
  );

  extras.a.push(
    pair('a15', 15, 'A timeline shows German attacks on merchant shipping and British disclosure of a German message proposing an alliance with Mexico in 1917.', [
      ['What change in U.S. policy did these events help bring about?', ['From neutrality toward entry into World War I.', 'From military participation toward isolation before the war.', 'From war against Japan to neutrality.']],
      ['Why did the events affect that decision?', ['They suggested a threat to U.S. shipping and security.', 'They proved an alliance with Germany would eliminate risk.', 'They required the United States to manage a League of Nations vote.']]
    ], [0, 0], 'Underwater attacks endangered shipping, and the Zimmermann Telegram raised fears closer to home.'),
    pair('a17', 17, 'A farm survey reports that many families remained in a drought zone until topsoil erosion made their farms unproductive. Photographs from a Pacific state later show some of those families living in labor camps.', [
      ['Which is a likely push factor?', ['Temporary work in the Pacific state.', 'Long-term decline in the productivity of the original farms.', 'The creation of labor camps in the destination.']],
      ['What can the photos establish that the farm survey cannot establish on its own?', ['Whether every migrant found a permanent position.', 'The complete cause of the crash of 1929.', 'What living conditions looked like for some migrants after arrival.']]
    ], [1, 2], 'The survey helps explain why families left, while photos help document what some experienced at the destination.'),
    multi('a19', 19, 'Select the three examples that directly illustrate changes in civilian life caused by U.S. mobilization during World War II.', [
      'Households use ration stamps for scarce goods.', 'The Allies land troops in Normandy.', 'Car manufacturers retool plants to make military equipment.', 'Aircraft carriers engage near Midway.', 'Women enter new jobs in defense factories.', 'Germany’s capital falls to Soviet forces.'
    ], [0, 2, 4], 'Rationing, factory conversion and defense hiring concern civilians on the home front.'),
    pair('a20', 20, 'In 1947, Truman asks Congress to support Greece and Turkey against outside pressure. Another U.S. policy soon sends aid to rebuild European economies.', [
      ['Which policy describes the request concerning Greece and Turkey?', ['The Interstate Highway Act.', 'The Truman Doctrine.', 'The G.I. Bill.']],
      ['What broader objective connects the two policies?', ['Reduce recovery in Europe to keep the United States isolated.', 'Gain control of Latin American shipping routes.', 'Reduce opportunities for communism to spread.']]
    ], [1, 2], 'The Truman Doctrine and the Marshall Plan addressed different needs within the broader containment strategy.'),
    multi('a21', 21, 'Select the three developments that directly illustrate a change in how Americans experienced national events through television in the 1960s.', [
      'Congress authorizes the president to respond to attacks under the Gulf of Tonkin Resolution.', 'Viewers watch the Kennedy and Nixon debate from home.', 'Families follow televised coverage of the moon landing.', 'A highway plan connects cities with interstates.', 'A local election board prints new paper ballots.', 'Viewers see news footage of civil rights protests.'
    ], [1, 2, 5], 'The debate, moon landing and protest coverage reached audiences directly on television.'),
    pair('a22', 22, 'A student compares the establishment of the EPA in 1970 with the rise of the National Organization for Women and its organizing for legal equality.', [
      ['Which issue was the EPA created to address?', ['Enforcement of federal environmental protections.', 'Selection of delegates at peace talks.', 'Federal regulation of campaign broadcasts.']],
      ['Which role best describes the National Organization for Women?', ['It oversaw all federal pollution rules.', 'It organized campaigns for equal opportunities and legal rights.', 'It negotiated formal U.S. relations with China.']]
    ], [0, 1], 'The EPA implements environmental policy, while NOW organizes and advocates for women’s equality.', 'dropdown'),
    single('a23', 23, 'Following the September 11 attacks, a president seeks a congressional authorization to use force against those responsible and those who harbored them. What major policy development followed?', ['The United States withdrew from European recovery programs of the late 1940s.', 'The United States used military force in Afghanistan as part of a response to terrorism.', 'The United States granted formal diplomatic recognition to communist China.', 'The United States directed its home-front factories to prepare for entry into World War II.'], 1, 'Congressional authorization and subsequent military action in Afghanistan were part of the U.S. response to September 11.')
  );

  extras.b.push(
    pair('b16', 16, 'A local museum displays a mass-produced automobile, a mail-order installment advertisement and the schedule of a nationally syndicated radio program from the 1920s.', [
      ['Which effect is most directly supported by the automobile and advertisement?', ['Local travel and buying remained unchanged.', 'National broadcasting caused factories to stop assembly-line production.', 'Standardized production and new sales practices widened access to consumer goods.']],
      ['What additional development does the radio schedule show?', ['People in different towns could share the same entertainment.', 'The federal government canceled commercial broadcasts.', 'The automobile industry was the only employer that used advertising.']]
    ], [2, 0], 'Production and installment sales helped more people buy goods, and broadcasting let audiences far apart share programming.'),
    multi('b18', 18, 'Select the three measures that changed economic rules or protections beyond immediate New Deal emergency aid.', [
      'Deposit insurance protects covered savings.', 'Cash wages pay workers to clear a storm-damaged road this month.', 'A temporary shelter opens for one cold week.', 'Federal law provides continuing old-age benefits to covered workers.', 'A local relief kitchen distributes meals today.', 'A securities agency sets lasting disclosure rules for public markets.'
    ], [0, 3, 5], 'Deposit, retirement and securities rules were lasting changes. Direct wages, shelter and meals addressed immediate needs.'),
    pair('b19', 19, 'Exhibit A describes Lend-Lease shipments to Britain in 1941. Exhibit B describes the declaration of war after the attack on Pearl Harbor.', [
      ['What policy does Exhibit A illustrate?', ['Aid to countries fighting the Axis before direct U.S. entry.', 'An order to stop all exports outside the Americas.', 'The disbanding of the U.S. Navy.']],
      ['What relationship between the exhibits is best supported?', ['The two exhibits are about the same attack.', 'The declaration came before Americans supplied Britain.', 'U.S. policy moved from material support to direct military participation.']]
    ], [0, 2], 'The United States provided aid before declaring war after Pearl Harbor.', 'dropdown'),
    multi('b20', 20, 'Select the three examples in which a Truman or Eisenhower era action produced a direct domestic effect in the United States.', [
      'The Marshall Plan sent U.S. resources to rebuild European economies.', 'G.I. Bill education benefits made college more accessible to many veterans.', 'The U.S. fought as part of a United Nations effort in Korea.', 'The interstate highway program changed transportation between American cities.', 'The Brown decision challenged state-mandated segregation in public schools.', 'U.S. recognition of the People’s Republic of China established formal relations.'
    ], [1, 3, 4], 'Veterans’ schooling, domestic roads and school desegregation are direct domestic effects.'),
    pair('b21', 21, 'Voting Rights Act provisions barred certain voting tests and allowed federal oversight in covered jurisdictions after years of grassroots organizing.', [
      ['What barrier does the law address?', ['Unequal access to voter registration.', 'Unequal access to international trade agreements.', 'The inability of Congress to print mail-in ballots.']],
      ['How did organizing and law work together?', ['The law removed the right of citizens to demonstrate.', 'Organizers carried out the legislative vote in place of Congress.', 'Organizing drew attention to exclusion, and federal law provided tools to challenge it.']]
    ], [0, 2], 'Activism publicized voting barriers. Federal legislation restricted discriminatory practices and authorized oversight.'),
    pair('b23', 23, 'In one record, President Clinton’s Senate trial ends without enough votes to convict. In another, the 2008 electoral count records Barack Obama’s victory.', [
      ['What result followed the Senate vote in Clinton’s case?', ['The House reversed the 2008 result.', 'Clinton remained in office after acquittal.', 'The vice president immediately replaced Clinton.']],
      ['Which additional fact makes the 2008 result a historic first?', ['Obama became the first president elected under the Constitution.', 'The Senate selected Obama during an impeachment trial.', 'Obama became the first African American elected president.']]
    ], [1, 2], 'Acquittal left Clinton in office. Obama’s victory was historically significant for a different reason.', 'dropdown'),
    single('b22', 22, 'A late-1970s timeline shows Carter hosting Egyptian and Israeli leaders for talks and, the following year, facing demands over U.S. hostages held in Iran. Which comparison is accurate?', ['Both episodes ended with Congress passing the same domestic law.', 'The hostage crisis was the direct cause of the first Camp David talks.', 'Camp David illustrates mediation between governments, while the hostage crisis called for efforts to free Americans held abroad.', 'Both episodes were about ending direct U.S. involvement in Vietnam.'], 2, 'The diplomatic objectives were distinct. One involved brokering an agreement and the other involved efforts to secure hostages’ release.')
  );
})();
