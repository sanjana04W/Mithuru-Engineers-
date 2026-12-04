import type { GalleryCategory, GalleryItem } from "@/types";

interface RawGallerySpec {
  file: string;
  title: string;
  description: string;
  category: GalleryCategory;
}

const RAW_GALLERY_SPECS: RawGallerySpec[] = [
  // Featured showcase items first (used in Homepage Gallery Preview + top of /gallery)
  {
    file: "471769253_613240251148533_569800106850494319_n.jpg",
    title: "Dual Hydraulic Coir Compression Line",
    description: "Installed dual vertical hydraulic presses and power packs operating inside a customer coir processing plant.",
    category: "Completed Projects",
  },
  {
    file: "471698395_613239707815254_2971168151566359387_n.jpg",
    title: "Coir Bale Press & Packed Bales",
    description: "Vertical hydraulic baling press alongside screening unit and stacked compressed coir bales.",
    category: "Coir Dust Products",
  },
  {
    file: "598431301_877372524813230_2698463299976313308_n.jpg",
    title: "Heavy-Duty H-Frame Hydraulic Press",
    description: "Newly fabricated green H-frame hydraulic pressing machine with integrated power pack and pressure gauge.",
    category: "Hydraulic Works",
  },
  {
    file: "474476255_621772377039914_3351125968758300359_n.jpg",
    title: "Multi-Cavity Coir Brick & Block Press",
    description: "Triple-cylinder hydraulic compression head and multi-cavity mold assembly during workshop fabrication.",
    category: "Bricks and Cubes",
  },
  {
    file: "484647189_661989719684846_52587079616939061_n.jpg",
    title: "Three-Cylinder Hydraulic Press Commissioning",
    description: "Final hydraulic assembly and inspection on a heavy three-cylinder coir press unit.",
    category: "Hydraulic Works",
  },
  {
    file: "484530457_660787153138436_6603686329785445182_n.jpg",
    title: "Automated Hydraulic Press & Control Panel",
    description: "Multi-cylinder coir compression machine equipped with push-button industrial control cabinet.",
    category: "Machinery",
  },

  // Remaining 49 real workshop, machinery & installation photographs
  {
    file: "471056130_608084108330814_8169030517910990532_n.jpg",
    title: "Coir Dust Screening Machine in Operation",
    description: "Motorized screening unit separating coir dust and fibre on-site.",
    category: "Machinery",
  },
  {
    file: "471136953_608084188330806_9054174283026622038_n.jpg",
    title: "Coir Dust Grading & Sieving Line",
    description: "Screening machinery processing coir dust under field production conditions.",
    category: "Machinery",
  },
  {
    file: "471159616_607629511709607_781671626181068607_n.jpg",
    title: "Screening Machine Foundation Installation",
    description: "Site installation and alignment of a newly built coir screening machine.",
    category: "Completed Projects",
  },
  {
    file: "471161144_608070201665538_5727813952400734633_n.jpg",
    title: "Hydraulic Cylinder Servicing & Rebuild",
    description: "Heavy chrome hydraulic piston rod and cylinder servicing at Mithuru Engineers.",
    category: "Hydraulic Works",
  },
  {
    file: "471171778_608070218332203_5958900066811775812_n.jpg",
    title: "Hydraulic Ram Inspection & Alignment",
    description: "Precision hydraulic press cylinder maintenance and seal work.",
    category: "Hydraulic Works",
  },
  {
    file: "471230255_608070198332205_2279209246374524941_n.jpg",
    title: "Industrial Press Cylinder Overhaul",
    description: "Disassembly and reconditioning of high-tonnage hydraulic press cylinders.",
    category: "Hydraulic Works",
  },
  {
    file: "471305008_608070178332207_6389042086266118817_n.jpg",
    title: "Hydraulic Press Frame & Cylinder Maintenance",
    description: "Structural and hydraulic cylinder repair in our Narammala workshop.",
    category: "Hydraulic Works",
  },
  {
    file: "471625715_613239384481953_7878099208308245176_n.jpg",
    title: "Coir Processing Plant Machinery Setup",
    description: "Completed coir processing and hydraulic pressing installation.",
    category: "Completed Projects",
  },
  {
    file: "471792361_613239694481922_1803483453656801959_n.jpg",
    title: "Factory Coir Bale Production Floor",
    description: "Installed coir dust pressing and packaging equipment in full operation.",
    category: "Completed Projects",
  },
  {
    file: "471854925_613240214481870_3073023203289337710_n.jpg",
    title: "Hydraulic Power Unit & Piping Setup",
    description: "Dedicated hydraulic oil tank, pump motor, and high-pressure manifold.",
    category: "Hydraulic Works",
  },
  {
    file: "471940341_613240187815206_2268829775499940306_n.jpg",
    title: "Coir Compression Press Control Station",
    description: "Operator control panel and hydraulic press assembly on factory floor.",
    category: "Completed Projects",
  },
  {
    file: "471977958_613240217815203_6279035056626355248_n.jpg",
    title: "Twin Hydraulic Press Installation",
    description: "Twin green hydraulic presses installed for continuous coir processing.",
    category: "Completed Projects",
  },
  {
    file: "472029191_613239444481947_8035783732320812556_n.jpg",
    title: "Export Coir Bales & Screening Bay",
    description: "Finished compressed coir bales staged beside screening equipment.",
    category: "Coir Dust Products",
  },
  {
    file: "472088003_613239354481956_2405512444146057733_n.jpg",
    title: "Vertical Coir Baling Machine Bay",
    description: "Vertical bale press installation in a commercial coir factory.",
    category: "Completed Projects",
  },
  {
    file: "474552877_621772360373249_7080219618063377738_n.jpg",
    title: "Brick Press Mold Chamber Fabrication",
    description: "Heavy steel multi-cavity mold box fabrication for coir dust bricks.",
    category: "Bricks and Cubes",
  },
  {
    file: "474679545_621772380373247_1358803029560773729_n.jpg",
    title: "Multi-Ram Hydraulic Brick Press Platen",
    description: "Precision-welded upper platen and heavy hydraulic rams.",
    category: "Bricks and Cubes",
  },
  {
    file: "474679939_621772477039904_198153696561786330_n.jpg",
    title: "Brick & Cube Mold Box Assembly",
    description: "Reinforced steel pressing chamber built for high-pressure cycles.",
    category: "Bricks and Cubes",
  },
  {
    file: "474759486_621772373706581_3201358881121449687_n.jpg",
    title: "Hydraulic Brick Press Structural Welding",
    description: "Heavy-duty fabrication and alignment of brick pressing columns.",
    category: "Manufacturing",
  },
  {
    file: "475439195_635405632265328_1485557198361437235_n.jpg",
    title: "Coir Screening Machine with Starter Box",
    description: "Finished green coir screening unit installed at a customer mill.",
    category: "Machinery",
  },
  {
    file: "475441958_635405722265319_1923083315040410658_n.jpg",
    title: "Inclined Coir Dust Screening Frame",
    description: "Steel-framed screening machine positioned inside coir warehouse.",
    category: "Completed Projects",
  },
  {
    file: "475464610_635405625598662_7866509755674380452_n.jpg",
    title: "Drive Wheel & Coir Sieving Bed",
    description: "Flywheel drive assembly and reinforced screening trough.",
    category: "Machinery",
  },
  {
    file: "475770259_635405582265333_3327300970143284372_n.jpg",
    title: "Customer Mill Screening Installation",
    description: "Completed installation of coir dust screening equipment.",
    category: "Completed Projects",
  },
  {
    file: "476847695_634699875747164_8646628992332906367_n.jpg",
    title: "Horizontal Coir Press & Hydraulic Power Pack",
    description: "Complete horizontal hydraulic press line with electric motor and control valves.",
    category: "Machinery",
  },
  {
    file: "476966071_634699879080497_3597770418539105568_n.jpg",
    title: "Horizontal Compression Chamber & Hopper",
    description: "Feed hopper and hydraulic ram assembly for continuous coir pressing.",
    category: "Machinery",
  },
  {
    file: "476986272_634699745747177_1152238610892287253_n.jpg",
    title: "Dual Horizontal Coir Pressing Units",
    description: "Multiple hydraulic coir pressing lines staged inside the factory bay.",
    category: "Completed Projects",
  },
  {
    file: "477251385_634699899080495_2422846054590607715_n.jpg",
    title: "Hydraulic Power Pack & Valve Manifold",
    description: "Industrial hydraulic tank, motor drive, and directional control valves.",
    category: "Hydraulic Works",
  },
  {
    file: "484378752_658964503320701_7872739035070794993_n.jpg",
    title: "Heavy Steel Press Frame Assembly",
    description: "Welded heavy plate frame fabricated for industrial hydraulic pressing.",
    category: "Manufacturing",
  },
  {
    file: "484530929_660776713139480_1139530385368170352_n.jpg",
    title: "High-Tonnage Press Column Fabrication",
    description: "Machined heavy steel press frame standing on gantry rig.",
    category: "Manufacturing",
  },
  {
    file: "484555535_660787173138434_6819982006872001792_n.jpg",
    title: "On-Site Screening Machine Anchoring",
    description: "Engineering team anchoring and leveling a coir screening unit.",
    category: "Completed Projects",
  },
  {
    file: "484559356_658964509987367_543009242364184491_n.jpg",
    title: "Press Frame Crown & Side Columns",
    description: "Structural fabrication of main hydraulic press housing.",
    category: "Manufacturing",
  },
  {
    file: "484871752_658964496654035_1992225203011009261_n.jpg",
    title: "Heavy Plate Welding for Hydraulic Press",
    description: "Reinforced steel welding during press chassis construction.",
    category: "Manufacturing",
  },
  {
    file: "484953067_661820066368478_3036659532435276969_n.jpg",
    title: "Coir Screening Machine Leveling",
    description: "Precision frame alignment and leg anchoring at customer facility.",
    category: "Workshop",
  },
  {
    file: "484968997_661989726351512_2285294616386042197_n.jpg",
    title: "Top Hydraulic Tank & Cylinder Piping",
    description: "High-pressure hydraulic line fitting on vertical coir press.",
    category: "Hydraulic Works",
  },
  {
    file: "484984609_661989259684892_5493244820058359511_n.jpg",
    title: "Hydraulic Power Pack & Pump Motor",
    description: "Industrial electric motor, gear pump, and hydraulic hose routing.",
    category: "Hydraulic Works",
  },
  {
    file: "484985526_661989369684881_9148484020270600926_n.jpg",
    title: "Directional Valve Block & Pressure Gauge",
    description: "Assembled hydraulic manifold with pressure monitoring gauge.",
    category: "Hydraulic Works",
  },
  {
    file: "485007567_661827619701056_2556672735530519788_n.jpg",
    title: "Multi-Station Horizontal Coir Press",
    description: "Four-station horizontal compression line operated by factory crew.",
    category: "Machinery",
  },
  {
    file: "485076394_661989266351558_5077136424772163539_n.jpg",
    title: "Hydraulic Hose & Manifold Connections",
    description: "Clean steel and flexible hose routing between power unit and press.",
    category: "Hydraulic Works",
  },
  {
    file: "485095782_660787036471781_7183986979794623553_n.jpg",
    title: "Finished Vertical Hydraulic Coir Press",
    description: "Completed multi-ram press painted and wired for production.",
    category: "Machinery",
  },
  {
    file: "485123070_663604999523318_6450649384527765574_n.jpg",
    title: "Workshop Fabrication of Screening Machine",
    description: "Completed green screening unit inside the Mithuru Engineers workshop.",
    category: "Workshop",
  },
  {
    file: "485164942_663603792856772_7082350045953373452_n.jpg",
    title: "Screening Trough & Flywheel Drive",
    description: "Workshop view of eccentric drive mechanism and steel frame.",
    category: "Workshop",
  },
  {
    file: "485307926_661989263018225_7693608046143828550_n.jpg",
    title: "Installed Hydraulic Press & Tank Assembly",
    description: "Overhead oil reservoir and multi-cylinder press head ready for operation.",
    category: "Hydraulic Works",
  },
  {
    file: "485308128_663699512847200_8399814198578751596_n.jpg",
    title: "Spring-Loaded Coir Compression Line",
    description: "Heavy coil spring clamping system on horizontal coir press.",
    category: "Manufacturing",
  },
  {
    file: "485342071_661819993035152_2071209041310190851_n.jpg",
    title: "Screening Unit Eccentric Drive Alignment",
    description: "Technician adjusting screening frame alignment during installation.",
    category: "Workshop",
  },
  {
    file: "485377602_663699582847193_5095487975092530226_n.jpg",
    title: "Horizontal Press Spring Clamps & Ram",
    description: "Heavy-duty fabricated clamping station for compressed coir slabs.",
    category: "Manufacturing",
  },
  {
    file: "502567497_714922774391540_5943633970068769781_n.jpg",
    title: "Horizontal Press Tension Adjustment",
    description: "Final mechanical adjustment of spring tensioners and hydraulic feed.",
    category: "Completed Projects",
  },
  {
    file: "600416349_877372448146571_2867664152473781630_n.jpg",
    title: "H-Frame Hydraulic Press Control & Pump",
    description: "10HP motor, electrical starter panel, and control lever setup.",
    category: "Hydraulic Works",
  },
  {
    file: "601799956_877372328146583_1382190546399881225_n.jpg",
    title: "Hydraulic Press Pressure Testing",
    description: "Testing valve controls and pressure gauge on a completed hydraulic press.",
    category: "Hydraulic Works",
  },
  {
    file: "799085981_1090033303547150_1381202287566096518_n.jpg",
    title: "Heavy Steel Hopper & Press Feed Chute",
    description: "Freshly painted heavy-gauge steel feed hopper fabricated in-house.",
    category: "Manufacturing",
  },
  {
    file: "799170993_1090033883547092_7729616936932670442_n.jpg",
    title: "Rebuilt Triple-Cylinder Hydraulic Press",
    description: "Refurbished triple-cylinder vertical hydraulic press ready for coir pressing.",
    category: "Hydraulic Works",
  },
];

const BASE_TIMESTAMP = "2026-12-03T00:00:00.000Z";

export const LOCAL_GALLERY_ITEMS: GalleryItem[] = RAW_GALLERY_SPECS.map(
  (spec, idx) => ({
    id: `local-gallery-${idx + 1}`,
    title: spec.title,
    description: spec.description,
    imageUrl: `/images/Gallery/${spec.file}`,
    storagePath: "",
    category: spec.category,
    status: "Active",
    displayOrder: idx + 1,
    createdAt: BASE_TIMESTAMP,
    updatedAt: BASE_TIMESTAMP,
  })
);
