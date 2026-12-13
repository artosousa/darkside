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
    'Acura|Integra': ['GS-R', 'Type R', 'Type S'],
    'Acura|MDX': ['Type S'],
    'Acura|RSX': ['Type S'],
    'Acura|TL': ['Type S'],
    'Acura|TLX': ['Type S'],
    'BMW|1 Series': ['E82', 'E88', 'F20'],
    'BMW|2 Series': ['F22'],
    'BMW|3 Series': ['328i', '335i', 'E36', 'E46', 'E90', 'E92', 'E93', 'F30'],
    'BMW|4 Series': ['F32', 'F36'],
    'BMW|5 Series': ['E60', 'F10'],
    'BMW|6 Series': ['E63', 'E64'],
    'BMW|M2': ['F87'],
    'BMW|M3': ['E36', 'E46', 'E90', 'E92', 'F80'],
    'BMW|M4': ['F82'],
    'BMW|M5': ['E60', 'F10'],
    'BMW|M6': ['E63'],
    'BMW|X1': ['E84', 'F48', 'xDrive28i'],
    'BMW|X3': ['F25'],
    'BMW|X5': ['E70', 'F15'],
    'BMW|X6': ['E71', 'F16'],
    'BMW|Z4': ['E85', 'E89'],
    'Dodge|Challenger': ['Demon', 'Hellcat', 'Scat Pack', 'SRT'],
    'Dodge|Charger': ['Hellcat', 'Scat Pack', 'SRT'],
    'Dodge|Durango': ['SRT'],
    'Dodge|Viper': ['SRT'],
    'Ford|F-150': ['Raptor'],
    'Ford|Fiesta': ['ST'],
    'Ford|Focus': ['RS', 'ST'],
    'Ford|Mustang': ['GT', 'GT500', 'Shelby'],
    'Honda|Civic': ['DX', 'EX', 'FK8', 'FL5', 'LX', 'Si', 'Sport', 'Type R'],
    'Jeep|Grand Cherokee': ['SRT', 'Trackhawk'],
    'Lexus|GS': ['F Sport'],
    'Lexus|IS': ['F Sport'],
    'Lexus|NX': ['F Sport'],
    'Lexus|RC': ['F Sport'],
    'Subaru|Impreza': ['STI'],
    'Subaru|WRX': ['STI'],
    'Toyota|4Runner': ['Limited', 'SR5', 'Sport'],
    'Toyota|Camry': ['TRD'],
    'Toyota|RAV4': ['Hybrid', 'TRD'],
    'Toyota|Sequoia': ['TRD Pro'],
    'Toyota|Tacoma': ['TRD', 'TRD Off Road', 'TRD Pro', 'TRD Sport'],
    'Toyota|Tundra': ['Limited', 'SR5', 'TRD', 'TRD Pro']
  };

  var submodelYears = {
    'Toyota|4Runner': [
      { from: 2010, to: 2013, names: ['Limited', 'SR5', 'Trail'] },
      { from: 2014, to: 2014, names: ['Limited', 'SR5', 'SR5 Premium', 'Trail', 'Trail Premium'] },
      { from: 2015, to: 2016, names: ['Limited', 'SR5', 'SR5 Premium', 'Trail', 'Trail Premium', 'TRD Pro'] },
      { from: 2017, to: 2021, names: ['Limited', 'SR5', 'SR5 Premium', 'TRD Off-Road', 'TRD Off-Road Premium', 'TRD Pro'] },
      { from: 2022, to: 2024, names: ['Limited', 'SR5', 'SR5 Premium', 'TRD Off-Road', 'TRD Off-Road Premium', 'TRD Pro', 'TRD Sport'] },
      { from: 2025, to: 2027, names: ['Limited', 'Platinum', 'SR5', 'TRD Off-Road', 'TRD Off-Road Premium', 'TRD Pro', 'TRD Sport', 'TRD Sport Premium', 'Trailhunter'] }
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
