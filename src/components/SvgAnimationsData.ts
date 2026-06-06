export interface SvgAnimationItem {
  id: string;
  label: string;
  svg: string;
  sourceFile: string;
}

export const SVG_ANIMATIONS_DATA: SvgAnimationItem[] = [
  {
    "id": "liquid-plasma",
    "label": "Liquid Plasma",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <!-- \n                     THE GOOEY MATRIX ALGORITHM \n                     This is a famous SVG trick. It blurs the shapes heavily, \n                     then uses a color matrix to sharpen the blur *only* where they intersect, \n                     creating perfect liquid surface tension!\n                -->\n                <filter id=\"gooey\">\n                    <feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"10\" result=\"blur\" />\n                    <feColorMatrix in=\"blur\" mode=\"matrix\" values=\"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7\" result=\"gooey\" />\n                </filter>\n            </defs>\n            <g class=\"plasma-group\">\n                <circle cx=\"100\" cy=\"100\" r=\"35\" class=\"plasma-blob blob-center\" />\n                <circle cx=\"100\" cy=\"100\" r=\"25\" class=\"plasma-blob blob-orbit-1\" />\n                <circle cx=\"100\" cy=\"100\" r=\"20\" class=\"plasma-blob blob-orbit-2\" />\n            </g>\n        </svg>",
    "sourceFile": "svg 3 pack 2.html"
  },
  {
    "id": "breathing-lotus",
    "label": "Breathing Lotus",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- Glow filter to make the gold and orange pop -->\n            <defs>\n                <filter id=\"lotus-glow\">\n                    <feGaussianBlur stdDeviation=\"2\" result=\"coloredBlur\"/>\n                    <feMerge>\n                        <feMergeNode in=\"coloredBlur\"/>\n                        <feMergeNode in=\"SourceGraphic\"/>\n                    </feMerge>\n                </filter>\n            </defs>\n            <g class=\"lotus-group\" filter=\"url(#lotus-glow)\">\n                <!-- \n                     By wrapping each petal in a group with a fixed rotation, \n                     we can safely animate the scale of the petal inside it. \n                -->\n                <g style=\"transform: rotate(0deg); transform-origin: center;\"><ellipse cx=\"100\" cy=\"100\" rx=\"15\" ry=\"80\" class=\"petal\" /></g>\n                <g style=\"transform: rotate(30deg); transform-origin: center;\"><ellipse cx=\"100\" cy=\"100\" rx=\"15\" ry=\"80\" class=\"petal\" /></g>\n                <g style=\"transform: rotate(60deg); transform-origin: center;\"><ellipse cx=\"100\" cy=\"100\" rx=\"15\" ry=\"80\" class=\"petal\" /></g>\n                <g style=\"transform: rotate(90deg); transform-origin: center;\"><ellipse cx=\"100\" cy=\"100\" rx=\"15\" ry=\"80\" class=\"petal\" /></g>\n                <g style=\"transform: rotate(120deg); transform-origin: center;\"><ellipse cx=\"100\" cy=\"100\" rx=\"15\" ry=\"80\" class=\"petal\" /></g>\n                <g style=\"transform: rotate(150deg); transform-origin: center;\"><ellipse cx=\"100\" cy=\"100\" rx=\"15\" ry=\"80\" class=\"petal\" /></g>\n            </g>\n        </svg>",
    "sourceFile": "svg 3 pack 2.html"
  },
  {
    "id": "hypnotic-vortex",
    "label": "Hypnotic Vortex",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- Glow effect -->\n            <defs>\n                <filter id=\"neon-glow\">\n                    <feGaussianBlur stdDeviation=\"1.5\" result=\"coloredBlur\"/>\n                    <feMerge>\n                        <feMergeNode in=\"coloredBlur\"/>\n                        <feMergeNode in=\"SourceGraphic\"/>\n                    </feMerge>\n                </filter>\n            </defs>\n            \n            <!-- Concentric circles that rotate in opposite directions -->\n            <g filter=\"url(#neon-glow)\">\n                <circle cx=\"100\" cy=\"100\" r=\"85\" class=\"vortex-ring v-ring-1\" />\n                <circle cx=\"100\" cy=\"100\" r=\"70\" class=\"vortex-ring v-ring-2\" />\n                <circle cx=\"100\" cy=\"100\" r=\"55\" class=\"vortex-ring v-ring-3\" />\n                <circle cx=\"100\" cy=\"100\" r=\"40\" class=\"vortex-ring v-ring-4\" />\n                <circle cx=\"100\" cy=\"100\" r=\"25\" class=\"vortex-ring v-ring-5\" />\n            </g>\n        </svg>",
    "sourceFile": "svg 3 pack 2.html"
  },
  {
    "id": "quantum-orb",
    "label": "Quantum Orb",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <!-- Adds a soft glow to the orb -->\n                <filter id=\"glow\">\n                    <feGaussianBlur stdDeviation=\"3\" result=\"coloredBlur\"/>\n                    <feMerge>\n                        <feMergeNode in=\"coloredBlur\"/>\n                        <feMergeNode in=\"SourceGraphic\"/>\n                    </feMerge>\n                </filter>\n            </defs>\n            <g filter=\"url(#glow)\">\n                <ellipse cx=\"100\" cy=\"100\" rx=\"60\" ry=\"80\" class=\"orb-ring ring-1\" />\n                <ellipse cx=\"100\" cy=\"100\" rx=\"80\" ry=\"60\" class=\"orb-ring ring-2\" />\n                <ellipse cx=\"100\" cy=\"100\" rx=\"70\" ry=\"70\" class=\"orb-ring ring-3\" />\n            </g>\n        </svg>",
    "sourceFile": "svg 3 pack.html"
  },
  {
    "id": "liquid-ocean",
    "label": "Liquid Ocean",
    "svg": "<svg viewBox=\"0 0 200 200\" preserveAspectRatio=\"none\" style=\"width: 100%; height: 100%; background: #001a22;\">\n                <!-- We draw paths that are twice as wide as the box so they can slide left seamlessly -->\n                <path class=\"wave wave-bg\" d=\"M0,120 C25,100 75,100 100,120 C125,140 175,140 200,120 C225,100 275,100 300,120 L300,200 L0,200 Z\" />\n                <path class=\"wave wave-mid\" d=\"M-100,140 C-75,160 -25,160 0,140 C25,120 75,120 100,140 C125,160 175,160 200,140 L200,200 L-100,200 Z\" />\n                <path class=\"wave wave-fg\" d=\"M0,160 C25,145 75,145 100,160 C125,175 175,175 200,160 C225,145 275,145 300,160 L300,200 L0,200 Z\" />\n            </svg>",
    "sourceFile": "svg 3 pack.html"
  },
  {
    "id": "infinite-draw",
    "label": "Infinite Draw",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- A continuous geometric hexagon path -->\n            <path class=\"draw-path\" d=\"M100,20 L170,60 L170,140 L100,180 L30,140 L30,60 Z M100,20 L100,100 M170,60 L100,100 M170,140 L100,100 M100,180 L100,100 M30,140 L100,100 M30,60 L100,100\" />\n        </svg>",
    "sourceFile": "svg 3 pack.html"
  },
  {
    "id": "artisan-steam",
    "label": "Artisan Steam",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <linearGradient id=\"steam-grad\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\">\n                    <stop offset=\"0%\" stop-color=\"#d4af37\" stop-opacity=\"0.8\" />\n                    <stop offset=\"100%\" stop-color=\"#f4e8d8\" stop-opacity=\"0\" />\n                </linearGradient>\n            </defs>\n            <path class=\"cup-outline\" d=\"M 60 110 C 60 160 140 160 140 110 L 140 90 L 60 90 Z\" />\n            <path class=\"cup-outline\" d=\"M 140 105 C 160 105 160 135 140 135\" /> \n            \n            <g class=\"steam-group\">\n                <path class=\"steam steam-1\" d=\"M 100 80 Q 120 50 100 30 T 100 -10\" />\n                <path class=\"steam steam-2\" d=\"M 80 85 Q 60 60 80 35 T 80 0\" />\n                <path class=\"steam steam-3\" d=\"M 120 85 Q 140 55 120 25 T 120 -5\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack coffee.html"
  },
  {
    "id": "nitro-cascade",
    "label": "Nitro Cascade",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <clipPath id=\"nitro-mask\">\n                    <path d=\"M 75 40 L 65 170 C 65 180 135 180 135 170 L 125 40 Z\" />\n                </clipPath>\n            </defs>\n\n            <!-- Glass Vessel -->\n            <path class=\"glass-outline\" d=\"M 75 30 L 65 170 C 65 185 135 185 135 170 L 125 30\" />\n\n            <g clip-path=\"url(#nitro-mask)\">\n                <!-- Deep Body -->\n                <rect x=\"0\" y=\"40\" width=\"200\" height=\"150\" class=\"nitro-liquid\" />\n                \n                <!-- Cascading bubbles falling DOWN the sides -->\n                <g class=\"cascade-group\">\n                    <circle cx=\"72\" cy=\"0\" r=\"1.5\" class=\"cascade-bubble cb-1\" />\n                    <circle cx=\"78\" cy=\"0\" r=\"1\" class=\"cascade-bubble cb-2\" />\n                    <circle cx=\"68\" cy=\"0\" r=\"2\" class=\"cascade-bubble cb-3\" />\n                    <circle cx=\"128\" cy=\"0\" r=\"1.5\" class=\"cascade-bubble cb-4\" />\n                    <circle cx=\"122\" cy=\"0\" r=\"2\" class=\"cascade-bubble cb-5\" />\n                    <circle cx=\"132\" cy=\"0\" r=\"1\" class=\"cascade-bubble cb-6\" />\n                </g>\n\n                <!-- Creamy Foam Head (Sits on top and pushes down slightly) -->\n                <rect x=\"0\" y=\"30\" width=\"200\" height=\"25\" class=\"nitro-foam\" />\n                <!-- Subtle curved bottom to the foam -->\n                <ellipse cx=\"100\" cy=\"55\" rx=\"40\" ry=\"4\" class=\"nitro-foam\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack coffee.html"
  },
  {
    "id": "bottomless-extraction",
    "label": "Bottomless Extraction",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <!-- Liquid surface tension filter -->\n                <filter id=\"gooey-liquid\">\n                    <feGaussianBlur in=\"SourceGraphic\" stdDeviation=\"5\" result=\"blur\" />\n                    <feColorMatrix in=\"blur\" mode=\"matrix\" values=\"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 19 -9\" result=\"gooey\" />\n                </filter>\n            </defs>\n\n            <!-- The Metal Portafilter ring -->\n            <path class=\"portafilter\" d=\"M 50 40 L 50 60 C 50 80 150 80 150 60 L 150 40\" />\n\n            <!-- The liquid gathering and pulling into a single stream -->\n            <g class=\"syrup-group\">\n                <!-- Gathering base inside the filter -->\n                <ellipse cx=\"100\" cy=\"65\" rx=\"40\" ry=\"10\" class=\"extract-base\" />\n                \n                <!-- Outer streams that get pulled inward -->\n                <rect x=\"65\" y=\"65\" width=\"12\" height=\"40\" rx=\"6\" class=\"stream-left\" />\n                <rect x=\"123\" y=\"65\" width=\"12\" height=\"40\" rx=\"6\" class=\"stream-right\" />\n                \n                <!-- Heavy center stream -->\n                <rect x=\"92\" y=\"65\" width=\"16\" height=\"50\" rx=\"8\" class=\"stream-center\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack coffee.html"
  },
  {
    "id": "biometric-scan",
    "label": "Biometric Scan",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <clipPath id=\"eye-mask\">\n                    <circle cx=\"100\" cy=\"100\" r=\"75\" />\n                </clipPath>\n                <linearGradient id=\"scan-fade\" x1=\"0%\" y1=\"100%\" x2=\"0%\" y2=\"0%\">\n                    <stop offset=\"0%\" stop-color=\"#0fe0ff\" stop-opacity=\"0.4\" />\n                    <stop offset=\"100%\" stop-color=\"#0fe0ff\" stop-opacity=\"0\" />\n                </linearGradient>\n            </defs>\n\n            <circle cx=\"100\" cy=\"100\" r=\"90\" class=\"iris-ring ring-outer\" />\n            <circle cx=\"100\" cy=\"100\" r=\"82\" class=\"iris-ring ring-inner\" />\n            \n            <circle cx=\"100\" cy=\"100\" r=\"75\" fill=\"none\" stroke=\"#122220\" stroke-width=\"2\" />\n            \n            <g clip-path=\"url(#eye-mask)\">\n                <circle cx=\"100\" cy=\"100\" r=\"30\" class=\"pupil\" transform-origin=\"center\" />\n                <path d=\"M 100 25 L 100 50 M 100 175 L 100 150 M 25 100 L 50 100 M 175 100 L 150 100\" stroke=\"#00ff66\" stroke-width=\"1\" opacity=\"0.3\" />\n                <circle cx=\"100\" cy=\"100\" r=\"20\" fill=\"none\" stroke=\"#0fe0ff\" stroke-width=\"1\" stroke-dasharray=\"2 4\" />\n\n                <g>\n                    <rect x=\"25\" y=\"20\" width=\"150\" height=\"80\" class=\"scan-gradient\" />\n                    <line x1=\"25\" y1=\"100\" x2=\"175\" y2=\"100\" class=\"scan-line\" />\n                </g>\n            </g>\n        </svg>",
    "sourceFile": "svg pack cybersecurity.html"
  },
  {
    "id": "encrypted-node",
    "label": "Encrypted Node",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- Background Hexagons -->\n            <polygon points=\"100,20 170,60 170,140 100,180 30,140 30,60\" class=\"hex-base\" />\n            <polygon points=\"100,50 143,75 143,125 100,150 57,125 57,75\" class=\"hex-base\" style=\"opacity: 0.3;\" />\n            \n            <!-- Routing Links -->\n            <path d=\"M 100 100 L 170 60\" class=\"data-link link-1\" />\n            <path d=\"M 100 100 L 170 140\" class=\"data-link link-2\" />\n            <path d=\"M 100 100 L 30 140\" class=\"data-link link-3\" />\n            <path d=\"M 100 100 L 30 60\" class=\"data-link link-4\" />\n\n            <!-- Edge Nodes -->\n            <circle cx=\"170\" cy=\"60\" r=\"4\" class=\"node-edge\" />\n            <circle cx=\"170\" cy=\"140\" r=\"4\" class=\"node-edge\" />\n            <circle cx=\"30\" cy=\"140\" r=\"4\" class=\"node-edge\" />\n            <circle cx=\"30\" cy=\"60\" r=\"4\" class=\"node-edge\" />\n\n            <!-- Core -->\n            <circle cx=\"100\" cy=\"100\" r=\"8\" class=\"node-core\" transform-origin=\"center\" />\n            <circle cx=\"100\" cy=\"100\" r=\"14\" fill=\"none\" stroke=\"#0fe0ff\" stroke-width=\"1\" stroke-dasharray=\"2 4\" />\n        </svg>",
    "sourceFile": "svg pack cybersecurity.html"
  },
  {
    "id": "active-firewall",
    "label": "Active Firewall",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            \n            <!-- The Central Protected Core (Hexagon) -->\n            <polygon points=\"100,70 126,85 126,115 100,130 74,115 74,85\" class=\"hex-core\" />\n            <circle cx=\"100\" cy=\"100\" r=\"10\" fill=\"none\" stroke=\"#00ff66\" stroke-dasharray=\"2 4\" />\n\n            <!-- The Defensive Barrier Ring (Radius = 65) -->\n            <circle cx=\"100\" cy=\"100\" r=\"65\" class=\"fw-ring\" />\n            \n            <!-- The Impact Flare (Triggers only when a threat hits) -->\n            <circle cx=\"100\" cy=\"100\" r=\"65\" class=\"fw-flare\" />\n\n            <!-- Malicious Data Packets -->\n            <!-- Drawn mathematically so the tip touches exactly at Radius 65 -->\n            <line x1=\"44\" y1=\"44\" x2=\"54\" y2=\"54\" class=\"threat threat-1\" />\n            <line x1=\"156\" y1=\"156\" x2=\"146\" y2=\"146\" class=\"threat threat-2\" />\n            \n        </svg>",
    "sourceFile": "svg pack cybersecurity.html"
  },
  {
    "id": "lidar-systems",
    "label": "LiDAR Systems",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <!-- Radar sweeper gradient -->\n                <linearGradient id=\"radar-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"0%\">\n                    <stop offset=\"0%\" stop-color=\"#00e5ff\" stop-opacity=\"0\" />\n                    <stop offset=\"100%\" stop-color=\"#00e5ff\" stop-opacity=\"0.3\" />\n                </linearGradient>\n            </defs>\n            \n            <!-- Sweeping Radar Cone -->\n            <path d=\"M 100 100 L 100 10 A 90 90 0 0 1 190 100 Z\" class=\"sensor-cone\" />\n\n            <!-- Expanding Ultrasonic Rings -->\n            <circle cx=\"100\" cy=\"100\" r=\"50\" class=\"lidar-ring lr-1\" />\n            <circle cx=\"100\" cy=\"100\" r=\"50\" class=\"lidar-ring lr-2\" />\n            <circle cx=\"100\" cy=\"100\" r=\"50\" class=\"lidar-ring lr-3\" />\n\n            <!-- The Detected Hazard / Pedestrian -->\n            <circle cx=\"145\" cy=\"55\" r=\"4\" class=\"hazard-blip\" />\n            <path d=\"M 141 51 L 149 59 M 141 59 L 149 51\" stroke=\"#e6ff00\" stroke-width=\"1\" class=\"hazard-blip\" style=\"animation-delay: 0.8s;\" />\n\n            <!-- Top-down Car Chassis -->\n            <rect x=\"85\" y=\"60\" width=\"30\" height=\"80\" rx=\"8\" class=\"car-chassis\" />\n            <!-- Windshield/Roof -->\n            <path d=\"M 88 85 L 112 85 L 110 115 L 90 115 Z\" fill=\"#121317\" />\n        </svg>",
    "sourceFile": "svg pack ev tech.html"
  },
  {
    "id": "regenerative-braking",
    "label": "Regenerative Braking",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- Connection wire from Battery (Left) to Motor (Right) -->\n            <path d=\"M 70 100 L 140 100\" class=\"powertrain-bg\" />\n            \n            <!-- The Animated Energy (Flows right, then left) -->\n            <path d=\"M 70 100 L 140 100\" class=\"energy-flow\" />\n\n            <!-- EV Battery Pack (Left) -->\n            <rect x=\"30\" y=\"80\" width=\"40\" height=\"40\" rx=\"4\" class=\"battery\" />\n            <rect x=\"35\" y=\"85\" width=\"30\" height=\"30\" class=\"charge-level\" />\n            <!-- Battery Terminal -->\n            <rect x=\"70\" y=\"95\" width=\"4\" height=\"10\" fill=\"#333845\" />\n\n            <!-- Electric Motor (Right) -->\n            <circle cx=\"160\" cy=\"100\" r=\"20\" class=\"motor\" />\n            <!-- Copper Coils / Rotor inside Motor -->\n            <g class=\"motor-rotor\">\n                <circle cx=\"160\" cy=\"100\" r=\"10\" fill=\"none\" stroke=\"#e6ff00\" stroke-width=\"3\" stroke-dasharray=\"10 6\" />\n                <circle cx=\"160\" cy=\"100\" r=\"4\" fill=\"#00e5ff\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack ev tech.html"
  },
  {
    "id": "wind-tunnel",
    "label": "Wind Tunnel",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- Sleek Sports Car Profile -->\n            <!-- Drawn mathematically: Bumper -> Hood -> Windshield -> Roof -> Sloping Rear -> Diffuser -->\n            <path class=\"car-profile\" d=\"M 30 130 C 30 120, 50 110, 60 110 C 80 110, 95 90, 110 90 C 135 90, 160 110, 175 125 C 180 130, 175 140, 170 140 L 30 140 Z\" />\n            \n            <!-- Wheels -->\n            <circle cx=\"65\" cy=\"140\" r=\"12\" fill=\"#121317\" stroke=\"#00e5ff\" stroke-width=\"1.5\" />\n            <circle cx=\"145\" cy=\"140\" r=\"12\" fill=\"#121317\" stroke=\"#00e5ff\" stroke-width=\"1.5\" />\n\n            <!-- Wind Streams passing OVER the car -->\n            <!-- The path perfectly traces just above the car's roofline -->\n            <path class=\"wind-line wind-1\" d=\"M 10 125 C 20 125, 45 105, 60 105 C 80 105, 90 82, 110 82 C 140 82, 170 115, 190 115\" />\n            <path class=\"wind-line wind-2\" d=\"M 10 115 C 30 115, 45 95, 60 95 C 80 95, 90 75, 110 75 C 140 75, 170 105, 190 105\" />\n            <path class=\"wind-line wind-3\" d=\"M 10 105 C 40 105, 50 85, 65 85 C 85 85, 95 65, 115 65 C 145 65, 170 95, 190 95\" />\n\n            <!-- Clean air passing straight UNDER the floorboard -->\n            <line x1=\"10\" y1=\"145\" x2=\"190\" y2=\"145\" class=\"wind-line wind-under\" />\n        </svg>",
    "sourceFile": "svg pack ev tech.html"
  },
  {
    "id": "digital-oscilloscope",
    "label": "Digital Oscilloscope",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <clipPath id=\"screen-mask\">\n                    <rect x=\"10\" y=\"40\" width=\"180\" height=\"120\" rx=\"15\" />\n                </clipPath>\n            </defs>\n\n            <!-- Screen Monitor -->\n            <rect x=\"10\" y=\"40\" width=\"180\" height=\"120\" class=\"synth-screen\" />\n            \n            <!-- Grid Lines -->\n            <path d=\"M 10 70 L 190 70 M 10 100 L 190 100 M 10 130 L 190 130\" class=\"synth-grid\" />\n            <path d=\"M 55 40 L 55 160 M 100 40 L 100 160 M 145 40 L 145 160\" class=\"synth-grid\" />\n\n            <!-- The Waves (Masked to screen) -->\n            <g clip-path=\"url(#screen-mask)\" class=\"wave-group\">\n                <!-- WRAPPER GROUPS HANDLE HORIZONTAL SLIDING -->\n                <g class=\"slide-1\">\n                    <!-- INNER PATHS HANDLE VERTICAL STRETCHING -->\n                    <path class=\"wave wave-1\" d=\"M 0 100 Q 25 50, 50 100 T 100 100 T 150 100 T 200 100 T 250 100 T 300 100 T 350 100 T 400 100\" />\n                </g>\n                <g class=\"slide-2\">\n                    <path class=\"wave wave-2\" d=\"M 0 100 Q 50 150, 100 100 T 200 100 T 300 100 T 400 100\" />\n                </g>\n                <g class=\"slide-3\">\n                    <path class=\"wave wave-3\" d=\"M 0 100 Q 25 130, 50 100 T 100 100 T 150 100 T 200 100 T 250 100 T 300 100 T 350 100 T 400 100\" />\n                </g>\n            </g>\n        </svg>",
    "sourceFile": "svg pack music brand.html"
  },
  {
    "id": "analog-turntable",
    "label": "Analog Turntable",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <linearGradient id=\"vinyl-shine\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n                    <stop offset=\"0%\" stop-color=\"#fff\" stop-opacity=\"0.15\" />\n                    <stop offset=\"45%\" stop-color=\"#fff\" stop-opacity=\"0\" />\n                    <stop offset=\"55%\" stop-color=\"#fff\" stop-opacity=\"0\" />\n                    <stop offset=\"100%\" stop-color=\"#fff\" stop-opacity=\"0.15\" />\n                </linearGradient>\n            </defs>\n\n            <!-- Spinning Record Assembly -->\n            <g class=\"platter-group\">\n                <circle cx=\"100\" cy=\"100\" r=\"95\" class=\"platter-base\" />\n                <circle cx=\"100\" cy=\"100\" r=\"92\" class=\"strobe-edge\" />\n                \n                <circle cx=\"100\" cy=\"100\" r=\"85\" class=\"record\" />\n                <circle cx=\"100\" cy=\"100\" r=\"75\" class=\"groove\" />\n                <circle cx=\"100\" cy=\"100\" r=\"62\" class=\"groove\" />\n                <circle cx=\"100\" cy=\"100\" r=\"49\" class=\"groove\" />\n                \n                <circle cx=\"100\" cy=\"100\" r=\"35\" class=\"label-bg\" />\n                <circle cx=\"100\" cy=\"100\" r=\"25\" class=\"label-graphic\" />\n                <circle cx=\"100\" cy=\"100\" r=\"15\" class=\"label-graphic\" stroke-dasharray=\"5 5\" />\n                <circle cx=\"100\" cy=\"100\" r=\"3\" fill=\"#07070a\" /> \n            </g>\n\n            <!-- Static Optical Shine -->\n            <circle cx=\"100\" cy=\"100\" r=\"85\" class=\"record-shine\" />\n\n            <!-- Tonearm Hardware -->\n            <g class=\"tonearm\">\n                <path d=\"M 175 25 C 180 70, 150 110, 130 135\" />\n                <rect x=\"119\" y=\"132\" width=\"14\" height=\"24\" rx=\"2\" class=\"cartridge\" transform=\"rotate(-25 130 135)\" />\n                <circle cx=\"175\" cy=\"25\" r=\"15\" fill=\"#1a1a1a\" stroke=\"#d4af37\" stroke-width=\"2\" />\n                <circle cx=\"175\" cy=\"25\" r=\"5\" fill=\"#d4af37\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack music brand.html"
  },
  {
    "id": "high-res-spectrum",
    "label": "High-Res Spectrum",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <linearGradient id=\"neon-grad\" x1=\"0%\" y1=\"0%\" x2=\"100%\" y2=\"100%\">\n                    <stop offset=\"0%\" stop-color=\"#ff007f\" />   \n                    <stop offset=\"50%\" stop-color=\"#7000ff\" />  \n                    <stop offset=\"100%\" stop-color=\"#00f0ff\" /> \n                </linearGradient>\n            </defs>\n\n            <g class=\"vis-group\">\n                <circle cx=\"100\" cy=\"100\" r=\"75\" class=\"freq-ring ring-bass\" />\n                <circle cx=\"100\" cy=\"100\" r=\"50\" class=\"freq-ring ring-mid\" />\n                <circle cx=\"100\" cy=\"100\" r=\"30\" class=\"freq-ring ring-treb\" />\n                <circle cx=\"100\" cy=\"100\" r=\"15\" class=\"sub-core\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack music brand.html"
  },
  {
    "id": "event-horizon",
    "label": "Event Horizon",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <!-- \n                   By clipping locally (in the exact center of the SVG) *before* rotation happens, \n                   we perfectly slice the ellipse in half. The cut line is hidden by the black hole.\n                -->\n                <clipPath id=\"back-half\"><rect x=\"0\" y=\"0\" width=\"200\" height=\"100\" /></clipPath>\n                <clipPath id=\"front-half\"><rect x=\"0\" y=\"100\" width=\"200\" height=\"100\" /></clipPath>\n            </defs>\n\n            <!-- LAYER 1: BACK HALVES (Renders strictly behind the sphere) -->\n            <g>\n                <g transform=\"rotate(0 100 100)\">\n                    <g clip-path=\"url(#back-half)\">\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-track\" />\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-energy energy-1\" />\n                    </g>\n                </g>\n                <g transform=\"rotate(60 100 100)\">\n                    <g clip-path=\"url(#back-half)\">\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-track\" />\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-energy energy-2\" />\n                    </g>\n                </g>\n                <g transform=\"rotate(-60 100 100)\">\n                    <g clip-path=\"url(#back-half)\">\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-track\" />\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-energy energy-3\" />\n                    </g>\n                </g>\n            </g>\n\n            <!-- LAYER 2: THE SPHERE (Blocks the cut lines from the back layer) -->\n            <circle cx=\"100\" cy=\"100\" r=\"30\" class=\"black-hole-core\" />\n            \n            <!-- LAYER 3: FRONT HALVES (Renders cleanly over the sphere) -->\n            <g>\n                <g transform=\"rotate(0 100 100)\">\n                    <g clip-path=\"url(#front-half)\">\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-track\" />\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-energy energy-1\" />\n                    </g>\n                </g>\n                <g transform=\"rotate(60 100 100)\">\n                    <g clip-path=\"url(#front-half)\">\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-track\" />\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-energy energy-2\" />\n                    </g>\n                </g>\n                <g transform=\"rotate(-60 100 100)\">\n                    <g clip-path=\"url(#front-half)\">\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-track\" />\n                        <ellipse cx=\"100\" cy=\"100\" rx=\"85\" ry=\"25\" class=\"orbit-energy energy-3\" />\n                    </g>\n                </g>\n            </g>\n        </svg>",
    "sourceFile": "svg pack space probe.html"
  },
  {
    "id": "orbital-resonance",
    "label": "Orbital Resonance",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <circle cx=\"100\" cy=\"100\" r=\"30\" class=\"globe-wireframe\" />\n            <ellipse cx=\"100\" cy=\"100\" rx=\"30\" ry=\"10\" class=\"globe-wireframe\" />\n            <ellipse cx=\"100\" cy=\"100\" rx=\"10\" ry=\"30\" class=\"globe-wireframe\" />\n\n            <path d=\"M 20 100 A 80 30 0 1 0 180 100 A 80 30 0 1 0 20 100\" class=\"orbit-path\" />\n            <path d=\"M 100 20 A 30 80 0 1 0 100 180 A 30 80 0 1 0 100 20\" class=\"orbit-path\" />\n            <path d=\"M 40 40 A 80 80 0 1 0 160 160 A 80 80 0 1 0 40 40\" class=\"orbit-path\" style=\"opacity: 0.3;\" />\n\n            <polygon points=\"-4,-4 4,-4 0,6\" class=\"satellite sat-1\" />\n            <circle cx=\"0\" cy=\"0\" r=\"3\" class=\"satellite sat-2\" />\n            <rect x=\"-2\" y=\"-2\" width=\"4\" height=\"4\" class=\"satellite sat-3\" />\n        </svg>",
    "sourceFile": "svg pack space probe.html"
  },
  {
    "id": "deep-space-probe",
    "label": "Deep Space Probe",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <defs>\n                <linearGradient id=\"beam-grad\" x1=\"0%\" y1=\"0%\" x2=\"0%\" y2=\"100%\">\n                    <stop offset=\"0%\" stop-color=\"#ffffff\" stop-opacity=\"1\" />\n                    <stop offset=\"15%\" stop-color=\"#00e5ff\" stop-opacity=\"0.9\" />\n                    <stop offset=\"100%\" stop-color=\"#8a2be2\" stop-opacity=\"0\" />\n                </linearGradient>\n            </defs>\n\n            <!-- Plasma Beam (Exactly matches nozzle width of 20 at the top, tapers to point) -->\n            <path d=\"M 90 95 L 110 95 L 100 200 Z\" class=\"beam-glow\" />\n\n            <!-- Sliding Magnetic Rings (Radius exactly matches beam width) -->\n            <ellipse cx=\"100\" cy=\"95\" rx=\"10\" ry=\"3\" class=\"mag-ring mr-1\" />\n            <ellipse cx=\"100\" cy=\"95\" rx=\"10\" ry=\"3\" class=\"mag-ring mr-2\" />\n            <ellipse cx=\"100\" cy=\"95\" rx=\"10\" ry=\"3\" class=\"mag-ring mr-3\" />\n\n            <!-- Spacecraft Geometry -->\n            <g>\n                <polygon points=\"85,60 20,35 20,65 85,75\" class=\"solar-panel\" />\n                <line x1=\"40\" y1=\"43\" x2=\"40\" y2=\"68\" class=\"panel-grid\" />\n                <line x1=\"60\" y1=\"50\" x2=\"60\" y2=\"71\" class=\"panel-grid\" />\n                \n                <polygon points=\"115,60 180,35 180,65 115,75\" class=\"solar-panel\" />\n                <line x1=\"160\" y1=\"43\" x2=\"160\" y2=\"68\" class=\"panel-grid\" />\n                <line x1=\"140\" y1=\"50\" x2=\"140\" y2=\"71\" class=\"panel-grid\" />\n\n                <!-- Main Fuselage (Bottom edge width is 40px) -->\n                <polygon points=\"100,15 120,55 120,80 110,90 90,90 80,80 80,55\" class=\"probe-core\" />\n                <line x1=\"100\" y1=\"35\" x2=\"100\" y2=\"70\" stroke=\"#00e5ff\" stroke-width=\"2\" opacity=\"0.5\" />\n                \n                <!-- Thruster Nozzle (Starts at 40px wide, tapers to exactly 20px) -->\n                <path d=\"M 80 80 L 120 80 L 110 95 L 90 95 Z\" class=\"nozzle\" />\n            </g>\n        </svg>",
    "sourceFile": "svg pack space probe.html"
  },
  {
    "id": "velocity-track",
    "label": "Velocity Track",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <path class=\"track-bg\" d=\"M 70 150 A 50 50 0 0 1 70 50 L 130 50 A 50 50 0 0 1 130 150 Z\" />\n            <path class=\"track-lines\" d=\"M 70 150 A 50 50 0 0 1 70 50 L 130 50 A 50 50 0 0 1 130 150 Z\" />\n            \n            <!-- Runner 2 (Red) - Tail and Head split -->\n            <path class=\"runner runner-2-tail\" d=\"M 70 150 A 50 50 0 0 1 70 50 L 130 50 A 50 50 0 0 1 130 150 Z\" />\n            <path class=\"runner runner-2-head\" d=\"M 70 150 A 50 50 0 0 1 70 50 L 130 50 A 50 50 0 0 1 130 150 Z\" />\n\n            <!-- Runner 1 (Cyan) - Tail and Head split (Rendered on top) -->\n            <path class=\"runner runner-1-tail\" d=\"M 70 150 A 50 50 0 0 1 70 50 L 130 50 A 50 50 0 0 1 130 150 Z\" />\n            <path class=\"runner runner-1-head\" d=\"M 70 150 A 50 50 0 0 1 70 50 L 130 50 A 50 50 0 0 1 130 150 Z\" />\n        </svg>",
    "sourceFile": "svg pack sports.html"
  },
  {
    "id": "kinetic-impact",
    "label": "Kinetic Impact",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <line x1=\"20\" y1=\"170\" x2=\"180\" y2=\"170\" class=\"court-line\" />\n            <circle cx=\"100\" cy=\"168\" r=\"0\" class=\"impact-ripple\" />\n            <g class=\"ball-group\">\n                <g class=\"ball\">\n                    <circle cx=\"100\" cy=\"40\" r=\"12\" class=\"ball-squish\" />\n                </g>\n            </g>\n        </svg>",
    "sourceFile": "svg pack sports.html"
  },
  {
    "id": "tactical-playbook",
    "label": "Tactical Playbook",
    "svg": "<svg viewBox=\"0 0 200 200\">\n            <!-- Grid -->\n            <path d=\"M 20 40 L 180 40 M 20 80 L 180 80 M 20 120 L 180 120 M 20 160 L 180 160\" class=\"play-grid\" />\n\n            <!-- ROUTE 1 (Straight) -->\n            <g>\n                <path d=\"M 50 160 L 50 70\" class=\"route-dash\" />\n                <path d=\"M 50 160 L 50 70\" class=\"route-cover\" />\n                <path d=\"M 45 76 L 50 70 L 55 76\" class=\"arrow-head\" />\n            </g>\n\n            <!-- ROUTE 2 (Post Cut) -->\n            <g>\n                <polyline points=\"150,160 150,110 100,70\" class=\"route-dash route-dash-highlight\" />\n                <polyline points=\"150,160 150,110 100,70\" class=\"route-cover cover-delay\" />\n                <g transform=\"translate(100, 70) rotate(-51)\">\n                    <path d=\"M -5 6 L 0 0 L 5 6\" class=\"arrow-head arrow-head-cut\" style=\"transform-origin: 0 0;\" />\n                </g>\n            </g>\n\n            <!-- Offense only (Red \"X\" removed) -->\n            <circle cx=\"50\" cy=\"160\" r=\"5\" class=\"player-o\" />\n            <circle cx=\"100\" cy=\"160\" r=\"5\" class=\"player-o\" />\n            <circle cx=\"150\" cy=\"160\" r=\"5\" class=\"player-o\" />\n        </svg>",
    "sourceFile": "svg pack sports.html"
  }
];

