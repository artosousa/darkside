(function () {
  var models = {
    Acura: ['ILX', 'Integra', 'MDX', 'NSX', 'RDX', 'RLX', 'RSX', 'TL', 'TLX', 'TSX'],
    'Alfa Romeo': ['4C', 'Giulia', 'Stelvio'],
    Audi: ['A3', 'A4', 'A5', 'A6', 'A7', 'A8', 'Q3', 'Q5', 'Q7', 'Q8', 'R8', 'RS3', 'RS5', 'RS6', 'S3', 'S4', 'S5', 'S6', 'SQ5', 'TT'],
    BMW: ['1 Series', '2 Series', '3 Series', '4 Series', '5 Series', '6 Series', '7 Series', '8 Series', 'M2', 'M3', 'M4', 'M5', 'M6', 'M8', 'X1', 'X2', 'X3', 'X4', 'X5', 'X6', 'X7', 'Z3', 'Z4', 'Z8', 'i3', 'i4', 'i8'],
    Buick: ['Enclave', 'Encore', 'Envision', 'LaCrosse', 'Regal'],
    Cadillac: ['ATS', 'CT5', 'CTS', 'Escalade', 'SRX', 'XT4', 'XT5', 'XT6'],
    Chevrolet: ['Blazer', 'Camaro', 'Colorado', 'Corvette', 'Cruze', 'Equinox', 'Impala', 'Malibu', 'Silverado 1500', 'Silverado 2500', 'Suburban', 'Tahoe', 'Trailblazer', 'Traverse'],
    Chrysler: ['300', 'Pacifica'],
    Dodge: ['Challenger', 'Charger', 'Dart', 'Durango', 'Journey', 'Viper'],
    Ferrari: ['458', '488'],
    Fiat: ['124 Spider', '500'],
    Ford: ['Bronco', 'Bronco Sport', 'Edge', 'Escape', 'Expedition', 'Explorer', 'F-150', 'F-250', 'F-350', 'F-450', 'Fiesta', 'Flex', 'Focus', 'Fusion', 'Mach-E', 'Maverick', 'Mustang', 'Ranger', 'Super Duty', 'Transit'],
    Genesis: ['G70', 'G80', 'G90', 'GV70', 'GV80'],
    GMC: ['Acadia', 'Canyon', 'Sierra 1500', 'Sierra 2500', 'Terrain', 'Yukon'],
    Honda: ['Accord', 'Civic', 'CR-V', 'CR-Z', 'Element', 'Fit', 'HR-V', 'Insight', 'Odyssey', 'Passport', 'Pilot', 'Prelude', 'Ridgeline', 'S2000'],
    Hummer: ['H2', 'H3'],
    Hyundai: ['Accent', 'Elantra', 'Genesis Coupe', 'Kona', 'Palisade', 'Santa Fe', 'Sonata', 'Tucson', 'Veloster'],
    Infiniti: ['FX35', 'G35', 'G37', 'Q50', 'Q60', 'QX50', 'QX60', 'QX80'],
    Jaguar: ['F-Type', 'XE', 'XF'],
    Jeep: ['Cherokee', 'Compass', 'Gladiator', 'Grand Cherokee', 'Renegade', 'Wagoneer', 'Wrangler'],
    Kia: ['Forte', 'K5', 'Optima', 'Sorento', 'Soul', 'Sportage', 'Stinger', 'Telluride'],
    'Land Rover': ['Defender', 'Discovery', 'Range Rover', 'Range Rover Evoque', 'Range Rover Sport', 'Range Rover Velar'],
    Lexus: ['CT', 'ES', 'GS', 'GX', 'IS', 'LC', 'LS', 'LX', 'NX', 'RC', 'RX', 'UX'],
    Lincoln: ['Aviator', 'Corsair', 'MKZ', 'Nautilus', 'Navigator'],
    Maserati: ['Ghibli', 'GranTurismo', 'Levante'],
    Mazda: ['CX-3', 'CX-30', 'CX-5', 'CX-50', 'CX-9', 'Mazda3', 'Mazda6', 'Miata', 'MX-5', 'RX-7', 'RX-8'],
    'Mercedes-Benz': ['A-Class', 'C-Class', 'CLA', 'CLK', 'CLS', 'E-Class', 'G-Class', 'GL-Class', 'GLA', 'GLC', 'GLE', 'GLS', 'ML', 'S-Class', 'SL'],
    Mini: ['Clubman', 'Cooper', 'Cooper S', 'Countryman', 'John Cooper Works'],
    Mitsubishi: ['Eclipse', 'Evo', 'Lancer', 'Mirage', 'Montero', 'Outlander'],
    Nissan: ['240SX', '300ZX', '350Z', '370Z', 'Altima', 'Armada', 'Frontier', 'GT-R', 'Maxima', 'Murano', 'Pathfinder', 'Rogue', 'Sentra', 'Titan', 'Versa', 'Xterra', 'Z'],
    Pontiac: ['G8', 'GTO', 'Solstice'],
    Porsche: ['911', 'Boxster', 'Cayenne', 'Cayman', 'Macan', 'Panamera', 'Taycan'],
    Ram: ['1500', '2500', '3500'],
    Scion: ['FR-S', 'tC', 'xB'],
    Subaru: ['Ascent', 'Baja', 'BRZ', 'Crosstrek', 'Forester', 'Impreza', 'Legacy', 'Outback', 'STI', 'WRX'],
    Suzuki: ['Swift'],
    Tesla: ['Model 3', 'Model S', 'Model X', 'Model Y'],
    Toyota: ['4Runner', '86', 'Avalon', 'C-HR', 'Camry', 'Celica', 'Corolla', 'FJ Cruiser', 'GR Corolla', 'GR86', 'Highlander', 'Land Cruiser', 'Matrix', 'MR2', 'Prius', 'RAV4', 'Sequoia', 'Sienna', 'Supra', 'Tacoma', 'Tundra', 'Venza', 'Yaris'],
    Volkswagen: ['Atlas', 'Beetle', 'CC', 'Golf', 'GTI', 'Jetta', 'Passat', 'R32', 'Tiguan', 'Touareg'],
    Volvo: ['S60', 'V60', 'XC40', 'XC60', 'XC90']
  };

  var submodels = {
    'Acura|ILX': ['A-Spec', 'Premium', 'Technology'],
    'Acura|Integra': ['A-Spec', 'GS', 'GS-R', 'LS', 'SE', 'Type R', 'Type S'],
    'Acura|MDX': ['A-Spec', 'Advance', 'Technology', 'Type S'],
    'Acura|NSX': ['Type S'],
    'Acura|RDX': ['A-Spec', 'Advance', 'Technology'],
    'Acura|RLX': ['Advance', 'Sport Hybrid', 'Technology'],
    'Acura|RSX': ['Type S'],
    'Acura|TL': ['SH-AWD', 'Type S'],
    'Acura|TLX': ['A-Spec', 'Advance', 'Technology', 'Type S'],
    'Acura|TSX': ['Special Edition', 'V6'],
    'Alfa Romeo|4C': ['Coupe', 'Spider'],
    'Alfa Romeo|Giulia': ['Quadrifoglio', 'Sprint', 'Ti', 'Veloce'],
    'Alfa Romeo|Stelvio': ['Quadrifoglio', 'Sprint', 'Ti', 'Veloce'],
    'Audi|A3': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|A4': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|A5': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|A6': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|A7': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|A8': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|Q3': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|Q5': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|Q7': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|Q8': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|R8': ['Performance', 'Spyder', 'V10'],
    'Audi|RS3': ['Premium', 'Premium Plus'],
    'Audi|RS5': ['Premium', 'Premium Plus'],
    'Audi|RS6': ['Avant'],
    'Audi|S3': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|S4': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|S5': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|S6': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|SQ5': ['Premium', 'Premium Plus', 'Prestige'],
    'Audi|TT': ['Premium', 'Premium Plus'],
    'BMW|1 Series': ['E82', 'E88', 'F20'],
    'BMW|2 Series': ['F22'],
    'BMW|3 Series': ['328i', '335i', 'E36', 'E46', 'E90', 'E92', 'E93', 'F30'],
    'BMW|4 Series': ['F32', 'F36'],
    'BMW|5 Series': ['E60', 'F10'],
    'BMW|6 Series': ['E63', 'E64'],
    'BMW|7 Series': ['E38', 'E65', 'F01', 'G11', 'G70'],
    'BMW|8 Series': ['E31', 'G15'],
    'BMW|M2': ['F87'],
    'BMW|M3': ['E36', 'E46', 'E90', 'E92', 'F80'],
    'BMW|M4': ['F82'],
    'BMW|M5': ['E60', 'F10'],
    'BMW|M6': ['E63'],
    'BMW|M8': ['F91', 'F92'],
    'BMW|X1': ['E84', 'F48', 'xDrive28i'],
    'BMW|X2': ['F39'],
    'BMW|X3': ['F25'],
    'BMW|X4': ['F26', 'G02'],
    'BMW|X5': ['E70', 'F15'],
    'BMW|X6': ['E71', 'F16'],
    'BMW|X7': ['G07'],
    'BMW|Z3': ['E36'],
    'BMW|Z4': ['E85', 'E89'],
    'BMW|Z8': ['E52'],
    'BMW|i3': ['REx'],
    'BMW|i4': ['M50', 'eDrive40'],
    'BMW|i8': ['Coupe', 'Roadster'],
    'Buick|Enclave': ['Avenir', 'Essence', 'Preferred'],
    'Buick|Encore': ['Essence', 'Preferred', 'Sport Touring'],
    'Buick|Envision': ['Avenir', 'Essence', 'Preferred'],
    'Buick|LaCrosse': ['CX', 'CXL', 'CXS'],
    'Buick|Regal': ['Essence', 'GS', 'TourX'],
    'Cadillac|ATS': ['Luxury', 'Performance', 'Premium', 'V'],
    'Cadillac|CT5': ['Luxury', 'Premium Luxury', 'Sport', 'V'],
    'Cadillac|CTS': ['Luxury', 'Performance', 'Premium', 'V'],
    'Cadillac|Escalade': ['ESV', 'Luxury', 'Premium Luxury', 'Sport', 'V'],
    'Cadillac|SRX': ['Luxury', 'Performance', 'Premium'],
    'Cadillac|XT4': ['Luxury', 'Premium Luxury', 'Sport'],
    'Cadillac|XT5': ['Luxury', 'Premium Luxury', 'Sport'],
    'Cadillac|XT6': ['Luxury', 'Premium Luxury', 'Sport'],
    'Chevrolet|Blazer': ['1LT', '2LT', '3LT', 'Premier', 'RS'],
    'Chevrolet|Camaro': ['1LE', 'LS', 'LT', 'SS', 'ZL1'],
    'Chevrolet|Colorado': ['LT', 'Trail Boss', 'WT', 'Z71', 'ZR2'],
    'Chevrolet|Corvette': ['E-Ray', 'Grand Sport', 'Stingray', 'Z06', 'ZR1'],
    'Chevrolet|Cruze': ['L', 'LS', 'LT', 'Premier'],
    'Chevrolet|Equinox': ['L', 'LS', 'LT', 'Premier', 'RS'],
    'Chevrolet|Impala': ['LS', 'LT', 'LTZ', 'Premier'],
    'Chevrolet|Malibu': ['L', 'LS', 'LT', 'Premier'],
    'Chevrolet|Silverado 1500': ['Custom', 'High Country', 'LT', 'LTZ', 'RST', 'Trail Boss', 'WT', 'ZR2'],
    'Chevrolet|Silverado 2500': ['Custom', 'High Country', 'LT', 'LTZ', 'WT'],
    'Chevrolet|Suburban': ['High Country', 'LS', 'LT', 'Premier', 'Z71'],
    'Chevrolet|Tahoe': ['High Country', 'LS', 'LT', 'Premier', 'RST', 'Z71'],
    'Chevrolet|Trailblazer': ['ACTIV', 'LS', 'LT', 'RS'],
    'Chevrolet|Traverse': ['High Country', 'LS', 'LT', 'Premier', 'RS'],
    'Chrysler|300': ['C', 'Limited', 'S', 'SRT', 'Touring'],
    'Chrysler|Pacifica': ['Limited', 'Pinnacle', 'Touring', 'Touring L'],
    'Dodge|Challenger': ['Demon', 'GT', 'Hellcat', 'R/T', 'SRT', 'SXT', 'Scat Pack'],
    'Dodge|Charger': ['Daytona', 'GT', 'Hellcat', 'R/T', 'SRT', 'SXT', 'Scat Pack'],
    'Dodge|Dart': ['GT', 'SE', 'SXT'],
    'Dodge|Durango': ['Citadel', 'GT', 'Hellcat', 'R/T', 'SRT', 'SXT'],
    'Dodge|Journey': ['Crossroad', 'GT', 'SE', 'SXT'],
    'Dodge|Viper': ['ACR', 'SRT'],
    'Ferrari|458': ['Italia', 'Speciale', 'Spider'],
    'Ferrari|488': ['GTB', 'Pista', 'Spider'],
    'Fiat|124 Spider': ['Abarth', 'Classica', 'Lusso'],
    'Fiat|500': ['500c', 'Abarth', 'Lounge', 'Pop'],
    'Ford|Bronco Sport': ['Badlands', 'Big Bend', 'Heritage', 'Outer Banks'],
    'Ford|Edge': ['SE', 'SEL', 'ST', 'Titanium'],
    'Ford|Escape': ['S', 'SE', 'SEL', 'ST-Line', 'Titanium'],
    'Ford|Expedition': ['King Ranch', 'Limited', 'Platinum', 'Timberline', 'XL', 'XLT'],
    'Ford|Explorer': ['King Ranch', 'Limited', 'Platinum', 'ST', 'Timberline', 'XLT'],
    'Ford|F-150': ['Lariat', 'XL', 'XLT'],
    'Ford|F-250': ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'XL', 'XLT'],
    'Ford|F-350': ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'XL', 'XLT'],
    'Ford|F-450': ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'XL', 'XLT'],
    'Ford|Fiesta': ['S', 'SE', 'ST'],
    'Ford|Flex': ['Limited', 'SE', 'SEL'],
    'Ford|Focus': ['RS', 'S', 'SE', 'SEL', 'ST'],
    'Ford|Fusion': ['S', 'SE', 'SEL', 'Sport', 'Titanium'],
    'Ford|Mach-E': ['GT', 'Premium', 'Rally', 'Select'],
    'Ford|Maverick': ['Lariat', 'Tremor', 'XL', 'XLT'],
    'Ford|Mustang': ['GT', 'Shelby'],
    'Ford|Ranger': ['Lariat', 'Raptor', 'XL', 'XLT'],
    'Ford|Super Duty': ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'XL', 'XLT'],
    'Ford|Transit': ['Cargo', 'XL', 'XLT'],
    'GMC|Acadia': ['AT4', 'Denali', 'SLE', 'SLT'],
    'GMC|Canyon': ['AT4', 'AT4X', 'Denali', 'Elevation'],
    'GMC|Sierra 1500': ['AT4', 'Denali', 'Denali Ultimate', 'Elevation', 'Pro', 'SLE', 'SLT'],
    'GMC|Sierra 2500': ['AT4', 'Denali', 'Pro', 'SLE', 'SLT'],
    'GMC|Terrain': ['AT4', 'Denali', 'SLE', 'SLT'],
    'GMC|Yukon': ['AT4', 'Denali', 'Denali Ultimate', 'SLE', 'SLT'],
    'Genesis|G70': ['2.0T', '3.3T', 'Sport'],
    'Genesis|G80': ['2.5T', '3.5T', 'Sport Prestige'],
    'Genesis|G90': ['3.5T', '5.0'],
    'Genesis|GV70': ['2.5T', '3.5T', 'Sport Prestige'],
    'Genesis|GV80': ['2.5T', '3.5T', 'Sport Prestige'],
    'Honda|Accord': ['EX', 'EX-L', 'Hybrid', 'LX', 'Sport', 'Touring'],
    'Honda|CR-V': ['EX', 'EX-L', 'Hybrid', 'LX', 'Sport', 'Touring'],
    'Honda|CR-Z': ['EX'],
    'Honda|Civic': ['DX', 'EX', 'EX-L', 'FK8', 'FL5', 'LX', 'Si', 'Sport', 'Sport Touring', 'Touring', 'Type R'],
    'Honda|Element': ['EX', 'LX', 'SC'],
    'Honda|Fit': ['EX', 'EX-L', 'LX', 'Sport'],
    'Honda|HR-V': ['EX', 'EX-L', 'LX', 'Sport'],
    'Honda|Insight': ['EX', 'LX', 'Touring'],
    'Honda|Odyssey': ['Elite', 'EX', 'EX-L', 'LX', 'Touring'],
    'Honda|Passport': ['Elite', 'EX-L', 'Sport', 'TrailSport'],
    'Honda|Pilot': ['Elite', 'EX', 'EX-L', 'LX', 'Touring', 'TrailSport'],
    'Honda|Prelude': ['Si', 'Type SH'],
    'Honda|Ridgeline': ['Black Edition', 'RTL', 'RTL-E', 'Sport', 'TrailSport'],
    'Honda|S2000': ['CR'],
    'Hummer|H2': ['Luxury', 'SUT'],
    'Hummer|H3': ['Alpha', 'X'],
    'Hyundai|Accent': ['Limited', 'SE', 'SEL'],
    'Hyundai|Elantra': ['Limited', 'N', 'N Line', 'SE', 'SEL'],
    'Hyundai|Genesis Coupe': ['2.0T', '3.8', 'R-Spec', 'Track'],
    'Hyundai|Kona': ['Limited', 'N', 'N Line', 'SE', 'SEL'],
    'Hyundai|Palisade': ['Calligraphy', 'Limited', 'SE', 'SEL', 'XRT'],
    'Hyundai|Santa Fe': ['Calligraphy', 'Limited', 'SE', 'SEL', 'XRT'],
    'Hyundai|Sonata': ['Limited', 'N Line', 'SE', 'SEL'],
    'Hyundai|Tucson': ['Limited', 'N Line', 'SE', 'SEL', 'XRT'],
    'Hyundai|Veloster': ['N', 'R-Spec', 'Turbo'],
    'Infiniti|FX35': ['Sport'],
    'Infiniti|G35': ['Sport', 'x'],
    'Infiniti|G37': ['IPL', 'Journey', 'Sport'],
    'Infiniti|Q50': ['Luxe', 'Pure', 'Red Sport 400', 'Sensory'],
    'Infiniti|Q60': ['Luxe', 'Pure', 'Red Sport 400'],
    'Infiniti|QX50': ['Autograph', 'Essential', 'Luxe', 'Pure', 'Sensory'],
    'Infiniti|QX60': ['Autograph', 'Luxe', 'Pure', 'Sensory'],
    'Infiniti|QX80': ['Autograph', 'Luxe', 'Sensory'],
    'Jaguar|F-Type': ['P300', 'P450', 'R'],
    'Jaguar|XE': ['R-Sport', 'S'],
    'Jaguar|XF': ['Portfolio', 'R-Sport', 'S'],
    'Jeep|Cherokee': ['Altitude', 'Latitude', 'Limited', 'Trailhawk'],
    'Jeep|Compass': ['Latitude', 'Limited', 'Sport', 'Trailhawk'],
    'Jeep|Gladiator': ['Mojave', 'Overland', 'Rubicon', 'Sport'],
    'Jeep|Grand Cherokee': ['Laredo', 'Limited', 'Overland', 'SRT', 'Summit', 'Trackhawk', 'Trailhawk'],
    'Jeep|Renegade': ['Latitude', 'Limited', 'Sport', 'Trailhawk'],
    'Jeep|Wagoneer': ['Carbide', 'Series II', 'Series III'],
    'Kia|Forte': ['FE', 'GT', 'GT-Line', 'LXS'],
    'Kia|K5': ['EX', 'GT', 'GT-Line', 'LXS'],
    'Kia|Optima': ['EX', 'LX', 'SX', 'SXL'],
    'Kia|Sorento': ['EX', 'LX', 'S', 'SX', 'X-Line'],
    'Kia|Soul': ['EX', 'GT-Line', 'LX', 'S'],
    'Kia|Sportage': ['EX', 'LX', 'SX', 'X-Line', 'X-Pro'],
    'Kia|Stinger': ['GT', 'GT-Line', 'GT1', 'GT2'],
    'Kia|Telluride': ['EX', 'LX', 'S', 'SX', 'X-Line', 'X-Pro'],
    'Land Rover|Defender': ['110', '130', '90', 'V8'],
    'Land Rover|Discovery': ['HSE', 'S', 'SE'],
    'Land Rover|Range Rover': ['Autobiography', 'HSE', 'SE', 'SV'],
    'Land Rover|Range Rover Evoque': ['Dynamic', 'S', 'SE'],
    'Land Rover|Range Rover Sport': ['Autobiography', 'Dynamic', 'HSE', 'SE', 'SVR'],
    'Land Rover|Range Rover Velar': ['R-Dynamic', 'S', 'SE'],
    'Lexus|CT': ['F Sport'],
    'Lexus|ES': ['F Sport', 'Luxury', 'Ultra Luxury'],
    'Lexus|GS': ['F Sport'],
    'Lexus|GX': ['Luxury', 'Overtrail', 'Premium'],
    'Lexus|IS': ['F Sport'],
    'Lexus|LC': ['500', '500h'],
    'Lexus|LS': ['F Sport'],
    'Lexus|LX': ['F Sport', 'Luxury', 'Premium', 'Ultra Luxury'],
    'Lexus|NX': ['F Sport', 'Luxury', 'Premium'],
    'Lexus|RC': ['F', 'F Sport'],
    'Lexus|RX': ['F Sport', 'Luxury', 'Premium'],
    'Lexus|UX': ['F Sport'],
    'Lincoln|Aviator': ['Black Label', 'Reserve'],
    'Lincoln|Corsair': ['Reserve'],
    'Lincoln|MKZ': ['Black Label', 'Premiere', 'Reserve'],
    'Lincoln|Nautilus': ['Black Label', 'Premiere', 'Reserve'],
    'Lincoln|Navigator': ['Black Label', 'Premiere', 'Reserve'],
    'Maserati|Ghibli': ['GT', 'Modena', 'Trofeo'],
    'Maserati|GranTurismo': ['MC', 'Sport', 'Trofeo'],
    'Maserati|Levante': ['GT', 'Modena', 'Trofeo'],
    'Mazda|CX-3': ['Grand Touring', 'Sport', 'Touring'],
    'Mazda|CX-30': ['Premium', 'Preferred', 'Select', 'Turbo'],
    'Mazda|CX-5': ['Carbon Edition', 'Grand Touring', 'Sport', 'Touring', 'Turbo'],
    'Mazda|CX-50': ['Meridian', 'Premium', 'Preferred', 'Select', 'Turbo'],
    'Mazda|CX-9': ['Grand Touring', 'Signature', 'Sport', 'Touring'],
    'Mazda|MX-5': ['Club', 'Grand Touring', 'Sport'],
    'Mazda|Mazda3': ['Premium', 'Preferred', 'Select', 'Sport', 'Turbo'],
    'Mazda|Mazda6': ['Grand Touring', 'Signature', 'Sport', 'Touring'],
    'Mazda|Miata': ['Club', 'Grand Touring', 'Sport'],
    'Mazda|RX-7': ['Turbo'],
    'Mazda|RX-8': ['Grand Touring', 'R3', 'Sport'],
    'Mercedes-Benz|A-Class': ['AMG', 'Sedan'],
    'Mercedes-Benz|C-Class': ['4MATIC', 'AMG', 'C300'],
    'Mercedes-Benz|CLA': ['AMG', 'CLA250'],
    'Mercedes-Benz|CLK': ['320', '350', '500', '55 AMG'],
    'Mercedes-Benz|CLS': ['450', '53 AMG', '63 AMG'],
    'Mercedes-Benz|E-Class': ['4MATIC', 'AMG', 'E350', 'E450'],
    'Mercedes-Benz|G-Class': ['AMG', 'G550'],
    'Mercedes-Benz|GL-Class': ['AMG', 'GL450', 'GL550'],
    'Mercedes-Benz|GLA': ['AMG', 'GLA250'],
    'Mercedes-Benz|GLC': ['AMG', 'GLC300'],
    'Mercedes-Benz|GLE': ['AMG', 'GLE350'],
    'Mercedes-Benz|GLS': ['AMG', 'GLS450'],
    'Mercedes-Benz|ML': ['AMG', 'ML350', 'ML550'],
    'Mercedes-Benz|S-Class': ['AMG', 'S500', 'S580'],
    'Mercedes-Benz|SL': ['AMG', 'SL500', 'SL550'],
    'Mini|Clubman': ['JCW', 'S'],
    'Mini|Cooper': ['JCW', 'S'],
    'Mini|Cooper S': ['JCW'],
    'Mini|Countryman': ['JCW', 'S'],
    'Mini|John Cooper Works': ['GP'],
    'Mitsubishi|Eclipse': ['GS', 'GT', 'Spyder'],
    'Mitsubishi|Evo': ['Final Edition', 'GSR', 'MR'],
    'Mitsubishi|Lancer': ['ES', 'Evolution', 'GT', 'Ralliart'],
    'Mitsubishi|Mirage': ['ES', 'LE', 'SE'],
    'Mitsubishi|Montero': ['Limited', 'XLS'],
    'Mitsubishi|Outlander': ['ES', 'GT', 'SE', 'SEL'],
    'Nissan|240SX': ['LE', 'SE'],
    'Nissan|300ZX': ['Turbo'],
    'Nissan|350Z': ['Enthusiast', 'Nismo', 'Touring', 'Track'],
    'Nissan|370Z': ['Nismo', 'Sport', 'Touring'],
    'Nissan|Altima': ['Platinum', 'S', 'SL', 'SR', 'SV'],
    'Nissan|Armada': ['Platinum', 'SL', 'SV'],
    'Nissan|Frontier': ['PRO-4X', 'PRO-X', 'S', 'SV'],
    'Nissan|GT-R': ['Nismo', 'Premium', 'Track'],
    'Nissan|Maxima': ['Platinum', 'S', 'SR', 'SV'],
    'Nissan|Murano': ['Platinum', 'S', 'SL', 'SV'],
    'Nissan|Pathfinder': ['Platinum', 'Rock Creek', 'S', 'SL', 'SV'],
    'Nissan|Rogue': ['Platinum', 'S', 'SL', 'SV'],
    'Nissan|Sentra': ['S', 'SR', 'SV'],
    'Nissan|Titan': ['PRO-4X', 'Platinum Reserve', 'S', 'SV'],
    'Nissan|Versa': ['S', 'SR', 'SV'],
    'Nissan|Xterra': ['Off-Road', 'PRO-4X', 'S', 'SE', 'X'],
    'Nissan|Z': ['Nismo', 'Performance', 'Sport'],
    'Pontiac|G8': ['GT', 'GXP'],
    'Pontiac|GTO': ['GTO'],
    'Pontiac|Solstice': ['GXP'],
    'Porsche|911': ['Carrera', 'Carrera S', 'GT3', 'Targa', 'Turbo', 'Turbo S'],
    'Porsche|Boxster': ['GTS', 'S'],
    'Porsche|Cayenne': ['GTS', 'S', 'Turbo'],
    'Porsche|Cayman': ['GT4', 'GTS', 'S'],
    'Porsche|Macan': ['GTS', 'S', 'Turbo'],
    'Porsche|Panamera': ['4S', 'GTS', 'Turbo'],
    'Porsche|Taycan': ['4S', 'GTS', 'Turbo'],
    'Ram|1500': ['Big Horn', 'Laramie', 'Limited', 'Longhorn', 'RHO', 'Rebel', 'TRX', 'Tradesman'],
    'Ram|2500': ['Big Horn', 'Laramie', 'Limited', 'Power Wagon', 'Tradesman'],
    'Ram|3500': ['Big Horn', 'Laramie', 'Limited', 'Tradesman'],
    'Scion|FR-S': ['Release Series'],
    'Scion|tC': ['Release Series'],
    'Scion|xB': ['Release Series'],
    'Subaru|Ascent': ['Limited', 'Onyx', 'Premium', 'Touring'],
    'Subaru|BRZ': ['Limited', 'Premium', 'tS'],
    'Subaru|Baja': ['Sport', 'Turbo'],
    'Subaru|Crosstrek': ['Limited', 'Premium', 'Sport', 'Wilderness'],
    'Subaru|Forester': ['Limited', 'Premium', 'Sport', 'Touring', 'Wilderness'],
    'Subaru|Impreza': ['Limited', 'Premium', 'STI', 'Sport'],
    'Subaru|Legacy': ['GT', 'Limited', 'Premium', 'Sport', 'Touring'],
    'Subaru|Outback': ['Limited', 'Onyx', 'Premium', 'Touring', 'Wilderness'],
    'Subaru|STI': ['Limited'],
    'Subaru|WRX': ['GT', 'Limited', 'Premium', 'STI', 'tS'],
    'Suzuki|Swift': ['Sport'],
    'Tesla|Model 3': ['Long Range', 'Performance', 'RWD'],
    'Tesla|Model S': ['Long Range', 'Plaid'],
    'Tesla|Model X': ['Long Range', 'Plaid'],
    'Tesla|Model Y': ['Long Range', 'Performance', 'RWD'],
    'Toyota|4Runner': ['Limited', 'SR5', 'Sport'],
    'Volkswagen|Atlas': ['Peak Edition', 'S', 'SE', 'SEL', 'SEL Premium'],
    'Volkswagen|Beetle': ['Final Edition', 'R-Line', 'S', 'SE'],
    'Volkswagen|CC': ['Executive', 'Lux', 'Sport', 'VR6'],
    'Volkswagen|GTI': ['Autobahn', 'S', 'SE'],
    'Volkswagen|Golf': ['R', 'S', 'SE', 'SportWagen'],
    'Volkswagen|Jetta': ['GLI', 'S', 'SE', 'SEL'],
    'Volkswagen|Passat': ['R-Line', 'S', 'SE', 'SEL'],
    'Volkswagen|R32': ['R32'],
    'Volkswagen|Tiguan': ['S', 'SE', 'SEL', 'SEL R-Line'],
    'Volkswagen|Touareg': ['Executive', 'TDI', 'V6'],
    'Volvo|S60': ['Inscription', 'Momentum', 'Polestar', 'R-Design'],
    'Volvo|V60': ['Cross Country', 'Inscription', 'Momentum', 'Polestar', 'R-Design'],
    'Volvo|XC40': ['Core', 'Plus', 'Recharge', 'Ultimate'],
    'Volvo|XC60': ['Core', 'Plus', 'Polestar', 'Ultimate'],
    'Volvo|XC90': ['Core', 'Excellence', 'Plus', 'Ultimate']
  };

  var submodelYears = {
    'Ford|Bronco': [
      { from: 2021, to: 2021, names: ['Badlands', 'Big Bend', 'Black Diamond', 'Outer Banks', 'Wildtrak'] },
      { from: 2022, to: 2022, names: ['Badlands', 'Big Bend', 'Black Diamond', 'Outer Banks', 'Raptor', 'Wildtrak'] },
      { from: 2023, to: 2027, names: ['Badlands', 'Big Bend', 'Black Diamond', 'Heritage', 'Outer Banks', 'Raptor', 'Wildtrak'] }
    ],
    'Ford|F-150': [
      { from: 1997, to: 2000, names: ['Lariat', 'XL', 'XLT'] },
      { from: 2001, to: 2009, names: ['King Ranch', 'Lariat', 'XL', 'XLT'] },
      { from: 2010, to: 2012, names: ['King Ranch', 'Lariat', 'Platinum', 'Raptor', 'XL', 'XLT'] },
      { from: 2013, to: 2020, names: ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'Raptor', 'XL', 'XLT'] },
      { from: 2021, to: 2022, names: ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'Raptor', 'Tremor', 'XL', 'XLT'] },
      { from: 2023, to: 2027, names: ['King Ranch', 'Lariat', 'Limited', 'Platinum', 'Raptor', 'Raptor R', 'Tremor', 'XL', 'XLT'] }
    ],
    'Ford|Mustang': [
      { from: 1965, to: 2014, names: ['GT', 'GT500', 'Mach 1', 'Shelby'] },
      { from: 2015, to: 2020, names: ['EcoBoost', 'GT', 'GT500', 'Shelby'] },
      { from: 2021, to: 2023, names: ['EcoBoost', 'GT', 'GT500', 'Mach 1', 'Shelby'] },
      { from: 2024, to: 2027, names: ['Dark Horse', 'EcoBoost', 'GT', 'GT500', 'Shelby'] }
    ],
    'Jeep|Wrangler': [
      { from: 1987, to: 2002, names: ['Sahara', 'Sport'] },
      { from: 2003, to: 2020, names: ['Rubicon', 'Sahara', 'Sport', 'Willys'] },
      { from: 2021, to: 2027, names: ['Rubicon', 'Rubicon 392', 'Sahara', 'Sport', 'Willys'] }
    ],
    'Toyota|4Runner': [
      { from: 2010, to: 2013, names: ['Limited', 'SR5', 'Trail'] },
      { from: 2014, to: 2014, names: ['Limited', 'SR5', 'SR5 Premium', 'Trail', 'Trail Premium'] },
      { from: 2015, to: 2016, names: ['Limited', 'SR5', 'SR5 Premium', 'Trail', 'Trail Premium', 'TRD Pro'] },
      { from: 2017, to: 2021, names: ['Limited', 'SR5', 'SR5 Premium', 'TRD Off-Road', 'TRD Off-Road Premium', 'TRD Pro'] },
      { from: 2022, to: 2024, names: ['Limited', 'SR5', 'SR5 Premium', 'TRD Off-Road', 'TRD Off-Road Premium', 'TRD Pro', 'TRD Sport'] },
      { from: 2025, to: 2027, names: ['Limited', 'Platinum', 'SR5', 'TRD Off-Road', 'TRD Off-Road Premium', 'TRD Pro', 'TRD Sport', 'TRD Sport Premium', 'Trailhunter'] }
    ],
    'Toyota|86': [
      { from: 2017, to: 2020, names: ['GT', 'Hakone', 'TRD'] }
    ],
    'Toyota|Avalon': [
      { from: 1995, to: 2004, names: ['XL', 'XLS'] },
      { from: 2005, to: 2012, names: ['Limited', 'Touring', 'XL', 'XLS'] },
      { from: 2013, to: 2018, names: ['Limited', 'Touring', 'XLE', 'XLE Premium'] },
      { from: 2019, to: 2022, names: ['Limited', 'Touring', 'TRD', 'XLE', 'XSE'] }
    ],
    'Toyota|C-HR': [
      { from: 2018, to: 2019, names: ['Limited', 'XLE'] },
      { from: 2020, to: 2022, names: ['Limited', 'Nightshade', 'XLE'] }
    ],
    'Toyota|Camry': [
      { from: 1992, to: 1996, names: ['DX', 'LE', 'XLE'] },
      { from: 1997, to: 2001, names: ['CE', 'LE', 'XLE'] },
      { from: 2002, to: 2006, names: ['LE', 'SE', 'XLE'] },
      { from: 2007, to: 2011, names: ['CE', 'LE', 'SE', 'XLE'] },
      { from: 2012, to: 2014, names: ['L', 'LE', 'SE', 'XLE'] },
      { from: 2015, to: 2017, names: ['LE', 'SE', 'XLE', 'XSE'] },
      { from: 2018, to: 2019, names: ['L', 'LE', 'SE', 'XLE', 'XSE'] },
      { from: 2020, to: 2024, names: ['L', 'LE', 'SE', 'TRD', 'XLE', 'XSE'] },
      { from: 2025, to: 2025, names: ['LE', 'SE', 'XLE', 'XSE'] },
      { from: 2026, to: 2027, names: ['LE', 'Nightshade', 'SE', 'XLE', 'XSE'] }
    ],
    'Toyota|Celica': [
      { from: 1986, to: 1993, names: ['All-Trac', 'GT', 'GTS', 'ST'] },
      { from: 1994, to: 1999, names: ['GT', 'ST'] },
      { from: 2000, to: 2005, names: ['GT', 'GT-S'] }
    ],
    'Toyota|Corolla': [
      { from: 1993, to: 2008, names: ['CE', 'LE', 'S'] },
      { from: 2009, to: 2013, names: ['LE', 'S', 'XLE', 'XRS'] },
      { from: 2014, to: 2016, names: ['L', 'LE', 'S'] },
      { from: 2017, to: 2022, names: ['L', 'LE', 'SE', 'XLE', 'XSE'] },
      { from: 2023, to: 2027, names: ['FX', 'LE', 'SE', 'XSE'] }
    ],
    'Toyota|FJ Cruiser': [
      { from: 2007, to: 2014, names: ['Trail Teams'] }
    ],
    'Toyota|GR Corolla': [
      { from: 2023, to: 2023, names: ['Circuit', 'Core'] },
      { from: 2024, to: 2027, names: ['Circuit', 'Core', 'Premium'] }
    ],
    'Toyota|GR86': [
      { from: 2022, to: 2027, names: ['Premium'] }
    ],
    'Toyota|Highlander': [
      { from: 2001, to: 2007, names: ['Limited'] },
      { from: 2008, to: 2013, names: ['Limited', 'Sport'] },
      { from: 2014, to: 2016, names: ['LE', 'Limited', 'XLE'] },
      { from: 2017, to: 2019, names: ['LE', 'Limited', 'SE', 'XLE'] },
      { from: 2020, to: 2025, names: ['LE', 'Limited', 'Platinum', 'XLE', 'XSE'] },
      { from: 2026, to: 2027, names: ['Limited', 'Platinum', 'XLE', 'XSE'] }
    ],
    'Toyota|Land Cruiser': [
      { from: 2024, to: 2024, names: ['1958', 'First Edition'] },
      { from: 2025, to: 2027, names: ['1958'] }
    ],
    'Toyota|MR2': [
      { from: 1985, to: 1989, names: ['Supercharged'] },
      { from: 1991, to: 1995, names: ['Turbo'] },
      { from: 2000, to: 2005, names: ['Spyder'] }
    ],
    'Toyota|Matrix': [
      { from: 2003, to: 2013, names: ['S', 'XR', 'XRS'] }
    ],
    'Toyota|Prius': [
      { from: 2010, to: 2015, names: ['Five', 'Four', 'Three', 'Two'] },
      { from: 2016, to: 2022, names: ['L Eco', 'LE', 'Limited', 'XLE'] },
      { from: 2023, to: 2027, names: ['LE', 'Limited', 'Nightshade', 'XLE'] }
    ],
    'Toyota|RAV4': [
      { from: 2006, to: 2012, names: ['Limited', 'Sport'] },
      { from: 2013, to: 2015, names: ['LE', 'Limited', 'XLE'] },
      { from: 2016, to: 2018, names: ['Hybrid', 'LE', 'Limited', 'SE', 'XLE'] },
      { from: 2019, to: 2022, names: ['Adventure', 'Hybrid', 'LE', 'Limited', 'SE', 'TRD Off-Road', 'XLE', 'XLE Premium', 'XSE'] },
      { from: 2023, to: 2025, names: ['Adventure', 'Hybrid', 'LE', 'Limited', 'SE', 'TRD Off-Road', 'Woodland', 'XLE', 'XLE Premium', 'XSE'] },
      { from: 2026, to: 2027, names: ['GR SPORT', 'LE', 'Limited', 'SE', 'Woodland', 'XLE Premium', 'XSE'] }
    ],
    'Toyota|Sequoia': [
      { from: 2001, to: 2007, names: ['Limited', 'SR5'] },
      { from: 2008, to: 2019, names: ['Limited', 'Platinum', 'SR5'] },
      { from: 2020, to: 2022, names: ['Limited', 'Platinum', 'SR5', 'TRD Pro'] },
      { from: 2023, to: 2027, names: ['1794 Edition', 'Capstone', 'Limited', 'Platinum', 'SR5', 'TRD Pro'] }
    ],
    'Toyota|Sienna': [
      { from: 1998, to: 2003, names: ['CE', 'LE', 'XLE'] },
      { from: 2004, to: 2010, names: ['CE', 'LE', 'Limited', 'XLE', 'XLE Limited'] },
      { from: 2011, to: 2014, names: ['LE', 'Limited', 'SE', 'XLE'] },
      { from: 2015, to: 2020, names: ['L', 'LE', 'Limited', 'Limited Premium', 'SE', 'XLE', 'XLE Premium'] },
      { from: 2021, to: 2021, names: ['LE', 'Limited', 'Platinum', 'XLE', 'XSE'] },
      { from: 2022, to: 2027, names: ['LE', 'Limited', 'Platinum', 'Woodland', 'XLE', 'XSE'] }
    ],
    'Toyota|Supra': [
      { from: 1993, to: 1998, names: ['Turbo'] },
      { from: 2020, to: 2027, names: ['2.0', '3.0', '3.0 Premium'] }
    ],
    'Toyota|Tacoma': [
      { from: 1995, to: 2004, names: ['DLX', 'Limited', 'PreRunner', 'SR5', 'TRD'] },
      { from: 2005, to: 2013, names: ['PreRunner', 'SR5', 'TRD Off-Road', 'TRD Sport', 'X-Runner'] },
      { from: 2014, to: 2015, names: ['PreRunner', 'SR5', 'TRD Off-Road', 'TRD Sport'] },
      { from: 2016, to: 2016, names: ['Limited', 'SR', 'SR5', 'TRD Off-Road', 'TRD Sport'] },
      { from: 2017, to: 2023, names: ['Limited', 'SR', 'SR5', 'TRD Off-Road', 'TRD Pro', 'TRD Sport'] },
      { from: 2024, to: 2027, names: ['Limited', 'SR', 'SR5', 'TRD Off-Road', 'TRD PreRunner', 'TRD Pro', 'TRD Sport', 'Trailhunter'] }
    ],
    'Toyota|Tundra': [
      { from: 2000, to: 2006, names: ['Limited', 'SR5'] },
      { from: 2007, to: 2013, names: ['Limited', 'SR5'] },
      { from: 2014, to: 2014, names: ['1794 Edition', 'Limited', 'Platinum', 'SR', 'SR5'] },
      { from: 2015, to: 2021, names: ['1794 Edition', 'Limited', 'Platinum', 'SR', 'SR5', 'TRD Pro'] },
      { from: 2022, to: 2027, names: ['1794 Edition', 'Capstone', 'Limited', 'Platinum', 'SR', 'SR5', 'TRD Pro'] }
    ],
    'Toyota|Venza': [
      { from: 2009, to: 2015, names: ['LE', 'Limited', 'XLE'] },
      { from: 2021, to: 2024, names: ['LE', 'Limited', 'XLE'] }
    ],
    'Toyota|Yaris': [
      { from: 2007, to: 2020, names: ['L', 'LE', 'S', 'SE'] }
    ]
  };



  var aliases = {
    Chevrolet: '(Chevrolet OR Chevy)',
    'Mercedes-Benz': '(Mercedes-Benz OR Mercedes)',
    Volkswagen: '(Volkswagen OR VW)'
  };

  var root = document.querySelector('[data-vehicle-finder]');
  if (!root) return;

  var form = root.querySelector('form');
  var year = root.querySelector('[data-vehicle-year]');
  var make = root.querySelector('[data-vehicle-make]');
  var model = root.querySelector('[data-vehicle-model]');
  var submodel = root.querySelector('[data-vehicle-submodel]');
  var modelList = root.querySelector('[data-vehicle-models]');
  var submodelList = root.querySelector('[data-vehicle-submodels]');
  var status = root.querySelector('[data-vehicle-status]');
  var announceFrame = 0;

  function announce(text) {
    if (!status) return;
    cancelAnimationFrame(announceFrame);
    status.textContent = '';
    announceFrame = requestAnimationFrame(function () {
      status.textContent = text;
    });
  }

  function fillModels() {
    if (!modelList) return;
    var list = models[make.value] || [];
    modelList.innerHTML = '';
    list.forEach(function (name) {
      var option = document.createElement('option');
      option.value = name;
      modelList.appendChild(option);
    });
  }

  function submodelsForModel() {
    var makeValue = make.value.trim();
    var modelValue = model.value.trim().toLowerCase();
    var names = models[makeValue] || [];
    var canonical = '';
    names.forEach(function (name) {
      if (name.toLowerCase() === modelValue) canonical = name;
    });
    if (!canonical) return [];
    var key = makeValue + '|' + canonical;
    var yearValue = parseInt(year && year.value, 10);
    var ranges = submodelYears[key];
    if (ranges && yearValue) {
      for (var i = 0; i < ranges.length; i++) {
        if (yearValue >= ranges[i].from && yearValue <= ranges[i].to) return ranges[i].names;
      }
    }
    return submodels[key] || [];
  }

  function fillSubmodels(clearInvalid) {
    if (!submodelList) return;
    var list = submodelsForModel();
    submodelList.innerHTML = '';
    list.forEach(function (name) {
      var option = document.createElement('option');
      option.value = name;
      submodelList.appendChild(option);
    });
    if (clearInvalid && submodel && submodel.value && list.indexOf(submodel.value) === -1) {
      submodel.value = '';
    }
  }

  if (make) {
    make.addEventListener('change', function () {
      fillModels();
      fillSubmodels(true);
    });
    fillModels();
  }

  if (model) {
    model.addEventListener('input', function () {
      fillSubmodels(false);
    });
    model.addEventListener('change', function () {
      fillSubmodels(true);
    });
    fillSubmodels(false);
  }

  if (year) {
    year.addEventListener('change', function () {
      fillSubmodels(true);
    });
  }

  function heading() {
    var params = new URLSearchParams(window.location.search);
    var vehicle = params.get('vehicle');
    var title = document.querySelector('.template-search__header h1');
    if (!vehicle || !title) return;
    title.textContent = root.getAttribute('data-results-prefix') + ' ' + vehicle;
  }

  heading();

  if (!form) return;

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    var yearValue = year.value.trim();
    var makeValue = make.value.trim();
    var modelValue = model.value.trim();
    var subValue = submodel.value.trim();
    year.removeAttribute('aria-invalid');
    make.removeAttribute('aria-invalid');
    if (!yearValue || !makeValue) {
      if (!yearValue) year.setAttribute('aria-invalid', 'true');
      if (!makeValue) make.setAttribute('aria-invalid', 'true');
      announce(root.getAttribute('data-error'));
      (yearValue ? make : year).focus();
      return;
    }
    var labelParts = [yearValue, makeValue, modelValue, subValue].filter(Boolean);
    var queryParts = [yearValue, aliases[makeValue] || makeValue, modelValue, subValue].filter(Boolean);
    var params = new URLSearchParams();
    params.set('type', 'product');
    params.set('q', queryParts.join(' '));
    params.set('options[prefix]', 'last');
    params.set('vehicle', labelParts.join(' '));
    window.location.assign(root.getAttribute('data-search-url') + '?' + params.toString());
  });
})();
