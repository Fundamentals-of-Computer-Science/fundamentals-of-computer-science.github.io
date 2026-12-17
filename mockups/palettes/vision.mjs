// Machado, Oliveira & Fernandes (2009), linear RGB, severity 1 and 0.5.
// https://doi.org/10.1109/TVCG.2009.113
// https://rdrr.io/cran/colorspace/src/R/cvd.R
// Each triplet produces one output channel. The grayscale check uses luminance.
export const filters = [
  {
    name: "Protanopia",
    description: "red",
    rgb: [
      [0.152286, 1.052583, -0.204868],
      [0.114503, 0.786281, 0.099216],
      [-0.003882, -0.048116, 1.051998],
    ],
  },
  {
    name: "Deuteranopia",
    description: "green",
    rgb: [
      [0.367322, 0.860646, -0.227968],
      [0.280085, 0.672501, 0.047413],
      [-0.01182, 0.04294, 0.968881],
    ],
  },
  {
    name: "Tritanopia",
    description: "blue",
    rgb: [
      [1.255528, -0.076749, -0.178779],
      [-0.078411, 0.930809, 0.147602],
      [0.004733, 0.691367, 0.3039],
    ],
  },
  {
    name: "Protanomaly",
    description: "reduced red · 50%",
    rgb: [
      [0.458064, 0.679578, -0.137642],
      [0.092785, 0.846313, 0.060902],
      [-0.007494, -0.016807, 1.024301],
    ],
  },
  {
    name: "Deuteranomaly",
    description: "reduced green · 50%",
    rgb: [
      [0.547494, 0.607765, -0.155259],
      [0.181692, 0.781742, 0.036566],
      [-0.01041, 0.027275, 0.983136],
    ],
  },
  {
    name: "Tritanomaly",
    description: "reduced blue · 50%",
    rgb: [
      [1.017277, 0.027029, -0.044306],
      [-0.006113, 0.958479, 0.047634],
      [0.006379, 0.248708, 0.744913],
    ],
  },
  {
    name: "Grayscale",
    description: "luminance only",
    rgb: Array(3).fill([0.2126, 0.7152, 0.0722]),
  },
]

export function matrixValues(rgb) {
  return [...rgb.flatMap((row) => [...row, 0, 0]), 0, 0, 0, 1, 0].join(" ")
}
