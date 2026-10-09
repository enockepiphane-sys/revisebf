// Questions officielles (liste des leçons du Burkina Faso). Une ligne d'import par fichier.
import type { BLecon } from "../banque";
import hg6 from "./6e-histoire-geographie";
import svt6 from "./6e-svt";
import maths6 from "./6e-mathematiques";
import hg5 from "./5e-histoire-geographie";
import svt5 from "./5e-svt";
import maths5 from "./5e-mathematiques";
import hg4 from "./4e-histoire-geographie";
import pc4 from "./4e-physique-chimie";
import hg3 from "./3e-histoire-geographie";

export const NOUVELLE: Record<string, Record<string, BLecon[]>> = {
  "6e": {
    "histoire-geographie": hg6,
    svt: svt6,
    mathematiques: maths6,
  },
  "5e": {
    "histoire-geographie": hg5,
    svt: svt5,
    mathematiques: maths5,
  },
  "4e": {
    "histoire-geographie": hg4,
    "physique-chimie": pc4,
  },
  "3e": {
    "histoire-geographie": hg3,
  },
};
