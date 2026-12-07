/**
 * Aangan & Co. — Curated Architectural Property Dataset & Regional Advisory Metadata
 */
(function (global) {
  'use strict';

  var EstReal = (global.EstReal = global.EstReal || {});

  var advisors = {
    clara: {
      id: 'clara',
      name: 'Clara Hendrickson',
      initials: 'CH',
      title: 'Senior Partner, Northeast Architectural Portfolio',
      office: 'New York · Mercer Street Studio',
      phone: '+1 (212) 555-0148',
      email: 'clara@Aanganandco.example',
      bio: 'Former architectural historian specializing in Tribeca cast-iron conversions, West Village Federal townhouses, and Hudson Valley modernist retreats.'
    },
    julian: {
      id: 'julian',
      name: 'Julian Voss',
      initials: 'JV',
      title: 'Principal Advisor, West Coast Modernism',
      office: 'Los Angeles & San Francisco',
      phone: '+1 (310) 555-0192',
      email: 'julian@Aanganandco.example',
      bio: 'Advises collectors and buyers on mid-century post-and-beam homes, coastal courtyard villas, and hillside residences across California.'
    },
    marcus: {
      id: 'marcus',
      name: 'Marcus Lindholm',
      initials: 'ML',
      title: 'Director, Pacific Northwest & Hill Country',
      office: 'Seattle & Austin',
      phone: '+1 (206) 555-0174',
      email: 'marcus@Aanganandco.example',
      bio: 'Focuses on site-responsive timber, limestone, and glass residences designed with regional craft studios in Seattle and Austin.'
    }
  };

  var properties = [
    {
      id: 'mercer-cast-iron-loft',
      title: 'The Mercer Cast-Iron Loft',
      address: '114 Mercer Street, Residence 4B',
      neighborhood: 'Tribeca',
      city: 'New York',
      state: 'NY',
      price: 4850000,
      type: 'Loft',
      collection: 'lofts',
      status: 'For Sale',
      featured: true,
      bedrooms: 3,
      bathrooms: 3,
      areaSqFt: 3420,
      lotSize: 'Full-Floor Residence',
      yearBuilt: 1894,
      renovated: 2023,
      architect: 'Studio Kestrel NY',
      materials: 'Whitewashed brick, wide-plank European white oak, honed travertine',
      exposure: 'South & East Corner Light',
      ownership: 'Condominium',
      hoaMonthly: 2450,
      annualTax: 36800,
      advisorId: 'clara',
      coverImage: 'assets/images/photo-21.jpg',
      gallery: [
        { src: 'assets/images/photo-21.jpg', caption: 'Corner Salon & South Windows' },
        { src: 'assets/images/photo-22.jpg', caption: 'European Oak & Marble Kitchen' },
        { src: 'assets/images/photo-14.jpg', caption: 'Primary Suite' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Bath' }
      ],
      summary: 'A full-floor 1894 cast-iron loft bathed in southern daylight with 12-foot ceilings and bespoke architectural millwork.',
      description: [
        'Occupying the entire fourth floor of an 1894 cast-iron storehouse in lower Manhattan, Residence 4B pairs historic structural rhythm with serene contemporary restraint. Eleven oversized timber-sash windows wrap the south and east elevations, drawing crisp morning light across wide-plank European oak flooring.',
        'A 2023 architectural restoration by Studio Kestrel introduced acoustic glazing, concealed linear climate control, and an open kitchen anchors by monolithic honed quartzite and custom white-oak joinery. Three quietly proportioned bedrooms sit off a separate gallery wing, offering rare acoustic separation in the heart of Tribeca.'
      ],
      features: [
        'Private keyed elevator landing',
        '12-foot original ceiling height',
        'Custom white-oak kitchen & pantry',
        'Radiant-heated primary bath flooring',
        'Acoustic triple-glazed corner windows',
        'Dedicated temperature-controlled wine cellar'
      ]
    },
    {
      id: 'loma-vista-courtyard',
      title: 'The Loma Vista Courtyard House',
      address: '2140 Loma Vista Place',
      neighborhood: 'Silver Lake',
      city: 'Los Angeles',
      state: 'CA',
      price: 3650000,
      type: 'House',
      collection: 'modernist',
      status: 'New Listing',
      featured: true,
      bedrooms: 4,
      bathrooms: 3.5,
      areaSqFt: 3280,
      lotSize: '9,400 sq ft',
      yearBuilt: 2021,
      renovated: 2024,
      architect: 'Bauer & Tanaka Architects',
      materials: 'Architectural white stucco, Burmese teak soffits, board-formed concrete',
      exposure: 'West Canyon Sunset',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 41200,
      advisorId: 'julian',
      coverImage: 'assets/images/photo-17.jpg',
      gallery: [
        { src: 'assets/images/photo-17.jpg', caption: 'Pool Terrace & Cantilevered Overhang' },
        { src: 'assets/images/photo-03.jpg', caption: 'Indoor-Outdoor Living Pavilion' },
        { src: 'assets/images/photo-22.jpg', caption: 'Skylit Oak Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Spa Bath & Limestone Shower' }
      ],
      summary: 'Cantilevered concrete and warm teak architecture framing a private saltwater lap pool above Silver Lake.',
      description: [
        'Elevated on a quiet cul-de-sac in Silver Lake, The Loma Vista Courtyard House exemplifies California indoor-outdoor modernism. Motorized pocket glass doors slide completely into the walls, dissolving the threshold between the living pavilion and a shaded travertine pool terrace.',
        'Warm teak wood soffits soften crisp cantilevered planes, while an upper-level primary suite features a sheltered loggia overlooking the San Gabriel foothills. Drought-tolerant olive trees, wild grasses, and architectural lighting frame the perimeter in total privacy.'
      ],
      features: [
        'Zero-edge saltwater lap pool',
        'Motorized Vitrocsa pocket glass walls',
        'Outdoor kitchen & covered dining loggia',
        'Detached acoustic studio / guest pavilion',
        'Solar array with dual battery storage',
        'Two-car enclosed architectural carport'
      ]
    },
    {
      id: 'barrow-street-townhouse',
      title: '97 Barrow Street Townhouse',
      address: '97 Barrow Street',
      neighborhood: 'West Village',
      city: 'New York',
      state: 'NY',
      price: 7950000,
      type: 'Townhouse',
      collection: 'townhouses',
      status: 'For Sale',
      featured: true,
      bedrooms: 5,
      bathrooms: 4.5,
      areaSqFt: 4480,
      lotSize: '21 x 95 ft Lot',
      yearBuilt: 1899,
      renovated: 2022,
      architect: 'Hollis & Avery Preservation',
      materials: 'Hand-molded red brick, brownstone lintels, quarter-sawn oak',
      exposure: 'North & South Garden Aspect',
      ownership: 'Single-Family Fee Simple',
      hoaMonthly: 0,
      annualTax: 52400,
      advisorId: 'clara',
      coverImage: 'assets/images/townhouse-1.jpg',
      gallery: [
        { src: 'assets/images/townhouse-1.jpg', caption: 'Restored 1899 Brick Stoop Facade' },
        { src: 'assets/images/photo-11.jpg', caption: 'Parlor Level Living & Dining' },
        { src: 'assets/images/photo-12.jpg', caption: 'Garden-Level Walnut Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Third-Floor Primary Bath' }
      ],
      summary: 'A landmarked 21-foot-wide West Village brick townhouse with a manicured south garden and floating oak stair.',
      description: [
        'Set on one of the West Village’s most peaceful tree-lined blocks, 97 Barrow Street retains its 1899 Flemish-bond brick facade and original brownstone stoop while unfolding internally into a luminous four-story family residence.',
        'The parlor floor delivers generous proportions across living and dining spaces anchored by a linear fireplace and custom architectural stair. Below, the garden-level kitchen opens directly onto a walled bluestone courtyard planted with Japanese maples and perennial boxwood.'
      ],
      features: [
        '21-foot-wide single-family townhouse',
        'Landscaped private south-facing garden',
        'Five wood-burning and gas fireplaces',
        'Top-floor skylit library & roof terrace',
        'Multi-zone geothermal HVAC system',
        'Finished cellar wine room & gym'
      ]
    },
    {
      id: 'pacific-heights-penthouse',
      title: 'The Pacific Heights Sky Penthouse',
      address: '2480 Broadway, Penthouse A',
      neighborhood: 'Pacific Heights',
      city: 'San Francisco',
      state: 'CA',
      price: 6400000,
      type: 'Penthouse',
      collection: 'penthouses',
      status: 'Private Offering',
      featured: true,
      bedrooms: 3,
      bathrooms: 3.5,
      areaSqFt: 3150,
      lotSize: '1,400 sq ft Private Terrace',
      yearBuilt: 2020,
      renovated: 2024,
      architect: 'atelier north',
      materials: 'Board-formed concrete, honed basalt, quarter-sawn white oak',
      exposure: '360-Degree Bay & Golden Gate',
      ownership: 'Condominium',
      hoaMonthly: 3100,
      annualTax: 71800,
      advisorId: 'julian',
      coverImage: 'assets/images/photo-dusk-villa.jpg',
      gallery: [
        { src: 'assets/images/photo-dusk-villa.jpg', caption: 'Rooftop Infinity Terrace at Dusk' },
        { src: 'assets/images/photo-21.jpg', caption: 'West-Facing Horizon Salon' },
        { src: 'assets/images/photo-14.jpg', caption: 'Skyline Primary Bedroom' },
        { src: 'assets/images/photo-15.jpg', caption: 'Stone & Glass Bath' }
      ],
      summary: 'A full-floor sky residence crowned by a private rooftop terrace and plunge pool overlooking San Francisco.',
      description: [
        'Perched high along Broadway in Pacific Heights, Penthouse A commands uninterrupted panoramas spanning the San Francisco Bay, the Marin Headlands, and the downtown skyline. Its private rooftop loggia is framed in monolithic architectural concrete for shelter from coastal breezes.',
        'Inside, galleries of museum-lit plaster walls showcase art collections alongside quiet oak millwork and a sculptural chef’s kitchen. Direct private elevator access opens into a luminous foyer leading straight toward the horizon.'
      ],
      features: [
        'Private 1,400 sq ft rooftop terrace & plunge pool',
        'Direct elevator entry & two-car private garage',
        'Lutron architectural lighting & motorized shades',
        'Custom soundproofed study / library',
        '24-hour attended concierge building',
        'Dedicated temperature-controlled storage vault'
      ]
    },
    {
      id: 'madison-point-cedar',
      title: 'The Madison Point Cedar House',
      address: '412 Lake Washington Boulevard E',
      neighborhood: 'Madison Park',
      city: 'Seattle',
      state: 'WA',
      price: 2980000,
      type: 'House',
      collection: 'modernist',
      status: 'For Sale',
      featured: true,
      bedrooms: 4,
      bathrooms: 3,
      areaSqFt: 3120,
      lotSize: '7,800 sq ft',
      yearBuilt: 2019,
      renovated: 2023,
      architect: 'Cascadia Form Studio',
      materials: 'Western red cedar slats, blackened zinc, basalt pavers',
      exposure: 'East Lake & Cascade Views',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 24900,
      advisorId: 'marcus',
      coverImage: 'assets/images/photo-04.jpg',
      gallery: [
        { src: 'assets/images/photo-04.jpg', caption: 'Cedar Screen Entry Court at Twilight' },
        { src: 'assets/images/photo-03.jpg', caption: 'Great Room & Cedar Terrace' },
        { src: 'assets/images/photo-22.jpg', caption: 'Minimalist White-Oak Kitchen' },
        { src: 'assets/images/photo-14.jpg', caption: 'Upper-Level Primary Suite' }
      ],
      summary: 'Vertical western red cedar screens and blackened steel create an atmospheric Pacific Northwest sanctuary.',
      description: [
        'Tucked behind native ferns and basalt pavers just steps from Madison Park’s shoreline, this custom residence balances warmth and architectural precision. A double-height glazed entry veiled by vertical western red cedar louvers diffuses soft Puget Sound light throughout the day.',
        'The main level opens onto sheltered timber decks and a quiet moss garden, while the top-floor living quarters capture seasonal views toward Lake Washington and Mount Rainier.'
      ],
      features: [
        'Double-height cedar-screened stair atrium',
        'Hydronic radiant heated basalt & oak floors',
        'Custom blackened-steel wood fireplace',
        'Covered outdoor cedar dining terrace',
        'EV-ready two-car enclosed garage',
        'Walking distance to Lake Washington beaches'
      ]
    },
    {
      id: 'westlake-limestone-pavilion',
      title: 'The Westlake Limestone Pavilion',
      address: '908 Redbud Trail',
      neighborhood: 'Westlake Hills',
      city: 'Austin',
      state: 'TX',
      price: 3420000,
      type: 'House',
      collection: 'modernist',
      status: 'Open House',
      featured: true,
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 4150,
      lotSize: '0.68 Acres',
      yearBuilt: 2022,
      renovated: 2024,
      architect: 'Solano & Mercer Studio',
      materials: 'Texas Lueders limestone, white oak, anodized bronze',
      exposure: 'South Greenbelt Canopy',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 48600,
      advisorId: 'marcus',
      coverImage: 'assets/images/photo-09.jpg',
      gallery: [
        { src: 'assets/images/photo-09.jpg', caption: 'Limestone Elevation & Pool Deck' },
        { src: 'assets/images/photo-11.jpg', caption: 'Main Living & Dining Gallery' },
        { src: 'assets/images/photo-12.jpg', caption: 'Marble & Walnut Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Wet Room Bath' }
      ],
      summary: 'Quarried Texas limestone volumes and deep cantilevered overhangs nestled among heritage live oaks.',
      description: [
        'Designed for the Texas Hill Country climate, The Westlake Limestone Pavilion uses deep cantilevered overhangs and thick locally quarried stone walls to shield glass-lined interiors from summer glare.',
        'Stepped terraces follow the natural limestone grade down to a heated pool and limestone sun shelf bordered by native switchgrass and mature live oaks, only twelve minutes from downtown Austin.'
      ],
      features: [
        '0.68-acre wooded Westlake Hills parcel',
        'Heated limestone-edged swimming pool',
        'Separate ground-level guest suite with terrace',
        'Whole-home rainwater harvesting & filtration',
        'Scullery pantry & dual Sub-Zero wine columns',
        'Three-bay architectural garage & workshop'
      ]
    },
    {
      id: 'abbot-kinney-villa',
      title: 'The Abbot Courtyard Villa',
      address: '624 Palms Boulevard',
      neighborhood: 'Venice',
      city: 'Los Angeles',
      state: 'CA',
      price: 4250000,
      type: 'Villa',
      collection: 'penthouses',
      status: 'For Sale',
      featured: false,
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 3640,
      lotSize: '6,500 sq ft',
      yearBuilt: 2023,
      renovated: 2023,
      architect: 'Studio Morales LA',
      materials: 'Troweled lime plaster, concrete tile, dark bronze steel',
      exposure: 'South Coastal Light',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 47800,
      advisorId: 'julian',
      coverImage: 'assets/images/photo-06.jpg',
      gallery: [
        { src: 'assets/images/photo-06.jpg', caption: 'Corner Glass Pavilion & Pool' },
        { src: 'assets/images/photo-03.jpg', caption: 'Open Pavilion Dining & Lounge' },
        { src: 'assets/images/photo-22.jpg', caption: 'Custom White Oak Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Minimalist Spa Bathroom' }
      ],
      summary: 'A sunlit walled villa in Venice Beach blending crisp coastal minimalism with lush private courtyard living.',
      description: [
        'Minutes from the shoreline yet utterly secluded behind architectural privacy hedges, The Abbot Courtyard Villa centers around a serene plunge pool and oversized limestone deck.',
        'Corner sliding glass doors open seamlessly from the kitchen and dining space onto the terrace, while an upper rooftop deck captures cool ocean breezes at sunset.'
      ],
      features: [
        'Walled coastal compound with plunge pool',
        'Rooftop observation deck with ocean breeze',
        'Custom lime-plaster interior finishes',
        'Outdoor shower & cedar sauna',
        'Integrated Sonos architectural audio',
        'Private alley-access two-car garage'
      ]
    },
    {
      id: 'garrison-meadow-residence',
      title: 'The Garrison Meadow House',
      address: '84 Snake Hill Road',
      neighborhood: 'Garrison',
      city: 'Hudson Valley',
      state: 'NY',
      price: 1680000,
      type: 'House',
      collection: 'modernist',
      status: 'For Sale',
      featured: false,
      bedrooms: 3,
      bathrooms: 2.5,
      areaSqFt: 2840,
      lotSize: '4.2 Acres',
      yearBuilt: 1986,
      renovated: 2024,
      architect: 'Nordic Hudson Restoration',
      materials: 'Douglas fir beams, hand-laid brick hearth, reclaimed oak',
      exposure: '360-Degree Meadow & Woodland',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 18400,
      advisorId: 'clara',
      coverImage: 'assets/images/photo-20.jpg',
      gallery: [
        { src: 'assets/images/photo-20.jpg', caption: 'Vaulted Timber Living Room & Hearth' },
        { src: 'assets/images/photo-12.jpg', caption: 'Updated Walnut & Marble Kitchen' },
        { src: 'assets/images/photo-14.jpg', caption: 'Primary Suite' },
        { src: 'assets/images/photo-15.jpg', caption: 'Updated Stone Bath' }
      ],
      summary: 'A vaulted Douglas-fir timber residence set across 4.2 meadow acres sixty minutes north of Manhattan.',
      description: [
        'Set back along a winding gravel drive in Garrison, this thoughtfully restored timber-and-brick house preserves the generosity of late-20th-century craftsmanship while introducing crisp modern bathrooms and a custom chef’s kitchen.',
        'Pitched cedar-lined ceilings and a soaring arched brick fireplace anchor the main living room, framed by a wall of multi-pane windows opening onto wildflower meadows and old-stone walls.'
      ],
      features: [
        '4.2 private meadow and woodland acres',
        'Vaulted Douglas-fir ceiling with steel tie-beams',
        'Wood-burning brick Rumford hearth',
        'Ten minutes to Garrison Metro-North station',
        'Detached cedar writer’s studio',
        'Newly installed high-efficiency heat pumps'
      ]
    },
    {
      id: 'crosby-brick-loft',
      title: 'The Crosby Brick & Steel Loft',
      address: '42 Crosby Street, Unit 5A',
      neighborhood: 'SoHo',
      city: 'New York',
      state: 'NY',
      price: 3190000,
      type: 'Loft',
      collection: 'lofts',
      status: 'New Listing',
      featured: false,
      bedrooms: 2,
      bathrooms: 2.5,
      areaSqFt: 2460,
      lotSize: 'Private Loggia',
      yearBuilt: 2018,
      renovated: 2023,
      architect: 'Cairn Design Collaborative',
      materials: 'Charred cedar, wire-cut grey brick, blackened steel',
      exposure: 'Quiet Cobblestone East Aspect',
      ownership: 'Condominium',
      hoaMonthly: 2120,
      annualTax: 29500,
      advisorId: 'clara',
      coverImage: 'assets/images/photo-05.jpg',
      gallery: [
        { src: 'assets/images/photo-05.jpg', caption: 'Charred Timber & Brick Facade' },
        { src: 'assets/images/photo-21.jpg', caption: 'Sunlight Living Gallery' },
        { src: 'assets/images/photo-22.jpg', caption: 'Minimalist Island Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Bath' }
      ],
      summary: 'Boutique modern loft living behind a charred-cedar and grey-brick facade on quiet Crosby Street.',
      description: [
        'Positioned along SoHo’s beloved cobblestone corridor, Unit 5A occupies a half-floor residence inside a boutique contemporary masonry building. Floor-to-ceiling cantilevered balconies introduce fresh air and soft eastern sky views.',
        'The interior palette balances warm white oak floors, recessed museum lighting, and a generous gallery hall tailored for art collectors seeking quiet elegance steps from galleries and neighborhood cafes.'
      ],
      features: [
        'Two cantilevered glass balconies',
        'Boutique 10-residence elevator building',
        'Custom blackened-steel architectural doors',
        'Part-time attended lobby & virtual doorman',
        'Dedicated private storage room',
        'Vented commercial-grade kitchen exhaust'
      ]
    },
    {
      id: 'presidio-horizon-villa',
      title: 'The Presidio Horizon Villa',
      address: '3108 Jackson Street',
      neighborhood: 'Presidio Heights',
      city: 'San Francisco',
      state: 'CA',
      price: 5750000,
      type: 'Villa',
      collection: 'penthouses',
      status: 'For Sale',
      featured: false,
      bedrooms: 4,
      bathrooms: 4.5,
      areaSqFt: 4290,
      lotSize: '5,800 sq ft',
      yearBuilt: 2021,
      renovated: 2024,
      architect: 'Vance & Okafor Architects',
      materials: 'Architectural limestone cladding, clear glass balustrades, white oak',
      exposure: 'North Bay & Presidio Forest',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 64200,
      advisorId: 'julian',
      coverImage: 'assets/images/photo-02.jpg',
      gallery: [
        { src: 'assets/images/photo-02.jpg', caption: 'Limestone Terrace & Pool Court' },
        { src: 'assets/images/photo-11.jpg', caption: 'Main Living & Dining Salon' },
        { src: 'assets/images/photo-22.jpg', caption: 'Chef Kitchen & Pantry' },
        { src: 'assets/images/photo-14.jpg', caption: 'Top-Floor Primary Suite' }
      ],
      summary: 'A sculpted limestone urban villa bordering Presidio Park with layered glass terraces and heated courtyard pool.',
      description: [
        'Offering the rare combination of single-family scale, private outdoor swimming, and direct proximity to Presidio trails, 3108 Jackson Street is conceived as a calm architectural retreat inside San Francisco.',
        'Three stacked living tiers feature wraparound glass balustrades, an internal elevator serving every floor, and a sunlit formal living salon anchored by a minimalist fireplace.'
      ],
      features: [
        'Residential elevator serving all four levels',
        'Heated courtyard lap pool & outdoor fireplace',
        'Upper roof deck facing the Golden Gate',
        'Two-car internal garage with direct entry',
        'Separate au-pair / guest suite',
        'Radiant heating across all limestone & oak floors'
      ]
    },
    {
      id: 'bainbridge-veranda-house',
      title: 'The Bainbridge Veranda House',
      address: '1492 Wing Point Way',
      neighborhood: 'Bainbridge Island',
      city: 'Seattle',
      state: 'WA',
      price: 1890000,
      type: 'House',
      collection: 'townhouses',
      status: 'For Sale',
      featured: false,
      bedrooms: 3,
      bathrooms: 2.5,
      areaSqFt: 2680,
      lotSize: '0.45 Acres',
      yearBuilt: 1928,
      renovated: 2023,
      architect: 'Puget Studio Craft',
      materials: 'Painted cedar lap siding, oiled teak wing, honed soapstone',
      exposure: 'South Orchard & Sound Breeze',
      ownership: 'Fee Simple',
      hoaMonthly: 0,
      annualTax: 15800,
      advisorId: 'marcus',
      coverImage: 'assets/images/photo-08.jpg',
      gallery: [
        { src: 'assets/images/photo-08.jpg', caption: 'Restored Veranda & Modern Cedar Wing' },
        { src: 'assets/images/photo-03.jpg', caption: 'New Garden Pavilion Extension' },
        { src: 'assets/images/photo-12.jpg', caption: 'Marble & Walnut Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Updated Primary Bath' }
      ],
      summary: 'Classic 1928 coastal clapboard veranda paired with a contemporary cedar-and-glass garden studio.',
      description: [
        'Set on a sun-drenched half acre on Bainbridge Island, The Bainbridge Veranda House marries a classic double-porch white clapboard residence with a bespoke cedar-clad modern garden wing completed in 2023.',
        'Deep wraparound verandas invite unhurried coastal afternoons, while folding steel-framed doors in the new wing open straight onto a heated lap pool and raised kitchen gardens just 35 minutes by ferry from downtown Seattle.'
      ],
      features: [
        'Contemporary cedar & glass studio wing',
        'Two-story covered coastal verandas',
        'Heated lap pool & limestone surround',
        'Five minutes from Bainbridge Ferry terminal',
        'Restored original fir flooring upstairs',
        'Detached garden potting shed & studio'
      ]
    },
    {
      id: 'millbrook-stone-manor',
      title: 'The Millbrook Stone Manor',
      address: '380 Shunpike Road',
      neighborhood: 'Millbrook',
      city: 'Hudson Valley',
      state: 'NY',
      price: 4950000,
      type: 'Villa',
      collection: 'townhouses',
      status: 'Private Offering',
      featured: false,
      bedrooms: 5,
      bathrooms: 5,
      areaSqFt: 5820,
      lotSize: '14.5 Acres',
      yearBuilt: 2016,
      renovated: 2024,
      architect: 'Linden & Cross Country Studio',
      materials: 'Split-face fieldstone, slate roof, aged white oak',
      exposure: 'Rolling Dutchess County Pasture',
      ownership: 'Fee Simple Estate',
      hoaMonthly: 0,
      annualTax: 39400,
      advisorId: 'clara',
      coverImage: 'assets/images/photo-16.jpg',
      gallery: [
        { src: 'assets/images/photo-16.jpg', caption: 'Dusk Arrival Across Landscaped Lawn' },
        { src: 'assets/images/photo-20.jpg', caption: 'Great Room & Hearth' },
        { src: 'assets/images/photo-12.jpg', caption: 'Country Chef Kitchen' },
        { src: 'assets/images/photo-14.jpg', caption: 'Primary Bedroom Suite' }
      ],
      summary: 'A serene 14.5-acre fieldstone country estate framed by sweeping meadow lawns and mature maples.',
      description: [
        'Approached via a winding tree-lined drive in Dutchess County’s equestrian heartland, The Millbrook Stone Manor pairs timeless fieldstone masonry with bright, modernized interior proportions.',
        'Designed for effortless multi-generational weekends, the estate includes five en-suite bedrooms, a library overlooking private pastures, a stone-terrace dining loggia, and room for an additional guest cottage or equestrian paddock.'
      ],
      features: [
        '14.5 private acres in Millbrook hunt country',
        'Hand-laid local fieldstone & slate roofing',
        'Formal library, conservatory & chef’s pantry',
        'Heated three-car carriage garage',
        'Whole-estate standby generator',
        '90 minutes north of Manhattan via Taconic Pkwy'
      ]
    }
  ];

  var markets = [
    {
      city: 'New York',
      countLabel: 'Tribeca · West Village · SoHo',
      description: 'Cast-iron full-floor lofts and landmarked single-family townhouses defined by historic brickwork and natural light.'
    },
    {
      city: 'Los Angeles',
      countLabel: 'Silver Lake · Venice',
      description: 'Indoor-outdoor courtyard villas and hillside modernism shaped around sunlight, concrete, and native gardens.'
    },
    {
      city: 'San Francisco',
      countLabel: 'Pacific Heights · Presidio',
      description: 'Sky penthouses and sculpted urban villas oriented toward the Bay, the Presidio forest, and coastal horizons.'
    },
    {
      city: 'Seattle',
      countLabel: 'Madison Park · Bainbridge',
      description: 'Cedar, basalt, and steel waterfront sanctuaries grounded in Pacific Northwest craft and evergreen serenity.'
    },
    {
      city: 'Austin',
      countLabel: 'Westlake Hills',
      description: 'Cut Texas limestone pavilions beneath heritage live oaks, balancing thermal mass with breezy shaded terraces.'
    },
    {
      city: 'Hudson Valley',
      countLabel: 'Garrison · Millbrook',
      description: 'Meadow timber retreats and fieldstone estates offering quiet architectural sanctuary ninety minutes from the city.'
    }
  ];

  var offices = [
    {
      city: 'New York — Flagship Gallery',
      address: '142 Mercer Street, 2nd Floor, New York, NY 10012',
      hours: 'Monday – Saturday, 9:30 AM – 6:00 PM',
      phone: '+1 (212) 555-0148',
      email: 'newyork@Aanganandco.example'
    },
    {
      city: 'Los Angeles — West Coast Studio',
      address: '1108 Abbot Kinney Blvd, Suite B, Venice, CA 90291',
      hours: 'Monday – Saturday, 10:00 AM – 6:00 PM',
      phone: '+1 (310) 555-0192',
      email: 'losangeles@Aanganandco.example'
    },
    {
      city: 'Seattle — Pacific Northwest Desk',
      address: '1904 E Madison Street, Seattle, WA 98122',
      hours: 'By private appointment, Tuesday – Saturday',
      phone: '+1 (206) 555-0174',
      email: 'seattle@Aanganandco.example'
    }
  ];

  EstReal.data = {
    properties: properties,
    advisors: advisors,
    markets: markets,
    offices: offices,
    getPropertyById: function (id) {
      for (var i = 0; i < properties.length; i++) {
        if (properties[i].id === id) return properties[i];
      }
      return null;
    },
    getLocations: function () {
      var seen = {};
      var list = [];
      for (var i = 0; i < properties.length; i++) {
        if (!seen[properties[i].city]) {
          seen[properties[i].city] = true;
          list.push(properties[i].city);
        }
      }
      return list;
    },
    getTypes: function () {
      var seen = {};
      var list = [];
      for (var i = 0; i < properties.length; i++) {
        if (!seen[properties[i].type]) {
          seen[properties[i].type] = true;
          list.push(properties[i].type);
        }
      }
      return list;
    },
    formatPrice: function (amount) {
      return '$' + Number(amount).toLocaleString('en-US');
    },
    formatArea: function (sqft) {
      return Number(sqft).toLocaleString('en-US') + ' sq ft';
    },
    matchesPriceBucket: function (price, bucket) {
      switch (bucket) {
        case 'under-2m':
          return price < 2000000;
        case '2m-3.5m':
          return price >= 2000000 && price <= 3500000;
        case '3.5m-5m':
          return price > 3500000 && price <= 5000000;
        case '5m-plus':
          return price > 5000000;
        default:
          return true;
      }
    }
  };
})(window);
