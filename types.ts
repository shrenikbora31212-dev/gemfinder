
export enum AppState {
    Welcome,
    Parsing,
    InProgress,
    Finished,
}

export enum QuestionType {
    MultipleChoice = "multiple-choice",
    ShortAnswer = "short-answer",
}

export interface Question {
    question: string;
    type: QuestionType;
    options: string[];
    answer: string;
}
