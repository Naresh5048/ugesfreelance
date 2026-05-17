// services-data.js - UGES Elite Engineering Service Catalog (v1.9.0 Icons8 Integrated)
window.servicesData = {
    residential: {
        title: "Residential Services",
        description: "Expert engineering and technical support for luxury homes and properties.",
        icon: "home",
        categories: [
            {
                id: "electrical",
                name: "Electrical Services",
                icon: "electricity",
                subcategories: [
                    { name: "Wiring Services", icon: "plug", items: ["New house wiring installation", "Old wiring replacement", "Short circuit repair", "Wire burning repair", "Cable joint repair", "Concealed wiring repair", "Surface wiring repair", "Earthing wire repair", "Power line extension", "Electrical leakage troubleshooting"], code: "1101" },
                    { name: "Switch & Socket", icon: "toggle-off", items: ["Switch replacement", "Switchboard repair", "Power socket repair", "USB socket installation", "Dimmer switch repair", "Smart switch installation", "Plug point repair", "Multi plug repair", "Loose switch fixing", "Switchboard rewiring"], code: "1201" },
                    { name: "Lighting Services", icon: "light-bulb", items: ["LED bulb replacement", "Tube light repair", "Ceiling light repair", "Wall light repair", "LED panel light repair", "Garden light repair", "Decorative light repair", "Motion sensor light repair", "Smart light installation", "Street light repair (residential)"], code: "1301" },
                    { name: "Fan Services", icon: "ceiling-fan", items: ["Ceiling fan repair", "Fan regulator repair", "Fan capacitor replacement", "Fan installation", "Fan speed problem repair", "Fan noise repair", "Exhaust fan repair", "Wall fan repair", "Table fan repair", "Fan coil repair"], code: "1401" },
                    { name: "Water Heater", icon: "water-heater", items: ["Geyser repair", "Geyser installation", "Heating element replacement", "Thermostat repair", "Geyser leakage repair", "Geyser wiring repair", "Instant geyser repair", "Storage geyser repair"], code: "1501" },
                    { name: "Power System", icon: "circuit", items: ["Main power supply repair", "MCB repair", "Distribution board repair", "Circuit breaker replacement", "Fuse repair", "Voltage fluctuation repair", "Overload troubleshooting", "Electrical safety inspection"], code: "1601" },
                    { name: "Inverter & Backup", icon: "rechargeable-battery", items: ["Inverter installation", "Inverter repair", "Battery replacement", "Battery charging issue repair", "Power backup system repair", "UPS repair"], code: "1701" },
                    { name: "Pump & Motor", icon: "water-pump", items: ["Water pump repair", "Borewell pump repair", "Submersible pump repair", "Motor starter repair", "Pump wiring repair", "Pump installation"], code: "1801" },
                    { name: "Air Cooling", icon: "air-conditioner", items: ["Air conditioner electrical repair", "AC wiring repair", "Air cooler repair", "Thermostat repair"], code: "1901" },
                    { name: "Home Devices", icon: "plug", items: ["Door bell repair", "Door bell installation", "Electric iron repair", "Induction stove repair", "Electric kettle repair", "Microwave electrical repair"], code: "1001" },
                    { name: "Safety & Smart", icon: "security-configuration", items: ["CCTV power connection repair", "Motion sensor installation", "Smart home electrical setup", "Security alarm wiring"], code: "1011" }
                ]
            },
            {
                id: "electronics",
                name: "Electronic Repairs",
                icon: "microchip",
                subcategories: [
                    { name: "Communication", icon: "wi-fi", items: ["WiFi routers", "Modems", "Signal boosters", "WiFi network troubleshooting", "Landline phones", "Smartphones", "Tablets"], code: "3101" },
                    { name: "Home Comfort", icon: "washing-machine", items: ["Washing machines (PCB issues)", "Refrigerators (digital control boards)", "Air purifiers", "Humidifiers", "Air conditioners (control board)"], code: "3201" },
                    { name: "Security Electronics", icon: "cctv-camera", items: ["CCTV cameras", "DVR / NVR recorders", "Video doorbells", "Smart locks", "Alarm systems", "Motion sensors"], code: "3301" },
                    { name: "Entertainment", icon: "tv", items: ["Television (LED / LCD / Smart TV)", "Home theatre systems", "Sound bars", "DVD / Blu-ray players", "Gaming consoles", "Bluetooth speakers"], code: "3401" },
                    { name: "Computer & Office", icon: "laptop", items: ["Desktop computers", "Laptops", "Printers", "Scanners", "Computer monitors", "UPS systems", "External hard drives"], code: "3501" },
                    { name: "Kitchen Electronics", icon: "microwave", items: ["Microwave ovens", "Induction cooktops", "Electric ovens", "Dishwashers (control board)", "Digital weighing machines"], code: "3601" },
                    { name: "Smart Home", icon: "home-automation", items: ["Smart speakers", "Smart lights", "Smart plugs", "Smart thermostats", "Smart hubs"], code: "3701" },
                    { name: "Personal Electronics", icon: "shaving-razor", items: ["Electric toothbrushes", "Hair dryers", "Hair straighteners", "Electric shavers", "Massagers"], code: "3801" }
                ]
            },
            {
                id: "plumbing",
                name: "Plumbing Services",
                icon: "plumbing",
                subcategories: [
                    { name: "Water Supply", icon: "water-supply", items: ["Water supply pipes", "CPVC / PVC pipe repair", "GI pipe repair", "Water leakage repair", "Pipe joint repair", "Pipe blockage removal", "Water pressure problem repair"], code: "2101" },
                    { name: "Taps & Faucets", icon: "tap", items: ["Kitchen tap repair", "Bathroom tap repair", "Mixer tap repair", "Sensor tap repair", "Tap leakage repair", "Tap replacement", "Tap washer replacement"], code: "2201" },
                    { name: "Bathroom Plumbing", icon: "shower", items: ["Shower repair", "Shower head replacement", "Flush tank repair", "Flush valve replacement", "Toilet seat repair", "Toilet blockage removal", "Health faucet repairs", "Jet spray repair"], code: "2301" },
                    { name: "Kitchen Plumbing", icon: "sink", items: ["Sink repair", "Sink leakage repair", "Sink pipe blockage removal", "Sink trap repair", "Water purifier inlet connection", "Dishwasher water connection"], code: "2401" },
                    { name: "Drainage System", icon: "plunger", items: ["Drain pipe repair", "Drain blockage removal", "Floor drain repair", "Sewer pipe repair", "Wastewater pipe repair"], code: "2501" },
                    { name: "Water Storage", icon: "water-tank", items: ["Overhead water tank connection", "Tank leakage repair", "Tank float valve repair", "Tank overflow repair"], code: "2601" },
                    { name: "Pumps & Flow", icon: "water-tap", items: ["Water pump pipe connection", "Motor pipe leakage repair", "Borewell pipe repair", "Pressure valve repair"], code: "2701" },
                    { name: "Gas Pipeline", icon: "gas-pipe", items: ["Gas pipe leakage repair", "Gas pipe connection installation", "Gas regulator pipe replacement"], code: "2801" }
                ]
            },
            {
                id: "civil",
                name: "Civil Work",
                icon: "engineering",
                subcategories: [
                    { name: "Wall Repair", icon: "brick-wall", items: ["Wall crack repair", "Wall plaster repair", "Damp wall treatment", "Water seepage repair", "Wall hole filling", "Exterior/Interior wall repair"], code: "4101" },
                    { name: "Ceiling Repair", icon: "ceiling", items: ["Ceiling crack repair", "Ceiling plaster repair", "Ceiling water leakage repair", "POP ceiling repair", "False ceiling repair"], code: "4201" },
                    { name: "Flooring Repair", icon: "floor-tile", items: ["Tile repair", "Tile replacement", "Marble floor repair", "Granite floor repair", "Floor crack repair", "Floor leveling repair"], code: "4301" },
                    { name: "Roof & Seepage", icon: "house", items: ["Roof leakage repair", "Terrace waterproofing", "Roof crack repair", "Roof tile repair", "Rainwater seepage repair"], code: "4401" },
                    { name: "Door & Window", icon: "door", items: ["Door frame repair", "Window frame repair", "Cement frame repair", "Door alignment repair", "Window sealing repair"], code: "4501" },
                    { name: "Stair & Balcony", icon: "stairs", items: ["Stair crack repair", "Stair tile repair", "Balcony crack repair", "Balcony waterproofing", "Balcony railing base repair"], code: "4601" },
                    { name: "Waterproofing", icon: "umbrella", items: ["Wall waterproofing", "Terrace waterproofing", "Bathroom waterproofing", "Basement waterproofing"], code: "4701" },
                    { name: "Exterior Civil", icon: "road", items: ["Compound wall repair", "Gate pillar repair", "Driveway crack repair", "Pavement repair"], code: "4801" }
                ]
            },
            {
                id: "interior",
                name: "Interior Design",
                icon: "couch",
                subcategories: [
                    { name: "Painting & Putty", icon: "paint-roller", items: ["Interior repainting", "Wall crack filling", "Wall putty repair", "Damp proof repair"], code: "5101" },
                    { name: "False Ceiling", icon: "blueprint", items: ["Gypsum ceiling repair", "POP ceiling repair", "Grid ceiling repair", "Water damage ceiling repair"], code: "5201" },
                    { name: "Flooring", icon: "tile", items: ["Tile replacement", "Marble polishing", "Granite repair", "Wooden flooring repair", "Vinyl flooring repair"], code: "5301" },
                    { name: "Door Repair", icon: "door-closed", items: ["Wooden door repair", "Door frame repair", "Door alignment fixing", "Door lock fitting"], code: "5401" },
                    { name: "Window Repair", icon: "window", items: ["Aluminum window repair", "Wooden window repair", "Sliding window repair", "Glass replacement"], code: "5501" },
                    { name: "Modular Kitchen", icon: "kitchen", items: ["Cabinet repair", "Drawer fixing", "Kitchen hinge replacement", "Kitchen rack repair"], code: "5601" },
                    { name: "Wardrobe Repair", icon: "closet", items: ["Sliding wardrobe repair", "Hinges repair", "Shelf fixing", "Handle replacement"], code: "5701" },
                    { name: "Furniture Repair", icon: "couch", items: ["Sofa repair", "Table repair", "Chair repair", "Bed repair"], code: "5801" },
                    { name: "Curtains & Blinds", icon: "curtains", items: ["Curtain rod fixing", "Blind mechanism repair", "Curtain installation"], code: "5901" },
                    { name: "Wallpaper", icon: "wallpaper", items: ["Wallpaper peeling repair", "Wallpaper replacement"], code: "5001" },
                    { name: "Lighting Decor", icon: "chandelier", items: ["Chandelier repair", "Decorative light fixing", "LED panel repair"], code: "5011" },
                    { name: "Glass Work", icon: "glass", items: ["Partition glass replacement", "Mirror fixing", "Glass door repair"], code: "5021" },
                    { name: "Staircase Interior", icon: "staircase", items: ["Wooden stair repair", "Steel railing repair", "Glass railing repair"], code: "5031" },
                    { name: "TV Unit & Study", icon: "desk", items: ["Wall TV cabinet repair", "TV mounting bracket", "Drawer repair", "Table surface repair"], code: "5041" },
                    { name: "Storage & Panel", icon: "storage", items: ["Loft storage repair", "Wall cabinets repair", "Wooden wall panel", "3D wall panel"], code: "5061" },
                    { name: "Interior Finish", icon: "brush", items: ["Wood polishing", "Laminate repair", "Veneer repair"], code: "5091" }
                ]
            },
            {
                id: "cleaning",
                name: "Cleaning Services",
                icon: "cleaning-service",
                subcategories: [
                    { name: "House Cleaning", icon: "mop", items: ["Full house cleaning", "Deep house cleaning", "Daily house cleaning", "Move-in cleaning", "Move-out cleaning"], code: "9101" },
                    { name: "Floor Cleaning", icon: "vacuum-cleaner", items: ["Tile floor cleaning", "Marble floor cleaning", "Granite floor cleaning", "Wooden floor cleaning", "Floor stain removal", "Floor polishing"], code: "9201" },
                    { name: "Kitchen Cleaning", icon: "cleaning-spray", items: ["Kitchen deep cleaning", "Stove cleaning", "Chimney cleaning", "Kitchen sink cleaning", "Kitchen cabinet cleaning", "Kitchen platform cleaning"], code: "9301" },
                    { name: "Bathroom Cleaning", icon: "toilet", items: ["Toilet cleaning", "Bathroom deep cleaning", "Shower area cleaning", "Wash basin cleaning", "Tile stain removal", "Drain cleaning"], code: "9401" },
                    { name: "Furniture Cleaning", icon: "hand-sparkles", items: ["Sofa cleaning", "Mattress cleaning", "Carpet cleaning", "Curtain cleaning", "Chair cleaning"], code: "9501" },
                    { name: "Glass & Appliance", icon: "window-cleaner", items: ["Window glass cleaning", "Mirror cleaning", "Refrigerator cleaning", "Washing machine cleaning", "AC cleaning", "Microwave cleaning"], code: "9601" },
                    { name: "Exterior Cleaning", icon: "leaf", items: ["Balcony cleaning", "Terrace cleaning", "Compound cleaning", "Parking area cleaning"], code: "9701" }
                ]
            }
        ]
    },
    commercial: {
        title: "Commercial Services",
        description: "Industrial-grade maintenance and scalability for large-scale operations.",
        icon: "building",
        categories: [
            {
                id: "industrial_elec",
                name: "Industrial Electrical",
                icon: "electricity",
                subcategories: [
                    { name: "Power Distribution", icon: "transmission-tower", items: ["Main electrical panel repair", "Distribution board repair", "Busbar repair", "Circuit breaker repair", "MCCB replacement", "Panel wiring repair", "Power cable repair", "Electrical earthing repair"], code: "6101" },
                    { name: "Commercial Lighting", icon: "light-bulb", items: ["LED panel light repair", "Office ceiling light repair", "Track light repair", "Spot light repair", "Emergency light repair", "Exit sign light repair", "Parking area lighting", "Outdoor lighting repair"], code: "6111" },
                    { name: "Switchgear & Control", icon: "gears", items: ["Switchgear repair", "Contactor repair", "Relay repair", "Electrical control panel", "Timer switch repair", "Automation control repair"], code: "6121" },
                    { name: "HVAC Electrical", icon: "air-conditioner", items: ["Commercial AC wiring", "Chiller electrical repair", "Air handling unit AHU", "Cooling tower electrical", "Thermostat repair"], code: "6131" },
                    { name: "Power Backup", icon: "rechargeable-battery", items: ["Generator electrical repair", "UPS repair", "Inverter repair", "Battery bank repair", "Automatic transfer switch"], code: "6141" },
                    { name: "Motors & Office", icon: "plug", items: ["Motor wiring repair", "Pump motor repair", "Elevator motor repair", "Server power supply", "Computer electrical repair", "Printer power supply"], code: "6151" }
                ]
            },
            {
                id: "industrial_plumb",
                name: "Commercial Plumbing",
                icon: "plumbing",
                subcategories: [
                    { name: "Commercial Systems", icon: "water-pipe", items: ["Main water supply pipelines", "Underground water pipelines", "Overhead tank supply lines", "Pressure booster systems", "Water pressure regulators", "Pipe leakage repair", "Pipe joint repair"], code: "7101" },
                    { name: "Public Bathrooms", icon: "toilet", items: ["Flush tank repair", "Flush valve repair", "Sensor flush systems", "Toilet bowl repair", "Urinal repair", "Urinal flush valve repair", "Hand wash basin repair"], code: "7111" },
                    { name: "Commercial Kitchen", icon: "kitchen", items: ["Commercial sink repair", "Grease trap cleaning", "Dishwashing pipeline", "Kitchen tap repair", "Drainage blockage removal"], code: "7121" },
                    { name: "Large Scale Drain", icon: "drain", items: ["Sewer trunk repair", "Industrial pump installation", "Manhole repair", "Stormwater drainage repair", "Wastewater pipeline repair"], code: "7131" },
                    { name: "Fire & Gas", icon: "fire-extinguisher", items: ["Fire sprinkler pipe repair", "Fire hydrant pipeline", "Gas pipeline repair", "Gas leakage repair", "Gas regulator pipe replacement"], code: "7141" }
                ]
            },
            {
                id: "commercial_cleaning",
                name: "Commercial Cleaning",
                icon: "cleaning-service",
                subcategories: [
                    { name: "Office & Area", icon: "office", items: ["Workstation cleaning", "Office desk cleaning", "Meeting room cleaning", "Reception area cleaning", "Computer surface cleaning", "Office chair cleaning"], code: "6201" },
                    { name: "Commercial Floors", icon: "vacuum-cleaner", items: ["Tile floor cleaning", "Marble floor cleaning", "Wooden floor cleaning", "Vinyl floor cleaning", "Carpet floor cleaning", "Floor scrubbing"], code: "6211" },
                    { name: "Building & Exterior", icon: "skyscraper", items: ["High-rise glass cleaning", "Building façade cleaning", "Parking area cleaning", "Terrace cleaning", "Compound area cleaning"], code: "6221" },
                    { name: "Industrial Cleaning", icon: "factory", items: ["Factory floor cleaning", "Machine surface cleaning", "Oil stain removal", "Warehouse cleaning"], code: "6231" },
                    { name: "Air & Vent", icon: "wind", items: ["Air duct cleaning", "HVAC vent cleaning", "AC filter cleaning", "Exhaust duct cleaning"], code: "6241" }
                ]
            },
            {
                id: "commercial_electronics",
                name: "Commercial Electronics",
                icon: "microchip",
                subcategories: [
                    { name: "Office Electronics", icon: "laptop", items: ["Desktop computers", "Laptops", "Printers", "Photocopiers", "Projectors", "Conference systems"], code: "6301" },
                    { name: "Network & Retail", icon: "wi-fi", items: ["WiFi routers", "Network switches", "LAN hubs", "IP phones", "POS machines", "Barcode scanners", "Billing printers"], code: "6311" },
                    { name: "Security & Display", icon: "cctv-camera", items: ["CCTV & DVR repair", "Access control systems", "Biometric attendance", "Alarm systems", "LED display boards", "Digital signboards", "Video walls"], code: "6321" },
                    { name: "Industrial Control", icon: "automatic", items: ["Control panels", "Temperature controllers", "Voltage stabilizers", "UPS & Inverter systems", "Smart building controls"], code: "6331" }
                ]
            },
            {
                id: "commercial_interior",
                name: "Commercial Interior",
                icon: "couch",
                subcategories: [
                    { name: "Ceiling & Walls", icon: "blueprint", items: ["Gypsum false ceiling", "Metal ceiling panels", "Wall panel repair", "Wooden wall cladding", "Glass wall panels", "Wall partitions"], code: "6401" },
                    { name: "Flooring & Doors", icon: "floor-tile", items: ["Tile flooring repair", "Vinyl flooring repair", "Carpet tile repair", "Epoxy flooring repair", "Glass door repair", "Sliding door repair"], code: "6411" },
                    { name: "Furniture & Retail", icon: "desk", items: ["Modular office desk", "Office chair repair", "Conference table repair", "Storage cabinets", "Display racks", "Retail shelves", "Showcase glass repair"], code: "6421" }
                ]
            },
            {
                id: "commercial_civil",
                name: "Commercial Civil",
                icon: "engineering",
                subcategories: [
                    { name: "Structural Repair", icon: "tower-cranes", items: ["Beam crack repair", "Column crack repair", "Structural strengthening", "Concrete repair", "Foundation repair"], code: "6501" },
                    { name: "Wall & Waterproof", icon: "brick-wall", items: ["Interior wall crack", "Exterior wall crack", "Wall reinforcement", "Terrace waterproofing", "Basement waterproofing"], code: "6511" },
                    { name: "Floor & Corridor", icon: "stairs", items: ["Industrial epoxy floor", "Concrete floor repair", "Stair crack repair", "Corridor floor repair", "Parking floor crack"], code: "6521" },
                    { name: "Infrastructure", icon: "road", items: ["Drain channel repair", "Sewage chamber repair", "Manhole repair", "Stormwater drain repair"], code: "6531" }
                ]
            }
        ]
    },
    hospitality: {
        title: "Hospitality & Care",
        description: "Empathetic and high-reliability support for assisted living and hospitality.",
        icon: "heart-with-pulse",
        categories: [
            {
                id: "health_monitoring",
                name: "Health Monitoring",
                icon: "heart-monitoring",
                subcategories: [
                    { name: "Essential Care", icon: "stethoscope", items: ["Vital Signs Monitoring", "Medication Reminders", "Symptom Logging", "Post-Surgical Support", "Basic Wound Care", "Physical Therapy Assistance"], code: "8301" }
                ]
            },
            {
                id: "nutrition_care",
                name: "Nutrition & Hydration",
                icon: "bowl-with-food",
                subcategories: [
                    { name: "Feeding & Meals", icon: "restaurant", items: ["Custom Meal Preparation", "Hydration Management", "Grocery Shopping", "Feeding Assistance", "Feeding Tube Support"], code: "8401" }
                ]
            },
            {
                id: "personal_care",
                name: "Personal Hygiene",
                icon: "cleaning-service",
                subcategories: [
                    { name: "Comfort Services", icon: "soap", items: ["Assisted Bathing/Showering", "Grooming Services", "Dressing Assistance", "Oral Hygiene Care", "Bed Linen Changes"], code: "8501" }
                ]
            },
            {
                id: "logistics_errands",
                name: "Logistics & Errands",
                icon: "truck-fast",
                subcategories: [
                    { name: "Medical Logistics", icon: "delivery", items: ["Prescription Pickup", "Medical Appointment Escort", "Lab Sample Collection", "Medical Equipment Setup", "Home Safety Audit"], code: "8601" }
                ]
            },
            {
                id: "emotional_wellbeing",
                name: "Mental Wellbeing",
                icon: "brain-tip",
                subcategories: [
                    { name: "Support & Company", icon: "handshake-heart", items: ["Companionship & Conversation", "Reading Services", "Cognitive Stimulation", "Technology Assistance", "Sleep Over-Watch"], code: "8701" }
                ]
            },
            {
                id: "household_care",
                name: "Household Support",
                icon: "home-office",
                subcategories: [
                    { name: "Home Management", icon: "home-care", items: ["Light Housekeeping", "Laundry Services", "Pet Care", "Plants & Mail"], code: "8801" }
                ]
            },
            {
                id: "medical_env",
                name: "Health Environment",
                icon: "medical-symbol",
                subcategories: [
                    { name: "Sanitization", icon: "sanitizer", items: ["Hospital sanitization", "Disinfection services", "Patient room deep cleaning"], code: "8201" }
                ]
            }
        ]
    }
};

// Global Helpers for Search & Matching
window.buildSearchIndex = function() {
    let index = [];
    for (const [topKey, topVal] of Object.entries(servicesData)) {
        if (topVal.categories) {
            topVal.categories.forEach(cat => {
                if (cat.subcategories) {
                    cat.subcategories.forEach(sub => {
                        if (sub.items) {
                            sub.items.forEach(item => {
                                index.push({
                                    itemName: item,
                                    subName: sub.name,
                                    catName: cat.name,
                                    topTitle: topVal.title,
                                    topId: topKey,
                                    catId: cat.id,
                                    code: sub.code
                                });
                            });
                        }
                    });
                }
            });
        }
    }
    return index;
};

// Auto-run if loaded
window.serviceSearchIndex = window.buildSearchIndex();

console.log("UGES Service Database (v1.9.0) Icons8 Fluency Ready.");
