import { Chord, ChordName } from "./chord";
import { Note } from "./note";
import { getNotesByIntervals } from "./getNotesByIntervals";
import { Interval, interval } from "./interval";

export type ScaleName =
  | "Natural Minor"
  | "Major"
  | "Mixolydian"
  | "Dorian"
  | "Phrygian"
  | "Lydian"
  | "Locrian"
  | "Harmonic Minor"
  | "Melodic Minor"
  | "Major Pentatonic"
  | "Minor Pentatonic"
  | "Major Blues"
  | "Minor Blues";

export function isScaleName(value: string): value is ScaleName {
  return Object.prototype.hasOwnProperty.call(scaleSchemas, value);
}

export class Scale {
  constructor(
    public tonic: Note,
    public readonly name: ScaleName,
  ) {}

  get shortName() {
    return scaleSchemas[this.name].shortName;
  }

  get description() {
    return scaleSchemas[this.name].description;
  }

  get formula() {
    return scaleSchemas[this.name].formula;
  }

  get notes() {
    return getNotesByIntervals(this.tonic, this.intervals);
  }

  get notesWithTopTonic() {
    return getNotesByIntervals(this.tonic, [
      ...this.intervals,
      interval("Octave", "Perfect"),
    ]);
  }

  get intervals() {
    return scaleSchemas[this.name].intervals;
  }

  get chords() {
    return scaleSchemas[this.name].chords.map((chords, index) =>
      chords.map((chord) => new Chord(this.notes[index], chord)),
    );
  }

  format(kind: "short" | "long" = "long", showOctave: boolean = false) {
    if (kind === "short") {
      return this.tonic.format(showOctave) + this.shortName;
    } else {
      return this.tonic.format(showOctave) + " " + this.name;
    }
  }
}

export function scale(tonic: Note, name: ScaleName) {
  return new Scale(tonic, name);
}

type ScaleSchema = {
  shortName: string;
  description: string;
  formula: string;
  intervals: Interval[];
  chords: ChordName[][];
};

type ScaleSchemas = {
  [K in ScaleName]: ScaleSchema;
};

