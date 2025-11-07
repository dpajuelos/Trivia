<?php

namespace Database\Seeders;

use App\Models\Answer;
use App\Models\Level;
use App\Models\Question;
use Illuminate\Database\Seeder;

class HardQuestionsSeeder extends Seeder
{
    public function run(): void
    {
        $nivel = Level::where('nombre', 'Difícil')->first();

        $preguntas = [
            // ========================================================
            // 🌐 WEB SECURITY (3)
            // ========================================================
            [
                'texto' => '¿Qué vulnerabilidad puede explotarse mediante manipulación de cabeceras HTTP para comprometer sesiones?',
                'explicacion' => 'Web Cache Poisoning manipula cabeceras como X-Forwarded-Host para envenenar cachés y robar sesiones, aunque XSS y CSRF también pueden usar cabeceras.',
                'respuestas' => [
                    ['texto' => 'HTTP Host Header Injection', 'correcta' => false],
                    ['texto' => 'Web Cache Poisoning', 'correcta' => true],
                    ['texto' => 'SQL Injection', 'correcta' => false],
                    ['texto' => 'Buffer Overflow', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué método HTTP es más frecuentemente explotado en CTFs web por exponer parámetros y variables?',
                'explicacion' => 'GET es el método más comúnmente explotado en CTFs ya que expone parámetros directamente en URLs, facilitando ataques como SQL Injection y XSS.',
                'respuestas' => [
                    ['texto' => 'POST', 'correcta' => false],
                    ['texto' => 'PUT', 'correcta' => false],
                    ['texto' => 'GET', 'correcta' => true],
                    ['texto' => 'OPTIONS', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué técnica permite evadir un WAF en ataques de inyección?',
                'explicacion' => 'El WAF evasion se logra mediante encoding doble o uso de comentarios SQL para alterar la detección de patrones.',
                'respuestas' => [
                    ['texto' => 'Usar HTTPS', 'correcta' => false],
                    ['texto' => 'Cambiar el método HTTP a PATCH', 'correcta' => false],
                    ['texto' => 'Encoding doble y comentarios SQL', 'correcta' => true],
                    ['texto' => 'Encriptar la URL', 'correcta' => false],
                ],
            ],
            // ☁️ CLOUD SECURITY (3)
            [
                'texto' => '¿Qué herramienta permite evaluar configuraciones de seguridad en AWS?',
                'explicacion' => 'ScoutSuite es una herramienta de código abierto para auditorías de configuración en entornos multi-nube (AWS, GCP, Azure). Usa las APIs de los proveedores para recolectar configuraciones y resaltar posibles riesgos y malas configuraciones.',
                'respuestas' => [
                    ['texto' => 'Terraform', 'correcta' => false],
                    ['texto' => 'KaliAudit', 'correcta' => false],
                    ['texto' => 'ScoutSuite', 'correcta' => true],
                    ['texto' => 'CloudPing', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué riesgo implica exponer una API sin autenticación en la nube?',
                'explicacion' => 'Permitir llamadas sin autenticación puede abrir el servicio a abusos, extracción de datos o ejecución de comandos remotos.',
                'respuestas' => [
                    ['texto' => 'Reducción de latencia', 'correcta' => false],
                    ['texto' => 'Pérdida de logs de sistema', 'correcta' => false],
                    ['texto' => 'Acceso no autorizado y abuso del servicio', 'correcta' => true],
                    ['texto' => 'Incremento de costos únicamente', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es un "cloud instance metadata service" y por qué puede ser peligroso?',
                'explicacion' => 'Es un servicio interno que expone información sobre la instancia (como credenciales IAM temporales o configuración). Si una aplicación permite solicitudes no controladas (por ejemplo, a través de un ataque SSRF), un atacante podría acceder a este servicio y obtener credenciales, comprometiendo la seguridad del entorno cloud.',
                'respuestas' => [
                    ['texto' => 'Una API de configuración DNS', 'correcta' => false],
                    ['texto' => 'Un sistema de logs remoto', 'correcta' => false],
                    ['texto' => 'Un firewall de instancia', 'correcta' => false],
                    ['texto' => 'Servicio que expone datos internos de la instancia cloud', 'correcta' => true],
                ],
            ],
            // 🖼️ ESTEGANOGRAFÍA (3)
            [
                'texto' => '¿Qué tipo de esteganografía oculta información en los bits menos significativos?',
                'explicacion' => 'El método Least Significant Bit inserta datos modificando el bit menos significativo de cada píxel.',
                'respuestas' => [
                    ['texto' => 'FFT Hiding', 'correcta' => false],
                    ['texto' => 'DCT Manipulation', 'correcta' => false],
                    ['texto' => 'LSB', 'correcta' => true],
                    ['texto' => 'Wavelet Masking', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué formato de audio es más adecuado para esteganografía?',
                'explicacion' => 'Los formatos sin compresión como WAV conservan datos exactos, permitiendo esconder información sin pérdidas.',
                'respuestas' => [
                    ['texto' => 'MP3', 'correcta' => false],
                    ['texto' => 'AAC', 'correcta' => false],
                    ['texto' => 'OGG', 'correcta' => false],
                    ['texto' => 'WAV', 'correcta' => true],
                ],
            ],
            [
                'texto' => '¿Qué herramienta se usa en CTFs para detectar información oculta en imágenes?',
                'explicacion' => 'Stegsolve permite analizar canales RGB, planos de bits y transformaciones visuales para descubrir mensajes ocultos.',
                'respuestas' => [
                    ['texto' => 'Exiftool', 'correcta' => false],
                    ['texto' => 'Hydra', 'correcta' => false],
                    ['texto' => 'Stegsolve', 'correcta' => true],
                    ['texto' => 'OpenStego', 'correcta' => false],
                ],
            ],
            // 🔐 CRIPTOGRAFÍA (3)
            [
                'texto' => '¿Qué ataque aprovecha textos cifrados y descifrados conocidos para romper un cifrado?',
                'explicacion' => 'El ataque de texto elegido o conocido usa patrones en el cifrado para deducir la clave.',
                'respuestas' => [
                    ['texto' => 'Fuerza bruta', 'correcta' => false],
                    ['texto' => 'Padding Oracle', 'correcta' => false],
                    ['texto' => 'Ataque de texto elegido', 'correcta' => true],
                    ['texto' => 'MITM', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es un ataque de canal lateral?',
                'explicacion' => 'Se basa en analizar el consumo de energía, tiempo o radiación para deducir claves criptográficas.',
                'respuestas' => [
                    ['texto' => 'Ataque DDos', 'correcta' => false],
                    ['texto' => 'Manipulación de algoritmos hash', 'correcta' => false],
                    ['texto' => 'Explotación física de hardware mediante análisis indirecto', 'correcta' => true],
                    ['texto' => 'Ataque de red intermedio y wiretapping', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué tipo de cifrado usa curvas elípticas?',
                'explicacion' => 'Criptografía de Curva Elíptica ofrece alta seguridad con claves más pequeñas y eficiencia.',
                'respuestas' => [
                    ['texto' => 'RSA', 'correcta' => false],
                    ['texto' => 'AES', 'correcta' => false],
                    ['texto' => 'ECC', 'correcta' => true],
                    ['texto' => 'DES', 'correcta' => false],
                ],
            ],
            // 🔍 INGENIERÍA REVERSA (3)
            [
                'texto' => '¿Qué herramienta usa desensamblado dinámico y depuración avanzada en Windows?',
                'explicacion' => 'x64dbg permite depurar programas en ejecución, ideal para malware analysis.',
                'respuestas' => [
                    ['texto' => 'Ghidra', 'correcta' => false],
                    ['texto' => 'Burp Suite', 'correcta' => false],
                    ['texto' => 'x64dbg', 'correcta' => true],
                    ['texto' => 'IDA Free', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué sección de un binario ELF contiene las funciones ejecutables?',
                'explicacion' => 'La sección .text contiene el código ejecutable y es analizada durante reversing.',
                'respuestas' => [
                    ['texto' => '.data', 'correcta' => false],
                    ['texto' => '.bss', 'correcta' => false],
                    ['texto' => '.text', 'correcta' => true],
                    ['texto' => '.rodata', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué técnica usan los binarios ofuscados para evitar análisis?',
                'explicacion' => 'El packer comprime o cifra el ejecutable, ocultando el código original hasta que se ejecuta.',
                'respuestas' => [
                    ['texto' => 'Compilación cruzada', 'correcta' => false],
                    ['texto' => 'Depuración inversa', 'correcta' => false],
                    ['texto' => 'Empaquetamiento o packer', 'correcta' => true],
                    ['texto' => 'Firmware dumping', 'correcta' => false],
                ],
            ],
            // 🕵️ OSINT (3)
            [
                'texto' => '¿Qué herramienta permite mapear relaciones en inteligencia abierta?',
                'explicacion' => 'Maltego permite visualizar relaciones entre entidades en investigaciones OSINT.',
                'respuestas' => [
                    ['texto' => 'Recon-ng', 'correcta' => false],
                    ['texto' => 'Wireshark', 'correcta' => false],
                    ['texto' => 'Maltego', 'correcta' => true],
                    ['texto' => 'Shodan', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué motor busca dispositivos conectados públicamente a Internet?',
                'explicacion' => 'Shodan indexa servicios expuestos a Internet, mostrando banners y puertos abiertos.',
                'respuestas' => [
                    ['texto' => 'Google', 'correcta' => false],
                    ['texto' => 'Censys', 'correcta' => false],
                    ['texto' => 'DuckDuckGo', 'correcta' => false],
                    ['texto' => 'Shodan', 'correcta' => true],
                ],
            ],
            // 🧠 FORENSE DIGITAL (3)
            [
                'texto' => '¿Qué información se considera "evidencia volátil" en respuesta a incidentes?',
                'explicacion' => 'La evidencia volátil se pierde al apagar el sistema e incluye: procesos activos, conexiones de red, contenido de RAM y sesiones de usuario.',
                'respuestas' => [
                    ['texto' => 'Archivos en el disco duro', 'correcta' => false],
                    ['texto' => 'Contenido de la memoria RAM', 'correcta' => true],
                    ['texto' => 'Registros de Windows', 'correcta' => false],
                    ['texto' => 'Backups del sistema', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué formato contiene evidencia de red capturada?',
                'explicacion' => 'Los archivos PCAP contienen capturas de paquetes de red y son analizados con Wireshark.',
                'respuestas' => [
                    ['texto' => 'TXT', 'correcta' => false],
                    ['texto' => 'ISO', 'correcta' => false],
                    ['texto' => 'PCAP', 'correcta' => true],
                    ['texto' => 'E01', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué técnica permite detectar manipulación de logs?',
                'explicacion' => 'Comparar hashes o timestamps permite detectar alteraciones en archivos de log.',
                'respuestas' => [
                    ['texto' => 'Compresión ZIP', 'correcta' => false],
                    ['texto' => 'Desfragmentación de disco', 'correcta' => false],
                    ['texto' => 'Verificación de integridad mediante hashes', 'correcta' => true],
                    ['texto' => 'Cambiar permisos', 'correcta' => false],
                ],
            ],
            // 💣 BINARY EXPLOITATION (3)
            [
                'texto' => '¿Qué protección evita ejecución de código en la pila?',
                'explicacion' => 'DEP/NX marca áreas de memoria como no ejecutables, evitando ejecución maliciosa.',
                'respuestas' => [
                    ['texto' => 'ASLR', 'correcta' => false],
                    ['texto' => 'CFG', 'correcta' => false],
                    ['texto' => 'DEP/NX', 'correcta' => true],
                    ['texto' => 'ROP', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué técnica aprovecha direcciones válidas para ejecutar código malicioso?',
                'explicacion' => 'Return Oriented Programming (ROP) encadena instrucciones legítimas para ejecutar código arbitrario.',
                'respuestas' => [
                    ['texto' => 'Heap Overflow', 'correcta' => false],
                    ['texto' => 'DLL Injection', 'correcta' => false],
                    ['texto' => 'ROP', 'correcta' => true],
                    ['texto' => 'Command Injection', 'correcta' => false],
                ],
            ],
            // ⚙️ HARDWARE / EMBEDDED (3)
            [
                'texto' => '¿Qué interfaz permite extraer firmware de un microcontrolador?',
                'explicacion' => 'JTAG ofrece acceso a depuración y memoria del dispositivo embebido.',
                'respuestas' => [
                    ['texto' => 'HDMI', 'correcta' => false],
                    ['texto' => 'USB', 'correcta' => false],
                    ['texto' => 'JTAG', 'correcta' => true],
                    ['texto' => 'UART', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué tipo de memoria suele analizarse para obtener claves de cifrado?',
                'explicacion' => 'La memoria volátil (RAM) puede contener claves y datos sensibles si se extrae antes de apagarse el dispositivo.',
                'respuestas' => [
                    ['texto' => 'ROM', 'correcta' => false],
                    ['texto' => 'Flash', 'correcta' => false],
                    ['texto' => 'RAM', 'correcta' => true],
                    ['texto' => 'EEPROM', 'correcta' => false],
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
