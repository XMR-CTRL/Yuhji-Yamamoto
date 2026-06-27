export interface LoreChapter {
  id: string;
  year: string;
  title: string;
  subtitle: string;
  description: string;
  detail: string;
}

export const loreChapters: LoreChapter[] = [
  {
    id: "founding",
    year: "1987",
    title: "The Founding Bell",
    subtitle: "The year the gates opened",
    description:
      "Gakuran Academy opened where the old district used to burn. The founders thought rules would fix the chaos. They were wrong.",
    detail:
      "The first student council wrote the Code. Clubs became factions overnight: Kendo, Archery, Delinquents, Occult. Every club wanted the same thing. Power.",
  },
  {
    id: "blood-oath",
    year: "2003",
    title: "The Blood Oath",
    subtitle: "When the courtyard turned red",
    description:
      "Kendo and the Delinquent Union fought a winter duel in the old courtyard. Nobody won. The oath was signed in snow and blood.",
    detail:
      "Seventeen students went to the hospital. The council made a deal: clubs would settle territory through the Blood Oath Cup, not street fights. Every year since, someone bleeds for it.",
  },
  {
    id: "silent-reign",
    year: "2019",
    title: "Silent Reign",
    subtitle: "The council stopped pretending",
    description:
      "President Shinonome took emergency powers after the Occult Incident. Curfews, informants, public trials. Dissent went underground.",
    detail:
      "Now the White Masks walk the halls. Student enforcers in blank gakuran. They only answer to the council. People say they do not speak because they have no tongues.",
  },
  {
    id: "broken-seal",
    year: "2024",
    title: "The Broken Seal",
    subtitle: "You arrive now",
    description:
      "This year the seal under the east wing cracked. Something old is waking up beneath the gym.",
    detail:
      "Transfer students keep vanishing. Club captains get unsigned letters written in ash. The council calls it rumors. The Occult Club calls it prophecy. One of them is right.",
    },
];

export interface Faction {
  id: string;
  name: string;
  tagline: string;
  color: string;
  territory: string;
  leader: string;
  description: string;
  crest: string;
}

export const factions: Faction[] = [
  {
    id: "council",
    name: "Student Council",
    tagline: "Order through fear",
    color: "#f2f0e9",
    territory: "Central Tower",
    leader: "President Shinonome",
    description:
      "They run the academy from the top floor. Their word is law. Their silence is worse.",
    crest: "C",
  },
  {
    id: "kendo",
    name: "Kendo Club",
    tagline: "Steel in stillness",
    color: "#3b82f6",
    territory: "North Dojo",
    leader: "Captain Ren",
    description:
      "Discipline first. Honor second. They train until their hands bleed, then train more. Do not mistake manners for weakness.",
    crest: "K",
  },
  {
    id: "delinquents",
    name: "Delinquent Union",
    tagline: "Burn the rules",
    color: "#ff2a2a",
    territory: "South Rooftops",
    leader: "Jagi",
    description:
      "Unbuttoned collars, black market goods, and a long memory for every slight. They do not forgive. They do not forget.",
    crest: "D",
  },
  {
    id: "occult",
    name: "Occult Club",
    tagline: "The veil is thin",
    color: "#a855f7",
    territory: "East Basement",
    leader: "Miko",
    description:
      "They study what the academy buried. Lately, the buried has started studying them back.",
    crest: "O",
  },
];

export interface Character {
  id: string;
  name: string;
  role: string;
  faction: string;
  quote: string;
  color: string;
  alias: string;
}

export const characters: Character[] = [
  {
    id: "shinonome",
    name: "Shinonome",
    role: "Student Council President",
    faction: "Student Council",
    quote: "The school does not need heroes. It needs examples.",
    color: "#f2f0e9",
    alias: "The Iron Chair",
  },
  {
    id: "ren",
    name: "Ren",
    role: "Kendo Captain",
    faction: "Kendo Club",
    quote: "One perfect strike ends every argument.",
    color: "#3b82f6",
    alias: "The Silent Blade",
  },
  {
    id: "jagi",
    name: "Jagi",
    role: "Delinquent King",
    faction: "Delinquent Union",
    quote: "Rules are just confessions of cowardice.",
    color: "#ff2a2a",
    alias: "The Rooftop Crown",
  },
  {
    id: "miko",
    name: "Miko",
    role: "Occult President",
    faction: "Occult Club",
    quote: "The bell rings thirteen times for those who listen.",
    color: "#a855f7",
    alias: "The Ash Speaker",
  },
];

export interface WorldZone {
  id: string;
  name: string;
  type: string;
  danger: number;
  description: string;
}

export const worldZones: WorldZone[] = [
  {
    id: "tower",
    name: "Central Tower",
    type: "Government",
    danger: 2,
    description: "The council's throne room. Cameras in every corner. Elevators need student rank.",
  },
  {
    id: "dojo",
    name: "North Dojo",
    type: "Training",
    danger: 5,
    description: "Bamboo floors stained with resolve. Kendo Club owns this place after sundown.",
  },
  {
    id: "rooftops",
    name: "South Rooftops",
    type: "Black Market",
    danger: 8,
    description: "The unofficial economy of Gakuran. Fights, deals, and secrets all happen above the skyline.",
  },
  {
    id: "basement",
    name: "East Basement",
    type: "Forbidden",
    danger: 10,
    description: "Sealed after the 2019 incident. The Occult Club knows a way in. Not everyone comes out.",
  },
];
