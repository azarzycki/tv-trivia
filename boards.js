/* Question data shared by the TV game (index.html) and the host remote (host/). */
window.TRIVIA_BOARDS = [
{ id: "classic", title: "Classic Toronto", glyph: "TO", desc: "History, landmarks, city life and the screen.", theme: "linear-gradient(135deg,#2a4d96,#0b1b3a)", categories: [
  { name: "Origins & History", clues: [
    { q: "Toronto was incorporated as a city in 1834, dropping this name it had carried since 1793.", a: "What is York?" },
    { q: "This lieutenant governor of Upper Canada founded the town of York in 1793.", a: "Who is John Graves Simcoe?" },
    { q: "Toronto's first mayor, he later led the Upper Canada Rebellion of 1837.", a: "Who is William Lyon Mackenzie?" },
    { q: "American forces captured and burned Fort York in the Battle of York in April of this year.", a: "What is 1813?" },
    { q: "The name Toronto is widely traced to this Mohawk word, usually translated as \"where there are trees standing in the water\".", a: "What is tkaronto?" } ]},
  { name: "Landmarks & Skyline", clues: [
    { q: "Completed in 1976, this 553-metre tower was the world's tallest free-standing structure for more than 30 years.", a: "What is the CN Tower?" },
    { q: "Opened in 1989 as the SkyDome, this stadium had the world's first fully retractable motorized roof.", a: "What is the Rogers Centre?" },
    { q: "Nicknamed \"the Ex\", this annual fair at Exhibition Place dates back to 1879.", a: "What is the Canadian National Exhibition?" },
    { q: "Daniel Libeskind's crystal-shaped addition to this museum on Bloor Street opened in 2007.", a: "What is the Royal Ontario Museum?" },
    { q: "Casa Loma was built for this financier, who lost his fortune and the castle in the 1920s.", a: "Who is Sir Henry Pellatt?" } ]},
  { name: "The City Today", clues: [
    { q: "Toronto is the capital city of this province.", a: "What is Ontario?" },
    { q: "Toronto's subways, streetcars and buses are run by this agency, known by three letters.", a: "What is the TTC (Toronto Transit Commission)?" },
    { q: "Toronto's main international airport is named after this former prime minister.", a: "Who is Lester B. Pearson?" },
    { q: "In 1998 Toronto amalgamated with Scarborough, North York, Etobicoke, York and this smaller borough.", a: "What is East York?" },
    { q: "The twin curved towers of Toronto City Hall, opened in 1965, were designed by this Finnish architect.", a: "Who is Viljo Revell?" } ]},
  { name: "Screen & Stage", clues: [
    { q: "Along with Vancouver, Toronto's film and TV industry earned it this Hollywood-inspired nickname.", a: "What is Hollywood North?" },
    { q: "Held every September, this festival hands out the People's Choice Award.", a: "What is the Toronto International Film Festival (TIFF)?" },
    { q: "This CBC sitcom followed a Korean-Canadian family running a convenience store in Toronto.", a: "What is Kim's Convenience?" },
    { q: "This Toronto-set teen drama franchise includes \"Junior High\" and \"The Next Generation\" and launched a future rap superstar.", a: "What is Degrassi?" },
    { q: "Opened in 1894, Massey Hall was a gift to the city from this farm-machinery magnate.", a: "Who is Hart Massey?" } ]},
  { name: "Sports", wild: true, clues: [
    { q: "This team is the only NBA franchise based in Canada.", a: "Who are the Toronto Raptors?" },
    { q: "The Toronto Blue Jays won back-to-back World Series titles in these two consecutive years.", a: "What are 1992 and 1993?" },
    { q: "Toronto's CFL team, which has won the Grey Cup more times than any other franchise.", a: "Who are the Toronto Argonauts?" },
    { q: "This Toronto-born rapper, founder of the OVO label, serves as a global ambassador for the Raptors.", a: "Who is Drake?" },
    { q: "Before becoming the St. Patricks and then the Maple Leafs, Toronto's NHL club played under this name in the league's first season, 1917-18.", a: "What are the Toronto Arenas?" } ]}
]},
{ id: "sports", title: "Sports Night", glyph: "6IX", desc: "Leafs, Jays, Raptors and the buildings they play in.", theme: "linear-gradient(135deg,#1d4ed8,#b91c1c)", categories: [
  { name: "Maple Leafs", clues: [
    { q: "The Maple Leafs last won the Stanley Cup in this year.", a: "What is 1967?" },
    { q: "The Leafs' home since 1999, it opened as the Air Canada Centre.", a: "What is Scotiabank Arena?" },
    { q: "This American-born centre scored 69 goals for the Leafs in the 2023-24 season.", a: "Who is Auston Matthews?" },
    { q: "Captain for a dozen seasons, he scored the empty-net goal that clinched the 1967 Cup.", a: "Who is George Armstrong?" },
    { q: "This owner bought the Toronto St. Patricks in 1927 and renamed them the Maple Leafs.", a: "Who is Conn Smythe?" } ]},
  { name: "Blue Jays", clues: [
    { q: "The Blue Jays play their home games in this downtown stadium with a retractable roof.", a: "What is the Rogers Centre?" },
    { q: "From 1977 to 1989 the Jays played at this stadium on the CNE grounds.", a: "What is Exhibition Stadium?" },
    { q: "Joe Carter's 1993 World Series-winning home run came off this Phillies closer.", a: "Who is Mitch Williams?" },
    { q: "In 2011 this second baseman became the first player inducted into the Hall of Fame as a Blue Jay.", a: "Who is Roberto Alomar?" },
    { q: "The Jays' first-ever game, on a snowy April 7, 1977, was a win over this team.", a: "Who are the Chicago White Sox?" } ]},
  { name: "Raptors", clues: [
    { q: "The Raptors won their first NBA championship in this year.", a: "What is 2019?" },
    { q: "He was named Finals MVP in 2019 and left for the Clippers a month later.", a: "Who is Kawhi Leonard?" },
    { q: "\"Vinsanity\": this Raptor won the 2000 NBA Slam Dunk Contest.", a: "Who is Vince Carter?" },
    { q: "Before moving to the Air Canada Centre in 1999, the Raptors played home games in this building.", a: "What is the SkyDome?" },
    { q: "This point guard, nicknamed Mighty Mouse, was the Raptors' first-ever draft pick in 1995.", a: "Who is Damon Stoudamire?" } ]},
  { name: "Venues", clues: [
    { q: "The Leafs and Raptors share this arena at Bay and Lakeshore.", a: "What is Scotiabank Arena?" },
    { q: "BMO Field at Exhibition Place is home to Toronto FC and this CFL team.", a: "Who are the Toronto Argonauts?" },
    { q: "The Hockey Hall of Fame occupies a former Bank of Montreal building at Yonge and this street.", a: "What is Front Street?" },
    { q: "Woodbine Racetrack hosts this stakes race, run every year since 1860 and renamed in 2023.", a: "What is the King's Plate (formerly the Queen's Plate)?" },
    { q: "Canada's biggest tennis tournament is played at this stadium on the York University campus.", a: "What is Sobeys Stadium (formerly the Aviva Centre)?" } ]},
  { name: "Toronto Firsts", wild: true, clues: [
    { q: "Canada's first subway opened under Yonge Street in this year.", a: "What is 1954?" },
    { q: "Doctors at the Hospital for Sick Children developed this vitamin-enriched infant cereal in 1930.", a: "What is Pablum?" },
    { q: "Insulin was discovered in 1921 at this university.", a: "What is the University of Toronto?" },
    { q: "This Toronto department store issued Canada's first mail-order catalogue in 1884.", a: "What is Eaton's?" },
    { q: "Torontonian Norman Breakey invented this painting tool in 1940 but never profited from it.", a: "What is the paint roller?" } ]}
]},
{ id: "halloween", title: "Haunted Toronto", glyph: "BOO", desc: "Ghost stories, horror films and spooky history.", theme: "linear-gradient(135deg,#ea580c,#3b0764)", categories: [
  { name: "Haunted Places", clues: [
    { q: "This Gothic Revival castle on a hill is Toronto's best-known \"haunted\" tourist stop.", a: "What is Casa Loma?" },
    { q: "This Bond Street museum, the last home of Toronto's first mayor, is famous for reported ghost sightings.", a: "What is Mackenzie House?" },
    { q: "This 1864 jail on Gerrard Street, now part of a hospital, is a fixture of Toronto ghost tours.", a: "What is the Don Jail?" },
    { q: "This disused \"ghost\" subway station beneath Bay station is used for film shoots.", a: "What is Lower Bay?" },
    { q: "Toronto's oldest surviving lighthouse, on the Islands, is said to be haunted by a keeper murdered in 1815.", a: "What is the Gibraltar Point Lighthouse?" } ]},
  { name: "Horror on Screen", clues: [
    { q: "This Toronto-born director of The Fly and Videodrome is the king of body horror.", a: "Who is David Cronenberg?" },
    { q: "Toronto City Hall doubled as Umbrella Corporation headquarters in this 2004 zombie sequel.", a: "What is Resident Evil: Apocalypse?" },
    { q: "Guillermo del Toro's Best Picture winner, shot in Toronto in 2016, is about a woman and an amphibious creature.", a: "What is The Shape of Water?" },
    { q: "The 2004 remake of this George Romero film was shot inside a Thornhill shopping mall.", a: "What is Dawn of the Dead?" },
    { q: "This 1974 sorority-house slasher, shot in Toronto, is considered one of the first of its genre.", a: "What is Black Christmas?" } ]},
  { name: "Spooky History", clues: [
    { q: "Founded in 1850, this Cabbagetown burial ground has a suitably grim name.", a: "What is the Toronto Necropolis?" },
    { q: "Glenn Gould and Timothy Eaton are buried in this large midtown cemetery.", a: "What is Mount Pleasant Cemetery?" },
    { q: "The Great Fire of Toronto destroyed much of downtown in April of this year.", a: "What is 1904?" },
    { q: "This spiral-staircase mansion's name translates from the Ojibwe for \"hill\", and it gave a famous avenue its name.", a: "What is Spadina House?" },
    { q: "This American general died when Fort York's gunpowder magazine exploded during the Battle of York.", a: "Who is Zebulon Pike?" } ]},
  { name: "Halloween Today", clues: [
    { q: "Canada's Wonderland turns into this each October, with haunted mazes and scare actors.", a: "What is Halloween Haunt?" },
    { q: "This haunted-attraction event has run at Exhibition Place every October since the 1990s.", a: "What is Screemers?" },
    { q: "Toronto's biggest Halloween street party takes over Church Street in this neighbourhood.", a: "What is the Village (Church and Wellesley)?" },
    { q: "Started in 2003, this annual shuffle of the undead through downtown is one of the world's oldest.", a: "What is the Toronto Zombie Walk?" },
    { q: "On November 1, this Roncesvalles-area park lines its paths with hundreds of carved jack-o'-lanterns.", a: "What is Sorauren Park?" } ]},
  { name: "Creatures & Critters", wild: true, clues: [
    { q: "Toronto's unofficial mascot, this masked bandit defeated the city's \"animal-proof\" green bins.", a: "What is the raccoon?" },
    { q: "Toronto is known for a dark-furred variety of this common park animal.", a: "What is the black squirrel?" },
    { q: "The Toronto Zoo's giant pandas Er Shun and Da Mao arrived on loan from this country in 2013.", a: "What is China?" },
    { q: "The Royal Ontario Museum's Bat Cave recreates a real cave on this Caribbean island.", a: "What is Jamaica?" },
    { q: "Staff at the Hockey Hall of Fame tell of a ghost by this name, said to be a bank teller who died there in 1953.", a: "Who is Dorothy?" } ]}
]},
{ id: "food", title: "Hogtown Eats", glyph: "YUM", desc: "Markets, drinks, sweets and the dishes Toronto claims.", theme: "linear-gradient(135deg,#b45309,#166534)", categories: [
  { name: "Iconic Eats", clues: [
    { q: "The peameal bacon sandwich is the signature dish of this market at Front and Jarvis.", a: "What is St. Lawrence Market?" },
    { q: "This spiced, flaky Caribbean pastry has been sold at Toronto subway stations for decades.", a: "What is the Jamaican patty?" },
    { q: "Roti, curry wrapped in flatbread, came to Toronto with immigrants from this two-island Caribbean nation.", a: "What is Trinidad and Tobago?" },
    { q: "Opened in 1929 on Victoria Street, this diner is often called Toronto's oldest restaurant.", a: "What is The Senator?" },
    { q: "Toronto's nickname \"Hogtown\" comes from this huge 19th-century pork-packing company.", a: "What is the William Davies Company?" } ]},
  { name: "Markets & Streets", clues: [
    { q: "This bohemian market neighbourhood west of Spadina is a National Historic Site.", a: "What is Kensington Market?" },
    { q: "Downtown Chinatown is centred on this avenue at Dundas.", a: "What is Spadina Avenue?" },
    { q: "Greektown, home of the Taste of the Danforth festival, lines this avenue.", a: "What is the Danforth (Danforth Avenue)?" },
    { q: "Little Italy, with its cafes and the Royal Cinema, runs along this street.", a: "What is College Street?" },
    { q: "The Gerrard India Bazaar, Toronto's South Asian shopping strip, is on this street east of Coxwell.", a: "What is Gerrard Street East?" } ]},
  { name: "Drinks", clues: [
    { q: "This brewery makes its pilsner in a former railway roundhouse beside the CN Tower.", a: "What is Steam Whistle?" },
    { q: "The Distillery District was once the home of this whisky maker, founded in 1832.", a: "What is Gooderham & Worts?" },
    { q: "Ontario's government-run liquor retailer goes by these four letters.", a: "What is the LCBO?" },
    { q: "This King Street West tavern, opened in 1849, claims to be Toronto's oldest.", a: "What is the Wheat Sheaf Tavern?" },
    { q: "By the 1870s Gooderham & Worts was described as the largest distillery in this.", a: "What is the British Empire?" } ]},
  { name: "Sweet Tooth", clues: [
    { q: "This chocolate chain, founded in Toronto in 1913, is named after a War of 1812 heroine.", a: "What is Laura Secord?" },
    { q: "These bite-sized cinnamon-sugar doughnuts are a CNE tradition.", a: "What are Tiny Tom doughnuts?" },
    { q: "This wafer-and-coffee chocolate bar was created by Rowntree in Toronto in 1938.", a: "What is Coffee Crisp?" },
    { q: "Jersey Milk and Crispy Crunch came from this Toronto chocolate company founded by William Neilson.", a: "What is Neilson?" },
    { q: "Cadbury's Gladstone Avenue plant makes this caramel-filled bar with a famous \"secret\".", a: "What is Caramilk?" } ]},
  { name: "Famous Torontonians", wild: true, clues: [
    { q: "This Matrix star grew up in Toronto and attended several of its high schools.", a: "Who is Keanu Reeves?" },
    { q: "This Toronto author wrote The Handmaid's Tale and Alias Grace.", a: "Who is Margaret Atwood?" },
    { q: "Born on University Avenue in 1892, she became silent-film star \"America's Sweetheart\".", a: "Who is Mary Pickford?" },
    { q: "This U of T professor coined \"the medium is the message\".", a: "Who is Marshall McLuhan?" },
    { q: "This urbanist moved to Toronto in 1968 and helped stop the Spadina Expressway.", a: "Who is Jane Jacobs?" } ]}
]},
{ id: "city", title: "Streets & Subways", glyph: "TTC", desc: "Neighbourhoods, transit, the Islands and the streets.", theme: "linear-gradient(135deg,#b91c1c,#1e3a8a)", categories: [
  { name: "Neighbourhoods", clues: [
    { q: "This upscale shopping district north of Bloor was a hippie hangout in the 1960s.", a: "What is Yorkville?" },
    { q: "This east-end neighbourhood is known for its boardwalk and Victoria Day fireworks.", a: "What is the Beaches (the Beach)?" },
    { q: "This neighbourhood got its name from Irish immigrants who grew vegetables in their front yards.", a: "What is Cabbagetown?" },
    { q: "Honest Ed's discount store stood at Bloor and Bathurst in this neighbourhood until 2016.", a: "What is the Annex?" },
    { q: "This west-end neighbourhood stayed \"dry\", with no alcohol sales, from 1904 until 2000.", a: "What is the Junction?" } ]},
  { name: "The TTC", clues: [
    { q: "Toronto's first subway line opened under this street in 1954.", a: "What is Yonge Street?" },
    { q: "Line 1 carries the names of these two streets.", a: "What are Yonge and University?" },
    { q: "The 501 streetcar, one of the longest routes in North America, runs along this street.", a: "What is Queen Street?" },
    { q: "Line 3, the Scarborough RT, closed for good in this year.", a: "What is 2023?" },
    { q: "The \"ghost\" Lower Bay station was in regular service for only six months, during this year.", a: "What is 1966?" } ]},
  { name: "Streets", clues: [
    { q: "Long billed as the world's longest street, it divides Toronto's east from its west.", a: "What is Yonge Street?" },
    { q: "Canada's big banks are headquartered on this street, a synonym for Canadian finance.", a: "What is Bay Street?" },
    { q: "This street's West stretch is known for its boutiques, galleries and the old MuchMusic building.", a: "What is Queen Street?" },
    { q: "This avenue's name comes from an Ojibwe word for \"hill\" or \"little hill\".", a: "What is Spadina Avenue?" },
    { q: "In 2023 city council renamed Yonge-Dundas Square to this.", a: "What is Sankofa Square?" } ]},
  { name: "Islands & Waterfront", clues: [
    { q: "This small amusement park with an antique carousel is on Centre Island.", a: "What is Centreville?" },
    { q: "The downtown airport on the Islands is named after this First World War flying ace.", a: "Who is Billy Bishop?" },
    { q: "This Island beach is officially clothing-optional.", a: "What is Hanlan's Point?" },
    { q: "This Island community of about 250 homes sits at the eastern end of the chain.", a: "What is Ward's Island?" },
    { q: "The Islands were a peninsula until a storm cut the Eastern Gap in this year.", a: "What is 1858?" } ]},
  { name: "Comedy", wild: true, clues: [
    { q: "This improv theatre's Toronto branch launched John Candy, Eugene Levy and Catherine O'Hara.", a: "What is The Second City?" },
    { q: "This 1976-84 sketch show about a tiny TV station grew out of Second City Toronto.", a: "What is SCTV?" },
    { q: "Jim Carrey got his start in the 1970s at this Toronto comedy club chain founded by Mark Breslin.", a: "What is Yuk Yuk's?" },
    { q: "This Scarborough native played Austin Powers and voiced Shrek.", a: "Who is Mike Myers?" },
    { q: "Born in Toronto in 1944, he created Saturday Night Live.", a: "Who is Lorne Michaels?" } ]}
]},
{ id: "arts", title: "Lights & Sound", glyph: "ART", desc: "Music, television, theatre and the festivals.", theme: "linear-gradient(135deg,#7e22ce,#0e7490)", categories: [
  { name: "Music", clues: [
    { q: "This Scarborough-raised singer of \"Blinding Lights\" headlined the 2021 Super Bowl halftime show.", a: "Who is The Weeknd?" },
    { q: "Formed in Willowdale in 1968, this prog-rock trio recorded \"Tom Sawyer\".", a: "Who are Rush?" },
    { q: "This Scarborough band sang \"If I Had $1000000\" and the Big Bang Theory theme.", a: "Who are the Barenaked Ladies?" },
    { q: "This rock legend was born in Toronto in 1945 and sang \"Heart of Gold\".", a: "Who is Neil Young?" },
    { q: "The Rolling Stones played a surprise 1977 club show at this Spadina Avenue venue.", a: "What is the El Mocambo?" } ]},
  { name: "Television", clues: [
    { q: "This Toronto-made CBC sitcom created by Eugene and Dan Levy swept the comedy Emmys in 2020.", a: "What is Schitt's Creek?" },
    { q: "This legal drama set in New York, with Meghan Markle in the cast, was shot in Toronto.", a: "What is Suits?" },
    { q: "This dystopian series based on a Margaret Atwood novel is filmed in and around Toronto.", a: "What is The Handmaid's Tale?" },
    { q: "Ernie Coombs hosted this CBC children's show with Casey and Finnegan from 1967 to 1996.", a: "What is Mr. Dressup?" },
    { q: "Paul Gross played a Mountie in Chicago in this 1990s series shot mostly in Toronto.", a: "What is Due South?" } ]},
  { name: "Theatre", clues: [
    { q: "This family name is on Toronto's biggest theatre company and a street-sign-style marquee on King Street.", a: "What is Mirvish?" },
    { q: "Opened in 1907, this King Street theatre is the oldest continuously operating legitimate theatre in North America.", a: "What is the Royal Alexandra Theatre?" },
    { q: "The Elgin and this theatre form the world's last operating double-decker Edwardian theatre.", a: "What is the Winter Garden Theatre?" },
    { q: "Phantom of the Opera ran for ten years at this Yonge Street theatre, now named for Ed Mirvish.", a: "What is the Pantages Theatre?" },
    { q: "This opera house, opened in 2006, is home to the Canadian Opera Company and the National Ballet.", a: "What is the Four Seasons Centre for the Performing Arts?" } ]},
  { name: "Festivals", clues: [
    { q: "Canada's music awards, first handed out in Toronto in 1970, are named after broadcast regulator Pierre Juneau.", a: "What are the Junos?" },
    { q: "This Caribbean carnival, with its Grand Parade along Lake Shore Boulevard, began in 1967.", a: "What is Caribana (Toronto Caribbean Carnival)?" },
    { q: "North America's largest documentary film festival takes its name from these two words.", a: "What is Hot Docs?" },
    { q: "This June festival's parade is one of the largest of its kind in the world.", a: "What is Pride Toronto?" },
    { q: "This Toronto-based prize for the best Canadian album of the year is named after a star.", a: "What is the Polaris Music Prize?" } ]},
  { name: "By the Numbers", wild: true, clues: [
    { q: "Toronto's original telephone area code.", a: "What is 416?" },
    { q: "Rounded to the nearest hundred thousand, Toronto's population in the 2021 census.", a: "What is 2.8 million?" },
    { q: "After a 2018 cut, Toronto city council has this many wards.", a: "What is 25?" },
    { q: "The 1998 amalgamation merged this many municipalities into one city.", a: "What is six?" },
    { q: "Union Station, Canada's busiest transportation hub, opened in this year.", a: "What is 1927?" } ]}
]},
{ id: "laughs", title: "Landmarks & Laugh Tracks", glyph: "LOL", desc: "Toronto landmarks meet the sitcoms of the '80s to the 2010s.", theme: "linear-gradient(135deg,#0f766e,#c2410c)", categories: [
  { name: "Skyline & Streets", clues: [
    { q: "The EdgeWalk on this tower lets visitors walk hands-free around its outside, 356 metres above the ground.", a: "What is the CN Tower?" },
    { q: "This wedge-shaped building at Front and Church, completed in 1892, was built for distiller George Gooderham.", a: "What is the Gooderham (Flatiron) Building?" },
    { q: "The arches over the reflecting pool in Nathan Phillips Square are named for this ideal.", a: "What is freedom (the Freedom Arches)?" },
    { q: "The giant illuminated 3D TORONTO sign in Nathan Phillips Square was installed for these games in 2015.", a: "What are the Pan Am Games?" },
    { q: "This architect designed both Old City Hall, finished in 1899, and Casa Loma.", a: "Who is E. J. Lennox?" } ]},
  { name: "Parks & Hidden Gems", clues: [
    { q: "This big west-end park is home to Grenadier Pond and a small zoo.", a: "What is High Park?" },
    { q: "These Scarborough cliffs were named by Elizabeth Simcoe after cliffs in Scarborough, England.", a: "What are the Scarborough Bluffs?" },
    { q: "This attraction at the foot of the CN Tower has an underwater tunnel with a moving walkway.", a: "What is Ripley's Aquarium of Canada?" },
    { q: "This Toronto-born architect designed the Art Gallery of Ontario's glass-and-wood renovation, opened in 2008.", a: "Who is Frank Gehry?" },
    { q: "The Art Deco R.C. Harris water plant in the Beaches is nicknamed this.", a: "What is the Palace of Purification?" } ]},
  { name: "'80s & '90s Sitcoms", clues: [
    { q: "Jerry, George, Elaine and Kramer hang out at Monk's Café on this show.", a: "What is Seinfeld?" },
    { q: "Dorothy, Rose, Blanche and Sophia share a house in Miami on this sitcom.", a: "What is The Golden Girls?" },
    { q: "This Cheers spinoff followed a psychiatrist with a call-in radio show in Seattle.", a: "What is Frasier?" },
    { q: "Michael J. Fox played young Republican Alex P. Keaton on this sitcom.", a: "What is Family Ties?" },
    { q: "Judge Harry Stone presided over a Manhattan courtroom after dark on this NBC sitcom.", a: "What is Night Court?" } ]},
  { name: "2000s & 2010s Sitcoms", clues: [
    { q: "Michael Scott manages the Scranton branch of Dunder Mifflin on this show.", a: "What is The Office?" },
    { q: "Sheldon and Leonard are Caltech physicists on this sitcom.", a: "What is The Big Bang Theory?" },
    { q: "The Dunphys, the Pritchetts and the Tuckers are the families on this sitcom.", a: "What is Modern Family?" },
    { q: "Leslie Knope works for the parks department of Pawnee, Indiana, on this show.", a: "What is Parks and Recreation?" },
    { q: "Joel McHale leads a study group at Greendale, a community college, on this NBC sitcom.", a: "What is Community?" } ]},
  { name: "Ontario-Born Sitcom Stars", wild: true, clues: [
    { q: "This Toronto-born actor played lawyer Will Truman on Will & Grace.", a: "Who is Eric McCormack?" },
    { q: "This Toronto-born actor played the magician Gob Bluth on Arrested Development.", a: "Who is Will Arnett?" },
    { q: "This Toronto-born Kids in the Hall member played news director Dave Nelson on NewsRadio.", a: "Who is Dave Foley?" },
    { q: "Born in Brantford, he played Bill McNeal on NewsRadio and voiced Troy McClure on The Simpsons.", a: "Who is Phil Hartman?" },
    { q: "Born in Kirkland Lake, he played Dr. Jason Seaver on Growing Pains.", a: "Who is Alan Thicke?" } ]}
]},
{ id: "rad", title: "Big Hair & Headlines", glyph: "RAD", desc: "Celebrity gossip, music, fads and headlines from the '80s and '90s.", theme: "linear-gradient(135deg,#db2777,#0891b2)", categories: [
  { name: "Celebrity Weddings", clues: [
    { q: "In 1986 Prince Andrew married this redhead, nicknamed Fergie.", a: "Who is Sarah Ferguson?" },
    { q: "Madonna married this actor in 1985 on a Malibu clifftop while news helicopters circled overhead.", a: "Who is Sean Penn?" },
    { q: "Bruce Willis married this actress in 1987.", a: "Who is Demi Moore?" },
    { q: "This supermodel married Richard Gere in Las Vegas in 1991.", a: "Who is Cindy Crawford?" },
    { q: "In 1994 Lisa Marie Presley quietly married this pop star in the Dominican Republic.", a: "Who is Michael Jackson?" } ]},
  { name: "Music Moments", clues: [
    { q: "This 1985 charity concert was held in London and Philadelphia on the same day.", a: "What is Live Aid?" },
    { q: "Michael Jackson co-wrote the 1985 charity single \"We Are the World\" with this singer.", a: "Who is Lionel Richie?" },
    { q: "In 1990 this duo lost their Grammy after it came out that they didn't sing on their own records.", a: "Who are Milli Vanilli?" },
    { q: "This Canadian's 1991 ballad spent a record 16 straight weeks at No. 1 in the UK.", a: "Who is Bryan Adams?" },
    { q: "Michael Jackson's Thriller won a record eight Grammys in this year.", a: "What is 1984?" } ]},
  { name: "Fads & Crazes", clues: [
    { q: "This colourful cube puzzle, invented by a Hungarian architecture professor, was an early-'80s craze.", a: "What is the Rubik's Cube?" },
    { q: "These furry, chattering electronic toys caused a holiday shopping frenzy in 1998.", a: "What are Furbies?" },
    { q: "Ty's little bean-filled stuffed animals became a late-'90s collecting mania.", a: "What are Beanie Babies?" },
    { q: "These dolls, each sold with adoption papers, sparked store stampedes at Christmas 1983.", a: "What are Cabbage Patch Kids?" },
    { q: "The '90s cardboard discs called pogs took their name from the bottle caps of this Hawaiian juice.", a: "What is POG (passion fruit, orange and guava)?" } ]},
  { name: "Celebrity Gossip", clues: [
    { q: "The \"People's Princess\", she finalized her divorce from Prince Charles in 1996.", a: "Who is Princess Diana?" },
    { q: "Brothers Liam and Noel Gallagher feuded constantly as the frontmen of this Britpop band.", a: "Who are Oasis?" },
    { q: "In the Spice Girls, Victoria Adams went by this nickname.", a: "What is Posh Spice?" },
    { q: "In 1999 Posh Spice married this English footballer.", a: "Who is David Beckham?" },
    { q: "In 1993 this singer swapped his name for an unpronounceable symbol.", a: "Who is Prince?" } ]},
  { name: "Canadian Headlines", wild: true, clues: [
    { q: "In 1988 the Edmonton Oilers traded Wayne Gretzky to this team.", a: "Who are the Los Angeles Kings?" },
    { q: "In 1984 this pope drew huge crowds to an open-air Mass at Toronto's Downsview airfield.", a: "Who is Pope John Paul II?" },
    { q: "This singer from Timmins, Ontario, released Come On Over in 1997, the best-selling album ever by a female country artist.", a: "Who is Shania Twain?" },
    { q: "Toronto bid for the 1996 Summer Olympics but lost to this city.", a: "What is Atlanta?" },
    { q: "Céline Dion won the 1988 Eurovision Song Contest representing this country.", a: "What is Switzerland?" } ]}
]},
{ id: "decades", title: "Decades Mixtape", glyph: "MIX", desc: "General trivia from the '70s, '80s and '90s, plus nighttime soaps.", theme: "linear-gradient(135deg,#ca8a04,#9333ea)", categories: [
  { name: "The '70s", clues: [
    { q: "This Swedish group won Eurovision in 1974 with \"Waterloo\".", a: "Who are ABBA?" },
    { q: "Steve Jobs co-founded Apple in 1976 with this engineer.", a: "Who is Steve Wozniak?" },
    { q: "This U.S. president resigned in 1974.", a: "Who is Richard Nixon?" },
    { q: "Gary Dahl made a fortune in 1975 selling ordinary stones in a box as this.", a: "What is the Pet Rock?" },
    { q: "In 1975 Canadian weather forecasts switched to this temperature scale.", a: "What is Celsius?" } ]},
  { name: "The '80s", clues: [
    { q: "This Nintendo plumber got his own hit game, Super ___ Bros., in 1985.", a: "Who is Mario?" },
    { q: "The wall dividing this city came down in 1989.", a: "What is Berlin?" },
    { q: "Pac-Man was first released in 1980 in this country.", a: "What is Japan?" },
    { q: "Canada's one-dollar coin, introduced in 1987, got this nickname from the bird on it.", a: "What is the loonie?" },
    { q: "Invented by two Montreal journalists in 1979, this question-and-answer board game was an '80s craze.", a: "What is Trivial Pursuit?" } ]},
  { name: "The '90s", clues: [
    { q: "This 1990s song by Los del Río set off a worldwide line-dance craze.", a: "What is the Macarena?" },
    { q: "Dolly, the first mammal cloned from an adult cell, was this kind of animal.", a: "What is a sheep?" },
    { q: "The fear that computers would fail when dates rolled over to 2000 was known by this three-character name.", a: "What is Y2K?" },
    { q: "Canada's two-dollar coin, introduced in 1996, got this nickname.", a: "What is the toonie?" },
    { q: "In 1999 Canada created this territory, its newest.", a: "What is Nunavut?" } ]},
  { name: "Nighttime Soaps", clues: [
    { q: "\"Who shot J.R.?\" kept viewers guessing for months in 1980 on this oil-family soap.", a: "What is Dallas?" },
    { q: "Joan Collins played the scheming Alexis Carrington on this soap.", a: "What is Dynasty?" },
    { q: "Heather Locklear's Amanda Woodward ran an ad agency on this soap set around an L.A. apartment complex.", a: "What is Melrose Place?" },
    { q: "This Dallas spinoff followed Gary and Valene Ewing on a California cul-de-sac.", a: "What is Knots Landing?" },
    { q: "Jane Wyman ruled a California wine empire as Angela Channing on this soap.", a: "What is Falcon Crest?" } ]},
  { name: "Toronto Then", wild: true, clues: [
    { q: "Ontario Place, with its Cinesphere dome, opened on the waterfront in this decade.", a: "What are the 1970s (1971)?" },
    { q: "This downtown mall, with a glass roof and a flock of sculpted Canada geese, opened in 1977.", a: "What is the Eaton Centre?" },
    { q: "This big zoo opened in Scarborough's Rouge Valley in 1974.", a: "What is the Toronto Zoo?" },
    { q: "This round, glass-walled concert hall, home of the Toronto Symphony, opened in 1982.", a: "What is Roy Thomson Hall?" },
    { q: "Canada's Wonderland opened in Vaughan in this year.", a: "What is 1981?" } ]}
]},
{ id: "badabing", title: "Bada Bing Grab Bag", glyph: "BING", desc: "The Sopranos, '70s and '80s pop culture, basketball and geography.", theme: "linear-gradient(135deg,#7f1d1d,#1e40af)", categories: [
  { name: "The Sopranos", clues: [
    { q: "The Sopranos is set in this U.S. state.", a: "What is New Jersey?" },
    { q: "This actor played Tony Soprano.", a: "Who is James Gandolfini?" },
    { q: "Tony and his crew do business in the back office of this strip club.", a: "What is the Bada Bing?" },
    { q: "Tony confides in this psychiatrist, played by Lorraine Bracco.", a: "Who is Dr. Jennifer Melfi?" },
    { q: "The series ended in 2007 with a sudden cut to black while this Journey song played.", a: "What is \"Don't Stop Believin'\"?" } ]},
  { name: "'70s & '80s Music, Sports & Movies", clues: [
    { q: "This 1977 space film introduced Luke Skywalker and Darth Vader.", a: "What is Star Wars?" },
    { q: "Queen's six-minute 1975 single mixed ballad, opera and hard rock.", a: "What is \"Bohemian Rhapsody\"?" },
    { q: "The U.S. hockey team's 1980 Olympic upset of the Soviet Union is known by this name.", a: "What is the Miracle on Ice?" },
    { q: "Muhammad Ali beat George Foreman in 1974's \"Rumble in the Jungle\" in this country.", a: "What is Zaire (now the Democratic Republic of the Congo)?" },
    { q: "This American ended Björn Borg's run of five straight Wimbledon titles in 1981.", a: "Who is John McEnroe?" } ]},
  { name: "Basketball", clues: [
    { q: "This Canadian invented basketball in 1891.", a: "Who is James Naismith?" },
    { q: "Michael Jordan won six NBA championships with this team.", a: "Who are the Chicago Bulls?" },
    { q: "The first game in NBA history, in 1946, was played in this city.", a: "What is Toronto?" },
    { q: "This point guard from Victoria, B.C., won back-to-back NBA MVP awards in 2005 and 2006.", a: "Who is Steve Nash?" },
    { q: "Naismith's first game used peach baskets and this kind of ball.", a: "What is a soccer ball?" } ]},
  { name: "Geography", clues: [
    { q: "This city is Canada's capital.", a: "What is Ottawa?" },
    { q: "This river, the largest in South America, flows into the Atlantic from Brazil.", a: "What is the Amazon?" },
    { q: "This is the world's largest hot desert.", a: "What is the Sahara?" },
    { q: "Canada's coastline touches the Atlantic, the Pacific and this ocean.", a: "What is the Arctic Ocean?" },
    { q: "This mountain kingdom is completely surrounded by South Africa.", a: "What is Lesotho?" } ]},
  { name: "Toronto", wild: true, clues: [
    { q: "This Great Lake lines Toronto's waterfront.", a: "What is Lake Ontario?" },
    { q: "Founded as King's College in 1827, it is Toronto's oldest university.", a: "What is the University of Toronto?" },
    { q: "Toronto's PATH network is the world's largest of these, by Guinness's count.", a: "What is an underground shopping complex?" },
    { q: "This park near Jarvis and Carlton has a glass Palm House built in 1910.", a: "What is Allan Gardens?" },
    { q: "The Leslie Street Spit, a man-made peninsula, is officially this park.", a: "What is Tommy Thompson Park?" } ]}
]},
{ id: "soapspop", title: "Soaps & Synth-Pop", glyph: "POP", desc: "Gilmore Girls, General Hospital, Who Am I?, pop culture and '80s hits.", theme: "linear-gradient(135deg,#be185d,#0e7490)", categories: [
  { name: "Gilmore Girls", clues: [
    { q: "Lorelai and Rory Gilmore live in this fictional Connecticut town.", a: "What is Stars Hollow?" },
    { q: "This diner owner, played by Scott Patterson, keeps Lorelai supplied with coffee.", a: "Who is Luke Danes?" },
    { q: "After graduating from Chilton, Rory goes to this Ivy League university.", a: "What is Yale?" },
    { q: "Lorelai and her best friend Sookie open this inn together.", a: "What is the Dragonfly Inn?" },
    { q: "Luke's nephew and one of Rory's boyfriends, he was played by Milo Ventimiglia.", a: "Who is Jess Mariano?" } ]},
  { name: "General Hospital", clues: [
    { q: "General Hospital has aired on this U.S. network since 1963.", a: "What is ABC?" },
    { q: "About 30 million viewers watched this couple's 1981 wedding, a record for a daytime soap.", a: "Who are Luke and Laura?" },
    { q: "General Hospital is set in this fictional New York city.", a: "What is Port Charles?" },
    { q: "While playing Dr. Noah Drake in the early '80s, this actor had a hit with \"Jessie's Girl\".", a: "Who is Rick Springfield?" },
    { q: "This Hollywood legend guest-starred as Helena Cassadine around Luke and Laura's wedding.", a: "Who is Elizabeth Taylor?" } ]},
  { name: "Who Am I?", clues: [
    { q: "I played space smuggler Han Solo and whip-cracking archaeologist Indiana Jones.", a: "Who is Harrison Ford?" },
    { q: "I sang \"Like a Virgin\" and \"Material Girl\" and got crowned the Queen of Pop.", a: "Who is Madonna?" },
    { q: "I won an Oscar for Ghost, played a lounge singer hiding in a convent in Sister Act, and co-host The View.", a: "Who is Whoopi Goldberg?" },
    { q: "I played lovable Andy Dwyer on Parks and Recreation, then became Star-Lord in Guardians of the Galaxy.", a: "Who is Chris Pratt?" },
    { q: "I broke out as a charming hitchhiker in Thelma & Louise and won my first acting Oscar for Once Upon a Time in Hollywood.", a: "Who is Brad Pitt?" } ]},
  { name: "'80s Music Hits", clues: [
    { q: "Cyndi Lauper's 1983 hit says girls just want to have this.", a: "What is fun?" },
    { q: "This Rick Astley hit from 1987 became the internet prank known as rickrolling.", a: "What is \"Never Gonna Give You Up\"?" },
    { q: "Montreal's Corey Hart sang about wearing these at night in 1984.", a: "What are sunglasses?" },
    { q: "This Norwegian band's \"Take On Me\" video mixed live action with pencil-sketch animation.", a: "Who are a-ha?" },
    { q: "Dexys Midnight Runners topped the charts in 1982 with \"Come On\" and this name.", a: "What is Eileen?" } ]},
  { name: "Pop Culture", wild: true, clues: [
    { q: "This Canadian teen, discovered on YouTube, released \"Baby\" in 2010.", a: "Who is Justin Bieber?" },
    { q: "In 2016 this phone game had people roaming parks to catch virtual creatures.", a: "What is Pokémon Go?" },
    { q: "This singer from Mission, B.C., had 2012's song of the summer with \"Call Me Maybe\".", a: "Who is Carly Rae Jepsen?" },
    { q: "The 2014 Ice Bucket Challenge raised money for research into this disease.", a: "What is ALS?" },
    { q: "In 2013 \"selfie\" was named Word of the Year by this dictionary publisher.", a: "What is Oxford Dictionaries?" } ]}
]},
{ id: "traitors", title: "Traitors & Tiaras", glyph: "TNT", desc: "The Traitors US, Real Housewives of Beverly Hills, horror villains, famous authors and Canada.", theme: "linear-gradient(135deg,#4c1d95,#9f1239)", categories: [
  { name: "The Traitors US", clues: [
    { q: "This Scottish actor hosts The Traitors US in a parade of flamboyant outfits.", a: "Who is Alan Cumming?" },
    { q: "The Traitors US streams on this NBCUniversal service.", a: "What is Peacock?" },
    { q: "The Traitors US is filmed at this castle in the Scottish Highlands.", a: "What is Ardross Castle?" },
    { q: "This Survivor legend won season 1 as a Traitor.", a: "Who is Cirie Fields?" },
    { q: "This Love Island USA star won season 4 in 2026 as a Traitor, taking the whole pot.", a: "Who is Rob Rausch?" } ]},
  { name: "Real Housewives of Beverly Hills", clues: [
    { q: "The Real Housewives of Beverly Hills airs on this cable network.", a: "What is Bravo?" },
    { q: "Lisa Vanderpump's restaurant SUR gave rise to this spinoff series.", a: "What is Vanderpump Rules?" },
    { q: "Kyle Richards is the aunt of this famous hotel heiress.", a: "Who is Paris Hilton?" },
    { q: "Kyle's husband Mauricio Umansky founded this luxury real estate firm.", a: "What is The Agency?" },
    { q: "A season 9 feud over a rescue dog adopted from Vanderpump Dogs got this nickname.", a: "What is Puppygate?" } ]},
  { name: "Hollywood Horror Villains", clues: [
    { q: "This villain with a bladed glove stalks teenagers in their dreams on Elm Street.", a: "Who is Freddy Krueger?" },
    { q: "This hockey-masked killer haunts Camp Crystal Lake in the Friday the 13th films.", a: "Who is Jason Voorhees?" },
    { q: "This masked killer stalks Haddonfield, Illinois, in the Halloween films.", a: "Who is Michael Myers?" },
    { q: "This doll, possessed by a killer's soul, first appeared in 1988's Child's Play.", a: "Who is Chucky?" },
    { q: "In the Saw films, this puppet on a tricycle delivers Jigsaw's messages.", a: "Who is Billy?" } ]},
  { name: "Famous Authors", clues: [
    { q: "She wrote the Harry Potter series.", a: "Who is J.K. Rowling?" },
    { q: "He wrote Carrie, The Shining and It.", a: "Who is Stephen King?" },
    { q: "She wrote the Twilight series.", a: "Who is Stephenie Meyer?" },
    { q: "His A Song of Ice and Fire novels became Game of Thrones.", a: "Who is George R.R. Martin?" },
    { q: "This Prince Edward Island author published Anne of Green Gables in 1908.", a: "Who is L.M. Montgomery?" } ]},
  { name: "Canada", wild: true, clues: [
    { q: "This is Canada's official national winter sport.", a: "What is hockey?" },
    { q: "Canada adopted the maple leaf flag in this year.", a: "What is 1965?" },
    { q: "This is Canada's largest province by area.", a: "What is Quebec?" },
    { q: "\"O Canada\" was first written in 1880 in this language.", a: "What is French?" },
    { q: "This is Canada's only officially bilingual province.", a: "What is New Brunswick?" } ]}
]},
{ id: "wizards", title: "Wizards & Cosmopolitans", glyph: "WIZ", desc: "Harry Potter, Beverly Hills 90210, Game of Thrones, Sex and the City and Batman.", theme: "linear-gradient(135deg,#7c2d12,#1e3a8a)", categories: [
  { name: "Harry Potter", clues: [
    { q: "Harry learns magic at this school.", a: "What is Hogwarts?" },
    { q: "The Sorting Hat places Harry in this house.", a: "What is Gryffindor?" },
    { q: "Harry's snowy owl has this name.", a: "What is Hedwig?" },
    { q: "The Hogwarts Express leaves King's Cross from this platform.", a: "What is Platform 9¾?" },
    { q: "This disarming spell became Harry's signature move.", a: "What is Expelliarmus?" } ]},
  { name: "Beverly Hills, 90210", clues: [
    { q: "The 90210 in the title is this kind of code.", a: "What is a ZIP code?" },
    { q: "These twins from Minnesota were at the centre of the early seasons.", a: "Who are Brandon and Brenda Walsh?" },
    { q: "The gang hangs out at this diner.", a: "What is the Peach Pit?" },
    { q: "Luke Perry played this brooding rebel.", a: "Who is Dylan McKay?" },
    { q: "Tori Spelling, whose father produced the show, played this character.", a: "Who is Donna Martin?" } ]},
  { name: "Game of Thrones", clues: [
    { q: "The great houses of Westeros battle to sit on this.", a: "What is the Iron Throne?" },
    { q: "Daenerys Targaryen is called the Mother of these.", a: "What are dragons?" },
    { q: "These are the Stark family words.", a: "What is \"Winter is coming\"?" },
    { q: "Hodor's name turns out to come from this phrase.", a: "What is \"Hold the door\"?" },
    { q: "Jon Snow's real name, revealed in season 7.", a: "What is Aegon Targaryen?" } ]},
  { name: "Sex and the City", clues: [
    { q: "Sarah Jessica Parker plays this columnist.", a: "Who is Carrie Bradshaw?" },
    { q: "Carrie's on-again, off-again love goes by this nickname.", a: "Who is Mr. Big?" },
    { q: "Carrie's favourite shoes come from this designer, Manolo ___.", a: "What is Blahnik?" },
    { q: "Carrie, Charlotte, Miranda and this publicist make up the foursome.", a: "Who is Samantha Jones?" },
    { q: "Carrie writes her column for this fictional newspaper.", a: "What is the New York Star?" } ]},
  { name: "Batman", wild: true, clues: [
    { q: "Batman's secret identity.", a: "Who is Bruce Wayne?" },
    { q: "Batman protects this city.", a: "What is Gotham City?" },
    { q: "This loyal butler looks after Bruce Wayne.", a: "Who is Alfred Pennyworth?" },
    { q: "Heath Ledger won an Oscar for playing the Joker in this 2008 film.", a: "What is The Dark Knight?" },
    { q: "Batman first appeared in Detective Comics #27 in this year.", a: "What is 1939?" } ]}
]}
];
window.TRIVIA_VALUES = [100, 200, 300, 400, 500];
