// Modulo "tzclock" de lo que antes era assets/js/app.js (lineas 6755-7240), partido en dic-2026
// para que cada pagina cargue solo lo que usa. Se carga con <script src> en orden (ver
// index.html): todos comparten el mismo ambito global, igual que cuando eran un solo archivo.
/* ========= RELOJ DE ZONA HORARIA ========= */
const tzClockModal = document.getElementById('tzClockModal');
const tzClockPanel = tzClockModal.querySelector('.modal-panel');
const openTzClockCard = document.getElementById('openTzClockCard');
const sbTzClockItem = document.querySelector('.sb-item[data-tool="tzclock"]');
const closeTzClock = document.getElementById('closeTzClock');
let tzClockInterval = null;

function openTzClockModal(){
  openModalGeneric(tzClockModal, tzClockPanel, closeTzClock);
  updateTzClock();
  if(tzClockInterval) clearInterval(tzClockInterval);
  tzClockInterval = setInterval(updateTzClock, 1000);
}
function closeTzClockModal(){
  closeModalGeneric(tzClockModal);
  if(tzClockInterval){ clearInterval(tzClockInterval); tzClockInterval = null; }
}
openTzClockCard.addEventListener('click', openTzClockModal);
sbTzClockItem.addEventListener('click', openTzClockModal);
closeTzClock.addEventListener('click', closeTzClockModal);
tzClockModal.addEventListener('click', (e) => { if(e.target === tzClockModal) closeTzClockModal(); });