export const scaleSchemas: ScaleSchemas = {
  Major: {
    shortName: "",
    description:
      "The major scale (also called Ionian) is the reference for scale degrees. Its steps are whole, whole, half, whole, whole, whole, half. It is often associated with a bright, stable sound.",
    formula: "1 2 3 4 5 6 7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Major"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
      interval("Seventh", "Major"),
    ],
    chords: [
      ["Major"],
      ["Minor"],
      ["Minor"],
      ["Major"],
      ["Major"],
      ["Minor"],
      ["Diminished"],
    ],
  },
  Dorian: {
    shortName: " dor",
    description:
      "Start with the natural minor scale on the same root and raise the sixth note by one semitone (half step). Equivalently, lower the third and seventh of the major scale. Dorian has a minor sound with a brighter sixth, common in jazz, funk, and rock.",
    formula: "1 2 ♭3 4 5 6 ♭7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
      interval("Seventh", "Minor"),
    ],
    chords: [
      ["Minor"],
      ["Minor"],
      ["Major"],
      ["Major"],
      ["Minor"],
      ["Diminished"],
      ["Major"],
    ],
  },
  Phrygian: {
    shortName: " phr",
    description:
      "Start with the natural minor scale on the same root and lower the second note by one semitone (half step). The half step between the root and second gives Phrygian a dark, tense sound. It appears in metal and music with Spanish influences.",
    formula: "1 ♭2 ♭3 4 5 ♭6 ♭7",
    intervals: [
      interval("Second", "Minor"),
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Minor"),
      interval("Seventh", "Minor"),
    ],
    chords: [
      ["Minor"],
      ["Major"],
      ["Major"],
      ["Minor"],
      ["Diminished"],
      ["Major"],
      ["Minor"],
    ],
  },
  Lydian: {
    shortName: " lyd",
    description:
      "Start with the major scale on the same root and raise the fourth note by one semitone (half step). This raised fourth gives Lydian a bright, floating sound, often heard in film scores and jazz.",
    formula: "1 2 3 ♯4 5 6 7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Major"),
      interval("Fourth", "Augmented"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
      interval("Seventh", "Major"),
    ],
    chords: [
      ["Major"],
      ["Major"],
      ["Minor"],
      ["Diminished"],
      ["Major"],
      ["Minor"],
      ["Minor"],
    ],
  },
  Mixolydian: {
    shortName: " mix",
    description:
      "Start with the major scale on the same root and lower the seventh note by one semitone (half step). Mixolydian keeps the major third but has a minor seventh, giving it a bluesy, less resolved sound. It is common in rock, blues, and funk.",
    formula: "1 2 3 4 5 6 ♭7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Major"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
      interval("Seventh", "Minor"),
    ],
    chords: [
      ["Major"],
      ["Minor"],
      ["Diminished"],
      ["Major"],
      ["Minor"],
      ["Minor"],
      ["Major"],
    ],
  },
  "Natural Minor": {
    shortName: "m",
    description:
      "Start with the major scale on the same root and lower the third, sixth, and seventh notes by one semitone (half step). Also called Aeolian, natural minor is often associated with a darker, more melancholy sound.",
    formula: "1 2 ♭3 4 5 ♭6 ♭7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Minor"),
      interval("Seventh", "Minor"),
    ],
    chords: [
      ["Minor"],
      ["Diminished"],
      ["Major"],
      ["Minor"],
      ["Minor"],
      ["Major"],
      ["Major"],
    ],
  },
  Locrian: {
    shortName: " loc",
    description:
      "Start with the natural minor scale on the same root and lower the second and fifth notes by one semitone (half step). Locrian has a diminished tonic chord, making it especially unstable. It is less common as a key center but useful over half-diminished chords in jazz.",
    formula: "1 ♭2 ♭3 4 ♭5 ♭6 ♭7",
    intervals: [
      interval("Second", "Minor"),
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Diminished"),
      interval("Sixth", "Minor"),
      interval("Seventh", "Minor"),
    ],
    chords: [
      ["Diminished"],
      ["Major"],
      ["Minor"],
      ["Minor"],
      ["Major"],
      ["Major"],
      ["Minor"],
    ],
  },
  "Harmonic Minor": {
    shortName: "",
    description:
      "Start with the natural minor scale on the same root and raise the seventh note by one semitone (half step). This leading tone pulls toward the root and creates a major chord on the fifth degree. The sixth and seventh notes are three semitones apart.",
    formula: "1 2 ♭3 4 5 ♭6 7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Minor"),
      interval("Seventh", "Major"),
    ],
    chords: [
      ["Minor"],
      ["Diminished"],
      ["Augmented"],
      ["Minor"],
      ["Major"],
      ["Major"],
      ["Diminished"],
    ],
  },
  "Melodic Minor": {
    shortName: "",
    description:
      "Start with the natural minor scale on the same root and raise the sixth and seventh notes by one semitone (half step). Equivalently, lower only the third of the major scale. This app uses this form in both directions, as in jazz; classical melodic minor usually returns to natural minor when descending.",
    formula: "1 2 ♭3 4 5 6 7",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
      interval("Seventh", "Major"),
    ],
    chords: [
      ["Minor"],
      ["Minor"],
      ["Augmented"],
      ["Major"],
      ["Major"],
      ["Diminished"],
      ["Diminished"],
    ],
  },
  "Major Pentatonic": {
    shortName: "",
    description:
      "Start with the major scale on the same root and leave out the fourth and seventh notes. This five-note scale has no semitone (half-step) gaps and is widely used in folk, country, pop, and rock.",
    formula: "1 2 3 5 6",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Major"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
    ],
    chords: [],
  },
  "Minor Pentatonic": {
    shortName: "",
    description:
      "Start with the natural minor scale on the same root and leave out the second and sixth notes. This five-note scale is a staple of blues and rock solos. Adding a lowered fifth gives the common six-note minor blues scale.",
    formula: "1 ♭3 4 5 ♭7",
    intervals: [
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Perfect"),
      interval("Seventh", "Minor"),
    ],
    chords: [],
  },
  "Major Blues": {
    shortName: " major blues",
    description:
      "Start with the major pentatonic scale on the same root and add a lowered third as a blue note. The contrast between the minor and major thirds gives this six-note scale its bluesy character. It is common in blues, country, and gospel melodies.",
    formula: "1 2 ♭3 3 5 6",
    intervals: [
      interval("Second", "Major"),
      interval("Third", "Minor"),
      interval("Third", "Major"),
      interval("Fifth", "Perfect"),
      interval("Sixth", "Major"),
    ],
    chords: [],
  },
  "Minor Blues": {
    shortName: " minor blues",
    description:
      "Start with the minor pentatonic scale on the same root and add a lowered fifth as a blue note. This six-note scale is widely used for blues and rock solos, including over major or dominant blues progressions. The blue note often works as a passing tone.",
    formula: "1 ♭3 4 ♭5 5 ♭7",
    intervals: [
      interval("Third", "Minor"),
      interval("Fourth", "Perfect"),
      interval("Fifth", "Diminished"),
      interval("Fifth", "Perfect"),
      interval("Seventh", "Minor"),
    ],
    chords: [],
  },
};
