// ============================================================
// AGGRESSIVE KEYWORD ENGINE — 10 Countries × 150+ keywords each
// Priority: TikTok 70% | YouTube 20% | Instagram 10%
// ============================================================

// TOP 10 COUNTRIES — smaller, price-friendly markets for barter
const COUNTRIES = {
     PL: {
          name: 'Poland',
          locales: ['pl-PL'],
          timezone: 'Europe/Warsaw',
          // Natural TikTok hashtags Polish students actually use
          tiktokHashtags: [
               'studytok', 'studypl', 'matura2026', 'matura2027', 'egzaminosmoklasisty',
               'notatki', 'biolchem', 'matura2026team', 'setka', 'studytokpl',
               'nauka', 'szkoła', 'liceum', 'studia', 'sesja', 'notatki_biologia',
               'uczesiez', 'polskistudytok', 'notatkiszkolne',
               'studymotivation', 'learnontiktok', 'edutok', 'mathtok',
               'fizykatiktok', 'chemiatiktok', 'biologiatiktok',
               'technikum', 'studenckie',
               'powtorka', 'powtoorkadomatury', 'arkuszmatury',
               'matematykamatura', 'polskimatura', 'angielskimatura',
               'lekcje', 'korepetycje', 'nauczyciel', 'nauczycielka',
               'szkolazycia', 'szkola', 'uczenszkoly'
          ],
          ytQueries: [
               'matura matematyka', 'matura fizyka', 'matura chemia',
               'matura biologia', 'matura polski', 'matura angielski',
               'egzamin ósmoklasisty matematyka', 'egzamin ósmoklasisty polski',
               'lekcje matematyki', 'lekcje fizyki', 'korepetycje online',
               'jak zdać maturę', 'studia poradnik', 'studytok polska',
               'nauka programowania po polsku', 'kurs excel', 'kurs python',
               'geografia matura', 'historia matura', 'WOS matura',
               'sesja na studiach', 'jak się uczyć', 'techniki nauki',
               'notatki szkolne', 'powtórka do matury'
          ],
          igHashtags: [
               'studygrampl', 'matura2026', 'notatkiszkolne', 'studiowanie',
               'naukaplpolska', 'studymotivation', 'uczesiez'
          ],
          subjects: [
               'matematyka', 'fizyka', 'chemia', 'biologia', 'historia',
               'geografia', 'polski', 'angielski', 'informatyka', 'WOS',
               'programowanie', 'excel', 'python', 'biznes', 'prawo',
               'ekonomia', 'psychologia', 'medycyna'
          ],
          suffixes: ['lekcje', 'tutorial', 'tips', 'korepetycje']
     },

     TR: {
          name: 'Turkey',
          locales: ['tr-TR'],
          timezone: 'Europe/Istanbul',
          tiktokHashtags: [
               'studytok', 'yks2026', 'yks2027', 'tyt', 'ayt', '2026tayfa',
               'ykstayfa', 'sınav', 'dersçalışma', 'dersnotları', 'mezuntayfa',
               'lgs', 'kpss', 'ykshacks', 'dersnotu', 'başarı',
               'çalışmavlogu', 'studyvlog', 'motivasyon', 'üniversite',
               'öğrenci', 'lise', 'matematik', 'fizik', 'kimya', 'biyoloji',
               'türkçe', 'edebiyat', 'tarih', 'coğrafya',
               'studymotivation', 'learnontiktok', 'edutok',
               'notlar', 'özet', 'konuanlatımı', 'testçözümü',
               'öğretmen', 'hoca', 'dersveren', 'koçluk',
               'tıpfakültesi', 'mühendislik', 'hukuk'
          ],
          ytQueries: [
               'YKS matematik', 'TYT matematik', 'AYT matematik',
               'YKS fizik', 'YKS kimya', 'YKS biyoloji',
               'LGS hazırlık', 'LGS matematik', 'KPSS hazırlık',
               'ders anlatım', 'konu anlatımı', 'test çözümü',
               'sınav hazırlık', 'üniversite hazırlık',
               'nasıl çalışılır', 'verimli çalışma', 'study vlog türkçe',
               'programlama öğren', 'python dersi', 'excel dersi',
               'türkçe ders', 'edebiyat ders', 'tarih ders',
               'coğrafya ders', 'İngilizce öğren'
          ],
          igHashtags: [
               'studytr', 'yks2026', 'sınavhazırlık', 'dersçalışma',
               'studymotivation', 'öğrenci', 'notlar'
          ],
          subjects: [
               'matematik', 'fizik', 'kimya', 'biyoloji', 'tarih',
               'coğrafya', 'türkçe', 'edebiyat', 'İngilizce',
               'programlama', 'hukuk', 'tıp', 'mühendislik'
          ],
          suffixes: ['ders', 'tutorial', 'tips', 'konu anlatımı']
     },

     IT: {
          name: 'Italy',
          locales: ['it-IT'],
          timezone: 'Europe/Rome',
          tiktokHashtags: [
               'studytok', 'maturità2026', 'maturità', 'esami', 'ansiadaesame',
               'appuntibelli', 'studytokita', 'scuola', 'liceoclassico',
               'liceoscientifico', 'liceolinguistico', 'università', 'sessione',
               'studente', 'studentessa', 'liceo', 'studio', 'studiare', 'studiaconme',
               'studymotivation', 'learnontiktok', 'edutok',
               'appunti', 'riassunti', 'tesi', 'laurea',
               'matematica', 'fisica', 'chimica', 'biologia',
               'lezioneonline', 'ripetizioni', 'superiori',
               'compiti', 'esame', 'sessioneesami',
               'professore', 'insegnante', 'tutoring',
               'ingegneria', 'medicina', 'giurisprudenza'
          ],
          ytQueries: [
               'maturità matematica', 'esame di stato', 'lezioni matematica',
               'lezioni fisica', 'lezioni chimica', 'lezioni biologia',
               'ripetizioni online', 'come studiare', 'metodo di studio',
               'università consigli', 'laurea triennale',
               'programmazione python', 'corso excel', 'study vlog',
               'appunti scuola', 'riassunti storia', 'geografia lezioni',
               'italiano letteratura', 'filosofia lezioni',
               'economia aziendale', 'diritto lezioni'
          ],
          igHashtags: [
               'studygramit', 'maturita2026', 'appunti', 'studiare',
               'studymotivation', 'università', 'scuola'
          ],
          subjects: [
               'matematica', 'fisica', 'chimica', 'biologia', 'storia',
               'geografia', 'italiano', 'filosofia', 'diritto',
               'economia', 'informatica', 'ingegneria', 'medicina'
          ],
          suffixes: ['lezione', 'tutorial', 'tips', 'ripetizioni']
     },

     PT: {
          name: 'Portugal',
          locales: ['pt-PT'],
          timezone: 'Europe/Lisbon',
          tiktokHashtags: [
               'studytok', 'examesnacionais', 'exames2026', '12ano', '11ano',
               'apontamentos', 'sebenta', 'caloiro', 'universidade', 'praxe',
               'secundário', 'estudaremportugal', 'estudaquepassa', 'macs',
               'faculdade', 'estudante', 'estudar',
               'estudacomigo', 'studywithme', 'motivação', 'motivacao',
               'studymotivation', 'learnontiktok', 'edutok',
               'resumos', 'tese', 'licenciatura',
               'matemática', 'matematica', 'física', 'fisica',
               'química', 'quimica', 'biologia',
               'aulaonline', 'explicações', 'explicacoes', 'escola',
               'secundario', 'professor', 'professora',
               'engenharia', 'medicina', 'direito'
          ],
          ytQueries: [
               'exames nacionais matemática', 'exames nacionais física',
               'exames nacionais biologia', 'aulas matemática',
               'aulas física', 'aulas química', 'explicações online',
               'como estudar', 'métodos de estudo', 'universidade dicas',
               'programação python', 'curso excel', 'study vlog português',
               'resumos história', 'português literatura',
               'economia aulas', 'filosofia aulas', 'geografia aulas'
          ],
          igHashtags: [
               'studygrampt', 'exames2026', 'estudar', 'resumos',
               'studymotivation', 'universidade', 'escola'
          ],
          subjects: [
               'matemática', 'física', 'química', 'biologia', 'história',
               'geografia', 'português', 'filosofia', 'economia',
               'informática', 'engenharia', 'direito'
          ],
          suffixes: ['aula', 'tutorial', 'tips', 'explicações']
     },

     ES: {
          name: 'Spain',
          locales: ['es-ES'],
          timezone: 'Europe/Madrid',
          tiktokHashtags: [
               'studytok', 'ebau2026', 'ebau', 'selectividad', 'opozulo',
               'oposciones', 'opositora', 'evau', 'estudiatiktok', 'bachillerato',
               'universidad', 'notadecorte', 'hincarcodos', 'chuleta',
               'studyspain', 'pau',
               'eso', 'uni', 'estudiante',
               'opositor', 'studywithme',
               'motivacion', 'studymotivation', 'learnontiktok', 'edutok',
               'apuntes', 'resumenes', 'biblioteca', 'examen',
               'matematicas', 'fisica', 'quimica', 'biologia',
               'historia', 'filosofia', 'lengua', 'ingles',
               'profesor', 'profesora', 'instituto', 'colegio',
               'medicina', 'derecho', 'ingenieria', 'magisterio'
          ],
          ytQueries: [
               'selectividad matemáticas', 'EBAU física', 'oposiciones 2026',
               'bachillerato matemáticas', 'bachillerato física',
               'cómo estudiar', 'tips de estudio', 'universidad consejos',
               'programación python', 'curso excel', 'study vlog españa',
               'historia de españa', 'geografía españa',
               'filosofía selectividad', 'lengua castellana'
          ],
          igHashtags: [
               'studygramspain', 'selectividad2026', 'ebau2026', 'oposiciones',
               'studymotivation', 'universidad', 'bachillerato'
          ],
          subjects: [
               'matemáticas', 'física', 'química', 'biología', 'historia',
               'geografía', 'lengua', 'filosofía',
               'economía', 'informática', 'ingeniería', 'derecho', 'medicina'
          ],
          suffixes: ['lecciones', 'tutorial', 'tips', 'clases']
     },

     MX: {
          name: 'Mexico',
          locales: ['es-MX'],
          timezone: 'America/Mexico_City',
          tiktokHashtags: [
               'studytok', 'comipems2026', 'comipems', 'unam', 'exani', 'admision2026',
               'aciertoscomipems', 'guiacomipems', 'edutokmx', 'ipn', 'cch', 'prepa',
               'chamba', 'acordeón', 'reprobar', 'estudiantedemedicina', 'pasardepanzazo',
               'universidad', 'uni', 'estudiante', 'estudiar', 'estudiaconmigo',
               'studywithme', 'motivacion', 'studymotivation',
               'learnontiktok', 'edutok', 'preparatoria',
               'examen', 'examenes', 'ceneval',
               'apuntes', 'resúmenes', 'resumenes', 'tesis',
               'matemáticas', 'matematicas', 'física', 'fisica',
               'química', 'quimica', 'biología', 'biologia',
               'clasesonline', 'tutoría', 'tutoria', 'escuela',
               'bachillerato', 'maestro', 'maestra', 'profe',
               'ingeniería', 'ingenieria', 'medicina', 'derecho',
               'secundaria', 'sep'
          ],
          ytQueries: [
               'examen UNAM', 'examen CENEVAL', 'preparatoria clases',
               'cómo estudiar', 'tips de estudio', 'universidad consejos',
               'programación python', 'curso excel', 'study vlog español',
               'historia de mexico', 'geografía classes', 'literatura español',
               'aprender inglés', 'clases de inglés'
          ],
          igHashtags: [
               'studygrammx', 'unam', 'ipn', 'estudiar',
               'studymotivation', 'universidad', 'prepa'
          ],
          subjects: [
               'matemáticas', 'física', 'química', 'biología', 'historia',
               'geografía', 'español', 'literatura', 'filosofía',
               'economía', 'informática', 'ingeniería', 'derecho', 'medicina',
               'comipems', 'exani'
          ],
          suffixes: ['clases', 'guía', 'aciertos', 'resueltos', 'tutorial', 'tips', 'simulacro']
     },

     CL: {
          name: 'Chile',
          locales: ['es-CL'],
          timezone: 'America/Santiago',
          tiktokHashtags: [
               'studytok', 'paes2026', 'paes', 'demre', 'nem', 'ranking',
               'puntajenacional', 'ensayopaes', 'becas', 'uach', 'puc', 'uchile',
               'mateo', 'torpedo', 'universidad', 'alotiro', 'echarelramo',
               'studychile', 'psu', 'pt',
               'cuartomedio', 'terceromedio', 'media', 'liceo',
               'u', 'mechoneo', 'estudiante',
               'studywithme', 'motivacion', 'studymotivation', 'learnontiktok',
               'edutok', 'preu', 'preuniversitario',
               'matematicas', 'ciencias', 'historia', 'lenguaje',
               'usach', 'pucv',
               'ingenieria', 'medicina', 'derecho',
               'profe', 'clases', 'tutor',
               'apuntes', 'resumenes'
          ],
          ytQueries: [
               'PAES matemáticas', 'PAES ciencias', 'preu online',
               'clases matemáticas', 'clases física', 'clases química',
               'ingreso universidad chile', 'tips de estudio',
               'programación python', 'curso excel', 'study vlog chile',
               'historia de chile', 'lenguaje paes',
               'competencia lectora', 'competencia matemática'
          ],
          igHashtags: [
               'studygramchile', 'paes2026', 'cuartomedio', 'estudiar',
               'studymotivation', 'universidad', 'preu'
          ],
          subjects: [
               'matemáticas', 'física', 'química', 'biología', 'historia',
               'lenguaje', 'filosofía',
               'economía', 'informática', 'ingeniería', 'derecho', 'medicina',
               'paes'
          ],
          suffixes: ['ensayos paes', 'comprensión lectora', 'clases', 'tutorial', 'tips', 'puntaje nacional']
     },

     PE: {
          name: 'Peru',
          locales: ['es-PE'],
          timezone: 'America/Lima',
          tiktokHashtags: [
               'studytok', 'studyperu', 'admision', 'examenadmision',
               'sanmarcos', 'unmsm', 'uni', 'pucp', 'villareal',
               'pre', 'academia', 'cep', 'cepre',
               'universidad', 'cachimbos', 'postulante',
               'studywithme', 'motivacion', 'studymotivation', 'learnontiktok',
               'edutok', 'rm', 'rv', 'aritmetica', 'algebra',
               'geometria', 'trigonometria', 'fisica', 'quimica',
               'biologia', 'anatomia', 'historiadelperu',
               'ingenieria', 'medicina', 'derecho',
               'solucionario', 'lasfijas', 'simulacro'
          ],
          ytQueries: [
               'examen admisión san marcos', 'examen admisión uni',
               'clases matemáticas', 'física preuniversitaria',
               'geometria pre', 'algebra pre', 'aritmetica pre',
               'RM san marcos', 'RV san marcos',
               'cómo ingresar a la uni', 'tips de estudio',
               'programación python', 'curso excel', 'study vlog peru',
               'historia del perú', 'geografía perú'
          ],
          igHashtags: [
               'studygramperu', 'admision2026', 'sanmarcos', 'unmsm',
               'studymotivation', 'academia', 'postulante'
          ],
          subjects: [
               'matemática', 'física', 'química', 'biología', 'historia',
               'geografía', 'lenguaje', 'filosofía',
               'economía', 'computación', 'ingeniería', 'derecho', 'medicina',
               'razonamiento matemático', 'razonamiento verbal'
          ],
          suffixes: ['solucionario', 'las fijas', 'clases', 'tutorial', 'tips', 'simulacro']
     },

     CO: {
          name: 'Colombia',
          locales: ['es-CO'],
          timezone: 'America/Bogota',
          tiktokHashtags: [
               'studytok', 'icfes', 'saber11', 'icfes2026',
               'preicfes', 'universidad', 'estudante', 'estudiar',
               'studywithme', 'motivacion', 'studymotivation', 'learnontiktok',
               'edutok', 'bachillerato', 'colegio', 'clases',
               'matematicas', 'fisica', 'quimica', 'biologia',
               'unal', 'udea', 'javeriana', 'uniandes',
               'ingenieria', 'medicina', 'derecho',
               'profe', 'profesor', 'tutor',
               'apuntes', 'resumenes', 'tareas',
               'tecnicadescarte', 'filtradasicfes', 'simulacroicfes'
          ],
          ytQueries: [
               'ICFES matemáticas', 'Saber 11 física', 'preicfes gratis',
               'clases matemáticas', 'clases física', 'clases química',
               'examen UNAL', 'examen UdeA', 'universidad colombia',
               'cómo estudiar para el icfes', 'tips de estudio',
               'programación python', 'curso excel', 'study vlog colombia',
               'historia de colombia', 'geografía colombia',
               'español literatura', 'filosofía clases'
          ],
          igHashtags: [
               'studygramcolombia', 'icfes2026', 'saber11', 'estudiar',
               'studymotivation', 'universidad', 'colegio'
          ],
          subjects: [
               'matemáticas', 'física', 'química', 'biología', 'historia',
               'geografía', 'español', 'filosofía',
               'economía', 'informática', 'ingeniería', 'derecho', 'medicina'
          ],
          suffixes: ['técnica descarte', 'filtradas', 'clases', 'tutorial', 'tips']
     },

     AR: {
          name: 'Argentina',
          locales: ['es-AR'],
          timezone: 'America/Argentina/Buenos_Aires',
          tiktokHashtags: [
               'studytok', 'studyarg', 'cbc', 'uba', 'ubaxxi',
               'ingreso', 'ingresouniversidad', 'secundaria',
               'estudiante', 'estudiar', 'apuntes', 'resumenes',
               'studywithme', 'motivacion', 'studymotivation', 'learnontiktok',
               'edutok', 'examen', 'parciales', 'finales',
               'matematica', 'fisica', 'quimica', 'biologia',
               'utn', 'unc', 'unlp',
               'ingenieria', 'medicina', 'abogacia',
               'profe', 'profesor', 'clasesparticulares',
               'facultad', 'facu', 'cbcuba'
          ],
          ytQueries: [
               'CBC matemática', 'UBA XXI', 'ingreso UTN',
               'clases matemática', 'clases física', 'clases química',
               'análisis matemático', 'álgebra', 'sociedad y estado',
               'pensamiento científico', 'cómo estudiar', 'tips de estudio',
               'programación python', 'curso excel', 'study vlog argentina',
               'historia argentina', 'geografía argentina',
               'lengua y literatura', 'filosofía clases'
          ],
          igHashtags: [
               'studygramarg', 'cbcuba', 'ubaxxi', 'estudiar',
               'studymotivation', 'facultad', 'ingreso'
          ],
          subjects: [
               'matemática', 'física', 'química', 'biología', 'historia',
               'geografía', 'lengua', 'filosofía',
               'economía', 'informática', 'ingeniería', 'abogacía', 'medicina'
          ],
          suffixes: ['final oral tips', 'resumen cbc', 'clases', 'tutorial', 'tips']
     },

     BR: {
          name: 'Brazil',
          locales: ['pt-BR'],
          timezone: 'America/Sao_Paulo',
          tiktokHashtags: [
               'studytok', 'enem2026', 'vestibular', 'sisu', 'prouni', 'fuvest',
               'unicamp', 'unesp', 'medibulando', 'redacaonota1000', 'estudaquepassa',
               'cronogramadeestudos', 'tankar', 'coringar', 'cabuloso', 'semcaô',
               'dasgaláxias', 'resumos', 'revisãoenem', 'dicasdeestudo'
          ],
          ytQueries: [
               'ENEM matemática', 'ENEM física', 'ENEM química',
               'ENEM biologia', 'ENEM redação', 'vestibular matemática',
               'concurso público aulas', 'OAB preparação',
               'como estudar para ENEM', 'dicas de estudo',
               'aulas matemática', 'aulas física', 'aulas química',
               'programação python', 'curso excel', 'study vlog brasil',
               'história do Brasil aulas', 'geografia aulas',
               'português gramática', 'literatura brasileira',
               'mapa mental estudos', 'rotina de estudos'
          ],
          igHashtags: [
               'studygrambr', 'enem2026', 'estudos', 'concurseiro',
               'studymotivation', 'vestibular', 'estudar'
          ],
          subjects: [
               'matemática', 'física', 'química', 'biologia', 'história',
               'geografia', 'português', 'redação', 'filosofia',
               'sociologia', 'informática', 'programação', 'direito', 'medicina'
          ],
          suffixes: ['macetes', 'redação nota 1000', 'mapa mental', 'aulas', 'tutorial', 'tips']
     },

     PH: {
          name: 'Philippines',
          locales: ['en-PH'],
          timezone: 'Asia/Manila',
          tiktokHashtags: [
               'studytok', 'upcat2026', 'upcat', 'cetsprep', 'shsstrands',
               'stemstudentph', 'abmlife', 'humssstudent', 'futuredoctor',
               'futurecpa', 'studytokph', 'taglish', 'reviewerph', 'balikiskwela'
          ],
          ytQueries: [
               'board exam review Philippines', 'LET review',
               'UPCAT review', 'math tutorial Filipino',
               'science tutorial Filipino', 'study tips Filipino',
               'college tips Philippines', 'programming tutorial Filipino',
               'Excel tutorial Filipino', 'online class Philippines',
               'senior high school tips', 'grade 12 review',
               'nursing board exam', 'CPA review', 'civil service exam review',
               'English grammar Filipino', 'math algebra tutorial'
          ],
          igHashtags: [
               'studygramph', 'boardexam2026', 'estudyante', 'reviewph',
               'studymotivation', 'studentlife', 'collegelife'
          ],
          subjects: [
               'math', 'science', 'English', 'Filipino', 'history',
               'programming', 'nursing', 'engineering', 'accounting',
               'education', 'business', 'law'
          ],
          suffixes: ['paano', 'reviewer', 'tutorial', 'tips', 'lessons', 'review']
     },

     EG: {
          name: 'Egypt + Arabic',
          locales: ['ar-EG'],
          timezone: 'Africa/Cairo',
          tiktokHashtags: [
               'studytok', 'studyeg', 'ثانويةعامة', 'ثانوية_عامة',
               'thanaweyaamma', 'thanawya', 'thanaweya2026',
               'امتحانات', 'مذاكرة', 'دراسة', 'طالب', 'طالبة',
               'studymotivation', 'learnontiktok', 'edutok', 'studywithme',
               'رياضيات', 'فيزياء', 'كيمياء', 'احياء', 'عربي',
               'انجليزي', 'تاريخ', 'جغرافيا',
               'شرح', 'مراجعة', 'ملخص', 'حل', 'تمارين',
               'مدرس', 'استاذ', 'كلية', 'جامعة',
               'طب', 'هندسة', 'حقوق', 'تجارة',
               'arabicdStudy', 'studyarabic'
          ],
          ytQueries: [
               'ثانوية عامة رياضيات', 'ثانوية عامة فيزياء',
               'thanawya amma math', 'thanaweya amma physics',
               'شرح رياضيات', 'شرح فيزياء', 'شرح كيمياء',
               'مراجعة ثانوية عامة', 'كيف تذاكر', 'طرق المذاكرة',
               'برمجة بايثون عربي', 'كورس اكسل عربي',
               'تاريخ شرح', 'جغرافيا شرح', 'لغة عربية شرح',
               'study tips arabic', 'دراسة فعالة', 'جامعة نصائح'
          ],
          igHashtags: [
               'studygrammeg', 'ثانويةعامة', 'مذاكرة', 'دراسة',
               'studymotivation', 'جامعة', 'طالب'
          ],
          subjects: [
               'رياضيات', 'فيزياء', 'كيمياء', 'احياء', 'تاريخ',
               'جغرافيا', 'عربي', 'انجليزي', 'برمجة', 'هندسة', 'طب', 'حقوق'
          ],
          suffixes: ['شرح', 'مراجعة', 'tutorial', 'tips']
     },

     IN: {
          name: 'India',
          locales: ['en-IN', 'hi-IN'],
          timezone: 'Asia/Kolkata',
          tiktokHashtags: [
               'studytok', 'studyin', 'studytokindia', 'learnontiktok', 'edutok',
               'jee', 'jee2026', 'jeemains', 'jeeadvanced', 'neet', 'neet2026',
               'upsc', 'upscpreparation', 'cat', 'gate', 'ssc', 'ssccgl',
               'cbse', 'icse', 'board2026', 'boardexams', 'class10',
               'class12', 'iit', 'iitjee', 'aiims',
               'studywithme', 'studymotivation', 'studyvlog',
               'mathstok', 'physicstok', 'biologytok',
               'hindimedium', 'englishmedium', 'coaching',
               'teacher', 'tutor', 'onlineclass', 'freeclass',
               'engineering', 'medical', 'lawentranceexam',
               'padhai', 'padhlo', 'neetprep', 'jeeprep'
          ],
          ytQueries: [
               'JEE mains mathematics', 'JEE advanced physics',
               'NEET biology', 'NEET chemistry', 'NEET physics',
               'CBSE class 12 math', 'CBSE class 10 science',
               'UPSC preparation', 'SSC CGL preparation',
               'CAT preparation', 'GATE preparation',
               'study tips India', 'how to crack JEE',
               'how to crack NEET', 'programming tutorial Hindi',
               'Python tutorial Hindi', 'Excel tutorial Hindi',
               'board exam preparation', 'ICSE class 10',
               'free coaching JEE', 'free coaching NEET',
               'study vlog India', 'toppers study routine'
          ],
          igHashtags: [
               'studygramindia', 'jee2026', 'neet2026', 'upsc',
               'studymotivation', 'boardexams', 'iit'
          ],
          subjects: [
               'mathematics', 'physics', 'chemistry', 'biology', 'history',
               'geography', 'English', 'Hindi', 'computer science',
               'programming', 'engineering', 'medical', 'law', 'economics'
          ],
          suffixes: ['strategy', 'roadmap', 'kaise kare', 'tutorial', 'tips', 'lessons']
     },

     US: {
          name: 'USA',
          locales: ['en-US'],
          timezone: 'America/New_York',
          tiktokHashtags: [
               'studytok', 'studyus', 'college', 'university',
               'highschool', 'gradschool', 'senior', 'junior',
               'freshman', 'sophomore', 'studentlife', 'collegelife',
               'studywithme', 'studymotivation', 'learnontiktok', 'edutok',
               'sat', 'act', 'apexams', 'collegeapp', 'ivyleague',
               'studentloan', 'fafsa', 'scholarship',
               'premed', 'prelaw', 'stem', 'engineering',
               'coding', 'python', 'javascript', 'datascience',
               'finals', 'midterms', 'gpa', 'transcript',
               'teacher', 'professor', 'tutor',
               'homework', 'assignment', 'essay'
          ],
          ytQueries: [
               'SAT math preparation', 'ACT prep', 'AP calculus',
               'AP biology', 'AP chemistry', 'college application tips',
               'Ivy League application', 'student loan explained',
               'FAFSA guide', 'college essay tips',
               'how to study effectively', 'best study methods',
               'study with me', 'study vlog usa', 'programming tutorial',
               'Python for beginners', 'JavaScript tutorial',
               'data science tutorial', 'Excel tutorial'
          ],
          igHashtags: [
               'studygramusa', 'studymotivation', 'college',
               'university', 'studentlife', 'satprep', 'actprep'
          ],
          subjects: [
               'math', 'physics', 'chemistry', 'biology', 'history',
               'geography', 'English', 'literature', 'computer science',
               'programming', 'python', 'javascript', 'data science',
               'economics', 'psychology', 'philosophy', 'engineering',
               'medicine', 'law', 'business', 'marketing', 'finance'
          ],
          suffixes: ['tutorial', 'tips', 'lessons', 'assignment']
     },

     ID: {
          name: 'Indonesia',
          locales: ['id-ID'],
          timezone: 'Asia/Jakarta',
          tiktokHashtags: [
               'studytok', 'utbk2026', 'snbt2026', 'pejuangptn', 'lolosutbk',
               'ambistok', 'belajarbareng', 'infokuliah', 'latihansoal',
               'trikmatematika', 'studywithmeindo', 'mahasiswaakhir'
          ],
          ytQueries: [
               'UTBK matematika', 'SNBT penalaran umum', 'SBMPTN soshum',
               'ujian nasional', 'belajar matematika', 'fisika sma',
               'kimia sma', 'biologi sma', 'bahasa inggris',
               'cara belajar efektif', 'tips belajar', 'masuk ptn',
               'programman python', 'tutorial excel', 'study vlog indonesia',
               'sejarah indonesia', 'geografi sma'
          ],
          igHashtags: [
               'studygramindonesia', 'utbk2026', 'snbt2026', 'pejuangptn',
               'studymotivation', 'mahasiswa', 'sekolah'
          ],
          subjects: [
               'matematika', 'fisika', 'kimia', 'biologi', 'sejarah',
               'geografi', 'bahasa', 'ekonomi', 'hukum', 'kedokteran',
               'teknik', 'informatika', 'akuntansi', 'manajemen'
          ],
          suffixes: ['cara', 'trik', 'latihan soal', 'tutorial', 'tips', 'belajar']
     },

     VN: {
          name: 'Vietnam',
          locales: ['vi-VN'],
          timezone: 'Asia/Ho_Chi_Minh',
          tiktokHashtags: [
               'studytok', 'thpt2026', 'thptquocgia', '2k8', 'onthidaihoc',
               'ieltswriting', 'hoctienganh', 'tuvungtienganh', 'hoclienuoc',
               'thptqg', 'vloghoctap', 'studywithmevietnam'
          ],
          ytQueries: [
               'ôn thi thpt quốc gia toán', 'luyện thi đại học lý',
               'giải hóa 12', 'tiếng anh thpt', 'ngữ văn 12',
               'bí quyết học tập', 'phương pháp học hiệu quả',
               'lập trình python', 'học excel cơ bản', 'study vlog vietnam',
               'lịch sử việt nam', 'địa lý 12'
          ],
          igHashtags: [
               'studygramvn', 'thptquocgia2026', 'onthi', 'hocsinh',
               'studymotivation', 'daihoc', 'sinhvien'
          ],
          subjects: [
               'toán', 'vật lý', 'hóa học', 'sinh học', 'lịch sử',
               'địa lý', 'ngữ văn', 'tiếng anh', 'tin học',
               'kinh tế', 'y học', 'luật'
          ],
          suffixes: ['cách', 'mẹo', 'ôn thi', 'bài học', 'tutorial', 'tips']
     },
};

