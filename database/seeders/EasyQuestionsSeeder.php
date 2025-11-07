<?php

namespace Database\Seeders;

use App\Models\Answer;
use App\Models\Level;
use App\Models\Question;
use Illuminate\Database\Seeder;

class EasyQuestionsSeeder extends Seeder
{
    public function run(): void
    {
        $nivel = Level::where('nombre', 'Fácil')->first();

        $preguntas = [
            // ==============================
            // 🌐 WEB SECURITY
            // ==============================
            [
                'texto' => '¿Qué es una vulnerabilidad web?',
                'explicacion' => 'Una vulnerabilidad web es una debilidad en una aplicación que permite a un atacante comprometerla.',
                'respuestas' => [
                    ['texto' => 'Un error en el navegador', 'correcta' => false],
                    ['texto' => 'Una mejora del servidor', 'correcta' => false],
                    ['texto' => 'Una debilidad que puede ser explotada por atacantes', 'correcta' => true],
                    ['texto' => 'Un complemento de seguridad', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué tipo de ataque consiste en inyectar código malicioso en formularios web?',
                'explicacion' => 'El ataque XSS (Cross-Site Scripting) ocurre cuando el atacante logra inyectar código que se ejecuta en el navegador de otro usuario.',
                'respuestas' => [
                    ['texto' => 'Cross-Site Scripting (XSS)', 'correcta' => true],
                    ['texto' => 'Phishing', 'correcta' => false],
                    ['texto' => 'SQL Injection', 'correcta' => false],
                    ['texto' => 'Man in the Middle', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué buena práctica mejora la seguridad web?',
                'explicacion' => 'Mantener las aplicaciones y dependencias actualizadas evita que se exploten vulnerabilidades conocidas.',
                'respuestas' => [
                    ['texto' => 'Usar versiones antiguas del software', 'correcta' => false],
                    ['texto' => 'Desactivar HTTPS', 'correcta' => false],
                    ['texto' => 'Actualizar frameworks y plugins regularmente', 'correcta' => true],
                    ['texto' => 'Evitar los firewalls', 'correcta' => false],
                ],
            ],
            ['texto' => '¿Qué es un ataque DDoS?',
                'explicacion' => 'Un ataque DDoS (Distributed Denial of Service) busca saturar un servicio con tráfico para hacerlo inaccesible.',
                'respuestas' => [
                    ['texto' => 'Saturar un servicio con tráfico malicioso', 'correcta' => true],
                    ['texto' => 'Robo de datos', 'correcta' => false],
                    ['texto' => 'Inyección de código', 'correcta' => false],
                    ['texto' => 'Phishing', 'correcta' => false],
                ]],
            [
                'texto' => '¿Que son las cookies en la web?',
                'explicacion' => 'Las cookies son pequeños archivos que los sitios web almacenan en el navegador para recordar información del usuario.',
                'respuestas' => [
                    ['texto' => 'Un galleta', 'correcta' => false],
                    ['texto' => 'Archivos que almacenan datos del usuario', 'correcta' => true],
                    ['texto' => 'Archivos temporales del sistema', 'correcta' => false],
                    ['texto' => 'Un tipo de web', 'correcta' => false],
                ]
            ],
            // ☁️ CLOUD SECURITY
            [
                'texto' => '¿Qué significa la seguridad en la nube?',
                'explicacion' => 'Es el conjunto de prácticas y herramientas que protegen datos y servicios alojados en entornos cloud.',
                'respuestas' => [
                    ['texto' => 'Evitar usar la nube', 'correcta' => false],
                    ['texto' => 'Solo usar Wi-Fi pública', 'correcta' => false],
                    ['texto' => 'Proteger los datos almacenados y transmitidos en servicios cloud', 'correcta' => true],
                    ['texto' => 'Compartir cuentas entre usuarios', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es una copia de seguridad en la nube?',
                'explicacion' => 'Es una copia remota de tus datos que permite recuperarlos ante pérdida o ataque ransomware.',
                'respuestas' => [
                    ['texto' => 'Una base de datos local', 'correcta' => false],
                    ['texto' => 'Un antivirus para la nube', 'correcta' => false],
                    ['texto' => 'Una copia de archivos guardada en servidores remotos', 'correcta' => true],
                    ['texto' => 'Un cortafuegos virtual', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué medida básica protege el acceso a servicios cloud?',
                'explicacion' => 'La autenticación multifactor (MFA) evita accesos indebidos incluso si la contraseña se ve comprometida.',
                'respuestas' => [
                    ['texto' => 'Usar la misma contraseña en todo', 'correcta' => false],
                    ['texto' => 'Compartir credenciales', 'correcta' => false],
                    ['texto' => 'Ignorar alertas de seguridad', 'correcta' => false],
                    ['texto' => 'Habilitar autenticación multifactor (MFA)', 'correcta' => true],
                ],
            ],
            // 🖼️ ESTEGANOGRAFÍA
            [
                'texto' => '¿Qué es la esteganografía?',
                'explicacion' => 'Es la técnica de ocultar información dentro de otros archivos, como imágenes o audio.',
                'respuestas' => [
                    ['texto' => 'Cifrar datos con contraseña', 'correcta' => false],
                    ['texto' => 'Eliminar metadatos', 'correcta' => false],
                    ['texto' => 'Ocultar información dentro de otro archivo', 'correcta' => true],
                    ['texto' => 'Guardar datos en la nube', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Dónde es común ocultar mensajes esteganográficos?',
                'explicacion' => 'Las imágenes son los archivos más usados porque pueden ocultar información sin alterar visiblemente el contenido.',
                'respuestas' => [
                    ['texto' => 'Archivos de texto', 'correcta' => false],
                    ['texto' => 'Documentos PDF', 'correcta' => false],
                    ['texto' => 'Imágenes o archivos multimedia', 'correcta' => true],
                    ['texto' => 'Archivos ejecutables', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Cuál es la diferencia entre cifrado y esteganografía?',
                'explicacion' => 'El cifrado protege el contenido, la esteganografía oculta la existencia del mensaje.',
                'respuestas' => [
                    ['texto' => 'Ambas son iguales', 'correcta' => false],
                    ['texto' => 'El cifrado borra datos', 'correcta' => false],
                    ['texto' => 'El cifrado transforma el mensaje, la esteganografía lo oculta', 'correcta' => true],
                    ['texto' => 'La esteganografía es ilegal', 'correcta' => false],
                ],
            ],
            // 🔐 CRIPTOGRAFÍA
            [
                'texto' => '¿Qué algoritmo de hash es considerado seguro actualmente?',
                'explicacion' => 'SHA-256 pertenece a la familia SHA-2 y es ampliamente usado por su robustez.',
                'respuestas' => [
                    ['texto' => 'MD5', 'correcta' => false],
                    ['texto' => 'SHA-256', 'correcta' => true],
                    ['texto' => 'SHA-1', 'correcta' => false],
                    ['texto' => 'CRC32', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué hace el cifrado de datos?',
                'explicacion' => 'Convierte los datos en un formato ilegible sin una clave o contraseña.',
                'respuestas' => [
                    ['texto' => 'Borra la información', 'correcta' => false],
                    ['texto' => 'Duplica archivos', 'correcta' => false],
                    ['texto' => 'Cambia los permisos', 'correcta' => false],
                    ['texto' => 'Convierte datos legibles en un formato seguro', 'correcta' => true],
                ],
            ],
            [
                'texto' => '¿Qué es una clave pública?',
                'explicacion' => 'Forma parte de los sistemas de cifrado asimétrico y se comparte libremente para cifrar datos.',
                'respuestas' => [
                    ['texto' => 'Una contraseña privada', 'correcta' => false],
                    ['texto' => 'Una llave física USB', 'correcta' => false],
                    ['texto' => 'Una contraseña del correo', 'correcta' => false],
                    ['texto' => 'Una clave que puede compartirse para cifrar información', 'correcta' => true],
                ],
            ],
            // 🔍 INGENIERÍA REVERSA
            [
                'texto' => '¿Qué busca la ingeniería reversa?',
                'explicacion' => 'Analiza software o hardware para entender su funcionamiento interno o detectar vulnerabilidades.',
                'respuestas' => [
                    ['texto' => 'Diseñar un nuevo sistema', 'correcta' => false],
                    ['texto' => 'Desinstalar software', 'correcta' => false],
                    ['texto' => 'Entender el funcionamiento interno de un programa', 'correcta' => true],
                    ['texto' => 'Crear contraseñas seguras', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta básica se usa para ver código ensamblador?',
                'explicacion' => 'Los desensambladores permiten convertir código binario en instrucciones legibles, útiles para analizar malware.',
                'respuestas' => [
                    ['texto' => 'Wireshark', 'correcta' => false],
                    ['texto' => 'Nmap', 'correcta' => false],
                    ['texto' => 'IDA Pro', 'correcta' => true],
                    ['texto' => 'Postman', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué se debe evitar al hacer ingeniería reversa?',
                'explicacion' => 'Nunca debe violar derechos de autor o licencias; solo se usa con fines educativos o de auditoría autorizada.',
                'respuestas' => [
                    ['texto' => 'Analizar malware', 'correcta' => false],
                    ['texto' => 'Usar herramientas open-source', 'correcta' => false],
                    ['texto' => 'Modificar software propietario sin permiso', 'correcta' => true],
                    ['texto' => 'Aprender Java', 'correcta' => false],
                ],
            ],
            // 🕵️ OSINT
            [
                'texto' => '¿Qué significa OSINT?',
                'explicacion' => 'OSINT significa Open Source Intelligence, inteligencia obtenida de fuentes públicas y abiertas.',
                'respuestas' => [
                    ['texto' => 'Operación Secreta Internacional', 'correcta' => false],
                    ['texto' => 'Organización de Seguridad en Internet', 'correcta' => false],
                    ['texto' => 'Open Source Intelligence', 'correcta' => true],
                    ['texto' => 'Oficina de Sistemas Internos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué fuente es válida para OSINT?',
                'explicacion' => 'Cualquier fuente pública, como redes sociales o sitios web oficiales, siempre que la información sea accesible sin romper leyes.',
                'respuestas' => [
                    ['texto' => 'Datos filtrados de servidores', 'correcta' => false],
                    ['texto' => 'Bases de datos privadas', 'correcta' => false],
                    ['texto' => 'Redes sociales y sitios web públicos', 'correcta' => true],
                    ['texto' => 'Servidores internos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta se usa comúnmente en OSINT?',
                'explicacion' => 'Maltego permite visualizar relaciones entre personas, dominios, correos y redes en investigaciones OSINT.',
                'respuestas' => [
                    ['texto' => 'Wireshark', 'correcta' => false],
                    ['texto' => 'Metasploit', 'correcta' => false],
                    ['texto' => 'Ghidra', 'correcta' => false],
                    ['texto' => 'Maltego', 'correcta' => true],
                ],
            ],
            // 💻 MISC / PROGRAMMING
            [
                'texto' => '¿Qué es un bug?',
                'explicacion' => 'Un bug es un error o falla en el código que puede causar comportamientos inesperados o vulnerabilidades.',
                'respuestas' => [
                    ['texto' => 'Un virus informático', 'correcta' => false],
                    ['texto' => 'Una herramienta de depuración', 'correcta' => false],
                    ['texto' => 'Un error en el código del programa', 'correcta' => true],
                    ['texto' => 'Un tipo de hardware', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué lenguaje se usa frecuentemente para exploits?',
                'explicacion' => 'Lenguajes como Python son populares por su versatilidad y disponibilidad de librerías de hacking ético.',
                'respuestas' => [
                    ['texto' => 'PHP', 'correcta' => false],
                    ['texto' => 'Python', 'correcta' => true],
                    ['texto' => 'TypeScript', 'correcta' => false],
                    ['texto' => 'Java', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué significa "debuggear"?',
                'explicacion' => 'Es el proceso de identificar y corregir errores en un programa.',
                'respuestas' => [
                    ['texto' => 'Cifrar archivos', 'correcta' => false],
                    ['texto' => 'Reducir tiempos de ejecución del programa', 'correcta' => false],
                    ['texto' => 'Buscar y corregir errores de código', 'correcta' => true],
                    ['texto' => 'Reducir tamaño del programa', 'correcta' => false],
                ],
            ],
            // 🧠 FORENSE
            [
                'texto' => '¿Qué hace el análisis forense digital?',
                'explicacion' => 'Permite recuperar, analizar y preservar evidencia digital tras incidentes de seguridad.',
                'respuestas' => [
                    ['texto' => 'Crear virus', 'correcta' => false],
                    ['texto' => 'Desarrollar software', 'correcta' => false],
                    ['texto' => 'Analizar evidencias digitales en incidentes', 'correcta' => true],
                    ['texto' => 'Eliminar logs del sistema', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué se debe preservar en una investigación forense?',
                'explicacion' => 'La cadena de custodia asegura que la evidencia digital no sea alterada ni manipulada.',
                'respuestas' => [
                    ['texto' => 'Solo los archivos sospechosos', 'correcta' => false],
                    ['texto' => 'El historial del navegador', 'correcta' => false],
                    ['texto' => 'Toda la evidencia manteniendo la cadena de custodia', 'correcta' => true],
                    ['texto' => 'El registro de eventos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta se usa para recuperar archivos eliminados?',
                'explicacion' => 'Autopsy y similares permiten analizar discos duros y restaurar archivos eliminados.',
                'respuestas' => [
                    ['texto' => 'WireShark', 'correcta' => false],
                    ['texto' => 'Metasploit', 'correcta' => false],
                    ['texto' => 'Autopsy', 'correcta' => true],
                    ['texto' => 'Hydra', 'correcta' => false],
                ],
            ],
            // 💣 BINARY EXPLOITATION
            [
                'texto' => '¿Qué es una vulnerabilidad de buffer overflow?',
                'explicacion' => 'Ocurre cuando un programa escribe más datos de los que un búfer puede manejar, permitiendo ejecutar código malicioso.',
                'respuestas' => [
                    ['texto' => 'Un error de conexión', 'correcta' => false],
                    ['texto' => 'Una falla de hardware', 'correcta' => false],
                    ['texto' => 'Un desbordamiento de memoria que puede explotarse', 'correcta' => true],
                    ['texto' => 'Un virus nuevo', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué lenguaje es más propenso a vulnerabilidades de memoria?',
                'explicacion' => 'Lenguajes como C o C++ permiten gestión manual de memoria, lo que aumenta el riesgo de fallos si no se controla bien.',
                'respuestas' => [
                    ['texto' => 'Python', 'correcta' => false],
                    ['texto' => 'JavaScript', 'correcta' => false],
                    ['texto' => 'C / C++', 'correcta' => true],
                    ['texto' => 'Java', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es un exploit?',
                'explicacion' => 'Un exploit es un código diseñado para aprovechar una vulnerabilidad en un sistema.',
                'respuestas' => [
                    ['texto' => 'Una herramienta de análisis', 'correcta' => false],
                    ['texto' => 'Un parche de seguridad', 'correcta' => false],
                    ['texto' => 'Un script de respaldo', 'correcta' => false],
                    ['texto' => 'Un código que aprovecha una vulnerabilidad', 'correcta' => true],
                ],
            ],
            // ⚙️ HARDWARE EMBEDDED
            [
                'texto' => '¿Qué es un sistema embebido?',
                'explicacion' => 'Es un sistema diseñado para realizar una función específica, como un router o una cámara IP.',
                'respuestas' => [
                    ['texto' => 'Un sistema operativo de escritorio', 'correcta' => false],
                    ['texto' => 'Un servidor web', 'correcta' => false],
                    ['texto' => 'Un dispositivo con funciones específicas integradas', 'correcta' => true],
                    ['texto' => 'Una aplicación móvil', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Por qué es importante actualizar el firmware?',
                'explicacion' => 'Las actualizaciones de firmware corrigen vulnerabilidades y mejoran la seguridad del dispositivo.',
                'respuestas' => [
                    ['texto' => 'Solo mejora el rendimiento visual', 'correcta' => false],
                    ['texto' => 'Aumenta la temperatura del hardware', 'correcta' => false],
                    ['texto' => 'Corrige fallos y vulnerabilidades de seguridad', 'correcta' => true],
                    ['texto' => 'No tiene efecto real', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el IoT?',
                'explicacion' => 'El Internet de las Cosas (IoT) conecta dispositivos cotidianos a Internet, ampliando los riesgos si no se protegen adecuadamente.',
                'respuestas' => [
                    ['texto' => 'Internet Offline Tools', 'correcta' => false],
                    ['texto' => 'Intelligent Operating Tech', 'correcta' => false],
                    ['texto' => 'Internet of Things', 'correcta' => true],
                    ['texto' => 'Internal Object Transfer', 'correcta' => false],
                ],
            ],
        ];

        foreach ($preguntas as $p) {
            $pregunta = Question::create([
                'texto' => $p['texto'],
                'explicacion' => $p['explicacion'],
                'level_id' => $nivel->id,
            ]);

            foreach ($p['respuestas'] as $r) {
                Answer::create([
                    'question_id' => $pregunta->id,
                    'texto' => $r['texto'],
                    'is_correct' => $r['correcta'],
                ]);
            }
        }
    }
}