// sin emojis de bandera: en varios sistemas (sobre todo Windows) no tienen el glifo instalado
// y en vez de la banderita se ven las dos letras del código de país sueltas — mejor texto limpio.
const TZ_CITIES = [
  // España (varias ciudades)
  { name: 'Madrid', country: 'España', tz: 'Europe/Madrid' },
  { name: 'Barcelona', country: 'España', tz: 'Europe/Madrid' },
  { name: 'Valencia', country: 'España', tz: 'Europe/Madrid' },
  { name: 'Sevilla', country: 'España', tz: 'Europe/Madrid' },
  { name: 'Bilbao', country: 'España', tz: 'Europe/Madrid' },
  { name: 'Málaga', country: 'España', tz: 'Europe/Madrid' },
  { name: 'Islas Canarias', country: 'España', tz: 'Atlantic/Canary' },
  // Norteamérica
  { name: 'Ciudad de México', country: 'México', tz: 'America/Mexico_City' },
  { name: 'Guadalajara', country: 'México', tz: 'America/Mexico_City' },
  { name: 'Monterrey', country: 'México', tz: 'America/Monterrey' },
  { name: 'Tijuana', country: 'México', tz: 'America/Tijuana' },
  { name: 'Cancún', country: 'México', tz: 'America/Cancun' },
  { name: 'Nueva York', country: 'Estados Unidos', tz: 'America/New_York' },
  { name: 'Miami', country: 'Estados Unidos', tz: 'America/New_York' },
  { name: 'Washington D.C.', country: 'Estados Unidos', tz: 'America/New_York' },
  { name: 'Boston', country: 'Estados Unidos', tz: 'America/New_York' },
  { name: 'Chicago', country: 'Estados Unidos', tz: 'America/Chicago' },
  { name: 'Houston', country: 'Estados Unidos', tz: 'America/Chicago' },
  { name: 'Dallas', country: 'Estados Unidos', tz: 'America/Chicago' },
  { name: 'Denver', country: 'Estados Unidos', tz: 'America/Denver' },
  { name: 'Phoenix', country: 'Estados Unidos', tz: 'America/Phoenix' },
  { name: 'Los Ángeles', country: 'Estados Unidos', tz: 'America/Los_Angeles' },
  { name: 'San Francisco', country: 'Estados Unidos', tz: 'America/Los_Angeles' },
  { name: 'Las Vegas', country: 'Estados Unidos', tz: 'America/Los_Angeles' },
  { name: 'Seattle', country: 'Estados Unidos', tz: 'America/Los_Angeles' },
  { name: 'Honolulu', country: 'Estados Unidos', tz: 'Pacific/Honolulu' },
  { name: 'Anchorage', country: 'Estados Unidos', tz: 'America/Anchorage' },
  { name: 'Toronto', country: 'Canadá', tz: 'America/Toronto' },
  { name: 'Vancouver', country: 'Canadá', tz: 'America/Vancouver' },
  { name: 'Montreal', country: 'Canadá', tz: 'America/Toronto' },
  { name: 'Ottawa', country: 'Canadá', tz: 'America/Toronto' },
  { name: 'Calgary', country: 'Canadá', tz: 'America/Edmonton' },
  { name: 'Nuuk', country: 'Groenlandia', tz: 'America/Godthab' },
  // Centroamérica y Caribe
  { name: 'San José', country: 'Costa Rica', tz: 'America/Costa_Rica' },
  { name: 'Panamá', country: 'Panamá', tz: 'America/Panama' },
  { name: 'San Salvador', country: 'El Salvador', tz: 'America/El_Salvador' },
  { name: 'Ciudad de Guatemala', country: 'Guatemala', tz: 'America/Guatemala' },
  { name: 'Tegucigalpa', country: 'Honduras', tz: 'America/Tegucigalpa' },
  { name: 'Managua', country: 'Nicaragua', tz: 'America/Managua' },
  { name: 'Belmopán', country: 'Belice', tz: 'America/Belize' },
  { name: 'Santo Domingo', country: 'Rep. Dominicana', tz: 'America/Santo_Domingo' },
  { name: 'San Juan', country: 'Puerto Rico', tz: 'America/Puerto_Rico' },
  { name: 'La Habana', country: 'Cuba', tz: 'America/Havana' },
  { name: 'Kingston', country: 'Jamaica', tz: 'America/Jamaica' },
  { name: 'Puerto Príncipe', country: 'Haití', tz: 'America/Port-au-Prince' },
  { name: 'Nasáu', country: 'Bahamas', tz: 'America/Nassau' },
  { name: 'Puerto España', country: 'Trinidad y Tobago', tz: 'America/Port_of_Spain' },
  { name: 'Bridgetown', country: 'Barbados', tz: 'America/Barbados' },
  { name: 'Willemstad', country: 'Curazao', tz: 'America/Curacao' },
  // Sudamérica
  { name: 'Bogotá', country: 'Colombia', tz: 'America/Bogota' },
  { name: 'Medellín', country: 'Colombia', tz: 'America/Bogota' },
  { name: 'Cali', country: 'Colombia', tz: 'America/Bogota' },
  { name: 'Barranquilla', country: 'Colombia', tz: 'America/Bogota' },
  { name: 'Cartagena', country: 'Colombia', tz: 'America/Bogota' },
  { name: 'Caracas', country: 'Venezuela', tz: 'America/Caracas' },
  { name: 'Maracaibo', country: 'Venezuela', tz: 'America/Caracas' },
  { name: 'Georgetown', country: 'Guyana', tz: 'America/Guyana' },
  { name: 'Paramaribo', country: 'Surinam', tz: 'America/Paramaribo' },
  { name: 'Quito', country: 'Ecuador', tz: 'America/Guayaquil' },
  { name: 'Guayaquil', country: 'Ecuador', tz: 'America/Guayaquil' },
  { name: 'Islas Galápagos', country: 'Ecuador', tz: 'Pacific/Galapagos' },
  { name: 'Lima', country: 'Perú', tz: 'America/Lima' },
  { name: 'Arequipa', country: 'Perú', tz: 'America/Lima' },
  { name: 'Cusco', country: 'Perú', tz: 'America/Lima' },
  { name: 'La Paz', country: 'Bolivia', tz: 'America/La_Paz' },
  { name: 'Santa Cruz de la Sierra', country: 'Bolivia', tz: 'America/La_Paz' },
  { name: 'Brasilia', country: 'Brasil', tz: 'America/Sao_Paulo' },
  { name: 'São Paulo', country: 'Brasil', tz: 'America/Sao_Paulo' },
  { name: 'Río de Janeiro', country: 'Brasil', tz: 'America/Sao_Paulo' },
  { name: 'Manaos', country: 'Brasil', tz: 'America/Manaus' },
  { name: 'Salvador de Bahía', country: 'Brasil', tz: 'America/Bahia' },
  { name: 'Asunción', country: 'Paraguay', tz: 'America/Asuncion' },
  { name: 'Ciudad del Este', country: 'Paraguay', tz: 'America/Asuncion' },
  { name: 'Santiago', country: 'Chile', tz: 'America/Santiago' },
  { name: 'Valparaíso', country: 'Chile', tz: 'America/Santiago' },
  { name: 'Isla de Pascua', country: 'Chile', tz: 'Pacific/Easter' },
  { name: 'Buenos Aires', country: 'Argentina', tz: 'America/Argentina/Buenos_Aires' },
  { name: 'Córdoba', country: 'Argentina', tz: 'America/Argentina/Cordoba' },
  { name: 'Rosario', country: 'Argentina', tz: 'America/Argentina/Buenos_Aires' },
  { name: 'Mendoza', country: 'Argentina', tz: 'America/Argentina/Mendoza' },
  { name: 'Montevideo', country: 'Uruguay', tz: 'America/Montevideo' },
  // Reino Unido, Irlanda y Europa Occidental
  { name: 'Londres', country: 'Reino Unido', tz: 'Europe/London' },
  { name: 'Mánchester', country: 'Reino Unido', tz: 'Europe/London' },
  { name: 'Edimburgo', country: 'Reino Unido', tz: 'Europe/London' },
  { name: 'Dublín', country: 'Irlanda', tz: 'Europe/Dublin' },
  { name: 'París', country: 'Francia', tz: 'Europe/Paris' },
  { name: 'Marsella', country: 'Francia', tz: 'Europe/Paris' },
  { name: 'Berlín', country: 'Alemania', tz: 'Europe/Berlin' },
  { name: 'Múnich', country: 'Alemania', tz: 'Europe/Berlin' },
  { name: 'Fráncfort', country: 'Alemania', tz: 'Europe/Berlin' },
  { name: 'Ámsterdam', country: 'Países Bajos', tz: 'Europe/Amsterdam' },
  { name: 'Bruselas', country: 'Bélgica', tz: 'Europe/Brussels' },
  { name: 'Luxemburgo', country: 'Luxemburgo', tz: 'Europe/Luxembourg' },
  { name: 'Zúrich', country: 'Suiza', tz: 'Europe/Zurich' },
  { name: 'Ginebra', country: 'Suiza', tz: 'Europe/Zurich' },
  { name: 'Viena', country: 'Austria', tz: 'Europe/Vienna' },
  { name: 'Vaduz', country: 'Liechtenstein', tz: 'Europe/Vaduz' },
  { name: 'Mónaco', country: 'Mónaco', tz: 'Europe/Monaco' },
  { name: 'Andorra la Vieja', country: 'Andorra', tz: 'Europe/Andorra' },
  // Sur de Europa
  { name: 'Roma', country: 'Italia', tz: 'Europe/Rome' },
  { name: 'Milán', country: 'Italia', tz: 'Europe/Rome' },
  { name: 'Nápoles', country: 'Italia', tz: 'Europe/Rome' },
  { name: 'Ciudad del Vaticano', country: 'Ciudad del Vaticano', tz: 'Europe/Vatican' },
  { name: 'San Marino', country: 'San Marino', tz: 'Europe/San_Marino' },
  { name: 'Lisboa', country: 'Portugal', tz: 'Europe/Lisbon' },
  { name: 'Oporto', country: 'Portugal', tz: 'Europe/Lisbon' },
  { name: 'La Valeta', country: 'Malta', tz: 'Europe/Malta' },
  { name: 'Atenas', country: 'Grecia', tz: 'Europe/Athens' },
  { name: 'Nicosia', country: 'Chipre', tz: 'Asia/Nicosia' },
  // Norte de Europa
  { name: 'Estocolmo', country: 'Suecia', tz: 'Europe/Stockholm' },
  { name: 'Oslo', country: 'Noruega', tz: 'Europe/Oslo' },
  { name: 'Copenhague', country: 'Dinamarca', tz: 'Europe/Copenhagen' },
  { name: 'Helsinki', country: 'Finlandia', tz: 'Europe/Helsinki' },
  { name: 'Reikiavik', country: 'Islandia', tz: 'Atlantic/Reykjavik' },
  { name: 'Tallin', country: 'Estonia', tz: 'Europe/Tallinn' },
  { name: 'Riga', country: 'Letonia', tz: 'Europe/Riga' },
  { name: 'Vilna', country: 'Lituania', tz: 'Europe/Vilnius' },
  // Centro y Este de Europa
  { name: 'Varsovia', country: 'Polonia', tz: 'Europe/Warsaw' },
  { name: 'Praga', country: 'República Checa', tz: 'Europe/Prague' },
  { name: 'Bratislava', country: 'Eslovaquia', tz: 'Europe/Bratislava' },
  { name: 'Budapest', country: 'Hungría', tz: 'Europe/Budapest' },
  { name: 'Liubliana', country: 'Eslovenia', tz: 'Europe/Ljubljana' },
  { name: 'Zagreb', country: 'Croacia', tz: 'Europe/Zagreb' },
  { name: 'Sarajevo', country: 'Bosnia y Herzegovina', tz: 'Europe/Sarajevo' },
  { name: 'Belgrado', country: 'Serbia', tz: 'Europe/Belgrade' },
  { name: 'Podgorica', country: 'Montenegro', tz: 'Europe/Podgorica' },
  { name: 'Skopie', country: 'Macedonia del Norte', tz: 'Europe/Skopje' },
  { name: 'Tirana', country: 'Albania', tz: 'Europe/Tirane' },
  { name: 'Pristina', country: 'Kosovo', tz: 'Europe/Belgrade' },
  { name: 'Bucarest', country: 'Rumanía', tz: 'Europe/Bucharest' },
  { name: 'Sofía', country: 'Bulgaria', tz: 'Europe/Sofia' },
  { name: 'Chisináu', country: 'Moldavia', tz: 'Europe/Chisinau' },
  { name: 'Kiev', country: 'Ucrania', tz: 'Europe/Kiev' },
  { name: 'Minsk', country: 'Bielorrusia', tz: 'Europe/Minsk' },
  { name: 'Moscú', country: 'Rusia', tz: 'Europe/Moscow' },
  { name: 'San Petersburgo', country: 'Rusia', tz: 'Europe/Moscow' },
  { name: 'Ekaterimburgo', country: 'Rusia', tz: 'Asia/Yekaterinburg' },
  { name: 'Novosibirsk', country: 'Rusia', tz: 'Asia/Novosibirsk' },
  { name: 'Vladivostok', country: 'Rusia', tz: 'Asia/Vladivostok' },
  { name: 'Estambul', country: 'Turquía', tz: 'Europe/Istanbul' },
  { name: 'Ankara', country: 'Turquía', tz: 'Europe/Istanbul' },
  // Norte de África
  { name: 'El Cairo', country: 'Egipto', tz: 'Africa/Cairo' },
  { name: 'Trípoli', country: 'Libia', tz: 'Africa/Tripoli' },
  { name: 'Túnez', country: 'Túnez', tz: 'Africa/Tunis' },
  { name: 'Argel', country: 'Argelia', tz: 'Africa/Algiers' },
  { name: 'Rabat', country: 'Marruecos', tz: 'Africa/Casablanca' },
  { name: 'Casablanca', country: 'Marruecos', tz: 'Africa/Casablanca' },
  { name: 'Jartum', country: 'Sudán', tz: 'Africa/Khartoum' },
  { name: 'Yuba', country: 'Sudán del Sur', tz: 'Africa/Juba' },
  // África Occidental y Central
  { name: 'Lagos', country: 'Nigeria', tz: 'Africa/Lagos' },
  { name: 'Abuya', country: 'Nigeria', tz: 'Africa/Lagos' },
  { name: 'Accra', country: 'Ghana', tz: 'Africa/Accra' },
  { name: 'Dakar', country: 'Senegal', tz: 'Africa/Dakar' },
  { name: 'Abiyán', country: 'Costa de Marfil', tz: 'Africa/Abidjan' },
  { name: 'Bamako', country: 'Malí', tz: 'Africa/Bamako' },
  { name: 'Uagadugú', country: 'Burkina Faso', tz: 'Africa/Ouagadougou' },
  { name: 'Niamey', country: 'Níger', tz: 'Africa/Niamey' },
  { name: 'Conakry', country: 'Guinea', tz: 'Africa/Conakry' },
  { name: 'Freetown', country: 'Sierra Leona', tz: 'Africa/Freetown' },
  { name: 'Monrovia', country: 'Liberia', tz: 'Africa/Monrovia' },
  { name: 'Lomé', country: 'Togo', tz: 'Africa/Lome' },
  { name: 'Cotonú', country: 'Benín', tz: 'Africa/Porto-Novo' },
  { name: 'Nuakchot', country: 'Mauritania', tz: 'Africa/Nouakchott' },
  { name: 'Bissau', country: 'Guinea-Bisáu', tz: 'Africa/Bissau' },
  { name: 'Praia', country: 'Cabo Verde', tz: 'Atlantic/Cape_Verde' },
  { name: 'Bangui', country: 'República Centroafricana', tz: 'Africa/Bangui' },
  { name: 'Yamena', country: 'Chad', tz: 'Africa/Ndjamena' },
  { name: 'Yaundé', country: 'Camerún', tz: 'Africa/Douala' },
  { name: 'Malabo', country: 'Guinea Ecuatorial', tz: 'Africa/Malabo' },
  { name: 'Libreville', country: 'Gabón', tz: 'Africa/Libreville' },
  { name: 'Brazzaville', country: 'República del Congo', tz: 'Africa/Brazzaville' },
  { name: 'Kinsasa', country: 'Rep. Dem. del Congo', tz: 'Africa/Kinshasa' },
  { name: 'São Tomé', country: 'Santo Tomé y Príncipe', tz: 'Africa/Sao_Tome' },
  // África Oriental y Austral
  { name: 'Adís Abeba', country: 'Etiopía', tz: 'Africa/Addis_Ababa' },
  { name: 'Asmara', country: 'Eritrea', tz: 'Africa/Asmara' },
  { name: 'Yibuti', country: 'Yibuti', tz: 'Africa/Djibouti' },
  { name: 'Mogadiscio', country: 'Somalia', tz: 'Africa/Mogadishu' },
  { name: 'Nairobi', country: 'Kenia', tz: 'Africa/Nairobi' },
  { name: 'Kampala', country: 'Uganda', tz: 'Africa/Kampala' },
  { name: 'Dar es Salam', country: 'Tanzania', tz: 'Africa/Dar_es_Salaam' },
  { name: 'Kigali', country: 'Ruanda', tz: 'Africa/Kigali' },
  { name: 'Buyumbura', country: 'Burundi', tz: 'Africa/Bujumbura' },
  { name: 'Lusaka', country: 'Zambia', tz: 'Africa/Lusaka' },
  { name: 'Lilongüe', country: 'Malaui', tz: 'Africa/Blantyre' },
  { name: 'Maputo', country: 'Mozambique', tz: 'Africa/Maputo' },
  { name: 'Harare', country: 'Zimbabue', tz: 'Africa/Harare' },
  { name: 'Gaborone', country: 'Botsuana', tz: 'Africa/Gaborone' },
  { name: 'Windhoek', country: 'Namibia', tz: 'Africa/Windhoek' },
  { name: 'Johannesburgo', country: 'Sudáfrica', tz: 'Africa/Johannesburg' },
  { name: 'Ciudad del Cabo', country: 'Sudáfrica', tz: 'Africa/Johannesburg' },
  { name: 'Pretoria', country: 'Sudáfrica', tz: 'Africa/Johannesburg' },
  { name: 'Maseru', country: 'Lesoto', tz: 'Africa/Maseru' },
  { name: 'Mbabane', country: 'Esuatini', tz: 'Africa/Mbabane' },
  { name: 'Antananarivo', country: 'Madagascar', tz: 'Indian/Antananarivo' },
  { name: 'Port Louis', country: 'Mauricio', tz: 'Indian/Mauritius' },
  { name: 'Victoria', country: 'Seychelles', tz: 'Indian/Mahe' },
  { name: 'Moroni', country: 'Comoras', tz: 'Indian/Comoro' },
  { name: 'Luanda', country: 'Angola', tz: 'Africa/Luanda' },
  // Medio Oriente
  { name: 'Tel Aviv', country: 'Israel', tz: 'Asia/Jerusalem' },
  { name: 'Jerusalén', country: 'Israel', tz: 'Asia/Jerusalem' },
  { name: 'Ramala', country: 'Palestina', tz: 'Asia/Hebron' },
  { name: 'Amán', country: 'Jordania', tz: 'Asia/Amman' },
  { name: 'Beirut', country: 'Líbano', tz: 'Asia/Beirut' },
  { name: 'Damasco', country: 'Siria', tz: 'Asia/Damascus' },
  { name: 'Bagdad', country: 'Irak', tz: 'Asia/Baghdad' },
  { name: 'Teherán', country: 'Irán', tz: 'Asia/Tehran' },
  { name: 'Riad', country: 'Arabia Saudita', tz: 'Asia/Riyadh' },
  { name: 'Yeda', country: 'Arabia Saudita', tz: 'Asia/Riyadh' },
  { name: 'Saná', country: 'Yemen', tz: 'Asia/Aden' },
  { name: 'Mascate', country: 'Omán', tz: 'Asia/Muscat' },
  { name: 'Dubái', country: 'Emiratos Árabes Unidos', tz: 'Asia/Dubai' },
  { name: 'Abu Dabi', country: 'Emiratos Árabes Unidos', tz: 'Asia/Dubai' },
  { name: 'Doha', country: 'Catar', tz: 'Asia/Qatar' },
  { name: 'Manama', country: 'Baréin', tz: 'Asia/Bahrain' },
  { name: 'Ciudad de Kuwait', country: 'Kuwait', tz: 'Asia/Kuwait' },
  // Cáucaso y Asia Central
  { name: 'Tiflis', country: 'Georgia', tz: 'Asia/Tbilisi' },
  { name: 'Ereván', country: 'Armenia', tz: 'Asia/Yerevan' },
  { name: 'Bakú', country: 'Azerbaiyán', tz: 'Asia/Baku' },
  { name: 'Astaná', country: 'Kazajistán', tz: 'Asia/Almaty' },
  { name: 'Almaty', country: 'Kazajistán', tz: 'Asia/Almaty' },
  { name: 'Taskent', country: 'Uzbekistán', tz: 'Asia/Tashkent' },
  { name: 'Asjabad', country: 'Turkmenistán', tz: 'Asia/Ashgabat' },
  { name: 'Duambé', country: 'Tayikistán', tz: 'Asia/Dushanbe' },
  { name: 'Biskek', country: 'Kirguistán', tz: 'Asia/Bishkek' },
  { name: 'Kabul', country: 'Afganistán', tz: 'Asia/Kabul' },
  // Sur de Asia
  { name: 'Islamabad', country: 'Pakistán', tz: 'Asia/Karachi' },
  { name: 'Karachi', country: 'Pakistán', tz: 'Asia/Karachi' },
  { name: 'Nueva Delhi', country: 'India', tz: 'Asia/Kolkata' },
  { name: 'Mumbai', country: 'India', tz: 'Asia/Kolkata' },
  { name: 'Bangalore', country: 'India', tz: 'Asia/Kolkata' },
  { name: 'Katmandú', country: 'Nepal', tz: 'Asia/Kathmandu' },
  { name: 'Timbu', country: 'Bután', tz: 'Asia/Thimphu' },
  { name: 'Daca', country: 'Bangladés', tz: 'Asia/Dhaka' },
  { name: 'Colombo', country: 'Sri Lanka', tz: 'Asia/Colombo' },
  { name: 'Malé', country: 'Maldivas', tz: 'Indian/Maldives' },
  // Sudeste Asiático
  { name: 'Rangún', country: 'Myanmar', tz: 'Asia/Yangon' },
  { name: 'Bangkok', country: 'Tailandia', tz: 'Asia/Bangkok' },
  { name: 'Vientián', country: 'Laos', tz: 'Asia/Vientiane' },
  { name: 'Phnom Penh', country: 'Camboya', tz: 'Asia/Phnom_Penh' },
  { name: 'Hanói', country: 'Vietnam', tz: 'Asia/Ho_Chi_Minh' },
  { name: 'Ciudad Ho Chi Minh', country: 'Vietnam', tz: 'Asia/Ho_Chi_Minh' },
  { name: 'Kuala Lumpur', country: 'Malasia', tz: 'Asia/Kuala_Lumpur' },
  { name: 'Singapur', country: 'Singapur', tz: 'Asia/Singapore' },
  { name: 'Yakarta', country: 'Indonesia', tz: 'Asia/Jakarta' },
  { name: 'Bali', country: 'Indonesia', tz: 'Asia/Makassar' },
  { name: 'Bandar Seri Begawan', country: 'Brunéi', tz: 'Asia/Brunei' },
  { name: 'Manila', country: 'Filipinas', tz: 'Asia/Manila' },
  { name: 'Dili', country: 'Timor Oriental', tz: 'Asia/Dili' },
  // Asia Oriental
  { name: 'Pekín', country: 'China', tz: 'Asia/Shanghai' },
  { name: 'Shanghái', country: 'China', tz: 'Asia/Shanghai' },
  { name: 'Shenzhen', country: 'China', tz: 'Asia/Shanghai' },
  { name: 'Hong Kong', country: 'Hong Kong', tz: 'Asia/Hong_Kong' },
  { name: 'Macao', country: 'Macao', tz: 'Asia/Macau' },
  { name: 'Taipéi', country: 'Taiwán', tz: 'Asia/Taipei' },
  { name: 'Ulán Bator', country: 'Mongolia', tz: 'Asia/Ulaanbaatar' },
  { name: 'Pionyang', country: 'Corea del Norte', tz: 'Asia/Pyongyang' },
  { name: 'Seúl', country: 'Corea del Sur', tz: 'Asia/Seoul' },
  { name: 'Busan', country: 'Corea del Sur', tz: 'Asia/Seoul' },
  { name: 'Tokio', country: 'Japón', tz: 'Asia/Tokyo' },
  { name: 'Osaka', country: 'Japón', tz: 'Asia/Tokyo' },
  { name: 'Kioto', country: 'Japón', tz: 'Asia/Tokyo' },
  // Oceanía
  { name: 'Canberra', country: 'Australia', tz: 'Australia/Sydney' },
  { name: 'Sídney', country: 'Australia', tz: 'Australia/Sydney' },
  { name: 'Melbourne', country: 'Australia', tz: 'Australia/Melbourne' },
  { name: 'Brisbane', country: 'Australia', tz: 'Australia/Brisbane' },
  { name: 'Perth', country: 'Australia', tz: 'Australia/Perth' },
  { name: 'Adelaida', country: 'Australia', tz: 'Australia/Adelaide' },
  { name: 'Wellington', country: 'Nueva Zelanda', tz: 'Pacific/Auckland' },
  { name: 'Auckland', country: 'Nueva Zelanda', tz: 'Pacific/Auckland' },
  { name: 'Puerto Moresby', country: 'Papúa Nueva Guinea', tz: 'Pacific/Port_Moresby' },
  { name: 'Suva', country: 'Fiyi', tz: 'Pacific/Fiji' },
  { name: 'Honiara', country: 'Islas Salomón', tz: 'Pacific/Guadalcanal' },
  { name: 'Port Vila', country: 'Vanuatu', tz: 'Pacific/Efate' },
  { name: 'Apia', country: 'Samoa', tz: 'Pacific/Apia' },
  { name: 'Nukualofa', country: 'Tonga', tz: 'Pacific/Tongatapu' },
  { name: 'Tarawa', country: 'Kiribati', tz: 'Pacific/Tarawa' },
  { name: 'Palikir', country: 'Micronesia', tz: 'Pacific/Pohnpei' },
  { name: 'Majuro', country: 'Islas Marshall', tz: 'Pacific/Majuro' },
  { name: 'Ngerulmud', country: 'Palaos', tz: 'Pacific/Palau' },
  { name: 'Yaren', country: 'Nauru', tz: 'Pacific/Nauru' },
  { name: 'Funafuti', country: 'Tuvalu', tz: 'Pacific/Funafuti' }
];

