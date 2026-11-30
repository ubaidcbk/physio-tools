export const MUSCLES = [
  // Anatomical zone coordinates and model mapping.
  ['Forehead','Center', 0, 1.69, 0.06, 0.07,0.045,0.05],
  ['Top of Head','Center', 0, 1.76,-0.03, 0.09,0.05,0.10],
  ['Back of Head','Center', 0, 1.66,-0.12, 0.09,0.09,0.06],
  ['Temple','Left', 0.085,1.64,-0.03, 0.04,0.06,0.07],
  ['Temple','Right',-0.085,1.64,-0.03, 0.04,0.06,0.07],
  ['Left Cheek','Center', 0.045,1.62, 0.08, 0.05,0.06,0.05],
  ['Right Cheek','Center',-0.045,1.62, 0.08, 0.05,0.06,0.05],
  ['Jaw','Center', 0, 1.565,0.06, 0.06,0.04,0.06],
  // neck
  ['Neck','Center', 0, 1.53, 0.02, 0.07,0.07,0.07],
  ['Back of Neck','Center', 0, 1.54,-0.06, 0.07,0.06,0.05],
  // shoulders (deltoid wraps front+back → z0)
  ['Deltoid','Left', 0.235,1.44, 0,  0.09,0.09,0.09],
  ['Deltoid','Right',-0.235,1.44, 0,  0.09,0.09,0.09],
  // chest (front)
  ['Pectoralis Major','Left', 0.085,1.35, 0.10, 0.085,0.075,0.06],
  ['Pectoralis Major','Right',-0.085,1.35, 0.10, 0.085,0.075,0.06],
  // upper back (back)
  ['Trapezius','Left', 0.065,1.46,-0.08, 0.075,0.08,0.05],
  ['Trapezius','Right',-0.065,1.46,-0.08, 0.075,0.08,0.05],
  ['Latissimus Dorsi','Left', 0.11,1.26,-0.09, 0.075,0.10,0.05],
  ['Latissimus Dorsi','Right',-0.11,1.26,-0.09, 0.075,0.10,0.05],
  // abs / obliques (front)
  ['Upper Abdomen','Center', 0, 1.20, 0.10, 0.075,0.07,0.05],
  ['Lower Abdomen','Center', 0, 1.06, 0.10, 0.075,0.07,0.05],
  ['External Oblique','Left', 0.13,1.12, 0.07, 0.05,0.09,0.05],
  ['External Oblique','Right',-0.13,1.12, 0.07, 0.05,0.09,0.05],
  // lower back (back)
  ['Lower Back / Lumbar','Left', 0.05,1.10,-0.09, 0.06,0.08,0.05],
  ['Lower Back / Lumbar','Right',-0.05,1.10,-0.09, 0.06,0.08,0.05],
  // arms — T-pose horizontal, biceps front / triceps back
  ['Biceps Brachii','Left', 0.40,1.395, 0.05, 0.09,0.06,0.055],
  ['Biceps Brachii','Right',-0.40,1.395, 0.05, 0.09,0.06,0.055],
  ['Triceps Brachii','Left', 0.40,1.375,-0.05, 0.09,0.06,0.055],
  ['Triceps Brachii','Right',-0.40,1.375,-0.05, 0.09,0.06,0.055],
  ['Elbow','Left', 0.55,1.37, 0,  0.05,0.05,0.05],
  ['Elbow','Right',-0.55,1.37, 0,  0.05,0.05,0.05],
  ['Forearm','Left', 0.67,1.355, 0,  0.075,0.05,0.05],
  ['Forearm','Right',-0.67,1.355, 0,  0.075,0.05,0.05],
  ['Hand','Left', 0.80,1.345, 0,  0.055,0.05,0.045],
  ['Hand','Right',-0.80,1.345, 0,  0.055,0.05,0.045],
  // hips / glutes
  ['Gluteus Maximus','Left', 0.095,0.92,-0.08, 0.08,0.09,0.06],
  ['Gluteus Maximus','Right',-0.095,0.92,-0.08, 0.08,0.09,0.06],
  ['Hip / Groin','Left', 0.05,0.90, 0.09, 0.06,0.07,0.05],
  ['Hip / Groin','Right',-0.05,0.90, 0.09, 0.06,0.07,0.05],
  // thighs — quads front / hamstrings back
  ['Quadriceps','Left', 0.11,0.64, 0.07, 0.075,0.14,0.05],
  ['Quadriceps','Right',-0.11,0.64, 0.07, 0.075,0.14,0.05],
  ['Hamstrings','Left', 0.11,0.64,-0.07, 0.07,0.14,0.05],
  ['Hamstrings','Right',-0.11,0.64,-0.07, 0.07,0.14,0.05],
  ['Knee','Left', 0.11,0.37, 0.04, 0.06,0.06,0.06],
  ['Knee','Right',-0.11,0.37, 0.04, 0.06,0.06,0.06],
  // lower legs — shin front / calf back
  ['Tibialis Anterior','Left', 0.11,0.19, 0.06, 0.055,0.12,0.045],
  ['Tibialis Anterior','Right',-0.11,0.19, 0.06, 0.055,0.12,0.045],
  ['Gastrocnemius','Left', 0.11,0.19,-0.06, 0.06,0.12,0.045],
  ['Gastrocnemius','Right',-0.11,0.19,-0.06, 0.06,0.12,0.045],
  ['Foot','Left', 0.115,0.03, 0.05, 0.055,0.04,0.08],
  ['Foot','Right',-0.115,0.03, 0.05, 0.055,0.04,0.08],
];
