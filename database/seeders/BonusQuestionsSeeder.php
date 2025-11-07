<?php

namespace Database\Seeders;

use App\Models\Answer;
use App\Models\BonusQuestion;
use App\Models\Question;
use Illuminate\Database\Seeder;

class BonusQuestionsSeeder extends Seeder
{
    public function run(): void
    {
        $preguntas = [
            [
                'texto' => '¿Cuál es la principal amenaza de la computación cuántica para la criptografía actual?',
                'explicacion' => 'Los algoritmos cuánticos como Shor pueden romper RSA y ECC, requiriendo criptografía post-cuántica.',
                'respuestas' => [
                    ['texto' => 'Consumo excesivo de energía', 'correcta' => false],
                    ['texto' => 'Capacidad de romper cifrado RSA y ECC', 'correcta' => true],
                    ['texto' => 'Interferencia electromagnética', 'correcta' => false],
                    ['texto' => 'Costo de implementación', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Homomorphic Encryption"?',
                'explicacion' => 'Permite realizar cálculos sobre datos cifrados sin descifrarlos, manteniendo la privacidad.',
                'respuestas' => [
                    ['texto' => 'Cifrado que permite cálculos sobre datos cifrados', 'correcta' => true],
                    ['texto' => 'Algoritmo de compresión de datos', 'correcta' => false],
                    ['texto' => 'Protocolo de autenticación biométrica', 'correcta' => false],
                    ['texto' => 'Método de sincronización de bases de datos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es un "Side-Channel Attack"?',
                'explicacion' => 'Explota información filtrada por la implementación física de un sistema (tiempo, energía, sonido).',
                'respuestas' => [
                    ['texto' => 'Ataque a través de canales secundarios de comunicación', 'correcta' => false],
                    ['texto' => 'Explotar información física del sistema (tiempo, energía)', 'correcta' => true],
                    ['texto' => 'Interceptar datos en redes laterales', 'correcta' => false],
                    ['texto' => 'Comprometer canales de backup', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Differential Privacy"?',
                'explicacion' => 'Técnica matemática que permite obtener insights de datos mientras protege la privacidad individual.',
                'respuestas' => [
                    ['texto' => 'Método para proteger privacidad en análisis de datos', 'correcta' => true],
                    ['texto' => 'Protocolo de cifrado diferencial', 'correcta' => false],
                    ['texto' => 'Sistema de control de acceso granular', 'correcta' => false],
                    ['texto' => 'Técnica de anonimización de archivos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Zero-Knowledge Proof"?',
                'explicacion' => 'Método criptográfico que permite probar conocimiento de información sin revelar la información misma.',
                'respuestas' => [
                    ['texto' => 'Prueba sin revelar la información original', 'correcta' => true],
                    ['texto' => 'Sistema que no almacena logs', 'correcta' => false],
                    ['texto' => 'Protocolo de comunicación sin encabezados', 'correcta' => false],
                    ['texto' => 'Autenticación sin contraseñas', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Secure Multi-Party Computation" (SMPC)?',
                'explicacion' => 'Permite a múltiples partes calcular conjuntamente una función sobre sus entradas privadas sin revelarlas.',
                'respuestas' => [
                    ['texto' => 'Computación distribuida en múltiples servidores', 'correcta' => false],
                    ['texto' => 'Cálculo conjunto manteniendo entradas privadas', 'correcta' => true],
                    ['texto' => 'Protocolo de consenso blockchain', 'correcta' => false],
                    ['texto' => 'Sistema de votación electrónica', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es un "Format String Attack"?',
                'explicacion' => 'Explota funciones de formato inseguras para leer/escribir memoria arbitraria del proceso.',
                'respuestas' => [
                    ['texto' => 'Manipular cadenas de formato para explotar memoria', 'correcta' => true],
                    ['texto' => 'Corromper archivos de configuración', 'correcta' => false],
                    ['texto' => 'Modificar formato de datos en bases', 'correcta' => false],
                    ['texto' => 'Alterar estructura de protocolos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Return-Oriented Programming" (ROP)?',
                'explicacion' => 'Técnica que encadena fragmentos de código existente para ejecutar payloads sin inyectar nuevo código.',
                'respuestas' => [
                    ['texto' => 'Paradigma de programación orientada a valores de retorno', 'correcta' => false],
                    ['texto' => 'Encadenar código existente para ejecutar payloads', 'correcta' => true],
                    ['texto' => 'Optimización de funciones recursivas', 'correcta' => false],
                    ['texto' => 'Patrón de diseño para APIs', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Spectre" en el contexto de vulnerabilidades de CPU?',
                'explicacion' => 'Vulnerabilidad que explota ejecución especulativa para acceder a memoria de otros procesos.',
                'respuestas' => [
                    ['texto' => 'Vulnerabilidad que explota ejecución especulativa', 'correcta' => true],
                    ['texto' => 'Malware especializado en procesadores', 'correcta' => false],
                    ['texto' => 'Protocolo de comunicación entre CPUs', 'correcta' => false],
                    ['texto' => 'Algoritmo de scheduling de procesos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Rowhammer Attack"?',
                'explicacion' => 'Explota la degradación de memoria DRAM para alterar datos en filas adyacentes de memoria.',
                'respuestas' => [
                    ['texto' => 'Optimización de acceso a bases de datos', 'correcta' => false],
                    ['texto' => 'Explotar degradación de memoria DRAM', 'correcta' => true],
                    ['texto' => 'Técnica de compresión de datos', 'correcta' => false],
                    ['texto' => 'Algoritmo de ordenamiento eficiente', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Cold Boot Attack"?',
                'explicacion' => 'Recupera datos de memoria RAM aprovechando la persistencia temporal de datos tras el apagado.',
                'respuestas' => [
                    ['texto' => 'Ataque durante el proceso de arranque del sistema', 'correcta' => false],
                    ['texto' => 'Recuperar datos de RAM tras apagado', 'correcta' => true],
                    ['texto' => 'Infectar sistemas en modo hibernación', 'correcta' => false],
                    ['texto' => 'Comprometer BIOS durante inicialización', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Confused Deputy Problem"?',
                'explicacion' => 'Problema de seguridad donde un programa privilegiado es engañado para abusar de su autoridad.',
                'respuestas' => [
                    ['texto' => 'Error de configuración en sistemas distribuidos', 'correcta' => false],
                    ['texto' => 'Programa privilegiado engañado para abusar autoridad', 'correcta' => true],
                    ['texto' => 'Conflicto entre múltiples administradores', 'correcta' => false],
                    ['texto' => 'Inconsistencia en políticas de seguridad', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Timing Attack"?',
                'explicacion' => 'Explota variaciones en el tiempo de ejecución para extraer información secreta del sistema.',
                'respuestas' => [
                    ['texto' => 'Ataque sincronizado en tiempo específico', 'correcta' => false],
                    ['texto' => 'Explotar variaciones de tiempo de ejecución', 'correcta' => true],
                    ['texto' => 'Manipular relojes del sistema', 'correcta' => false],
                    ['texto' => 'Optimizar timing de operaciones', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Byzantine Fault Tolerance"?',
                'explicacion' => 'Capacidad de un sistema distribuido para funcionar correctamente aún con componentes maliciosos o fallidos.',
                'respuestas' => [
                    ['texto' => 'Resistencia a fallas bizantinas en sistemas distribuidos', 'correcta' => true],
                    ['texto' => 'Protocolo de cifrado histórico', 'correcta' => false],
                    ['texto' => 'Arquitectura de red en Estambul', 'correcta' => false],
                    ['texto' => 'Método de autenticación antigua', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Merkle Tree" en criptografía?',
                'explicacion' => 'Estructura de datos en árbol que permite verificación eficiente e integridad de grandes conjuntos de datos.',
                'respuestas' => [
                    ['texto' => 'Algoritmo de búsqueda en grafos', 'correcta' => false],
                    ['texto' => 'Estructura para verificar integridad de datos', 'correcta' => true],
                    ['texto' => 'Protocolo de enrutamiento de red', 'correcta' => false],
                    ['texto' => 'Sistema de clasificación jerárquica', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Fuzzing" en el contexto de seguridad de software?',
                'explicacion' => 'Técnica de testing que alimenta software con entradas malformadas o aleatorias para encontrar vulnerabilidades.',
                'respuestas' => [
                    ['texto' => 'Alimentar software con entradas malformadas', 'correcta' => true],
                    ['texto' => 'Optimizar algoritmos difusos', 'correcta' => false],
                    ['texto' => 'Técnica de compresión de audio', 'correcta' => false],
                    ['texto' => 'Análisis de frecuencias de señales', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Control Flow Integrity" (CFI)?',
                'explicacion' => 'Mecanismo de seguridad que previene ataques que desvían el flujo de ejecución del programa.',
                'respuestas' => [
                    ['texto' => 'Prevenir desviación del flujo de ejecución', 'correcta' => true],
                    ['texto' => 'Optimizar control de versiones', 'correcta' => false],
                    ['texto' => 'Gestionar flujo de datos en redes', 'correcta' => false],
                    ['texto' => 'Controlar acceso a recursos', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Address Space Layout Randomization" (ASLR)?',
                'explicacion' => 'Técnica que randomiza ubicaciones de memoria para dificultar explotación de vulnerabilidades.',
                'respuestas' => [
                    ['texto' => 'Organizar direcciones alfabéticamente', 'correcta' => false],
                    ['texto' => 'Randomizar ubicaciones de memoria', 'correcta' => true],
                    ['texto' => 'Optimizar uso de memoria virtual', 'correcta' => false],
                    ['texto' => 'Comprimir espacios de direcciones', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Data Execution Prevention" (DEP)?',
                'explicacion' => 'Tecnología que marca áreas de memoria como no ejecutables para prevenir ejecución de código malicioso.',
                'respuestas' => [
                    ['texto' => 'Prevenir acceso no autorizado a datos', 'correcta' => false],
                    ['texto' => 'Marcar memoria como no ejecutable', 'correcta' => true],
                    ['texto' => 'Optimizar ejecución de consultas', 'correcta' => false],
                    ['texto' => 'Controlar flujo de datos en red', 'correcta' => false],
                ],
            ],
            [
                'texto' => '¿Qué es el "Hardware Security Module" (HSM)?',
                'explicacion' => 'Dispositivo de computación seguro que protege y gestiona claves digitales y realiza operaciones criptográficas.',
                'respuestas' => [
                    ['texto' => 'Módulo de seguridad física para servidores', 'correcta' => false],
                    ['texto' => 'Dispositivo para proteger claves criptográficas', 'correcta' => true],
                    ['texto' => 'Sistema de monitoreo de hardware', 'correcta' => false],
                    ['texto' => 'Protocolo de comunicación segura', 'correcta' => false],
                ],
            ],
        ];

        foreach ($preguntas as $p) {
            $pregunta = Question::create([
                'texto' => $p['texto'],
                'explicacion' => $p['explicacion'],
                'level_id' => null,  // Las preguntas bonus no tienen nivel específico
            ]);

            // Crear la entrada en bonus_questions
            BonusQuestion::create([
                'question_id' => $pregunta->id,
                'requisito' => '10_correctas',
            ]);

            foreach ($p['respuestas'] as $r) {
                Answer::create([
                    'texto' => $r['texto'],
                    'is_correct' => $r['correcta'],
                    'question_id' => $pregunta->id,
                ]);
            }
        }
    }
}