let tzSelectedA = TZ_CITIES.find(c => c.name === 'Bogotá'); // Bogotá por defecto
let tzSelectedB = TZ_CITIES.find(c => c.name === 'Londres'); // Londres por defecto
let tzMode = 'live'; // 'live' o 'custom'
let tzCustomRef = 'A'; // a qué ciudad se le está fijando la hora en modo personalizado

document.querySelectorAll('#tzModeTabs .cat-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('#tzModeTabs .cat-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    tzMode = tab.dataset.tzmode;
    document.getElementById('tzCustomTimeWrap').style.display = tzMode === 'custom' ? 'block' : 'none';
    updateTzClock();
  });
});

document.querySelectorAll('#tzCustomRefToggle .mode-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#tzCustomRefToggle .mode-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    tzCustomRef = btn.dataset.ref;
    updateTzClock();
  });
});

document.getElementById('tzCustomTime').addEventListener('input', updateTzClock);
document.getElementById('tzCustomDate').addEventListener('input', updateTzClock);
(function initTzCustomDate(){
  const d = new Date();
  const iso = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  document.getElementById('tzCustomDate').value = iso;
})();


function tzRenderDropdown(query, which){
  const dropdown = document.getElementById(which === 'A' ? 'tzDropdownA' : 'tzDropdownB');
  const q = query.trim().toLowerCase();

  if(q === ''){
    dropdown.innerHTML = '<div class="asset-empty">Escribe para buscar entre 281 ciudades — cualquier país del mundo</div>';
    dropdown.classList.add('show');
    return;
  }

  const matches = TZ_CITIES.filter(c => c.name.toLowerCase().includes(q) || c.country.toLowerCase().includes(q)).slice(0, 8);

  if(matches.length === 0){
    dropdown.innerHTML = '<div class="asset-empty">No se encontraron resultados</div>';
    dropdown.classList.add('show');
    return;
  }

  dropdown.innerHTML = '';
  matches.forEach(city => {
    const opt = document.createElement('div');
    opt.className = 'asset-option';
    const name = document.createElement('span');
    name.className = 'asset-option-name'; name.textContent = city.name;
    const country = document.createElement('span');
    country.className = 'asset-option-sym'; country.textContent = city.country;
    opt.append(name, country);
    opt.addEventListener('click', () => tzSelectCity(city, which));
    dropdown.appendChild(opt);
  });
  dropdown.classList.add('show');
}

