export interface Level {
    id: number;
    nombre: string;
    orden: number;
}

export interface Question {
    id: number;
    texto: string;
    explicacion?: string;
    level_id: number;
    answers: Answer[];
}

export interface Answer {
    id: number;
    question_id: number;
    texto: string;
    is_correct: boolean;
}

export interface TriviaSession {
    id: number;
    user_id: number;
    nivel_actual_id: number;
    puntaje_total: number;
    multiplicador: number;
    estado: 'en curso' | 'finalizada';
}

export interface User {
    id: number;
    nombres: string;
    apellidos: string;
    carrera: string;
    universidad: string;
}
