(function () {
  var models = {
    Acura: ['ILX', 'Integra', 'MDX', 'NSX', 'RDX', 'RLX', 'RSX', 'TL', 'TLX', 'TSX'],
    'Alfa Romeo': ['4C', 'Giulia', 'Stelvio'],
    Audi: ['A3', 'A4', 'A5', 'A6', 'Q5', 'Q7', 'R8', 'RS3', 'S3', 'S4', 'TT'],
    BMW: ['1 Series', '2 Series', '3 Series', '4 Series', '5 Series', 'M2', 'M3', 'M4', 'X3', 'X5', 'Z3', 'Z4'],
    Cadillac: ['ATS', 'CT5', 'CTS', 'Escalade', 'XT5'],
    Chevrolet: ['Camaro', 'Colorado', 'Corvette', 'Silverado 1500', 'Silverado 2500', 'Suburban', 'Tahoe'],
    Chrysler: ['300', 'Pacifica'],
    Dodge: ['Challenger', 'Charger', 'Durango'],
    Ferrari: ['458', '488'],
    Fiat: ['124 Spider', '500'],
    Ford: ['Bronco', 'Bronco Sport', 'Edge', 'Escape', 'Expedition', 'Explorer', 'F-150', 'F-250', 'F-350', 'F-450', 'Focus', 'Fusion', 'Maverick', 'Mustang', 'Ranger'],
    Genesis: ['G70', 'G80', 'GV80'],
    GMC: ['Canyon', 'Sierra 1500', 'Sierra 2500', 'Yukon'],
    Honda: ['Accord', 'Civic', 'CR-V', 'CR-Z', 'Element', 'Fit', 'Insight', 'Odyssey', 'Passport', 'Pilot', 'Prelude', 'Ridgeline', 'S2000'],
    Hummer: ['H2', 'H3'],
    Hyundai: ['Elantra', 'Genesis Coupe', 'Sonata', 'Tucson', 'Veloster'],
    Infiniti: ['G35', 'G37', 'Q50', 'Q60', 'QX80'],
    Jaguar: ['F-Type', 'XE', 'XF'],
    Jeep: ['Cherokee', 'Gladiator', 'Grand Cherokee', 'Wrangler'],
    Kia: ['Forte', 'K5', 'Stinger', 'Telluride'],
    'Land Rover': ['Defender', 'Discovery', 'Range Rover', 'Range Rover Sport'],
    Lexus: ['ES', 'GS', 'GX', 'IS', 'LC', 'LS', 'LX', 'NX', 'RC', 'RX'],
    Lincoln: ['Aviator', 'Navigator'],
    Maserati: ['Ghibli', 'GranTurismo', 'Levante'],
    Mazda: ['CX-30', 'CX-5', 'CX-50', 'Mazda3', 'Mazda6', 'Miata', 'MX-5', 'RX-7', 'RX-8'],
    'Mercedes-Benz': ['C-Class', 'CLA', 'E-Class', 'G-Class', 'GLC', 'SL'],
    Mini: ['Clubman', 'Cooper', 'Cooper S', 'Countryman', 'John Cooper Works'],
    Mitsubishi: ['Eclipse', 'Evo', 'Lancer', 'Outlander'],
    Nissan: ['240SX', '350Z', '370Z', 'Altima', 'Frontier', 'GT-R', 'Maxima', 'Pathfinder', 'Sentra', 'Titan', 'Z'],
    Pontiac: ['G8', 'GTO', 'Solstice'],
    Porsche: ['911', 'Boxster', 'Cayenne', 'Cayman', 'Macan', 'Panamera'],
    Ram: ['1500', '2500', '3500'],
    Scion: ['FR-S', 'tC', 'xB'],
    Subaru: ['BRZ', 'Crosstrek', 'Forester', 'Impreza', 'Legacy', 'Outback', 'STI', 'WRX'],
    Suzuki: ['Swift'],
    Tesla: ['Model 3', 'Model S', 'Model X', 'Model Y'],
    Toyota: ['4Runner', '86', 'Camry', 'Celica', 'Corolla', 'FJ Cruiser', 'GR Corolla', 'GR86', 'Highlander', 'Land Cruiser', 'MR2', 'Prius', 'RAV4', 'Sequoia', 'Supra', 'Tacoma', 'Tundra'],
    Volkswagen: ['Golf', 'GTI', 'Jetta', 'Passat', 'R32', 'Tiguan'],
    Volvo: ['S60', 'V60', 'XC40', 'XC60', 'XC90']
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

  if (make) {
    make.addEventListener('change', fillModels);
    fillModels();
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
