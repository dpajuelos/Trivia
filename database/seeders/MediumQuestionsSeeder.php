<?php

namespace Database\Seeders;

use App\Models\Answer;
use App\Models\Level;
use App\Models\Question;
use Illuminate\Database\Seeder;

class MediumQuestionsSeeder extends Seeder
{
    public function run(): void
    {
        $nivel = Level::where('nombre', 'Medio')->first();

        $preguntas = [
            // ==============================
            // 🌐 WEB SECURITY
            // ==============================
            [
                'texto' => '¿Qué tipo de ataque intenta manipular consultas a bases de datos?',
                'explicacion' => 'El ataque SQL Injection permite al atacante ejecutar sentencias SQL no autorizadas manipulando la entrada del usuario.',
                'respuestas' => [
                    ['texto' => 'SQL Injection', 'correcta' => true],
                    ['texto' => 'Cross-Site Scripting', 'correcta' => false],
                    ['texto' => 'Suplantación de DNS', 'correcta' => false],
                    ['texto' => 'Fuerza Bruta', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué cabecera HTTP ayuda a prevenir ataques XSS?',
                'explicacion' => 'La cabecera Content-Security-Policy (CSP) controla qué recursos pueden cargarse y ejecutarse en el navegador.',
                'respuestas' => [
                    ['texto' => 'X-Frame-Options', 'correcta' => false],
                    ['texto' => 'Cache-Control', 'correcta' => false],
                    ['texto' => 'Content-Security-Policy', 'correcta' => true],
                    ['texto' => 'Access-Control-Allow-Origin', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta se usa comúnmente para pruebas de seguridad web?',
                'explicacion' => 'Burp Suite permite interceptar y modificar el tráfico HTTP/HTTPS entre cliente y servidor.',
                'respuestas' => [
                    ['texto' => 'Wireshark', 'correcta' => false],
                    ['texto' => 'Burp Suite', 'correcta' => true],
                    ['texto' => 'Nmap', 'correcta' => false],
                    ['texto' => 'Nikto', 'correcta' => false],
                ],
            ],
            // ☁️ CLOUD SECURITY
            [
                'texto' => '¿Qué es un ataque de configuración errónea en la nube?',
                'explicacion' => 'Ocurre cuando servicios cloud, como buckets S3, quedan accesibles públicamente por mala configuración.',
                'respuestas' => [
                    ['texto' => 'Falla en el servidor DNS', 'correcta' => false],
                    ['texto' => 'Problema del proveedor de Internet', 'correcta' => false],
                    ['texto' => 'Ataque por fuerza bruta', 'correcta' => false],
                    ['texto' => 'Acceso público no intencionado por mala configuración', 'correcta' => true],
                ],
            ],
            [
                'texto' => '¿Qué servicio de AWS permite controlar permisos y roles?',
                'explicacion' => 'IAM (Identity and Access Management) gestiona usuarios, políticas y roles de acceso en AWS.',
                'respuestas' => [
                    ['texto' => 'S3', 'correcta' => false],
                    ['texto' => 'EC2', 'correcta' => false],
                    ['texto' => 'IAM', 'correcta' => true],
                    ['texto' => 'Lambda', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué significa "Zero Trust" en entornos cloud?',
                'explicacion' => 'Zero Trust asume que ninguna entidad, interna o externa, debe ser considerada segura por defecto.',
                'respuestas' => [
                    ['texto' => 'No confiar en ningún usuario o dispositivo por defecto', 'correcta' => true],
                    ['texto' => 'Permitir todo el tráfico interno', 'correcta' => false],
                    ['texto' => 'Desactivar autenticaciones', 'correcta' => false],
                    ['texto' => 'Proteger solo usuarios externos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es un ataque de ingeniería social?',
                'explicacion' => 'Es un ataque que busca manipular a las personas para que revelen información confidencial.',
                'respuestas' => [
                    ['texto' => 'Un ataque técnico a sistemas', 'correcta' => false],
                    ['texto' => 'Un tipo de malware', 'correcta' => false],
                    ['texto' => 'Manipulación psicológica para obtener información', 'correcta' => true],
                    ['texto' => 'Un ataque de red', 'correcta' => false],
                ],
            ],
            // 🖼️ ESTEGANOGRAFÍA
            [
                'texto' => '¿Qué formato de imagen se usa más en esteganografía por su estructura?',
                'explicacion' => 'El formato BMP es ideal porque permite ocultar información sin compresión que destruya los datos.',
                'respuestas' => [
                    ['texto' => 'JPEG', 'correcta' => false],
                    ['texto' => 'SVG', 'correcta' => false],
                    ['texto' => 'BMP', 'correcta' => true],
                    ['texto' => 'PNG', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta permite ocultar texto en imágenes?',
                'explicacion' => 'Steghide permite insertar o extraer información de imágenes o archivos de audio de forma sencilla.',
                'respuestas' => [
                    ['texto' => 'Hashcat', 'correcta' => false],
                    ['texto' => 'Steghide', 'correcta' => true],
                    ['texto' => 'Hydra', 'correcta' => false],
                    ['texto' => 'John the Ripper', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué comando en Linux puede ayudarte a descubrir datos ocultos?',
                'explicacion' => 'El comando strings muestra texto legible dentro de archivos binarios, útil para descubrir mensajes ocultos.',
                'respuestas' => [
                    ['texto' => 'grep', 'correcta' => false],
                    ['texto' => 'find', 'correcta' => false],
                    ['texto' => 'ls', 'correcta' => false],
                    ['texto' => 'strings', 'correcta' => true],
                ],
            ],
            // 🔐 CRIPTOGRAFÍA
            [
                'texto' => '¿Qué diferencia al cifrado simétrico del asimétrico?',
                'explicacion' => 'En el cifrado simétrico se usa una sola clave para cifrar y descifrar, mientras que en el asimétrico se usan dos.',
                'respuestas' => [
                    ['texto' => 'El simétrico usa una sola clave, el asimétrico dos', 'correcta' => true],
                    ['texto' => 'El simétrico es más lento', 'correcta' => false],
                    ['texto' => 'El asimétrico tiene tiempos de cifrado más largos', 'correcta' => false],
                    ['texto' => 'Son idénticos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué algoritmo se usa comúnmente en firmas digitales?',
                'explicacion' => 'RSA es ampliamente usado para firmar digitalmente gracias a su seguridad basada en la factorización de números primos.',
                'respuestas' => [
                    ['texto' => 'AES', 'correcta' => false],
                    ['texto' => 'MD5', 'correcta' => false],
                    ['texto' => 'RSA', 'correcta' => true],
                    ['texto' => 'DES', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es una función hash?',
                'explicacion' => 'Es una función que convierte datos en un valor único de longitud fija, usado para verificar integridad.',
                'respuestas' => [
                    ['texto' => 'Una función para cifrar datos', 'correcta' => false],
                    ['texto' => 'Un método de encriptado reversible', 'correcta' => false],
                    ['texto' => 'Una función que genera un resumen único de los datos', 'correcta' => true],
                    ['texto' => 'Una herramienta para borrar archivos', 'correcta' => false],
                ],
            ],
            // 🔍 INGENIERÍA REVERSA
            [
                'texto' => '¿Qué tipo de archivo se analiza en ingeniería inversa?',
                'explicacion' => 'Los archivos ejecutables (.exe, .elf) son el objetivo común para entender su comportamiento.',
                'respuestas' => [
                    ['texto' => 'Archivos .txt', 'correcta' => false],
                    ['texto' => 'Documentos PDF', 'correcta' => false],
                    ['texto' => 'Archivos ejecutables', 'correcta' => true],
                    ['texto' => 'Imágenes .jpg', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta es open source para ingeniería inversa?',
                'explicacion' => 'Ghidra, desarrollada por la NSA, es una alternativa gratuita y poderosa a IDA Pro.',
                'respuestas' => [
                    ['texto' => 'Wireshark', 'correcta' => false],
                    ['texto' => 'Hydra', 'correcta' => false],
                    ['texto' => 'Ghidra', 'correcta' => true],
                    ['texto' => 'Aircrack-ng', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué lenguaje es útil para entender ensamblador?',
                'explicacion' => 'Aprender C ayuda a interpretar el código generado tras compilar, base del análisis reverso.',
                'respuestas' => [
                    ['texto' => 'C', 'correcta' => true],
                    ['texto' => 'Cobol', 'correcta' => false],
                    ['texto' => 'JavaScript', 'correcta' => false],
                    ['texto' => 'PHP', 'correcta' => false],
                ],
            ],
            // 🕵️ OSINT
            [
                'texto' => '¿Qué herramienta permite analizar metadatos en archivos?',
                'explicacion' => 'Exiftool permite leer metadatos en imágenes y documentos, útil en investigaciones OSINT.',
                'respuestas' => [
                    ['texto' => 'Curl', 'correcta' => false],
                    ['texto' => 'Exiftool', 'correcta' => true],
                    ['texto' => 'Hydra', 'correcta' => false],
                    ['texto' => 'Wget', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué técnica OSINT permite obtener información de redes sociales?',
                'explicacion' => 'El scraping es una técnica que permite extraer información de sitios web, incluidas redes sociales.',
                'respuestas' => [
                    ['texto' => 'Phishing', 'correcta' => false],
                    ['texto' => 'Spoofing', 'correcta' => false],
                    ['texto' => 'Scraping', 'correcta' => true],
                    ['texto' => 'Doxing', 'correcta' => false],
                ],
            ],
            [
                'texto' => 'En OSINT permite buscar información en dominios',
                'explicacion' => 'Whois consulta bases de datos públicas para obtener detalles sobre la propiedad de dominios.',
                'respuestas' => [
                    ['texto' => 'Nmap', 'correcta' => false],
                    ['texto' => 'Metasploit', 'correcta' => false],
                    ['texto' => 'Whois', 'correcta' => true],
                    ['texto' => 'Nikto', 'correcta' => false],
                ],
            ],
            // 💻 MISC / PROGRAMMING
            [
                'texto' => '¿Qué hace una vulnerabilidad de deserialización insegura?',
                'explicacion' => 'Permite ejecutar código arbitrario al cargar datos manipulados durante la deserialización.',
                'respuestas' => [
                    ['texto' => 'Elimina datos', 'correcta' => false],
                    ['texto' => 'Desactiva la aplicación', 'correcta' => false],
                    ['texto' => 'Permite ejecución de código malicioso', 'correcta' => true],
                    ['texto' => 'Genera hashes duplicados', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta analiza vulnerabilidades de código fuente?',
                'explicacion' => 'SonarQube detecta vulnerabilidades y malas prácticas directamente desde el código fuente.',
                'respuestas' => [
                    ['texto' => 'Postman', 'correcta' => false],
                    ['texto' => 'Metasploit', 'correcta' => false],
                    ['texto' => 'Git', 'correcta' => false],
                    ['texto' => 'SonarQube', 'correcta' => true],
                ],
            ],
            [
                'texto' => '¿Que es OWASP?',
                'explicacion' => 'OWASP es una comunidad que crea recursos para mejorar la seguridad del software, incluyendo el Top 10 de vulnerabilidades.',
                'respuestas' => [
                    ['texto' => 'Oficial Web Application Security Project', 'correcta' => false],
                    ['texto' => 'Una comunidad de desarrolladores', 'correcta' => false],
                    ['texto' => 'Una comunidad que crea recursos para mejorar la seguridad del software', 'correcta' => true],
                    ['texto' => 'Open Web Application Software Programing', 'correcta' => false],
                ],
            ],
            // 🧠 FORENSE
            [
                'texto' => '¿Qué formato de imagen forense captura discos completos de manera exacta?',
                'explicacion' => 'El formato E01 (EnCase) almacena copias completas y metadatos forenses de un disco.',
                'respuestas' => [
                    ['texto' => 'ISO', 'correcta' => false],
                    ['texto' => 'ZIP', 'correcta' => false],
                    ['texto' => 'E01', 'correcta' => true],
                    ['texto' => 'RAR', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué comando en Linux muestra procesos activos?',
                'explicacion' => 'El comando ps aux permite listar procesos y es útil para detectar actividades sospechosas.',
                'respuestas' => [
                    ['texto' => 'netstat', 'correcta' => false],
                    ['texto' => 'whoami', 'correcta' => false],
                    ['texto' => 'ps aux', 'correcta' => true],
                    ['texto' => 'uptime', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué herramienta permite analizar memoria RAM en forense digital?',
                'explicacion' => 'Volatility Framework analiza volcados de memoria y ayuda a identificar procesos maliciosos.',
                'respuestas' => [
                    ['texto' => 'Burp Suite', 'correcta' => false],
                    ['texto' => 'Autopsy', 'correcta' => false],
                    ['texto' => 'Volatility', 'correcta' => true],
                    ['texto' => 'Nikto', 'correcta' => false],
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