// ============================================================
// TASK GENERATION — per country, per platform
// ============================================================

function generateTasks(countryCode) {
     const country = COUNTRIES[countryCode];
     if (!country) throw new Error(`Unknown country: ${countryCode}`);

     const tiktokTasks = [];
     const ytTasks = [];
     const igTasks = [];

     // TikTok tasks — from hashtags (primary), subjects, combinations
     for (const tag of country.tiktokHashtags) {
          tiktokTasks.push({ query: tag, type: 'hashtag', priority: 'high' });
     }
     for (const sub of country.subjects) {
          tiktokTasks.push({ query: sub, type: 'search', priority: 'medium' });
          // Combined localized suffixes
          if (country.suffixes) {
               for (const s of country.suffixes) {
                    tiktokTasks.push({ query: `${sub} ${s}`, type: 'search', priority: 'low' });
               }
          }
     }

     // YouTube tasks
     for (const q of country.ytQueries) {
          ytTasks.push({ query: q, type: 'search', priority: 'high' });
     }
     for (const sub of country.subjects) {
          ytTasks.push({ query: `${sub} tutorial`, type: 'search', priority: 'medium' });
          ytTasks.push({ query: `${sub} course`, type: 'search', priority: 'low' });
     }

     // Instagram tasks
     for (const tag of country.igHashtags) {
          igTasks.push({ query: tag, type: 'hashtag', priority: 'high' });
     }
     for (const sub of country.subjects) {
          igTasks.push({ query: sub, type: 'hashtag', priority: 'low' });
     }

     // Shuffle each
     shuffle(tiktokTasks);
     shuffle(ytTasks);
     shuffle(igTasks);

     return { tiktok: tiktokTasks, yt: ytTasks, ig: igTasks };
}

// Fisher-Yates
function shuffle(arr) {
     for (let i = arr.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [arr[i], arr[j]] = [arr[j], arr[i]];
     }
     return arr;
}

const COUNTRY_CODES = Object.keys(COUNTRIES);

module.exports = { COUNTRIES, COUNTRY_CODES, generateTasks, shuffle };