function tzSelectCity(city, which){
  const input = document.getElementById(which === 'A' ? 'tzSearchA' : 'tzSearchB');
  const dropdown = document.getElementById(which === 'A' ? 'tzDropdownA' : 'tzDropdownB');
  const nameEl = document.getElementById(which === 'A' ? 'tzSelectedNameA' : 'tzSelectedNameB');
  const refBtn = document.getElementById(which === 'A' ? 'tzRefLabelA' : 'tzRefLabelB');
  input.value = '';
  dropdown.classList.remove('show');
  nameEl.textContent = city.name + ' — ' + city.country;
  if(refBtn) refBtn.textContent = city.name;
  if(which === 'A') tzSelectedA = city; else tzSelectedB = city;
  updateTzClock();
}

['A', 'B'].forEach(which => {
  const input = document.getElementById('tzSearch' + which);
  const dropdown = document.getElementById('tzDropdown' + which);
  input.addEventListener('input', () => tzRenderDropdown(input.value, which));
  input.addEventListener('focus', () => tzRenderDropdown(input.value, which));
  document.addEventListener('click', (e) => {
    if(!input.contains(e.target) && !dropdown.contains(e.target)) dropdown.classList.remove('show');
  });
});

// muestra los nombres seleccionados por defecto al cargar la página
document.getElementById('tzSelectedNameA').textContent = tzSelectedA.name + ' — ' + tzSelectedA.country;
document.getElementById('tzSelectedNameB').textContent = tzSelectedB.name + ' — ' + tzSelectedB.country;
document.getElementById('tzRefLabelA').textContent = tzSelectedA.name;
document.getElementById('tzRefLabelB').textContent = tzSelectedB.name;