export const SVG_ANIMATIONS_CSS = `/* Styles from svg 3 pack 2.html */
/* =========================================
           ANIMATION 1: THE LIQUID PLASMA (Gooey Effect)
           ========================================= */
        .plasma-group {
            /* This filter targets the group and merges the circles together like liquid */
            filter: url(#gooey); 
        }

        .plasma-blob {
            fill: #ff2a5f;
            transform-origin: center;
        }

        .blob-center {
            animation: pulse-blob 4s ease-in-out infinite alternate;
        }

        .blob-orbit-1 {
            animation: orbit-clock 4s linear infinite;
        }

        .blob-orbit-2 {
            animation: orbit-counter 6s linear infinite;
        }

        @keyframes pulse-blob {
            0% { transform: scale(0.8); }
            100% { transform: scale(1.3); }
        }
        @keyframes orbit-clock {
            0% { transform: rotate(0deg) translateX(40px) scale(1); }
            50% { transform: rotate(180deg) translateX(55px) scale(1.2); }
            100% { transform: rotate(360deg) translateX(40px) scale(1); }
        }
        @keyframes orbit-counter {
            0% { transform: rotate(360deg) translateY(40px) scale(1.2); }
            50% { transform: rotate(180deg) translateY(60px) scale(0.8); }
            100% { transform: rotate(0deg) translateY(40px) scale(1.2); }
        }


        /* =========================================
           ANIMATION 2: THE BREATHING LOTUS
           ========================================= */
        .lotus-group {
            transform-origin: center;
            animation: slow-spin 20s linear infinite;
        }

        .petal {
            fill: none;
            stroke: #ffd700;
            stroke-width: 1.5;
            transform-origin: center;
            mix-blend-mode: screen;
            opacity: 0.8;
            /* The scale animation creates the "breathing" depth effect */
            animation: breathe-petal 4s ease-in-out infinite alternate;
        }

        /* Delay the breathing of inner petals to create a wave effect */
        .petal:nth-child(even) {
            animation-delay: -2s;
            stroke: #ff5e00;
        }

        @keyframes slow-spin {
            100% { transform: rotate(360deg); }
        }
        @keyframes breathe-petal {
            0% { transform: scale(0.4); stroke-width: 0.5; opacity: 0.3; }
            100% { transform: scale(1.1); stroke-width: 2; opacity: 1; }
        }


        /* =========================================
           ANIMATION 3: THE HYPNOTIC VORTEX
           ========================================= */
        .vortex-ring {
            fill: none;
            stroke: #00ffcc;
            stroke-width: 4;
            stroke-linecap: round;
            transform-origin: center;
        }

        /* 
           Using math to create an optical illusion. 
           Alternating spin directions and dash gaps makes a 2D flat image look like a 3D tunnel.
        */
        .v-ring-1 { stroke-dasharray: 10 20; animation: spin 8s linear infinite; }
        .v-ring-2 { stroke-dasharray: 15 25; animation: spin-rev 6s linear infinite; stroke: #00ccff;}
        .v-ring-3 { stroke-dasharray: 20 30; animation: spin 4s linear infinite; }
        .v-ring-4 { stroke-dasharray: 25 35; animation: spin-rev 3s linear infinite; stroke: #00ccff;}
        .v-ring-5 { stroke-dasharray: 30 40; animation: spin 2s linear infinite; }

        @keyframes spin { 100% { transform: rotate(360deg); } }
        @keyframes spin-rev { 100% { transform: rotate(-360deg); } }
/* Styles from svg 3 pack.html */
/* =========================================
           ANIMATION 1: THE QUANTUM ORB
           ========================================= */
        .orb-ring {
            fill: none;
            stroke-width: 2;
            transform-origin: center;
            mix-blend-mode: screen;
        }

        .ring-1 {
            stroke: #00f0ff;
            animation: spinX 6s linear infinite;
        }
        .ring-2 {
            stroke: #ff0055;
            animation: spinY 8s linear infinite;
        }
        .ring-3 {
            stroke: #7000ff;
            animation: spinZ 10s linear infinite;
        }

        @keyframes spinX { 100% { transform: rotateX(360deg) rotateY(45deg); } }
        @keyframes spinY { 100% { transform: rotateY(360deg) rotateZ(45deg); } }
        @keyframes spinZ { 100% { transform: rotateZ(360deg) rotateX(45deg); } }

        /* =========================================
           ANIMATION 2: THE LIQUID OCEAN
           ========================================= */
        .wave-mask {
            border-radius: 50%; /* Masks the waves into a perfect circle */
        }
        
        .wave {
            fill: none;
            stroke-width: 0;
        }

        .wave-bg { fill: rgba(0, 240, 255, 0.2); animation: flow 4s linear infinite; }
        .wave-mid { fill: rgba(0, 240, 255, 0.5); animation: flow 6s linear infinite reverse; }
        .wave-fg { fill: rgba(0, 240, 255, 0.9); animation: flow 5s linear infinite; }

        @keyframes flow {
            0% { transform: translateX(0); }
            100% { transform: translateX(-100px); /* Matches exactly half the SVG width for seamless loop */ }
        }

        /* =========================================
           ANIMATION 3: THE INFINITE DRAW
           ========================================= */
        .draw-path {
            fill: none;
            stroke: #ffffff;
            stroke-width: 4;
            stroke-linecap: round;
            stroke-linejoin: round;
            /* The length of the entire path shape */
            stroke-dasharray: 600; 
            /* Push the dash completely off the shape to start */
            stroke-dashoffset: 600; 
            animation: dashDraw 4s ease-in-out infinite alternate;
            filter: drop-shadow(0 0 8px rgba(255,255,255,0.5));
        }

        @keyframes dashDraw {
            0% { stroke-dashoffset: 600; }
            100% { stroke-dashoffset: 0; }
        }
/* Styles from svg pack coffee.html */
/* =========================================
           ANIMATION 1: THE ARTISAN STEAM (Polished)
           ========================================= */
        .cup-outline {
            fill: none;
            stroke: #2a201c; /* Darker, subtler cup */
            stroke-width: 4;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .steam {
            fill: none;
            stroke: url(#steam-grad); /* Added gradient for depth */
            stroke-linecap: round;
            filter: drop-shadow(0 0 6px rgba(212, 175, 55, 0.3));
            stroke-dasharray: 40 20 15 30;
        }

        .steam-1 {
            stroke-width: 3;
            animation: steam-rise 3.5s linear infinite, steam-sway 4s ease-in-out infinite alternate;
        }
        .steam-2 {
            stroke-width: 2;
            opacity: 0.7;
            animation: steam-rise 2.8s linear infinite 0.5s, steam-sway-rev 3s ease-in-out infinite alternate;
        }
        .steam-3 {
            stroke-width: 1.5;
            opacity: 0.5;
            animation: steam-rise 4s linear infinite 1s, steam-sway 5s ease-in-out infinite alternate;
        }

        @keyframes steam-rise {
            0% { stroke-dashoffset: 100; opacity: 0; }
            20% { opacity: 0.8; }
            80% { opacity: 0.8; }
            100% { stroke-dashoffset: -50; opacity: 0; } /* Moves further up */
        }
        @keyframes steam-sway {
            0% { transform: translateX(-6px); }
            100% { transform: translateX(6px); }
        }
        @keyframes steam-sway-rev {
            0% { transform: translateX(6px); }
            100% { transform: translateX(-6px); }
        }

        /* =========================================
           ANIMATION 2: THE NITRO CASCADE (Upgraded Physics)
           ========================================= */
        .glass-outline {
            fill: none;
            stroke: #332722;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .nitro-liquid {
            fill: #1a0e08; /* Much darker stout/coffee body */
        }

        .nitro-foam {
            fill: #e6d3ba; /* Creamy beige */
            /* Animates the foam head expanding downwards slightly as it settles */
            animation: foam-settle 4s ease-in-out infinite alternate;
        }

        /* The true Nitro effect: Bubbles cascading DOWN the sides */
        .cascade-group {
            opacity: 0.6;
        }
        
        .cascade-bubble {
            fill: #d4af37; 
            animation: cascade-down 2s linear infinite;
        }
        .cb-1 { animation-duration: 2.2s; animation-delay: 0.1s; }
        .cb-2 { animation-duration: 1.8s; animation-delay: 0.5s; }
        .cb-3 { animation-duration: 2.5s; animation-delay: 0.3s; }
        .cb-4 { animation-duration: 1.9s; animation-delay: 0.8s; }
        .cb-5 { animation-duration: 2.1s; animation-delay: 0.4s; }
        .cb-6 { animation-duration: 1.7s; animation-delay: 0.9s; }

        @keyframes foam-settle {
            0%, 20% { transform: translateY(0); }
            100% { transform: translateY(5px); } /* Foam compresses the liquid slightly */
        }
        @keyframes cascade-down {
            0% { transform: translateY(40px) scale(0.5); opacity: 0; }
            20% { opacity: 1; }
            80% { opacity: 1; transform: translateY(140px) scale(1); }
            100% { transform: translateY(160px) scale(0.5); opacity: 0; }
        }

        /* =========================================
           ANIMATION 3: BOTTOMLESS EXTRACTION (Syrupy Liquid Physics)
           ========================================= */
        .portafilter {
            fill: none;
            stroke: #332722;
            stroke-width: 6;
            stroke-linecap: round;
        }

        /* The Gooey group makes overlapping shapes melt together */
        .syrup-group {
            filter: url(#gooey-liquid);
            fill: #733c16; /* Rich crema/espresso brown */
        }

        .extract-base {
            /* The flat bottom of the filter where liquid gathers */
            animation: pulse-base 3s ease-in-out infinite alternate;
        }

        .stream-left {
            transform-origin: top center;
            animation: pull-left 3s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        .stream-right {
            transform-origin: top center;
            animation: pull-right 3s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        .stream-center {
            transform-origin: top center;
            animation: pull-center 3s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        @keyframes pulse-base {
            0% { transform: scaleY(1); }
            100% { transform: scaleY(1.5); }
        }

        /* The outside streams stretch down, then snap into the center */
        @keyframes pull-left {
            0%, 10% { transform: translate(0, 0) scaleY(0.2); }
            50% { transform: translate(15px, 0) scaleY(1.2); } /* Moves right, stretches */
            100% { transform: translate(35px, 0) scaleY(2); } /* Merges with center */
        }

        @keyframes pull-right {
            0%, 10% { transform: translate(0, 0) scaleY(0.2); }
            50% { transform: translate(-15px, 0) scaleY(1.2); } /* Moves left, stretches */
            100% { transform: translate(-35px, 0) scaleY(2); } /* Merges with center */
        }

        /* Center stream drops straight down to anchor the merge */
        @keyframes pull-center {
            0%, 20% { transform: scaleY(0.1); }
            100% { transform: scaleY(2.5); }
        }
/* Styles from svg pack cybersecurity.html */
/* =========================================
           ANIMATION 1: BIOMETRIC IRIS SCAN
           ========================================= */
        .iris-ring {
            fill: none;
            stroke-width: 1.5;
            transform-origin: center;
        }

        .ring-outer {
            stroke: #0fe0ff; /* Electric Cyan */
            stroke-dasharray: 4 12 20 12;
            animation: spin-tech 10s linear infinite;
        }

        .ring-inner {
            stroke: #00ff66;
            stroke-dasharray: 40 5 10 5;
            animation: spin-tech-rev 8s linear infinite;
        }

        .pupil {
            fill: #00ff66;
            opacity: 0.1;
            animation: pulse-pupil 3s ease-in-out infinite alternate;
        }

        .scan-line {
            stroke: #0fe0ff;
            stroke-width: 2;
            filter: drop-shadow(0 0 5px #0fe0ff);
            animation: scan-vertical 3s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        .scan-gradient {
            fill: url(#scan-fade);
            animation: scan-vertical 3s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate;
        }

        @keyframes spin-tech { 100% { transform: rotate(360deg); } }
        @keyframes spin-tech-rev { 100% { transform: rotate(-360deg); } }
        
        @keyframes pulse-pupil {
            0% { transform: scale(0.8); opacity: 0.1; }
            100% { transform: scale(1.1); opacity: 0.3; }
        }
        
        @keyframes scan-vertical {
            0% { transform: translateY(-80px); }
            100% { transform: translateY(80px); }
        }

        /* =========================================
           ANIMATION 2: THE ENCRYPTED NODE
           ========================================= */
        .hex-base {
            fill: none;
            stroke: #122220; 
            stroke-width: 2;
            stroke-linejoin: round;
        }

        .data-link {
            fill: none;
            stroke: #00ff66;
            stroke-width: 2;
            stroke-linecap: round;
            stroke-dasharray: 15 150; 
            stroke-dashoffset: 150;
        }

        .link-1 { animation: route-data 2s cubic-bezier(0.7, 0, 0.3, 1) infinite; }
        .link-2 { animation: route-data 2s cubic-bezier(0.7, 0, 0.3, 1) infinite 0.4s; }
        .link-3 { animation: route-data 2s cubic-bezier(0.7, 0, 0.3, 1) infinite 0.8s; }
        .link-4 { animation: route-data 2s cubic-bezier(0.7, 0, 0.3, 1) infinite 1.2s; }
        
        .node-core {
            fill: #0fe0ff;
            filter: drop-shadow(0 0 8px #0fe0ff);
            animation: pulse-core 2s infinite;
        }

        .node-edge {
            fill: #040608;
            stroke: #00ff66;
            stroke-width: 2;
        }

        @keyframes route-data {
            0% { stroke-dashoffset: 150; }
            100% { stroke-dashoffset: -15; }
        }
        
        @keyframes pulse-core {
            0%, 100% { transform: scale(1); opacity: 0.8; }
            50% { transform: scale(1.3); opacity: 1; }
        }

        /* =========================================
           ANIMATION 3: THE ACTIVE FIREWALL (Redesigned)
           ========================================= */
        .hex-core {
            fill: #081110;
            stroke: #0fe0ff;
            stroke-width: 2;
            stroke-linejoin: round;
            transform-origin: center;
            animation: spin-tech 15s linear infinite; /* Very slow ambient rotation */
        }

        /* The protective energy barrier */
        .fw-ring {
            fill: none;
            stroke: #00ff66;
            stroke-width: 2;
            stroke-dasharray: 40 10 10 10;
            transform-origin: center;
            animation: spin-tech-rev 6s linear infinite;
        }
        
        /* The flash that occurs exactly when a threat is blocked */
        .fw-flare {
            fill: none;
            stroke: #ffffff;
            transform-origin: center;
            opacity: 0;
            filter: drop-shadow(0 0 10px #0fe0ff);
            animation: flare-flash 4s infinite;
        }

        /* Malicious Data Packets */
        .threat {
            stroke: #ff0055;
            stroke-width: 3;
            stroke-linecap: round;
            filter: drop-shadow(0 0 6px #ff0055);
        }
        
        .threat-1 { animation: attack-1 4s infinite; }
        .threat-2 { animation: attack-2 4s infinite; }

        /* Attack from Top-Left */
        @keyframes attack-1 {
            0% { transform: translate(-60px, -60px); opacity: 0; }
            15% { opacity: 1; }
            37% { transform: translate(0, 0); opacity: 1; } /* Hits the barrier */
            38%, 100% { transform: translate(0, 0); opacity: 0; } /* Dissolves */
        }

        /* Attack from Bottom-Right */
        @keyframes attack-2 {
            0%, 50% { transform: translate(60px, 60px); opacity: 0; }
            65% { opacity: 1; }
            87% { transform: translate(0, 0); opacity: 1; } /* Hits the barrier */
            88%, 100% { transform: translate(0, 0); opacity: 0; } /* Dissolves */
        }

        /* The Barrier flashing, synced perfectly to the exact millisecond of impact */
        @keyframes flare-flash {
            0%, 36% { opacity: 0; transform: scale(1); stroke-width: 2; }
            37% { opacity: 1; transform: scale(1.05); stroke-width: 6; } /* Threat 1 Blocked */
            45% { opacity: 0; transform: scale(1); stroke-width: 2; }
            
            50%, 86% { opacity: 0; transform: scale(1); stroke-width: 2; }
            87% { opacity: 1; transform: scale(1.05); stroke-width: 6; } /* Threat 2 Blocked */
            95% { opacity: 0; transform: scale(1); stroke-width: 2; }
            100% { opacity: 0; }
        }
/* Styles from svg pack ev tech.html */
/* =========================================
           ANIMATION 1: AUTONOMOUS LiDAR (Sensors)
           ========================================= */
        .car-chassis {
            fill: #1f2229;
            stroke: #333845;
            stroke-width: 2;
            stroke-linejoin: round;
        }

        .lidar-ring {
            fill: none;
            stroke: #00e5ff;
            stroke-width: 1.5;
            transform-origin: center;
            opacity: 0;
            animation: radar-ping 3s ease-out infinite;
        }
        
        .lr-2 { animation-delay: 1s; }
        .lr-3 { animation-delay: 2s; }

        /* The object detected by the car */
        .hazard-blip {
            fill: #e6ff00;
            opacity: 0;
            filter: drop-shadow(0 0 6px rgba(230, 255, 0, 0.8));
            /* Timed to flash exactly when the first radar ring hits it */
            animation: blip-flash 3s infinite 0.7s;
        }

        .sensor-cone {
            fill: url(#radar-grad);
            transform-origin: center;
            animation: sweep-cone 4s linear infinite;
        }

        @keyframes radar-ping {
            0% { transform: scale(0.2); opacity: 0.8; stroke-width: 3; }
            100% { transform: scale(1.8); opacity: 0; stroke-width: 0.5; }
        }

        @keyframes blip-flash {
            0%, 80%, 100% { opacity: 0; transform: scale(0.5); }
            5% { opacity: 1; transform: scale(1.5); }
            15% { opacity: 0.5; transform: scale(1); }
        }

        @keyframes sweep-cone {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }

        /* =========================================
           ANIMATION 2: REGENERATIVE BRAKING (Power Flow)
           ========================================= */
        .powertrain-bg {
            fill: none;
            stroke: #252830;
            stroke-width: 4;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .energy-flow {
            fill: none;
            stroke-width: 4;
            stroke-linecap: round;
            stroke-linejoin: round;
            stroke-dasharray: 20 60; 
            /* The animation will reverse direction and change color */
            animation: regen-cycle 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        .motor, .battery {
            fill: #1f2229;
            stroke: #333845;
            stroke-width: 2;
        }

        .motor-rotor {
            transform-origin: 160px 100px;
            animation: spin-motor 6s ease-in-out infinite;
        }

        /* The battery cells filling up during regen */
        .charge-level {
            fill: #e6ff00;
            transform-origin: left;
            animation: battery-charge 6s cubic-bezier(0.4, 0, 0.2, 1) infinite;
        }

        @keyframes regen-cycle {
            /* Acceleration: Flows from Battery to Motor (Cyan) */
            0% { stroke-dashoffset: 0; stroke: #00e5ff; filter: drop-shadow(0 0 5px #00e5ff); }
            45% { stroke-dashoffset: -160; stroke: #00e5ff; filter: drop-shadow(0 0 5px #00e5ff); }
            
            /* Coasting / Switching */
            45.1%, 50% { stroke: transparent; filter: none; }
            
            /* Braking: Flows from Motor back to Battery (Yellow/Green) */
            50.1% { stroke-dashoffset: -160; stroke: #e6ff00; filter: drop-shadow(0 0 5px #e6ff00); }
            95% { stroke-dashoffset: 0; stroke: #e6ff00; filter: drop-shadow(0 0 5px #e6ff00); }
            
            100% { stroke-dashoffset: 0; stroke: transparent; }
        }

        @keyframes spin-motor {
            /* Spins fast forward during acceleration */
            0% { transform: rotate(0deg); }
            45% { transform: rotate(1080deg); } 
            50% { transform: rotate(1080deg); }
            /* Spins slower reverse during regen braking */
            95% { transform: rotate(720deg); } 
            100% { transform: rotate(720deg); }
        }

        @keyframes battery-charge {
            0%, 45% { transform: scaleX(0.3); fill: #00e5ff; } /* Drained */
            50.1%, 95% { transform: scaleX(1); fill: #e6ff00; } /* Recharged */
            100% { transform: scaleX(1); }
        }

        /* =========================================
           ANIMATION 3: WIND TUNNEL (Aerodynamics)
           ========================================= */
        .car-profile {
            fill: none;
            stroke: #00e5ff;
            stroke-width: 2;
            stroke-linejoin: round;
            opacity: 0.8;
            filter: drop-shadow(0 0 10px rgba(0, 229, 255, 0.4));
        }

        .wind-line {
            fill: none;
            stroke: #ffffff;
            stroke-width: 1.5;
            stroke-linecap: round;
            opacity: 0.6;
            stroke-dasharray: 40 400; /* Short wind streak, long gap */
            stroke-dashoffset: 440;
        }

        /* Delay the wind streams to create a continuous tunnel effect */
        .wind-1 { animation: flow-over 2s cubic-bezier(0.4, 0, 0.2, 1) infinite; }
        .wind-2 { animation: flow-over 2s cubic-bezier(0.4, 0, 0.2, 1) infinite 0.6s; stroke-dasharray: 60 400;}
        .wind-3 { animation: flow-over 2s cubic-bezier(0.4, 0, 0.2, 1) infinite 1.2s; stroke-width: 1; opacity: 0.3;}
        .wind-under { animation: flow-over 2s linear infinite 0.3s; }

        @keyframes flow-over {
            0% { stroke-dashoffset: 440; }
            100% { stroke-dashoffset: 0; }
        }
/* Styles from svg pack music brand.html */
/* =========================================
           ANIMATION 1: DIGITAL OSCILLOSCOPE (Fixed!)
           ========================================= */
        .synth-screen {
            fill: #0c0c12;
            stroke: #222;
            stroke-width: 2;
            rx: 15;
        }

        .synth-grid {
            fill: none;
            stroke: #00f0ff;
            stroke-width: 1;
            opacity: 0.1;
        }

        .wave-group {
            mix-blend-mode: screen;
        }

        /* 
           THE FIX: Separate the sliding and the scaling.
           The .slide-wrapper moves horizontally.
           The .wave stretches vertically.
        */
        .slide-1 { animation: slide-left 3s linear infinite; }
        .slide-2 { animation: slide-left 4s linear infinite; }
        .slide-3 { animation: slide-left 2s linear infinite; }

        .wave {
            fill: none;
            stroke-width: 2.5;
            stroke-linecap: round;
            transform-origin: 100px 100px; 
        }

        .wave-1 {
            stroke: #ff007f;
            filter: drop-shadow(0 0 4px #ff007f);
            animation: amp-wave 1.5s ease-in-out infinite alternate;
        }

        .wave-2 {
            stroke: #7000ff;
            stroke-width: 4;
            filter: drop-shadow(0 0 6px #7000ff);
            animation: amp-wave 2.1s ease-in-out infinite alternate-reverse;
        }

        .wave-3 {
            stroke: #00f0ff;
            filter: drop-shadow(0 0 4px #00f0ff);
            animation: amp-wave 0.8s ease-in-out infinite alternate;
        }

        @keyframes slide-left {
            0% { transform: translateX(0); }
            /* The path math loops perfectly every 200px */
            100% { transform: translateX(-200px); } 
        }

        @keyframes amp-wave {
            0% { transform: scaleY(0.2); }
            100% { transform: scaleY(1.8); }
        }


        /* =========================================
           ANIMATION 2: HIGH-FIDELITY TURNTABLE
           ========================================= */
        .platter-group {
            transform-origin: 100px 100px;
            animation: spin-record 1.8s linear infinite; 
        }

        .platter-base { fill: #1a1a1a; }
        
        .strobe-edge {
            fill: none;
            stroke: #333;
            stroke-width: 6;
            stroke-dasharray: 4 4; 
        }

        .record { fill: #0a0a0c; }
        
        .groove {
            fill: none;
            stroke: #1c1c22;
            stroke-width: 1.5;
        }

        .label-bg { fill: #ff007f; }
        
        .label-graphic {
            fill: none;
            stroke: #09090c;
            stroke-width: 2;
            stroke-dasharray: 10 10;
        }

        .record-shine {
            fill: url(#vinyl-shine);
            pointer-events: none;
        }

        .tonearm {
            fill: none;
            stroke: #d4af37; 
            stroke-width: 4;
            stroke-linecap: round;
            stroke-linejoin: round;
            transform-origin: 175px 25px; 
            animation: track-record 10s cubic-bezier(0.2, 0, 0.8, 1) infinite;
        }

        .cartridge {
            fill: #222;
            stroke: #d4af37;
            stroke-width: 1.5;
        }

        @keyframes spin-record {
            100% { transform: rotate(360deg); }
        }

        @keyframes track-record {
            0%, 5% { transform: rotate(0deg); }
            10% { transform: rotate(22deg); } 
            85% { transform: rotate(38deg); } 
            90%, 100% { transform: rotate(0deg); } 
        }


        /* =========================================
           ANIMATION 3: HIGH-RES RADIAL VISUALIZER
           ========================================= */
        .vis-group {
            transform-origin: 100px 100px;
        }

        .freq-ring {
            fill: none;
            stroke-linecap: butt; 
            transform-origin: 100px 100px;
            mix-blend-mode: screen;
        }

        .ring-treb {
            stroke: url(#neon-grad);
            stroke-width: 12;
            stroke-dasharray: 2 6; 
            animation: eq-pulse 0.4s ease-in-out infinite alternate, spin-slow 15s linear infinite;
        }

        .ring-mid {
            stroke: url(#neon-grad);
            stroke-width: 18;
            stroke-dasharray: 4 8; 
            animation: eq-pulse 0.7s cubic-bezier(0.4, 0, 0.2, 1) infinite alternate-reverse, spin-slow 20s linear infinite reverse;
        }

        .ring-bass {
            stroke: url(#neon-grad);
            stroke-width: 25;
            stroke-dasharray: 8 12; 
            animation: eq-pulse 1.2s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite alternate, spin-slow 25s linear infinite;
        }

        .sub-core {
            fill: #00f0ff;
            opacity: 0.2;
            transform-origin: 100px 100px;
            animation: sub-bump 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) infinite alternate;
        }

        @keyframes eq-pulse {
            0% { transform: scale(0.85); opacity: 0.4; }
            100% { transform: scale(1.15); opacity: 1; filter: drop-shadow(0 0 8px rgba(0,240,255,0.5)); }
        }

        @keyframes sub-bump {
            0% { transform: scale(0.8); opacity: 0.1; }
            100% { transform: scale(1.3); opacity: 0.5; filter: drop-shadow(0 0 15px #00f0ff); }
        }

        @keyframes spin-slow {
            100% { transform: rotate(360deg); }
        }
/* Styles from svg pack space probe.html */
/* =========================================
           ANIMATION 1: EVENT HORIZON (Flawless 3D Math)
           ========================================= */
        .black-hole-core {
            fill: #000000;
            stroke: #00e5ff;
            stroke-width: 2;
            filter: drop-shadow(0 0 15px #00e5ff);
        }

        .orbit-track {
            fill: none;
            stroke: #122230;
            stroke-width: 1.5;
        }

        /* Smooth, non-glitching comet tails */
        .orbit-energy {
            fill: none;
            stroke-width: 3;
            stroke-linecap: round;
            stroke-dasharray: 40 400; /* Long enough to never clip */
        }

        .energy-1 { 
            stroke: #00e5ff; 
            filter: drop-shadow(0 0 8px #00e5ff);
            animation: orbit-flow 3s linear infinite; 
        }
        .energy-2 { 
            stroke: #ffaa00; 
            filter: drop-shadow(0 0 8px #ffaa00);
            animation: orbit-flow-rev 4s linear infinite; 
        }
        .energy-3 { 
            stroke: #8a2be2; 
            filter: drop-shadow(0 0 8px #8a2be2);
            animation: orbit-flow 5s linear infinite; 
        }

        /* Smooth continuous math for the dash-offsets */
        @keyframes orbit-flow { 0% { stroke-dashoffset: 440; } 100% { stroke-dashoffset: 0; } }
        @keyframes orbit-flow-rev { 0% { stroke-dashoffset: 0; } 100% { stroke-dashoffset: 440; } }


        /* =========================================
           ANIMATION 2: ORBITAL RESONANCE (Untouched)
           ========================================= */
        .globe-wireframe {
            fill: none;
            stroke: #1a2b3c;
            stroke-width: 1.5;
        }

        .orbit-path {
            fill: none;
            stroke: #345678;
            stroke-width: 1;
            stroke-dasharray: 4 4;
        }

        .satellite {
            fill: #00e5ff;
            filter: drop-shadow(0 0 6px #00e5ff);
            offset-path: path("M 20 100 A 80 30 0 1 0 180 100 A 80 30 0 1 0 20 100");
            animation: orbit-travel 4s linear infinite;
        }

        .sat-2 {
            fill: #ffaa00;
            filter: drop-shadow(0 0 6px #ffaa00);
            offset-path: path("M 100 20 A 30 80 0 1 0 100 180 A 30 80 0 1 0 100 20");
            animation: orbit-travel 6s linear infinite;
        }

        .sat-3 {
            fill: #ffffff;
            filter: drop-shadow(0 0 6px #ffffff);
            offset-path: path("M 40 40 A 80 80 0 1 0 160 160 A 80 80 0 1 0 40 40");
            animation: orbit-travel 8s linear infinite reverse;
        }

        @keyframes orbit-travel {
            0% { offset-distance: 0%; transform: scale(0.8); }
            50% { transform: scale(1.5); } 
            100% { offset-distance: 100%; transform: scale(0.8); }
        }


        /* =========================================
           ANIMATION 3: DEEP SPACE PROBE (Perfect Proportions)
           ========================================= */
        .solar-panel {
            fill: #0b0c10;
            stroke: #00e5ff;
            stroke-width: 1.5;
        }
        
        .panel-grid {
            stroke: #00e5ff;
            stroke-width: 1;
            opacity: 0.4;
        }

        .chassis-main {
            fill: #1a1c23;
            stroke: #345678;
            stroke-width: 2;
            stroke-linejoin: round;
        }

        .chassis-core {
            fill: #030305;
            stroke: #00e5ff;
            stroke-width: 1.5;
            animation: core-glow 2s ease-in-out infinite alternate;
        }

        .nozzle {
            fill: #0b0c10;
            stroke: #555;
            stroke-width: 2;
            stroke-linejoin: round;
        }

        .beam-glow {
            fill: url(#beam-grad);
        }

        .mag-ring {
            fill: none;
            stroke: #00e5ff;
            stroke-width: 2;
            transform-origin: 100px 95px; /* Anchored exactly to the top of the beam */
            animation: slide-ring 1.8s cubic-bezier(0.2, 0, 0.8, 1) infinite;
        }

        .mr-1 { animation-delay: 0s; }
        .mr-2 { animation-delay: 0.6s; }
        .mr-3 { animation-delay: 1.2s; }

        @keyframes core-glow {
            0% { filter: drop-shadow(0 0 2px #00e5ff); }
            100% { filter: drop-shadow(0 0 8px #00e5ff); }
        }

        @keyframes slide-ring {
            /* 
               The math is now perfectly constrained to the beam's width.
               Drops 75px and scales horizontally to exactly 28% to perfectly hug the tapered edges.
            */
            0% { transform: translateY(0) scaleX(1); opacity: 0; stroke-width: 4; stroke: #ffffff;}
            15% { opacity: 1; stroke: #00e5ff;}
            80% { opacity: 0.8; }
            100% { transform: translateY(75px) scaleX(0.28); opacity: 0; stroke-width: 1; stroke: #8a2be2;}
        }
/* Styles from svg pack sports.html */
/* =========================================
           ANIMATION 1: VELOCITY TRACK (Smooth Light Trails)
           ========================================= */
        .track-bg {
            fill: none;
            stroke: #141a21; /* Slightly darker to make neon pop more */
            stroke-width: 12;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .track-lines {
            fill: none;
            stroke: #45a29e;
            stroke-width: 1;
            stroke-dasharray: 4 6;
            opacity: 0.2;
        }

        .runner {
            fill: none;
            stroke-linecap: round;
            stroke-dashoffset: 504;
        }

        /* RUNNER 1: CYAN (The Leader) */
        .runner-1-tail {
            stroke: #66fcf1;
            stroke-width: 4;
            opacity: 0.2; /* Soft fading tail */
            stroke-dasharray: 100 500; /* Long tail */
            animation: sprint 2s cubic-bezier(0.7, 0, 0.3, 1) infinite;
        }
        .runner-1-head {
            stroke: #ffffff; /* Bright hot core */
            stroke-width: 4;
            stroke-dasharray: 15 500; /* Short concentrated head */
            filter: drop-shadow(0 0 10px #66fcf1) drop-shadow(0 0 4px #66fcf1);
            animation: sprint 2s cubic-bezier(0.7, 0, 0.3, 1) infinite;
        }

        /* RUNNER 2: RED (The Challenger) */
        .runner-2-tail {
            stroke: #ff3b3f; 
            stroke-width: 2;
            opacity: 0.3;
            stroke-dasharray: 80 500;
            animation: sprint 2s cubic-bezier(0.7, 0, 0.3, 1) infinite 0.15s; 
        }
        .runner-2-head {
            stroke: #ffffff; 
            stroke-width: 2;
            stroke-dasharray: 10 500;
            filter: drop-shadow(0 0 8px #ff3b3f);
            animation: sprint 2s cubic-bezier(0.7, 0, 0.3, 1) infinite 0.15s; 
        }

        @keyframes sprint {
            0% { stroke-dashoffset: 504; }
            100% { stroke-dashoffset: -100; } /* Ensures the entire long tail clears the track */
        }

        /* =========================================
           ANIMATION 2: KINETIC IMPACT
           ========================================= */
        .court-line {
            stroke: #1f2833;
            stroke-width: 4;
            stroke-linecap: round;
        }

        .ball-group {
            animation: arc-move 1.5s linear infinite;
        }

        .ball {
            fill: #ff8a00; 
            animation: bounce-y 1.5s cubic-bezier(0.5, 0, 1, 1) infinite;
            filter: drop-shadow(0 6px 8px rgba(255, 138, 0, 0.3));
        }

        .ball-squish {
            transform-origin: 100px 52px; 
            animation: squish 1.5s infinite;
        }

        .impact-ripple {
            fill: none;
            stroke: #ff8a00;
            stroke-width: 2;
            transform-origin: 100px 168px; 
            animation: ripple 1.5s ease-out infinite;
        }

        @keyframes arc-move {
            0% { transform: translateX(-60px); }
            100% { transform: translateX(60px); }
        }

        @keyframes bounce-y {
            0%, 100% { transform: translateY(0px); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
            50% { transform: translateY(116px); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); } 
        }

        @keyframes squish {
            0%, 45%, 55%, 100% { transform: scaleX(1) scaleY(1); }
            50% { transform: scaleX(1.3) scaleY(0.6); } 
        }

        @keyframes ripple {
            0%, 45% { r: 0; opacity: 1; stroke-width: 4; }
            50% { r: 0; opacity: 1; stroke-width: 4; }
            80% { r: 40px; opacity: 0; stroke-width: 0; }
            100% { r: 40px; opacity: 0; }
        }

        /* =========================================
           ANIMATION 3: TACTICAL PLAYBOOK (Cleaned up)
           ========================================= */
        .play-grid {
            stroke: #1f2833;
            stroke-width: 1;
        }

        .player-o {
            fill: #0b0c10;
            stroke: #66fcf1;
            stroke-width: 2;
        }

        .route-dash {
            fill: none;
            stroke: #c5c6c7;
            stroke-width: 1.5;
            stroke-dasharray: 4 4;
        }
        
        .route-dash-highlight {
            stroke: #66fcf1;
        }

        .route-cover {
            fill: none;
            stroke: #0b0c10; 
            stroke-width: 4; /* Slightly thicker to ensure perfect masking */
            stroke-dasharray: 200;
            stroke-dashoffset: 0;
            animation: reveal-route 3s ease-out infinite;
        }

        .cover-delay {
            animation: reveal-route 3s ease-in-out infinite 0.5s; 
        }

        .arrow-head {
            fill: none;
            stroke: #c5c6c7;
            stroke-width: 1.5;
            stroke-linecap: round;
            stroke-linejoin: round;
            opacity: 0;
            animation: arrow-appear 3s step-end infinite;
        }

        .arrow-head-cut {
            stroke: #66fcf1;
            animation: arrow-appear 3s step-end infinite 0.5s;
        }

        @keyframes reveal-route {
            0% { stroke-dashoffset: 0; }
            70%, 100% { stroke-dashoffset: -200; }
        }

        @keyframes arrow-appear {
            0%, 65% { opacity: 0; transform: scale(0.5); }
            70%, 100% { opacity: 1; transform: scale(1); }
        }`;
