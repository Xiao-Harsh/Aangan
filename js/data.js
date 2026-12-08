/**
 * Aangan & Co. — Indian Residential Property Dataset & Regional Advisory Metadata
 */
(function (global) {
  'use strict';

  var EstReal = (global.EstReal = global.EstReal || {});

  var advisors = {
    meera: {
      id: 'meera',
      name: 'Meera Deshmukh',
      initials: 'MD',
      title: 'Senior Partner, Mumbai & Konkan Coast',
      office: 'Mumbai · Kala Ghoda Studio',
      phone: '+91 22 4890 2140',
      email: 'meera@aanganrealty.in',
      bio: 'Advises buyers and families on South Mumbai sea-facing residences, Bandra boutique floors, and coastal weekend villas in Alibaug.'
    },
    rohan: {
      id: 'rohan',
      name: 'Rohan Kapur',
      initials: 'RK',
      title: 'Principal Advisor, Delhi NCR',
      office: 'New Delhi · Khan Market Desk',
      phone: '+91 11 4652 8810',
      email: 'rohan@aanganrealty.in',
      bio: 'Specializes in Lutyens-adjacent bungalows, freehold Jor Bagh residences, and plotted family homes across South Delhi.'
    },
    kavitha: {
      id: 'kavitha',
      name: 'Kavitha Nair',
      initials: 'KN',
      title: 'Director, South India & Goa',
      office: 'Bengaluru & North Goa',
      phone: '+91 80 4123 7790',
      email: 'kavitha@aanganrealty.in',
      bio: 'Leads mandates across Sadashivanagar and Indiranagar bungalows, Jubilee Hills villas, and restored heritage homes in North Goa.'
    }
  };

  var properties = [
    {
      id: 'worli-sea-face-penthouse',
      title: 'Worli Sea Face Sky Penthouse',
      address: '24 Worli Sea Face, Penthouse A',
      neighborhood: 'Worli',
      city: 'Mumbai',
      state: 'Maharashtra',
      price: 425000000,
      type: 'Penthouse',
      collection: 'residences',
      status: 'Private Offering',
      featured: true,
      bedrooms: 4,
      bathrooms: 4.5,
      areaSqFt: 4280,
      lotSize: '1,450 sq ft Private Sky Deck',
      yearBuilt: 2021,
      renovated: 2024,
      architect: 'Studio Samira & Associates',
      materials: 'Exposed board-formed concrete, Statuario marble, Burma teak decking',
      exposure: 'West Arabian Sea & Sea Link',
      ownership: 'Freehold Co-operative Society',
      hoaMonthly: 115000,
      annualTax: 340000,
      advisorId: 'meera',
      coverImage: 'assets/images/photo-dusk-villa.jpg',
      gallery: [
        { src: 'assets/images/photo-dusk-villa.jpg', caption: 'Private Rooftop Plunge Pool & Sea Link Horizon' },
        { src: 'assets/images/photo-21.jpg', caption: 'West-Facing Double Living Salon' },
        { src: 'assets/images/photo-14.jpg', caption: 'Sea-View Primary Suite' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Marble Bath' }
      ],
      summary: 'A full-floor Worli Sea Face sky penthouse with a private heated plunge pool, teak deck, and direct Arabian Sea views.',
      description: [
        'Occupying the top residential level along Worli Sea Face, Penthouse A opens onto a 1,450 sq ft sheltered rooftop deck with an infinity plunge pool overlooking the Arabian Sea and the Bandra-Worli Sea Link.',
        'The 4,280 sq ft carpet layout separates formal entertaining zones from four en-suite bedrooms, a study, and independent staff quarters with a service lift. Acoustic triple-glazed windows, VRV climate control, and private elevator access come standard.'
      ],
      features: [
        '1,450 sq ft private rooftop deck & plunge pool',
        'Direct biometric lift lobby & service elevator',
        'Separate staff room with attached bath & utility',
        'Four covered basement parking bays with EV points',
        'Acoustic marine-grade double glazing',
        '24-hour concierge & full DG power backup'
      ]
    },
    {
      id: 'sadashivanagar-courtyard-house',
      title: 'Sadashivanagar Courtyard House',
      address: '17 Sankey Tank Cross Road',
      neighborhood: 'Sadashivanagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      price: 148000000,
      type: 'Bungalow',
      collection: 'bungalows',
      status: 'For Sale',
      featured: true,
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 3920,
      lotSize: '4,800 sq ft Freehold Plot',
      yearBuilt: 2020,
      renovated: 2024,
      architect: 'Atelier Malnad',
      materials: 'Sadaramangala granite, blackened steel, seasoned teak louvers',
      exposure: 'East Rain-Tree Avenue',
      ownership: 'Freehold (A-Khata)',
      hoaMonthly: 0,
      annualTax: 68000,
      advisorId: 'kavitha',
      coverImage: 'assets/images/photo-01.jpg',
      gallery: [
        { src: 'assets/images/photo-01.jpg', caption: 'Garden Elevation & Mature Rain Tree' },
        { src: 'assets/images/photo-03.jpg', caption: 'Teak-Lined Living & Veranda Dining' },
        { src: 'assets/images/photo-22.jpg', caption: 'Dry Kitchen & Breakfast Island' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary En-Suite Bath' }
      ],
      summary: 'A 4,800 sq ft freehold corner bungalow two minutes from Sankey Tank, built around a mature garden and shaded dining deck.',
      description: [
        'Set on a quiet residential cross road near Sankey Tank, this independent 4-bedroom home is planned around an existing avenue tree and an open-air living veranda that stays naturally cool year-round.',
        'Ground-floor living and dining areas slide straight onto a timber deck and lawn, while a wet kitchen, utility yard, and staff room sit neatly tucked along the service wing. Four upstairs bedrooms enjoy cross-ventilation and tall operable louvers.'
      ],
      features: [
        'Clear A-Khata 60 x 80 ft freehold plot',
        'Covered outdoor dining veranda & manicured lawn',
        'Dry island kitchen plus separate Indian wet kitchen',
        '10 kW rooftop solar with battery inverter backup',
        'Rainwater harvesting sump (18,000 litres)',
        'Covered parking for three cars & staff quarters'
      ]
    },
    {
      id: 'jor-bagh-garden-residence',
      title: 'Jor Bagh Park-Facing Residence',
      address: 'Block 19, Jor Bagh Road',
      neighborhood: 'Jor Bagh',
      city: 'New Delhi',
      state: 'Delhi',
      price: 265000000,
      type: 'Bungalow',
      collection: 'bungalows',
      status: 'For Sale',
      featured: true,
      bedrooms: 4,
      bathrooms: 4.5,
      areaSqFt: 3850,
      lotSize: '575 sq yd Freehold Plot Share',
      yearBuilt: 2022,
      renovated: 2024,
      architect: 'Sengupta & Rao Design',
      materials: 'Dholpur stone cladding, Italian travertine, Burma teak joinery',
      exposure: 'North-East Park & Heritage Green',
      ownership: 'Freehold',
      hoaMonthly: 12000,
      annualTax: 145000,
      advisorId: 'rohan',
      coverImage: 'assets/images/photo-03.jpg',
      gallery: [
        { src: 'assets/images/photo-03.jpg', caption: 'Ground Floor Living & Garden Veranda' },
        { src: 'assets/images/photo-11.jpg', caption: 'Formal Dining & Drawing Room' },
        { src: 'assets/images/photo-22.jpg', caption: 'Modular Teak & Quartzite Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Dressing & Bath' }
      ],
      summary: 'A newly completed ground-plus-basement freehold residence in Jor Bagh facing mature neighbourhood greens near Lodhi Gardens.',
      description: [
        'Positioned across from a landscaped neighbourhood park two minutes from Lodhi Gardens, this 3,850 sq ft freehold residence spans the raised ground level and a sunlit lower-ground lounge opening onto a sunken rear court.',
        'Wide sliding doors link the formal drawing room to a private front lawn, while high ceilings, Dholpur stone facades, and multi-zone VRV air conditioning with HEPA air purification handle Delhi summers comfortably.'
      ],
      features: [
        '575 sq yd freehold plot share with private front lawn',
        'Private Kone elevator serving stilt to terrace',
        'Sunken courtyard family lounge & home office',
        'Three reserved stilt parking bays',
        'Integrated indoor air-filtration & VRV HVAC',
        'Two-minute walk to Lodhi Gardens'
      ]
    },
    {
      id: 'carmichael-road-residence',
      title: 'Carmichael Road Full-Floor Residence',
      address: '88 ML Dahanukar Marg, Level 18',
      neighborhood: 'Carmichael Road',
      city: 'Mumbai',
      state: 'Maharashtra',
      price: 285000000,
      type: 'Apartment',
      collection: 'residences',
      status: 'For Sale',
      featured: true,
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 3350,
      lotSize: 'Full-Floor Apartment',
      yearBuilt: 2019,
      renovated: 2024,
      architect: 'Nikhil Vora Architects',
      materials: 'Honed Kota and Italian marble, white oak, anodized aluminium frames',
      exposure: 'South & West Sea-Facing Corner',
      ownership: 'Freehold Co-operative Society',
      hoaMonthly: 78000,
      annualTax: 240000,
      advisorId: 'meera',
      coverImage: 'assets/images/photo-21.jpg',
      gallery: [
        { src: 'assets/images/photo-21.jpg', caption: 'Sunlit Corner Salon Overlooking South Mumbai' },
        { src: 'assets/images/photo-22.jpg', caption: 'Open-Plan Kitchen & Utility' },
        { src: 'assets/images/photo-14.jpg', caption: 'Harbour-Facing Primary Bedroom' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Bath' }
      ],
      summary: 'One residence per floor on tree-lined Carmichael Road, offering 3,350 sq ft of clear carpet area and unobstructed South Mumbai light.',
      description: [
        'Occupying the entire eighteenth floor of a discreet single-residence-per-floor tower on ML Dahanukar Marg, this four-bedroom home enjoys uninterrupted morning and afternoon light across Breach Candy and Malabar Hill.',
        'Eleven-foot floor-to-ceiling clearances, wide-plank hardwood flooring in the bedrooms, and separate staff access via a dedicated service lift make it practical for multi-generational family living.'
      ],
      features: [
        'Single-apartment-per-floor privacy',
        '3,350 sq ft RERA-verified carpet area',
        'Three covered podium car parks',
        'Separate service entrance & staff quarters',
        'Fully upgraded acoustic windows',
        '24/7 gated security & standby generator'
      ]
    },
    {
      id: 'assagao-palm-villa',
      title: 'Assagao Palm Courtyard Villa',
      address: '624 Bairo Alto, Assagao',
      neighborhood: 'Assagao',
      city: 'Goa',
      state: 'Goa',
      price: 125000000,
      type: 'Villa',
      collection: 'villas',
      status: 'New Listing',
      featured: true,
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 3640,
      lotSize: '6,800 sq ft Walled Plot',
      yearBuilt: 2023,
      renovated: 2024,
      architect: 'Studio Laterite Goa',
      materials: 'Lime-plastered masonry, local laterite, polished Kota stone',
      exposure: 'South Coconut Grove & Pool',
      ownership: 'Freehold Villa',
      hoaMonthly: 24000,
      annualTax: 36000,
      advisorId: 'kavitha',
      coverImage: 'assets/images/photo-06.jpg',
      gallery: [
        { src: 'assets/images/photo-06.jpg', caption: 'Corner Glass Pavilion & Lap Pool' },
        { src: 'assets/images/photo-03.jpg', caption: 'Living Pavilion & Dining Lounge' },
        { src: 'assets/images/photo-22.jpg', caption: 'Chef Kitchen & Pantry' },
        { src: 'assets/images/photo-15.jpg', caption: 'Garden-Facing Bath' }
      ],
      summary: 'A walled 4-bedroom pool villa tucked along a quiet lane in Assagao, pairing clean tropical lines with low-maintenance coastal finishes.',
      description: [
        'Located on a peaceful residential lane in Assagao minutes from Vagator and Anjuna, this newly completed villa wraps around a turquoise lap pool and sunlit sandstone deck shaded by mature coconut palms.',
        'Retractable corner glass doors join the indoor living-dining pavilion to the pool courtyard, while an independent ground-floor bedroom suite, full staff quarters, and backup generator support comfortable full-time living or holiday stays.'
      ],
      features: [
        '6,800 sq ft walled plot with clear freehold title',
        '35-foot tiled lap pool & poolside shower',
        'Ground-floor senior-friendly bedroom suite',
        'Managed estate security & borewell + PWD water',
        'DG generator & high-speed fibre connectivity',
        'Dedicated covered parking for two SUVs'
      ]
    },
    {
      id: 'mandwa-teak-pool-villa',
      title: 'Mandwa Teak & Pool Villa',
      address: 'Plot 18, Sasawane Coastal Road',
      neighborhood: 'Mandwa',
      city: 'Alibaug',
      state: 'Maharashtra',
      price: 162000000,
      type: 'Villa',
      collection: 'villas',
      status: 'Open House',
      featured: true,
      bedrooms: 4,
      bathrooms: 4,
      areaSqFt: 4100,
      lotSize: '0.55 Acre Landscaped Compound',
      yearBuilt: 2022,
      renovated: 2024,
      architect: 'Patel & Contractor Architects',
      materials: 'Weather-resistant white plaster, seasoned Burma teak soffits, basalt pavers',
      exposure: 'West Coastal Breeze',
      ownership: 'Freehold NA Plot',
      hoaMonthly: 28000,
      annualTax: 44000,
      advisorId: 'meera',
      coverImage: 'assets/images/photo-17.jpg',
      gallery: [
        { src: 'assets/images/photo-17.jpg', caption: 'Teak Soffit Overhang & Infinity Pool' },
        { src: 'assets/images/photo-03.jpg', caption: 'Main Pavilion Living Space' },
        { src: 'assets/images/photo-22.jpg', caption: 'Modular Island Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Upper-Level Suite Bath' }
      ],
      summary: 'Ten minutes from Mandwa Jetty, a 4,100 sq ft weekend pool villa built on a half-acre NA plot with deep shaded verandas.',
      description: [
        'Positioned just a ten-minute drive from the Mandwa Ro-Ro ferry terminal and speedboats from Gateway of India, this contemporary residence is tailored for effortless weekend escapes from Mumbai.',
        'Deep teak-lined cantilevers shield the wide glass openings from monsoon rains and afternoon sun, opening onto a step-entry swimming pool, outdoor grill terrace, and landscaped tropical garden.'
      ],
      features: [
        'Sanctioned NA freehold half-acre plot',
        'Ten minutes from Mandwa Ro-Ro & Jetty',
        'Outdoor barbecue counter & shaded veranda',
        'Four bedrooms with wide coastal balconies',
        'Caretaker cottage & two-car shaded carport',
        'Solar water heating & rainwater recharge pit'
      ]
    },
    {
      id: 'indiranagar-louver-house',
      title: 'Indiranagar Timber-Louver Residence',
      address: '412 12th Main Road, HAL 2nd Stage',
      neighborhood: 'Indiranagar',
      city: 'Bengaluru',
      state: 'Karnataka',
      price: 96000000,
      type: 'Bungalow',
      collection: 'bungalows',
      status: 'New Listing',
      featured: false,
      bedrooms: 4,
      bathrooms: 3.5,
      areaSqFt: 3150,
      lotSize: '3,600 sq ft Plot',
      yearBuilt: 2022,
      renovated: 2024,
      architect: 'Matra & Co. Bengaluru',
      materials: 'Vertical Burma teak screen, Sadaramangala basalt pavers, blackened zinc',
      exposure: 'North-East Corner Light',
      ownership: 'Freehold (A-Khata)',
      hoaMonthly: 0,
      annualTax: 52000,
      advisorId: 'kavitha',
      coverImage: 'assets/images/photo-04.jpg',
      gallery: [
        { src: 'assets/images/photo-04.jpg', caption: 'Evening Arrival & Timber Stair Screen' },
        { src: 'assets/images/photo-03.jpg', caption: 'Open-Plan Ground Floor Living' },
        { src: 'assets/images/photo-22.jpg', caption: 'Minimalist White-Oak Kitchen' },
        { src: 'assets/images/photo-14.jpg', caption: 'Top-Floor Primary Bedroom' }
      ],
      summary: 'A 3,150 sq ft urban bungalow off 12th Main Indiranagar combining a private timber-screened atrium with quiet setback gardens.',
      description: [
        'Tucked on a calm tree-lined lane off 12th Main Road, this contemporary 4-bedroom home uses a double-height teak louver facade to filter bright morning light while maintaining complete street-side privacy.',
        'The ground level includes a generous living room, open kitchen, and guest bedroom, while the upper floors house three family bedrooms and a private top-floor terrace studio.'
      ],
      features: [
        'Double-height teak louver stairwell atrium',
        '40 x 90 ft A-Khata residential plot',
        'Walking distance to Indiranagar cafes & Metro',
        'EV-ready two-car covered driveway',
        'Split inverter AC & solar rooftop water heater',
        'Separate utility terrace & staff washroom'
      ]
    },
    {
      id: 'jubilee-hills-limestone-villa',
      title: 'Jubilee Hills Limestone Villa',
      address: 'Plot 908, Road No. 45',
      neighborhood: 'Jubilee Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      price: 175000000,
      type: 'Villa',
      collection: 'villas',
      status: 'For Sale',
      featured: false,
      bedrooms: 4,
      bathrooms: 4.5,
      areaSqFt: 4650,
      lotSize: '720 sq yd Freehold Plot',
      yearBuilt: 2022,
      renovated: 2024,
      architect: 'Deccan Form Studio',
      materials: 'Tandur limestone, brushed teak accents, clear toughened glass',
      exposure: 'East & North Elevated Ridge',
      ownership: 'Freehold',
      hoaMonthly: 0,
      annualTax: 92000,
      advisorId: 'kavitha',
      coverImage: 'assets/images/photo-09.jpg',
      gallery: [
        { src: 'assets/images/photo-09.jpg', caption: 'Cantilevered Upper Wing & Pool Terrace' },
        { src: 'assets/images/photo-11.jpg', caption: 'Double-Aspect Living & Dining Hall' },
        { src: 'assets/images/photo-12.jpg', caption: 'Walnut & Quartz Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary En-Suite Bathroom' }
      ],
      summary: 'An elevated 720 sq yd Jubilee Hills villa clad in local Tandur stone with cantilevered upper balconies and a shaded pool lawn.',
      description: [
        'Built along the elevated ridge of Road No. 45 in Jubilee Hills, this 4,650 sq ft residence uses deep overhanging slabs and locally quarried Tandur limestone to keep interiors cool during Hyderabad summers.',
        'Large living and dining halls open onto a private lap pool and manicured lawn, with an internal four-person lift serving the basement home theatre, ground floor living, and upper bedrooms.'
      ],
      features: [
        '720 sq yd prime Jubilee Hills plot',
        'Private four-passenger residential lift',
        'Heated lap pool & shaded poolside deck',
        'Basement entertainment lounge & wet bar',
        'Separate servant quarters with independent access',
        'Covered parking for four vehicles'
      ]
    },
    {
      id: 'pali-hill-boutique-residence',
      title: 'Pali Hill Boutique Floor',
      address: '14 Nargis Dutt Road, Residence 5A',
      neighborhood: 'Bandra West',
      city: 'Mumbai',
      state: 'Maharashtra',
      price: 195000000,
      type: 'Apartment',
      collection: 'residences',
      status: 'New Listing',
      featured: false,
      bedrooms: 3,
      bathrooms: 3,
      areaSqFt: 2450,
      lotSize: 'Two Private Balconies',
      yearBuilt: 2020,
      renovated: 2023,
      architect: 'Studio Kora Mumbai',
      materials: 'Exposed wire-cut grey brick, charred timber cladding, Italian oak flooring',
      exposure: 'East Tree Canopy & Sea Breeze',
      ownership: 'Freehold Co-operative Society',
      hoaMonthly: 48000,
      annualTax: 165000,
      advisorId: 'meera',
      coverImage: 'assets/images/photo-05.jpg',
      gallery: [
        { src: 'assets/images/photo-05.jpg', caption: 'Brick & Timber Boutique Facade' },
        { src: 'assets/images/photo-21.jpg', caption: 'Sunlit Living & Dining Area' },
        { src: 'assets/images/photo-22.jpg', caption: 'Custom Island Kitchen' },
        { src: 'assets/images/photo-15.jpg', caption: 'Primary Bath' }
      ],
      summary: 'A half-floor 3-bedroom residence inside a low-rise 10-family Pali Hill building with deep cantilevered balconies.',
      description: [
        'Set on a quiet green stretch off Nargis Dutt Road in Pali Hill, Residence 5A sits inside an intimate low-density building with only ten apartments.',
        'Cross-ventilated bedrooms, two sit-out glass balconies overlooking rain trees, and a modular European kitchen make it ideal for buyers seeking Bandra West walkability without high-rise density.'
      ],
      features: [
        'Boutique 10-residence society building',
        'Two wide sit-out glass balconies',
        '2,450 sq ft RERA carpet area',
        'Two covered puzzle-free stilt car parks',
        'Separate utility balcony & staff toilet',
        'Walkable to Carter Road & Pali Naka'
      ]
    },
    {
      id: 'vasant-vihar-villa',
      title: 'Vasant Vihar Independent Bungalow',
      address: 'B-42 Paschimi Marg, Vasant Vihar',
      neighborhood: 'Vasant Vihar',
      city: 'New Delhi',
      state: 'Delhi',
      price: 380000000,
      type: 'Bungalow',
      collection: 'bungalows',
      status: 'Private Offering',
      featured: false,
      bedrooms: 5,
      bathrooms: 5,
      areaSqFt: 5200,
      lotSize: '600 sq yd Freehold Plot',
      yearBuilt: 2021,
      renovated: 2024,
      architect: 'Anand Verma Studio',
      materials: 'Agra sandstone, Italian Statuario marble, teakwood doors',
      exposure: 'South-East Avenue Frontage',
      ownership: 'Freehold Independent Bungalow',
      hoaMonthly: 0,
      annualTax: 210000,
      advisorId: 'rohan',
      coverImage: 'assets/images/photo-11.jpg',
      gallery: [
        { src: 'assets/images/photo-11.jpg', caption: 'Formal Drawing & Dining Suite' },
        { src: 'assets/images/photo-12.jpg', caption: 'Family Kitchen & Pantry' },
        { src: 'assets/images/photo-14.jpg', caption: 'Upper Primary Suite' },
        { src: 'assets/images/photo-15.jpg', caption: 'Marble Bathroom' }
      ],
      summary: 'An independent 600 sq yd freehold family bungalow in Vasant Vihar featuring five en-suite bedrooms, internal lift, and private driveway.',
      description: [
        'Constructed as a single-family residence on a coveted 600 sq yd plot along Paschimi Marg, this 5,200 sq ft bungalow offers rare autonomy in South Delhi without shared walls or upper-floor neighbours.',
        'Includes formal and family living rooms across two main levels, a finished basement lounge, terrace garden, dedicated staff annex, and gated parking for five vehicles.'
      ],
      features: [
        'Complete 600 sq yd independent freehold plot',
        'Internal passenger lift across all levels',
        'Private landscaped terrace & front setback garden',
        'Dedicated staff annex for three helpers',
        'Five-car gated driveway & porch',
        '15 minutes from IGI Airport & Chanakyapuri'
      ]
    },
    {
      id: 'siolim-veranda-bungalow',
      title: 'Siolim Heritage Veranda Bungalow',
      address: '149 Sodiem Orchard Lane, Siolim',
      neighborhood: 'Siolim',
      city: 'Goa',
      state: 'Goa',
      price: 89000000,
      type: 'Villa',
      collection: 'villas',
      status: 'For Sale',
      featured: false,
      bedrooms: 3,
      bathrooms: 3.5,
      areaSqFt: 2880,
      lotSize: '7,500 sq ft Orchard Plot',
      yearBuilt: 1938,
      renovated: 2023,
      architect: 'Konkan Heritage Craft',
      materials: 'Lime-washed timber clapboard, oiled Burma teak extension, Mangalore clay roof',
      exposure: 'West Chapora River Breeze',
      ownership: 'Freehold',
      hoaMonthly: 18000,
      annualTax: 28000,
      advisorId: 'kavitha',
      coverImage: 'assets/images/photo-08.jpg',
      gallery: [
        { src: 'assets/images/photo-08.jpg', caption: 'Restored Double Veranda & Modern Teak Wing' },
        { src: 'assets/images/photo-03.jpg', caption: 'New Garden Pavilion Living Room' },
        { src: 'assets/images/photo-12.jpg', caption: 'Country Kitchen & Island' },
        { src: 'assets/images/photo-15.jpg', caption: 'Updated Primary Bath' }
      ],
      summary: 'A thoughtfully restored 1938 coastal veranda house extended with a modern teak-and-glass garden pavilion and private pool in Siolim.',
      description: [
        'Tucked amid fruiting mango and palm trees in quiet Sodiem, Siolim, this 1938 double-veranda home pairs restored heritage timber work with a contemporary teak-clad poolside pavilion added in 2023.',
        'Deep wraparound verandas keep interiors shaded from noon glare, while wide folding glass doors open straight onto the swimming pool and herb garden ten minutes from Morjim and Assagao.'
      ],
      features: [
        'Restored 1938 veranda structure + 2023 pool wing',
        'Two-story shaded coastal verandas',
        'Private swimming pool & limestone sun deck',
        'Ten minutes from Assagao & Morjim Beach',
        'Clear mutation & freehold Sanad title',
        'Caretaker room & garden storage'
      ]
    },
    {
      id: 'banjara-hills-terrace-villa',
      title: 'Banjara Hills Terrace Villa',
      address: '122 Road No. 12, Banjara Hills',
      neighborhood: 'Banjara Hills',
      city: 'Hyderabad',
      state: 'Telangana',
      price: 92000000,
      type: 'Villa',
      collection: 'villas',
      status: 'For Sale',
      featured: false,
      bedrooms: 3,
      bathrooms: 3.5,
      areaSqFt: 3450,
      lotSize: '4,200 sq ft Plot',
      yearBuilt: 2021,
      renovated: 2024,
      architect: 'Kulkarni & Rao Architects',
      materials: 'Honed grey granite cladding, toughened glass balustrades, white oak',
      exposure: 'North & East Park Views',
      ownership: 'Freehold',
      hoaMonthly: 0,
      annualTax: 58000,
      advisorId: 'kavitha',
      coverImage: 'assets/images/photo-02.jpg',
      gallery: [
        { src: 'assets/images/photo-02.jpg', caption: 'Stone Terrace & Private Lap Pool' },
        { src: 'assets/images/photo-11.jpg', caption: 'Main Living & Dining Salon' },
        { src: 'assets/images/photo-22.jpg', caption: 'Modern Island Kitchen' },
        { src: 'assets/images/photo-14.jpg', caption: 'Upper Terrace Bedroom' }
      ],
      summary: 'A clean-lined two-level stone villa off Road No. 12 in Banjara Hills featuring glass roof terraces and a private courtyard pool.',
      description: [
        'Offering independent villa living right inside central Banjara Hills, 122 Road No. 12 arranges three spacious bedroom suites, a sunlit living lounge, and upper viewing terraces around a private swimming pool.',
        'Close to KBR National Park and major business corridors, the property includes enclosed parking for two cars, full power backup, and a separate utility wing.'
      ],
      features: [
        'Prime central Banjara Hills address',
        'Private courtyard swimming pool & deck',
        'Wraparound upper-level glass terrace',
        'Two-car enclosed stilt garage',
        'Five minutes from KBR National Park',
        'Solar rooftop backup & rainwater harvesting'
      ]
    }
  ];

  var markets = [
    {
      city: 'Mumbai',
      countLabel: 'Worli · Bandra West · Carmichael Rd',
      description: 'Sea-facing sky penthouses, single-floor towers, and low-density Pali Hill apartments with RERA-verified carpet clarity.'
    },
    {
      city: 'New Delhi',
      countLabel: 'Jor Bagh · Vasant Vihar',
      description: 'Freehold South Delhi bungalows and park-facing residences near Lodhi Gardens with private lawns and lifts.'
    },
    {
      city: 'Bengaluru',
      countLabel: 'Sadashivanagar · Indiranagar',
      description: 'A-Khata courtyard houses and tree-lined residential bungalows designed around cross-ventilation and outdoor decks.'
    },
    {
      city: 'Goa',
      countLabel: 'Assagao · Siolim',
      description: 'Restored Indo-Portuguese veranda homes and contemporary laterite pool villas across North Goa.'
    },
    {
      city: 'Alibaug',
      countLabel: 'Mandwa · Sasawane',
      description: 'NA freehold coastal compounds and teak-lined weekend pool villas ten minutes from the Mandwa Ro-Ro terminal.'
    },
    {
      city: 'Hyderabad',
      countLabel: 'Jubilee Hills · Banjara Hills',
      description: 'Elevated Tandur limestone residences and private pool villas along central residential ridges.'
    }
  ];

  var offices = [
    {
      city: 'Mumbai — Kala Ghoda Studio',
      address: '18 Rampart Row, Kala Ghoda, Fort, Mumbai 400001',
      hours: 'Monday – Saturday, 10:00 AM – 6:30 PM',
      phone: '+91 22 4890 2140',
      email: 'mumbai@aanganrealty.in'
    },
    {
      city: 'New Delhi — Khan Market Desk',
      address: '44B Khan Market, Middle Lane, New Delhi 110003',
      hours: 'Monday – Saturday, 10:00 AM – 6:30 PM',
      phone: '+91 11 4652 8810',
      email: 'delhi@aanganrealty.in'
    },
    {
      city: 'Bengaluru — Lavelle Road Studio',
      address: '14 Walton Road, Off Lavelle Road, Bengaluru 560001',
      hours: 'Tuesday – Sunday, 10:00 AM – 6:30 PM',
      phone: '+91 80 4123 7790',
      email: 'bengaluru@aanganrealty.in'
    }
  ];

  EstReal.data = {
    properties: properties,
    advisors: advisors,
    markets: markets,
    offices: offices,
    getAllProperties: function () {
      var custom =
        EstReal.storage && typeof EstReal.storage.getCustomProperties === 'function'
          ? EstReal.storage.getCustomProperties()
          : [];
      return custom.concat(properties);
    },
    getPropertyById: function (id) {
      var all = this.getAllProperties();
      for (var i = 0; i < all.length; i++) {
        if (all[i].id === id) return all[i];
      }
      return null;
    },
    getLocations: function () {
      var all = this.getAllProperties();
      var seen = {};
      var list = [];
      for (var i = 0; i < all.length; i++) {
        if (!seen[all[i].city]) {
          seen[all[i].city] = true;
          list.push(all[i].city);
        }
      }
      return list;
    },
    getTypes: function () {
      var all = this.getAllProperties();
      var seen = {};
      var list = [];
      for (var i = 0; i < all.length; i++) {
        if (!seen[all[i].type]) {
          seen[all[i].type] = true;
          list.push(all[i].type);
        }
      }
      return list;
    },
    formatPrice: function (amount) {
      return '₹' + Math.round(Number(amount)).toLocaleString('en-IN');
    },
    formatPriceShort: function (amount) {
      var num = Number(amount);
      if (num >= 10000000) {
        return '₹' + (num / 10000000).toFixed(2) + ' Cr';
      }
      if (num >= 100000) {
        return '₹' + (num / 100000).toFixed(2) + ' L';
      }
      return '₹' + Math.round(num).toLocaleString('en-IN');
    },
    formatArea: function (sqft) {
      return Number(sqft).toLocaleString('en-IN') + ' sq ft';
    },
    matchesPriceBucket: function (price, bucket) {
      switch (bucket) {
        case 'under-10cr':
          return price < 100000000;
        case '10cr-18cr':
          return price >= 100000000 && price <= 180000000;
        case '18cr-30cr':
          return price > 180000000 && price <= 300000000;
        case '30cr-plus':
          return price > 300000000;
        default:
          return true;
      }
    }
  };
})(window);