function updateTzClock(){
  const cityA = tzSelectedA;
  const cityB = tzSelectedB;

  let referenceDate; // el instante real (UTC) usado para calcular ambas horas mostradas

  if(tzMode === 'custom'){
    const timeInput = document.getElementById('tzCustomTime').value || '00:00';
    const dateInput = document.getElementById('tzCustomDate').value;
    const [hh, mm] = timeInput.split(':').map(n => parseInt(n, 10));
    const refCity = tzCustomRef === 'A' ? cityA : cityB;
    let yy, mo, dd;
    if(dateInput){
      [yy, mo, dd] = dateInput.split('-').map(n => parseInt(n, 10));
    } else {
      const now = new Date();
      yy = now.getFullYear(); mo = now.getMonth() + 1; dd = now.getDate();
    }
    const asUTC = Date.UTC(yy, mo - 1, dd, hh, mm, 0);
    // se usa el desfase de la fecha elegida (no el de "hoy"), para que el horario de verano
    // quede correcto incluso si eliges una fecha futura o pasada en otra época del año
    const approxDateForOffset = new Date(Date.UTC(yy, mo - 1, dd, 12, 0, 0));
    const refOffset = getTzOffsetMinutes(refCity.tz, approxDateForOffset);
    referenceDate = new Date(asUTC - refOffset * 60000);
  } else {
    referenceDate = new Date();
  }

  const { hour: hA, minute: mA, second: sA } = getZoneSecondsSinceMidnight(cityA.tz, referenceDate);
  const { hour: hB, minute: mB, second: sB } = getZoneSecondsSinceMidnight(cityB.tz, referenceDate);

  document.getElementById('tzLabelA').textContent = cityA.name;
  document.getElementById('tzLabelB').textContent = cityB.name;
  document.getElementById('tzTimeA').textContent = formatTime12hWithSeconds(hA, mA, sA);
  document.getElementById('tzTimeB').textContent = formatTime12hWithSeconds(hB, mB, sB);

  const dateFmtA = new Intl.DateTimeFormat('es-ES', { timeZone: cityA.tz, weekday: 'long', day: 'numeric', month: 'long' });
  const dateFmtB = new Intl.DateTimeFormat('es-ES', { timeZone: cityB.tz, weekday: 'long', day: 'numeric', month: 'long' });
  document.getElementById('tzDateA').textContent = dateFmtA.format(referenceDate);
  document.getElementById('tzDateB').textContent = dateFmtB.format(referenceDate);

  // diferencia horaria entre las dos zonas, calculada a partir del offset real de cada una (respeta horario de verano)
  const offsetA = getTzOffsetMinutes(cityA.tz, referenceDate);
  const offsetB = getTzOffsetMinutes(cityB.tz, referenceDate);
  const diffHours = (offsetB - offsetA) / 60;
  const diffNote = document.getElementById('tzDiffNote');
  const momento = tzMode === 'custom' ? 'en ese momento' : 'ahora mismo';
  if(diffHours === 0){
    diffNote.textContent = '🕐 ' + cityA.name + ' y ' + cityB.name + ' están en la misma hora ' + momento + '.';
  } else {
    const ahead = diffHours > 0 ? cityB.name : cityA.name;
    const behind = diffHours > 0 ? cityA.name : cityB.name;
    diffNote.textContent = '🕐 ' + ahead + ' va ' + numES(Math.abs(diffHours), Math.abs(diffHours) % 1 === 0 ? 0 : 1) + ' horas adelante de ' + behind + '.';
  }
}

// getTzOffsetMinutes se movio a 28-core-05-panorama.js (la usa el reloj de sesiones de la portada)


